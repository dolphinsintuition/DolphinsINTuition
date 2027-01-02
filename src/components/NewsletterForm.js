'use client'

import { useEffect, useRef, useState } from 'react'
import { readConsent, trackEvent } from '../lib/consent'
import { trackMetaEvent } from '../lib/metaPixel'

// Newsletter signup (DIC-6599): fetch to our own /api/subscribe (functions/api/subscribe.js), which
// adds the address to our list in Supabase. The visitor never leaves dolphinsintuition.com.
//
// The button stays disabled until this script is running, so the browser cannot submit the form by
// itself. method="post" keeps the address out of the page URL if that ever changes.
const FORM_ID = 'site_newsletter'
const THANKS_PAGE = '/newsletter/thanks/'
const GENERIC_ERROR = 'Something went wrong. Please try again.'

export default function NewsletterForm({ className = '' }) {
  const submitting = useRef(false)
  const loadedAt = useRef(0)
  const [ready, setReady] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadedAt.current = performance.now()
    setReady(true)

    // Coming back with the Back button can restore this page as it was left, mid-send.
    function reset(event) {
      if (!event.persisted) return
      submitting.current = false
      setSending(false)
    }
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])

  // Send the GA4 conversion (with analytics consent only) before leaving for the thank-you page.
  function goToThanks() {
    let gone = false
    const go = () => {
      if (gone) return
      gone = true
      window.location.assign(THANKS_PAGE)
    }

    if (!readConsent()?.analytics) return go()

    trackEvent('generate_lead', {
      method: 'newsletter',
      form_id: FORM_ID,
      event_callback: go,
    })

    // If gtag.js is blocked or the callback never fires, do not strand the user.
    setTimeout(go, 800)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting.current) return
    submitting.current = true
    setSending(true)
    setError('')

    const fields = new FormData(event.currentTarget)
    let message = GENERIC_ERROR

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: fields.get('email_address'),
          hp_check: fields.get('hp_check'),
          elapsedMs: Math.round(performance.now() - loadedAt.current),
        }),
        signal: AbortSignal.timeout(25000),
      })
      const result = await res.json()
      if (res.ok && result.ok) return goToThanks()
      if (typeof result.error === 'string') message = result.error
    } catch {
      // Offline, timed out, or a reply that is not JSON: show the general message.
    }

    submitting.current = false
    setSending(false)
    setError(message)
  }

  return (
    <div className={`w-full ${className}`}>
      <form method="post" onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full">
        <input
          type="email"
          name="email_address"
          required
          aria-label="Email Address"
          placeholder="Email Address"
          className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-teal-bio transition-colors"
        />
        {/* Honeypot: off screen and out of the tab order, so only a bot fills it in. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <input type="text" name="hp_check" tabIndex={-1} autoComplete="off" defaultValue="" />
        </div>
        <button
          type="submit"
          disabled={!ready || sending}
          onClick={() => trackMetaEvent('Lead', { method: 'newsletter', form_id: FORM_ID })}
          className="px-6 py-3 bg-teal-bio text-ocean-black font-semibold rounded-lg hover:bg-teal-glow transition-colors font-display whitespace-nowrap"
        >
          Subscribe
        </button>
      </form>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}
