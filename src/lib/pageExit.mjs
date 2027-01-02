// DIC-14239: one exit signal per document, only with analytics consent and only when
// the page is actually being left (not parked in the back/forward cache).
export function shouldTrackPageExit({ analyticsConsent, persisted = false, alreadySent = false } = {}) {
  return analyticsConsent === true && persisted !== true && alreadySent !== true
}
