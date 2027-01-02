'use client'

import { useEffect, useRef } from 'react'
import { readConsent, trackEvent } from '../lib/consent'
import { shouldTrackPageExit } from '../lib/pageExit.mjs'

// DIC-14239: GA4 cannot report exit pages from its Data API. Fire one consent-gated
// page_exit event when this document is left; GA4 attaches the standard pagePath of the
// page actually being exited. The Monday report divides these events by sessions that
// viewed the same page to calculate exit rate. Bfcache restores and duplicate pagehide
// events are ignored. No new identifier is collected and no event is sent without
// analytics consent.
export default function PageExitTracker() {
  const sent = useRef(false)

  useEffect(() => {
    function onPageHide(event) {
      if (!shouldTrackPageExit({
        analyticsConsent: readConsent()?.analytics,
        persisted: event.persisted,
        alreadySent: sent.current,
      })) return

      sent.current = true
      trackEvent('page_exit', {
        transport_type: 'beacon',
      })
    }

    window.addEventListener('pagehide', onPageHide)
    return () => window.removeEventListener('pagehide', onPageHide)
  }, [])

  return null
}
