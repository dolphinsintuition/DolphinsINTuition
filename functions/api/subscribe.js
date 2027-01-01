// /api/subscribe: newsletter signup that keeps the visitor on our site (DIC-6599, DIC-14234).
//
// This is a Cloudflare Pages Function. The site is a static export (`output: 'export'`), so a Next.js
// route under src/app/api is never served; files under functions/ are.
//
// POST body (JSON): { email, hp_check, elapsedMs }. Replies are JSON: { ok } or { ok: false, error }.
// The address is added to newsletter_subscribers in Supabase. No confirmation email is sent.
// GET replies { ok, configured, supabase } so a deployment can be checked without sending an address.
// Uses this project's publishable (client-safe) key, already held in its Supabase project and droplet env.
// The earlier Pages env copy was rejected with 401; the project-held key passes the insert-rights probe.

const SUPABASE_TIMEOUT_MS = 10000
// Public address of our Supabase project. The NEXT_PUBLIC_SUPABASE_URL set on Pages does not resolve.
const SUPABASE_URL = 'https://nxfjoqoilmfljlmtjdde.supabase.co'
// Supabase publishable keys are designed to ship in client code; this project's key is not a service secret.
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_p5Lycaul_-c0QhektilJ7w_vQjRBQVI'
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
  const key = SUPABASE_PUBLISHABLE_KEY
  if (!key) return 'not set'
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/newsletter_subscribers`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ id: null, email: null }),
      signal: AbortSignal.timeout(SUPABASE_TIMEOUT_MS),
    })
    const body = await res.json().catch(() => ({}))
    return `${res.status} ${body.code || ''}`.trim()
  } catch (error) {
    return error.name
  }
}

export async function onRequestGet({ env }) {
  const supabase = await supabaseInsertCheck(env)
  return reply(200, { ok: true, configured: supabase === '400 23502', supabase })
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

  const key = SUPABASE_PUBLISHABLE_KEY
  if (!key) {
    console.error('subscribe: NEXT_PUBLIC_SUPABASE_ANON_KEY is not set')
    return fail(503, 'Signup is not available right now. Please try again later.')
  }

  // Logs carry the status or error name only: never the key, the address or the reply body.
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/newsletter_subscribers`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ email: email.toLowerCase() }),
      signal: AbortSignal.timeout(SUPABASE_TIMEOUT_MS),
    })
    // 409 is an address that is already on the list.
    if (!res.ok && res.status !== 409) {
      console.error(`subscribe: Supabase returned HTTP ${res.status}`)
      return fail(UPSTREAM_FAILED, TRY_AGAIN)
    }
  } catch (error) {
    console.error(`subscribe: Supabase got no reply (${error.name})`)
    return fail(UPSTREAM_FAILED, TRY_AGAIN)
  }

  return reply(200, { ok: true })
}
