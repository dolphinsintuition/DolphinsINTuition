// POST /api/transcribe: Whisper transcription for the /demo page (CK-11746).
//
// This is a Cloudflare Pages Function. The site is a static export (`output: 'export'`), so a Next.js
// route under src/app/api is never served; files under functions/ are.
//
// Body: the raw audio file, with an audio/* Content-Type.
// Needs the secret HF_TOKEN in the Pages project settings. Without it this returns 503.

const HF_URL = 'https://router.huggingface.co/hf-inference/models/openai/whisper-large-v3'
const MAX_BYTES = 25 * 1024 * 1024 // matches the "max 25 MB" shown on /demo
// Upstream failures use 424, not 502: on dolphinsintuition.com, Cloudflare replaced the body of our
// 502 with its own "error code: 502" text, so /demo could not show the reason. pages.dev kept it.
const UPSTREAM_FAILED = 424

const reply = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })

const tooLarge = () => reply(413, { error: 'File is too large. The limit is 25 MB.' })

// Reads the body but stops as soon as it passes the limit: Content-Length can be absent or wrong.
// Returns null when the body is over the limit.
async function readCapped(request) {
  if (!request.body) return new Uint8Array(0)
  const reader = request.body.getReader()
  const chunks = []
  let size = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > MAX_BYTES) {
      await reader.cancel()
      return null
    }
    chunks.push(value)
  }
  const audio = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) {
    audio.set(chunk, offset)
    offset += chunk.byteLength
  }
  return audio
}

export async function onRequestPost({ request, env }) {
  // The rate limit lives on the dolphinsintuition.com zone, so it is not expected to cover *.pages.dev:
  // refuse to spend the HuggingFace quota there. (A trailing dot is the same host.)
  if (new URL(request.url).hostname.replace(/\.$/, '').endsWith('.pages.dev')) {
    return reply(403, { error: 'Transcription is only available on dolphinsintuition.com.' })
  }

  if (!env.HF_TOKEN) {
    console.error('transcribe: HF_TOKEN is not set')
    return reply(503, { error: 'Transcription is not available right now.' })
  }

  // Requiring audio/* also means another website cannot post here from a visitor's browser without
  // a CORS preflight, which this endpoint does not grant. It does not stop scripts calling directly.
  const contentType = request.headers.get('Content-Type') || ''
  if (!contentType.toLowerCase().startsWith('audio/')) {
    return reply(415, { error: 'Send an audio file.' })
  }

  if (Number(request.headers.get('Content-Length')) > MAX_BYTES) return tooLarge()

  let audio
  try {
    audio = await readCapped(request)
  } catch {
    return reply(400, { error: 'The upload was interrupted. Please try again.' })
  }
  if (audio === null) return tooLarge()
  if (audio.byteLength === 0) return reply(400, { error: 'No audio file provided.' })

  // Logs carry the status or error name only: never the token, the audio or the upstream body.
  try {
    const res = await fetch(HF_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.HF_TOKEN}`, 'Content-Type': contentType },
      body: audio,
    })
    if (!res.ok) {
      console.error(`transcribe: HuggingFace returned HTTP ${res.status}`)
      return reply(UPSTREAM_FAILED, {
        error:
          res.status === 503
            ? 'The model is warming up. Try again in 30 seconds.'
            : `The transcription service returned an error (HTTP ${res.status}).`,
      })
    }
    return reply(200, await res.json())
  } catch (error) {
    console.error(`transcribe: no usable reply from HuggingFace (${error.name})`)
    return reply(UPSTREAM_FAILED, { error: 'The transcription service did not respond. Please try again.' })
  }
}
