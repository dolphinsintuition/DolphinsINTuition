'use client'

import { useEffect } from 'react'
import { CONSENT_CHANGED_EVENT, readConsent } from '../lib/consent'

// Microsoft Clarity project id. This is a public identifier, not a secret.
// Set NEXT_PUBLIC_CLARITY_PROJECT_ID to override it, or to "off" to disable
// Clarity without touching the code.
const CLARITY_ID =
  process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID === 'off'
    ? ''
    : process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || '102ecf1x8m1'

// The Pages alias and local development must never report into the project.
function isExcludedHost() {
  const host = window.location.hostname
  return (
    !host ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === 'pages.dev' ||
    host.endsWith('.pages.dev')
  )
}

function loadClarity(id) {
  if (window.__diClarityLoaded) return
  window.__diClarityLoaded = true
  // The standard Clarity loader, which also queues calls made before the
  // script arrives (window.clarity.q).
  ;(function (c, l, a, r, i, t, y) {
    c[a] =
      c[a] ||
      function () {
        ;(c[a].q = c[a].q || []).push(arguments)
      }
    t = l.createElement(r)
    t.async = 1
    t.src = 'https://www.clarity.ms/tag/' + i
    y = l.getElementsByTagName(r)[0]
    if (y && y.parentNode) y.parentNode.insertBefore(t, y)
  })(window, document, 'clarity', 'script', id)
}

function applyClarityConsent(granted) {
  if (typeof window === 'undefined') return

  if (granted) {
    if (!window.__diClarityLoaded) loadClarity(CLARITY_ID)
    if (typeof window.clarity === 'function') {
      // Consent API v2. Clarity never gets advertising storage: this project
      // does not run ads or remarketing.
      window.clarity('consentv2', {
        ad_Storage: 'denied',
        analytics_Storage: 'granted',
      })
    }
    return
  }

  // Denied, or consent withdrawn after Clarity was loaded: end the session,
  // clear Clarity's cookies and stop recording until consent is given again.
  if (window.__diClarityLoaded && typeof window.clarity === 'function') {
    window.clarity('consent', false)
  }
}

/**
 * Microsoft Clarity, gated on the visitor's analytics choice.
 *
 * Stricter than GA4 Consent Mode: the Clarity script is not even fetched until
 * the visitor has accepted analytics. On rejection or withdrawal nothing is
 * sent to Microsoft, and a loaded Clarity is told to clear its cookies.
 */
export default function ClarityAnalytics() {
  useEffect(() => {
    if (!CLARITY_ID || isExcludedHost()) return

    const stored = readConsent()
    applyClarityConsent(Boolean(stored && stored.analytics === true))

    const onChange = (event) => {
      applyClarityConsent(Boolean(event.detail && event.detail.analytics === true))
    }
    window.addEventListener(CONSENT_CHANGED_EVENT, onChange)
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, onChange)
  }, [])

  return null
}
