'use client'

import { useEffect, useRef, useState } from 'react'
import {
  CONSENT_CHANGED_EVENT,
  CONSENT_OPEN_EVENT,
  readConsent,
  trackEvent,
  updateConsent,
  writeConsent,
} from '../lib/consent'

/**
 * Non-modal consent banner (GA4 Consent Mode v2).
 *
 * - Nothing is rendered server-side, so there is no hydration mismatch.
 * - The GA4 defaults are set inline in the root layout <head>; this component
 *   only records the visitor's choice and updates the tag.
 * - Accepting from "no choice yet" also sends the page_view that GA4 skipped
 *   while consent was denied.
 */
export default function ConsentBanner() {
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const [analytics, setAnalytics] = useState(null)
  const pageViewSent = useRef(false)

  useEffect(() => {
    setMounted(true)

    const stored = readConsent()
    let timer

    if (stored) {
      setAnalytics(stored.analytics)
      // Returning visitors: re-assert the stored decision so GA4 receives a
      // consent "update" on every load. The inline script in the root layout
      // only sends "default", and GA4's Consent Settings page ignores defaults —
      // so without this every returning visitor reads as "signals inactive".
      // Safe before gtag.js loads: pushGtag queues onto dataLayer.
      updateConsent(stored.analytics)
    } else {
      timer = setTimeout(() => setOpen(true), 900)
    }

    const handleOpen = () => {
      const current = readConsent()
      setAnalytics(current ? current.analytics : null)
      setOpen(true)
    }
    const handleChanged = (event) => setAnalytics(event.detail.analytics)

    window.addEventListener(CONSENT_OPEN_EVENT, handleOpen)
    window.addEventListener(CONSENT_CHANGED_EVENT, handleChanged)

    return () => {
      clearTimeout(timer)
      window.removeEventListener(CONSENT_OPEN_EVENT, handleOpen)
      window.removeEventListener(CONSENT_CHANGED_EVENT, handleChanged)
    }
  }, [])

  function decide(granted) {
    writeConsent(granted)
    updateConsent(granted)

    if (granted && !pageViewSent.current) {
      pageViewSent.current = true
      trackEvent('page_view', {
        page_location: window.location.href,
        page_title: document.title,
      })
    }

    setAnalytics(granted)
    setOpen(false)
  }

  if (!mounted || !open) return null

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie and analytics choices"
      className="fixed z-[70] inset-x-4 bottom-4 md:inset-x-auto md:right-6 md:bottom-6 md:w-[26rem] rounded-2xl border border-teal-bio/25 bg-[#0b1622]/95 backdrop-blur-md p-5 shadow-2xl text-sm text-white/70"
    >
      <p className="font-display text-white text-base mb-2">Analytics and ad measurement</p>
      <p className="leading-relaxed mb-4">
        We use Google Analytics and Microsoft Clarity to understand which pages are useful
        and where readers get stuck, and Meta Pixel to measure and target Facebook and
        Instagram ads. They set cookies only if you accept. Clarity and Meta Pixel load
        only if you accept; rejecting is free and does not limit the site.{' '}
        <a href="/cookies/" className="text-teal-bio underline underline-offset-2">
          Cookie policy
        </a>
        .
      </p>
      <p className="text-xs text-white/40 mb-4">
        Current choice:{' '}
        {analytics === null ? 'not set' : analytics ? 'analytics accepted' : 'analytics rejected'}
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => decide(true)}
          className="px-4 py-2 rounded-full bg-teal-bio text-ocean-black font-semibold hover:bg-teal-glow transition-colors"
        >
          Accept analytics
        </button>
        <button
          type="button"
          onClick={() => decide(false)}
          className="px-4 py-2 rounded-full border border-white/20 text-white/70 hover:border-white/40 hover:text-white transition-colors"
        >
          Reject non-essential
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="px-2 py-2 text-white/40 hover:text-white/70 transition-colors"
        >
          Dismiss
        </button>
      </div>
      <p className="text-[11px] leading-relaxed text-white/30 mt-3">
        Dismissing leaves analytics off until you choose. Change this any time from
        “Cookie settings” in the footer.
      </p>
    </div>
  )
}
