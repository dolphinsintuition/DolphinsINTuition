// /api/subscribe: newsletter signup that keeps the visitor on our site (DIC-6599).
//
// This is a Cloudflare Pages Function. The site is a static export (`output: 'export'`), so a Next.js
// route under src/app/api is never served; files under functions/ are.
//
// POST body (JSON): { email, hp_check, elapsedMs }. Replies are JSON: { ok } or { ok: false, error }.
// GET replies { ok: true, configured } so a deployment can be checked without sending an address.
// Needs the secret KIT_API_KEY in the Pages project settings. Without it POST returns 503.

const KIT_API = 'https://api.kit.com/v4'
const KIT_FORM_ID = '9747205'
const KIT_TIMEOUT_MS = 10000
// Public address of our Supabase project. The NEXT_PUBLIC_SUPABASE_URL set on Pages does not resolve.
const SUPABASE_URL = 'https://nxfjoqoilmfljlmtjdde.supabase.co'
const MIN_FILL_MS = 2000
const MAX_BODY_CHARS = 2000
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Upstream failures use 424, not 502: on dolphinsintuition.com, Cloudflare replaced the body of a
// function's 502 with its own "error code: 502" text (see transcribe.js).
const UPSTREAM_FAILED = 424
const TRY_AGAIN = 'Something went wrong. Please try again.'
const BAD_EMAIL = 'Please enter a valid email address.'

const reply = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })

const fail = (status, error) => reply(status, { ok: false, error })

// DIC-14234: can this deployment add a row to Supabase? Asks with id: null, which the primary key
// always rejects, so nothing is ever written. Postgres checks insert rights and row security first:
// "23502" (not-null violation) therefore means a real signup would be accepted.
async function supabaseInsertCheck(env) {
  const key = env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!key) return 'not set'
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/newsletter_subscribers`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ id: null, email: null }),
      signal: AbortSignal.timeout(KIT_TIMEOUT_MS),
    })
    const body = await res.json().catch(() => ({}))
    return `${res.status} ${body.code || ''}`.trim()
  } catch (error) {
    return error.name
  }
}

export async function onRequestGet({ env }) {
  return reply(200, { ok: true, configured: Boolean(env.KIT_API_KEY), supabase: await supabaseInsertCheck(env) })
}

export async function onRequestPost({ request, env }) {
  // Requiring JSON also means another website cannot post here from a visitor's browser without
  // a CORS preflight, which this endpoint does not grant. It does not stop scripts calling directly.
  const contentType = request.headers.get('Content-Type') || ''
  if (!contentType.toLowerCase().startsWith('application/json')) return fail(415, TRY_AGAIN)

  let data
  try {
    const text = await request.text()
    if (text.length > MAX_BODY_CHARS) return fail(413, TRY_AGAIN)
    data = JSON.parse(text)
  } catch {
    return fail(400, TRY_AGAIN)
  }
  if (!data || typeof data !== 'object') return fail(400, TRY_AGAIN)

  // Spam checks. A person never sees the hidden field, and takes at least two seconds to fill in
  // the form. The time is reported by the page, so this stops simple bots, not targeted ones.
  if (data.hp_check) return fail(400, TRY_AGAIN)
  if (!Number.isFinite(data.elapsedMs) || data.elapsedMs < MIN_FILL_MS) return fail(400, TRY_AGAIN)

  const email = typeof data.email === 'string' ? data.email.trim() : ''
  if (email.length > 254 || !EMAIL_RE.test(email)) return fail(400, BAD_EMAIL)

  if (!env.KIT_API_KEY) {
    console.error('subscribe: KIT_API_KEY is not set')
    return fail(503, 'Signup is not available right now. Please try again later.')
  }

  // Kit only adds an existing subscriber to a form, so create the subscriber first. "inactive" means
  // a new address is not active until it is confirmed; Kit's default would be "active". Kit does
  // not change the state of a subscriber who already exists.
  const steps = [
    ['create', `${KIT_API}/subscribers`, { email_address: email, state: 'inactive' }],
    ['add to form', `${KIT_API}/forms/${KIT_FORM_ID}/subscribers`, { email_address: email }],
  ]

  // Logs carry the step and the status or error name only: never the key, the address or Kit's body.
  for (const [step, url, body] of steps) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'X-Kit-Api-Key': env.KIT_API_KEY,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(KIT_TIMEOUT_MS),
      })
      if (!res.ok) {
        console.error(`subscribe: Kit ${step} returned HTTP ${res.status}`)
        return res.status === 422 ? fail(400, BAD_EMAIL) : fail(UPSTREAM_FAILED, TRY_AGAIN)
      }
    } catch (error) {
      console.error(`subscribe: Kit ${step} got no reply (${error.name})`)
      return fail(UPSTREAM_FAILED, TRY_AGAIN)
    }
  }

  return reply(200, { ok: true })
}
