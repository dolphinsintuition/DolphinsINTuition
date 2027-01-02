'use client'

import { Suspense, useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { CONSENT_CHANGED_EVENT, readConsent } from '../lib/consent'
import {
  grantMetaPixelConsent,
  revokeMetaPixelConsent,
  trackMetaEvent,
} from '../lib/metaPixel'

function MetaPixelTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = searchParams.toString()
  const lastPageView = useRef(null)

  useEffect(() => {
    function sendPageView() {
      const url = window.location.href
      if (lastPageView.current === url) return
      if (trackMetaEvent('PageView')) lastPageView.current = url
    }

    function applyConsent(granted) {
      if (granted) {
        if (grantMetaPixelConsent()) sendPageView()
        return
      }
      lastPageView.current = null
      revokeMetaPixelConsent()
    }

    applyConsent(readConsent()?.analytics === true)

    function onChange(event) {
      applyConsent(Boolean(event.detail && event.detail.analytics === true))
    }
    window.addEventListener(CONSENT_CHANGED_EVENT, onChange)
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, onChange)
  }, [pathname, query])

  return null
}

/**
 * Consent-gated Meta Pixel with manual PageView tracking for the App Router.
 * The Suspense boundary is required by useSearchParams during static export.
 */
export default function MetaPixel() {
  return (
    <Suspense fallback={null}>
      <MetaPixelTracker />
    </Suspense>
  )
}
