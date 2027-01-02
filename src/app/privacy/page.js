import CookieSettingsLink from '../../components/CookieSettingsLink'

export const metadata = {
  title: 'Privacy',
  description:
    'What Dolphins Intuition collects, why, and the choices you have — analytics, newsletter and demo audio.',
  alternates: { canonical: 'https://dolphinsintuition.com/privacy/' },
}

export default function PrivacyPage() {
  return (
    <main className="bg-ocean-black text-white">
      <div className="legal max-w-3xl mx-auto px-6 py-24">
        <p className="text-teal-bio text-sm font-medium tracking-[0.2em] uppercase mb-4">
          Privacy
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
          Privacy policy
        </h1>
        <p className="text-white/50 leading-relaxed mb-10">
          This page explains what this website collects, why, and how to change your mind.
          It is written to be read, not to hide behind. Last updated 2 January 2027.
        </p>

        <Section title="Who is responsible">
          <p>
            Dolphins Intuition (the project behind dolphinsintuition.com) is the controller
            for the data described here. Write to{' '}
            <a className="link" href="mailto:info@dolphinsintuition.com">
              info@dolphinsintuition.com
            </a>{' '}
            for any privacy question or request.
          </p>
        </Section>

        <Section title="What we collect">
          <h3 className="subhead">Analytics and advertising measurement — only with your consent</h3>
          <p>
            If you accept analytics, three tools run. Google Analytics 4 records page views
            and basic interaction data: the page you visited, the address of the page that
            referred you, an approximate location derived from your IP address, and general
            device and browser information. Microsoft Clarity records how pages are used —
            the pages you view, clicks and taps, scrolling and mouse movement, approximate
            location and device and browser details — and produces heatmaps and session
            replays. Meta Pixel records page views and clicks on newsletter signup or subscribe
            controls and sends those events to Meta (Facebook); it may set first-party cookies
            such as _fbp and _fbc. We use Meta Pixel for measuring and targeting Facebook and
            Instagram ads. Clarity runs in Consent Mode: accepting analytics grants analytics
            storage and denies advertising storage, so no Microsoft cookies are set on
            Microsoft&apos;s own domains (verified 2 January 2027). They use the cookies
            listed on the{' '}
            <a className="link" href="/cookies/">
              cookie page
            </a>
            . Google Analytics and Clarity help us see which parts of the site are read and
            where readers get stuck; we do not use them to build individual profiles.
          </p>
          <p>
            Until you choose, and if you reject analytics, the Google Analytics tag still loads in cookieless
            mode: Google Analytics receives a page-view ping with no cookies and no
            persistent identifier. Microsoft Clarity and Meta Pixel are not loaded at all:
            no script is requested from Microsoft or Meta and no cookies from them are stored.
            Meta Pixel loads and sends events only after you accept analytics. You can withdraw
            a previous acceptance at any time — use <CookieSettingsLink className="link" /> in
            the footer, or clear the site data in your browser.
          </p>
          <p>
            Separately, Cloudflare Web Analytics runs on every visit without cookies or any
            storage on your device. It counts page views and referrers in aggregate so we
            can see that the site is being read; it does not identify you.
          </p>

          <h3 className="subhead">The newsletter — what you type</h3>
          <p>
            The signup form sends your email address to our website, which stores it in our
            database, hosted by Supabase. No confirmation email is sent. We use the address
            only to send the newsletter, and we do not sell or rent the list. To be removed,
            email us.
          </p>

          <h3 className="subhead">The demo — audio you upload</h3>
          <p>
            When you upload an audio file to the demo, the file is sent to Hugging Face&apos;s
            inference API to be transcribed by an open speech model. The file is used for
            that request and is not stored by us. Do not upload recordings you do not have
            the right to share, or anything private that happens to contain speech.
          </p>

          <h3 className="subhead">Fonts and video thumbnails</h3>
          <p>
            Pages load their fonts from Google Fonts and Fontshare, and the Videos page loads
            thumbnail images from YouTube. Your browser requests these files directly from those
            services, so they receive your IP address and standard request data. This happens
            whether or not you accept analytics.
          </p>

          <h3 className="subhead">Server logs</h3>
          <p>
            The site is hosted on Cloudflare Pages. Like any host, Cloudflare processes
            standard request data (IP address, user agent, requested URL, timestamps) to
            serve the site and defend it against abuse. We do not combine those logs with
            analytics data.
          </p>

          <h3 className="subhead">Contact by email</h3>
          <p>
            The contact page uses email links, not a form. If you write to us, we keep the
            message so we can reply and follow up.
          </p>
        </Section>

        <Section title="Why we are allowed to process it">
          <ul className="list">
            <li>
              <strong className="text-white/80">Consent</strong> — analytics cookies, the Meta
              Pixel (for measuring and targeting Facebook and Instagram ads), and the newsletter.
              You can withdraw consent at any time.
            </li>
            <li>
              <strong className="text-white/80">Your request</strong> — the demo transcription
              runs because you asked for it by uploading a file.
            </li>
            <li>
              <strong className="text-white/80">Legitimate interests</strong> — keeping the
              site online and secure (host logs), and answering email you send us.
            </li>
          </ul>
        </Section>

        <Section title="Who else is involved">
          <p>
            We use a small number of processors: Google (Analytics), Microsoft (Clarity),
            Meta (Meta Pixel), Supabase (newsletter list), Hugging Face (speech transcription),
            and Cloudflare (hosting and cookieless Web Analytics). Each processes data under
            its own terms and only for the purposes above. Some of them are in the United
            States; transfers rely on the UK/EU standard contractual clauses or an equivalent
            safeguard.
          </p>
          <p>
            We do not sell personal data. Website event data is shared with Meta through the
            Meta Pixel only when you accept analytics, for measuring and targeting Facebook
            and Instagram ads.
          </p>
        </Section>

        <Section title="How long we keep it">
          <ul className="list">
            <li>Analytics: GA4 as set in our property, at most 14 months; Clarity recordings and heatmaps follow the retention setting in our Clarity project; Meta Pixel cookies _fbp and _fbc last up to 90 days, and event data follows the retention setting in our Meta business account.</li>
            <li>
              Newsletter: until you ask to be removed, plus a short suppression record so we do not
              email you again by mistake.
            </li>
            <li>Demo uploads: not retained by us after the request completes.</li>
            <li>Email: as long as needed to deal with your enquiry.</li>
          </ul>
        </Section>

        <Section title="Your rights">
          <p>
            You can ask for a copy of your data, have it corrected or deleted, restrict or
            object to processing, or withdraw consent. Email{' '}
            <a className="link" href="mailto:info@dolphinsintuition.com">
              info@dolphinsintuition.com
            </a>{' '}
            and we will respond within 30 days. If you are in the UK you can complain to the
            Information Commissioner&apos;s Office (ico.org.uk); in the EU, to your local
            supervisory authority.
          </p>
        </Section>

        <Section title="Children">
          <p>
            The site is not directed at children under 16, and we do not knowingly collect
            their data. If you believe a child has submitted personal data, contact us and we
            will remove it.
          </p>
        </Section>

        <Section title="Changes">
          <p>
            If this policy changes in a way that matters, we will update the date above and,
            where the change affects consent, ask again.
          </p>
        </Section>
      </div>
    </main>
  )
}

function Section({ title, children }) {
  return (
    <section className="mb-12">
      <h2 className="font-display text-xl font-semibold text-white mb-4">{title}</h2>
      <div className="space-y-4 text-white/55 leading-relaxed text-[15px]">{children}</div>
    </section>
  )
}
