// ─── Consent state (GA4 Consent Mode v2) ──────────────────────────────────────
//
// One storage key, one record: { analytics: boolean, ts: ISO string, version: 1 }.
// The default is written inline in the root layout <head> so it runs before
// gtag.js does; everything here is for the banner and for later changes.

export const CONSENT_STORAGE_KEY = 'di_consent_v1'
export const CONSENT_OPEN_EVENT = 'di:open-consent'
export const CONSENT_CHANGED_EVENT = 'di:consent-changed'
export const CONSENT_VERSION = 1

/** Current stored decision, or null if the visitor has not chosen yet. */
export function readConsent() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed.analytics !== 'boolean') return null
    return parsed
  } catch {
    return null
  }
}

/** Persist a decision and notify listeners in this tab. */
export function writeConsent(analytics) {
  const record = {
    analytics: Boolean(analytics),
    ts: new Date().toISOString(),
    version: CONSENT_VERSION,
  }
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record))
  } catch {
    // Private mode / storage disabled: the choice still applies for this page.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: record }))
  return record
}

function consentMap(granted) {
  // Advertising storage deliberately stays denied: this project does not run
  // ads or remarketing, so accepting analytics must not enable ad signals.
  return {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: granted ? 'granted' : 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
  }
}

/** Push a command to dataLayer, creating gtag() if gtag.js has not defined it. */
export function pushGtag(...args) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }
  }
  window.gtag(...args)
}

/** Apply a decision to GA4 (and clear GA cookies when consent is withdrawn). */
export function updateConsent(granted) {
  pushGtag('consent', 'update', consentMap(granted))
  if (!granted) clearAnalyticsCookies()
}

/** Send a GA4 event. Safe to call when gtag.js is still loading or blocked. */
export function trackEvent(name, params = {}) {
  pushGtag('event', name, params)
}

/** Re-open the banner from anywhere on the site. */
export function openConsentSettings() {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT))
}

/** Remove analytics/advertising cookies that may have been set before consent was withdrawn. */
export function clearAnalyticsCookies() {
  if (typeof document === 'undefined') return
  const prefixes = ['_ga', '_gid', '_gcl', '_fbp', '_fbc']
  const host = window.location.hostname
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]

  document.cookie.split(';').forEach((entry) => {
    const name = entry.split('=')[0].trim()
    if (!prefixes.some((prefix) => name === prefix || name.startsWith(`${prefix}_`))) return
    domains.forEach((domain) => {
      const domainPart = domain ? `; domain=${domain}` : ''
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainPart}`
    })
  })
}
