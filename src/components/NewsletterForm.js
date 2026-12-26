'use client'

import { useEffect, useRef, useState } from 'react'
import { readConsent, trackEvent } from '../lib/consent'

// Newsletter signup (DIC-6599): fetch to our own /api/subscribe (functions/api/subscribe.js), which
// adds the address to our Kit form. The visitor never leaves dolphinsintuition.com.
//
// The button stays disabled until this script is running, so the browser cannot submit the form by
// itself. method="post" keeps the address out of the page URL if that ever changes.
const KIT_FORM_ID = 'kit_9747205'
const KIT_FORM_ACTION = 'https://app.kit.com/forms/9747205/subscriptions'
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
      form_id: KIT_FORM_ID,
      event_callback: go,
    })

    // If gtag.js is blocked or the callback never fires, do not strand the user.
    setTimeout(go, 800)
  }

  // Fallback while KIT_API_KEY is not set on the Pages project: /api/subscribe answers 503.
  // Post directly to the public Kit form the site used before #28, so signup keeps working.
  function submitToKit(email) {
    let gone = false
    const go = () => {
      if (gone) return
      gone = true
      const form = document.createElement('form')
      form.method = 'post'
      form.action = KIT_FORM_ACTION
      form.style.display = 'none'
      const input = document.createElement('input')
      input.type = 'email'
      input.name = 'email_address'
      input.value = email
      form.appendChild(input)
      document.body.appendChild(form)
      form.submit()
    }

    if (!readConsent()?.analytics) return go()

    trackEvent('generate_lead', {
      method: 'newsletter',
      form_id: KIT_FORM_ID,
      event_callback: go,
    })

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
      if (res.status === 503) return submitToKit(String(fields.get('email_address') || ''))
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
