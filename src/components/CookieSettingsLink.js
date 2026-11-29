'use client'

import { openConsentSettings } from '../lib/consent'

/** Small link-styled button that re-opens the consent banner. */
export default function CookieSettingsLink({ className = '' }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Cookie settings
    </button>
  )
}
