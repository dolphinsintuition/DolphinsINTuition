import CookieSettingsLink from '../../components/CookieSettingsLink'

export const metadata = {
  title: 'Cookies',
  description:
    'The cookies dolphinsintuition.com sets, what each one does, and how to accept or reject analytics.',
  alternates: { canonical: 'https://dolphinsintuition.com/cookies/' },
}

const rows = [
  {
    name: 'di_consent_v1',
    type: 'Local storage (not a cookie)',
    purpose: 'Remembers your analytics choice so the banner does not reappear.',
    duration: 'Until you clear site data',
    consent: 'Essential',
  },
  {
    name: '_ga',
    type: 'First-party cookie',
    purpose: 'Google Analytics: distinguishes one browser from another. Set only after you accept analytics.',
    duration: 'Up to 2 years (some browsers cap it at 400 days)',
    consent: 'Analytics',
  },
  {
    name: '_ga_MNB4PKHG79',
    type: 'First-party cookie',
    purpose: 'Google Analytics: keeps session state for this property. Set only after you accept analytics.',
    duration: 'Up to 2 years (some browsers cap it at 400 days)',
    consent: 'Analytics',
  },
  {
    name: '_gcl_au',
    type: 'First-party cookie',
    purpose:
      'Google Ads/Google signals attribution. Normally suppressed, because we keep ad storage denied even when analytics is accepted.',
    duration: '90 days',
    consent: 'Advertising (off by default)',
  },
  {
    name: '_clck',
    type: 'First-party cookie',
    purpose: 'Microsoft Clarity: keeps the Clarity user ID and preferences for this site. Set only after you accept analytics.',
    duration: '1 year',
    consent: 'Analytics',
  },
  {
    name: '_clsk',
    type: 'First-party cookie',
    purpose: 'Microsoft Clarity: joins page views into one session recording. Set only after you accept analytics.',
    duration: '1 day',
    consent: 'Analytics',
  },
  {
    name: '_fbp',
    type: 'First-party cookie',
    purpose: 'Meta Pixel: browser identifier used for measuring and targeting Facebook and Instagram ads. Set only after you accept analytics.',
    duration: 'Up to 90 days',
    consent: 'Analytics (also used for ads)',
  },
  {
    name: '_fbc',
    type: 'First-party cookie',
    purpose: 'Meta Pixel: keeps the Facebook click ID when you arrive from a Facebook ad, for attribution and ad targeting. Set only after you accept analytics.',
    duration: 'Up to 90 days',
    consent: 'Analytics (also used for ads)',
  },
]

export default function CookiesPage() {
  return (
    <main className="bg-ocean-black text-white">
      <div className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Cookies
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          Cookies and analytics
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          This site sets nothing on your device until you choose. The one exception is the
          record of that choice itself, which is stored locally in your browser. Cloudflare
          Web Analytics counts page views without cookies and without storing anything on
          your device.
        </p>

        <div className="mb-10">
          <CookieSettingsLink className="inline-block px-6 py-2.5 rounded-full border border-teal-bio/50 text-teal-bio font-display text-sm tracking-wide hover:bg-teal-bio/10 transition-colors" />
          <p className="text-white/35 text-xs mt-3">
            Reopens the banner so you can accept, reject, or change your mind.
          </p>
        </div>

        <h2 className="font-display text-xl font-semibold text-white mb-4">What can be set</h2>
        <div className="overflow-x-auto mb-12">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="text-white/40 uppercase text-[11px] tracking-widest">
                <th className="py-3 pr-4 font-medium">Name</th>
                <th className="py-3 pr-4 font-medium">Type</th>
                <th className="py-3 pr-4 font-medium">Purpose</th>
                <th className="py-3 pr-4 font-medium">Lasts</th>
                <th className="py-3 font-medium">Needs consent</th>
              </tr>
            </thead>
            <tbody className="text-white/55 align-top">
              {rows.map((row) => (
                <tr key={row.name} className="border-t border-white/10">
                  <td className="py-4 pr-4 font-mono text-[12px] text-white/75 whitespace-nowrap">
                    {row.name}
                  </td>
                  <td className="py-4 pr-4">{row.type}</td>
                  <td className="py-4 pr-4 leading-relaxed">{row.purpose}</td>
                  <td className="py-4 pr-4 whitespace-nowrap">{row.duration}</td>
                  <td className="py-4">{row.consent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-white/40 text-xs leading-relaxed mb-12">
          Microsoft Clarity runs in Consent Mode: accepting analytics grants analytics storage
          and denies advertising storage. In a clean-browser test on 2 January 2027 that set
          _clck and _clsk (first-party) and no Microsoft cookies on clarity.ms or bing.com.
          Meta Pixel loads only after you accept analytics, then sends page-view and signup
          events to Meta (Facebook) for measuring and targeting Facebook and Instagram ads;
          Meta may also read or set cookies on its own domains. Before consent, no Meta Pixel
          script is loaded and no request is sent to connect.facebook.net or facebook.com.
        </p>

        <section className="mb-10 space-y-4 text-white/55 leading-relaxed text-[15px]">
          <h2 className="font-display text-xl font-semibold text-white mb-4">
            What happens when you reject
          </h2>
          <p>
            Google Analytics loads in cookieless mode, as it also does before you have made a
            choice. No cookies are written and no
            identifier is kept, but a page-view ping still reaches Google with a coarse,
            non-persistent signal. We keep it that way so aggregate traffic numbers remain
            roughly comparable; it is not used to follow you across sites.
          </p>
          <p>
            Microsoft Clarity and Meta Pixel are not loaded at all unless you accept analytics:
            no script, no request to Microsoft or Meta, no cookies. Cloudflare Web Analytics
            runs on every visit, including when you reject, because it is cookieless — it
            counts page views in aggregate and stores nothing on your device.
          </p>
          <p>
            Withdrawing consent deletes the Google Analytics, Microsoft Clarity and Meta Pixel
            cookies set on this site and stops all three tools recording. Clarity runs in
            Consent Mode with advertising storage denied, so accepting analytics sets no cookies
            on Microsoft&apos;s own domains (clarity.ms, bing.com) — verified in a clean-browser
            test on 2 January 2027. Meta Pixel is told to revoke consent and sends no further
            events.
          </p>
        </section>

        <section className="mb-10 space-y-4 text-white/55 leading-relaxed text-[15px]">
          <h2 className="font-display text-xl font-semibold text-white mb-4">
            Third-party cookies
          </h2>
          <p>
            Submitting the newsletter form keeps you on this site, and the form sets no cookies.
            Before you accept analytics, nothing on dolphinsintuition.com loads an advertising
            or social-media pixel. If you accept, Meta Pixel sends event data to Meta (Facebook)
            and Meta may set or read cookies on its own domains, including facebook.com. Those
            cookies are controlled by Meta and your Facebook settings, not by this site.
          </p>
        </section>

        <section className="mb-10 space-y-4 text-white/55 leading-relaxed text-[15px]">
          <h2 className="font-display text-xl font-semibold text-white mb-4">
            Browser controls
          </h2>
          <p>
            Every browser lets you block or delete cookies, and most offer a
            private/incognito mode that discards them when you close the window. Blocking
            the analytics cookies does not affect any part of the site.
          </p>
        </section>

        <p className="text-white/35 text-sm leading-relaxed">
          See also the{' '}
          <a className="link" href="/privacy/">
            privacy policy
          </a>
          . Last updated 2 January 2027.
        </p>
      </div>
    </main>
  )
}
