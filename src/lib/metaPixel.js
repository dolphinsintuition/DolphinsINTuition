import { readConsent } from './consent'

// The public Pixel ID is read from one place: NEXT_PUBLIC_META_PIXEL_ID in
// .env.production. With no ID configured, every function here is a no-op.
export const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || '').trim()

const META_PIXEL_SCRIPT_URL = 'https://connect.facebook.net/en_US/fbevents.js'

function hasPixelId() {
  return /^\d+$/.test(META_PIXEL_ID)
}

/**
 * Load and initialise Meta Pixel after analytics consent has been granted.
 *
 * Nothing is injected and window.fbq is not created until this runs, so a
 * visitor who has not accepted makes no request to Meta's domains.
 */
export function grantMetaPixelConsent() {
  if (typeof window === 'undefined' || !hasPixelId()) return false

  if (window.__diMetaPixelLoaded && typeof window.fbq === 'function') {
    window.fbq('consent', 'grant')
    return true
  }

  ;(function (f, b, e, v, n, t, s) {
    if (f.fbq) return
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
    }
    if (!f._fbq) f._fbq = n
    n.push = n
    n.loaded = true
    n.version = '2.0'
    n.queue = []
    t = b.createElement(e)
    t.async = true
    t.src = v
    s = b.getElementsByTagName(e)[0]
    s.parentNode.insertBefore(t, s)
  })(window, document, 'script', META_PIXEL_SCRIPT_URL)

  // fbevents.js normally watches history changes and sends its own PageView.
  // Our route tracker owns PageView so every navigation is counted once.
  window.fbq.disablePushState = true
  window.fbq.allowDuplicatePageViews = true
  window.fbq('consent', 'grant')
  window.fbq('init', META_PIXEL_ID)
  window.__diMetaPixelLoaded = true
  return true
}

/** Stop a loaded Pixel from sending events after consent is withdrawn. */
export function revokeMetaPixelConsent() {
  if (typeof window === 'undefined' || !window.__diMetaPixelLoaded || typeof window.fbq !== 'function') {
    return false
  }
  window.fbq('consent', 'revoke')
  return true
}

/** Track a standard Meta event only when analytics consent is present. */
export function trackMetaEvent(name, params) {
  if (typeof window === 'undefined' || !hasPixelId()) return false
  if (!window.__diMetaPixelLoaded || typeof window.fbq !== 'function') return false
  if (readConsent()?.analytics !== true) return false

  if (params === undefined) window.fbq('track', name)
  else window.fbq('track', name, params)
  return true
}
