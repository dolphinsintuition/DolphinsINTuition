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
    name: 'CLID',
    type: 'Third-party cookie (clarity.ms)',
    purpose: 'Microsoft Clarity: identifies a first-time Clarity visitor across sites that use Clarity. Set only after you accept analytics.',
    duration: '1 year',
    consent: 'Analytics',
  },
  {
    name: 'MUID',
    type: 'Third-party cookie (bing.com, clarity.ms)',
    purpose: 'Microsoft: identifies unique web browsers visiting Microsoft sites. Microsoft says it is used for advertising, site analytics and other operational purposes. Set only after you accept analytics.',
    duration: '13 months',
    consent: 'Analytics',
  },
  {
    name: 'MR',
    type: 'Third-party cookie (bing.com, clarity.ms)',
    purpose: 'Microsoft: indicates whether to refresh MUID. Set only after you accept analytics.',
    duration: '7 days',
    consent: 'Analytics',
  },
  {
    name: 'SM',
    type: 'Third-party cookie (clarity.ms)',
    purpose: 'Microsoft: synchronises MUID across Microsoft domains. Set only after you accept analytics.',
    duration: 'Until you close the browser',
    consent: 'Analytics',
  },
  {
    name: 'ANONCHK',
    type: 'Third-party cookie (clarity.ms)',
    purpose: 'Microsoft: indicates whether MUID is passed to an advertising cookie. Microsoft says Clarity does not use that cookie. Set only after you accept analytics.',
    duration: 'Less than a day',
    consent: 'Analytics',
  },
  {
    name: 'SRM_B',
    type: 'Third-party cookie (bing.com)',
    purpose: 'Set by bing.com while Clarity loads. Microsoft’s Clarity cookie list does not describe it. Set only after you accept analytics.',
    duration: '13 months',
    consent: 'Analytics',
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
            Microsoft Clarity is not loaded at all unless you accept analytics: no script, no
            request to Microsoft, no cookies. Cloudflare Web Analytics runs on every visit,
            including when you reject, because it is cookieless — it counts page views in
            aggregate and stores nothing on your device.
          </p>
          <p>
            Withdrawing consent deletes the Google Analytics and Microsoft Clarity cookies stored
            under this site&apos;s own name and stops both tools recording. It cannot delete the
            cookies Microsoft set on clarity.ms and bing.com: those stay until they expire or you
            clear them in your browser.
          </p>
        </section>

        <section className="mb-10 space-y-4 text-white/55 leading-relaxed text-[15px]">
          <h2 className="font-display text-xl font-semibold text-white mb-4">
            Third-party cookies
          </h2>
          <p>
            Submitting the newsletter form keeps you on this site, and the form sets no
            cookies. If you accept analytics, Microsoft Clarity also leads to cookies on Microsoft&apos;s
            own domains (clarity.ms and bing.com), listed above. Nothing on dolphinsintuition.com
            sets social-media cookies.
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
