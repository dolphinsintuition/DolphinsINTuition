'use client'

import { useRef } from 'react'
import { readConsent, trackEvent } from '../lib/consent'

// Newsletter signup (DIC-6599): a plain HTML post to our Kit form.
//
// The site is a static export, so it has no server route to call. Kit receives the email address,
// runs its own bot check and asks the visitor to confirm by email. No API key is involved.
//
// Because the post leaves this page, the GA4 conversion has to be sent before the
// navigation starts: we fire generate_lead with an event_callback, then submit the
// form from that callback (with a timeout fallback for blocked tags).
const KIT_FORM_ACTION = 'https://app.kit.com/forms/9747205/subscriptions'
const KIT_FORM_ID = 'kit_9747205'

export default function NewsletterForm({ className = '' }) {
  const submitting = useRef(false)

  function handleSubmit(event) {
    if (submitting.current) return
    submitting.current = true

    const form = event.currentTarget

    // No analytics consent: let the native post go through untouched.
    if (!readConsent()?.analytics) return

    event.preventDefault()

    let submitted = false
    const submitNow = () => {
      if (submitted) return
      submitted = true
      form.submit()
    }

    trackEvent('generate_lead', {
      method: 'newsletter',
      form_id: KIT_FORM_ID,
      event_callback: submitNow,
    })

    // If gtag.js is blocked or the callback never fires, do not strand the user.
    setTimeout(submitNow, 800)
  }

  return (
    <form
      action={KIT_FORM_ACTION}
      method="post"
      onSubmit={handleSubmit}
      className={`flex flex-col sm:flex-row gap-3 w-full ${className}`}
    >
      <input
        type="email"
        name="email_address"
        required
        aria-label="Email Address"
        placeholder="Email Address"
        className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-teal-bio transition-colors"
      />
      <button
        type="submit"
        className="px-6 py-3 bg-teal-bio text-ocean-black font-semibold rounded-lg hover:bg-teal-glow transition-colors font-display whitespace-nowrap"
      >
        Subscribe
      </button>
    </form>
  )
}
