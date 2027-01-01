'use client'

import { useEffect } from 'react'
import { readConsent, trackEvent } from '../lib/consent'
import { channelForHref } from '../lib/channelLinks.mjs'

// DIC-14235: one GA4 event for a click out to one of our own channels.
// A document-level listener covers the footer on every page, the videos page
// and any future owned-channel link without touching each anchor. It fires
// only after analytics consent and uses the channel parameter registered in
// GA4 as the event-scoped custom dimension "Channel".
export default function ChannelClickTracker() {
  useEffect(() => {
    function onClick(event) {
      if (!readConsent()?.analytics) return
      const target = event.target
      const anchor = target && typeof target.closest === 'function' ? target.closest('a[href]') : null
      if (!anchor) return

      const channel = channelForHref(anchor.getAttribute('href'), window.location.origin)
      if (!channel) return

      trackEvent('channel_click', {
        channel,
        link_url: anchor.href,
      })
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return null
}
