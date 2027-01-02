import './globals.css'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ConsentBanner from '../components/ConsentBanner'
import ChannelClickTracker from '../components/ChannelClickTracker'
import PageExitTracker from '../components/PageExitTracker'
import ClarityAnalytics from '../components/ClarityAnalytics'
import MetaPixel from '../components/MetaPixel'
import Script from 'next/script'
import { CONSENT_STORAGE_KEY } from '../lib/consent'

// ─── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata = {
  metadataBase: new URL('https://dolphinsintuition.com'),
  title: {
    default: 'Dolphins Intuition — AI-Powered Dolphin Communication Research',
    template: '%s | Dolphins Intuition',
  },
  description:
    'We track the science of dolphin communication, from signature whistles to AI models like DolphinGemma. Interaction, not translation.',
  keywords: [
    'dolphin communication',
    'dolphin AI',
    'cetacean research',
    'DolphinGemma',
    'interspecies communication',
    'dolphin vocalizations',
    'bioacoustics',
    'marine biology AI',
  ],
  authors: [{ name: 'Dolphins Intuition', url: 'https://dolphinsintuition.com' }],
  creator: 'Dolphins Intuition',
  publisher: 'Dolphins Intuition',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Dolphins Intuition — Listening at the Edge of Language',
    description:
      'Following the science of dolphin communication, including new AI models. Interaction, not translation.',
    url: 'https://dolphinsintuition.com',
    siteName: 'Dolphins Intuition',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Dolphins Intuition — AI Dolphin Communication Research',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dolphins Intuition — Listening at the Edge of Language',
    description: 'AI-powered cetacean communication research.',
    images: ['/og-image.png'],
  },
  // No site-wide canonical: it applied every page's canonical to the homepage,
  // which told Google that /about, /blog and every post were duplicates of "/".
  // The www and legacy-host redirects now enforce a single host.
}

// ─── GA4 Measurement ID ────────────────────────────────────────────────────────
const GA_ID = process.env.NEXT_PUBLIC_GA_ID === 'off'
  ? ''
  : (process.env.NEXT_PUBLIC_GA_ID || 'G-MNB4PKHG79')

// ─── Microsoft Clarity project id (public; see ClarityAnalytics.js) ─────────
const CLARITY_ID =
  process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID === 'off'
    ? ''
    : process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || '102ecf1x8m1'

// ─── Umami Analytics (Privacy-Friendly) ────────────────────────────────────────
const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || ''
const UMAMI_SCRIPT_URL = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || 'https://analytics.umami.is/script.js'

// ─── JSON-LD Structured Data ──────────────────────────────────────────────────
const jsonLdOrganization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Dolphins Intuition',
  url: 'https://dolphinsintuition.com',
  logo: 'https://dolphinsintuition.com/brand/logo-substack-square.png',
  description:
    'An independent project tracking cetacean communication research, including AI models like DolphinGemma.',
  foundingDate: '2025',
  founder: {
    '@type': 'Person',
    name: 'Chris Ransford',
  },
  sameAs: [
    'https://dolphinsintuition.substack.com/',
    'https://x.com/DolphinsIntuition',
    'https://linkedin.com/company/dolphins-intuition',
    'https://www.youtube.com/@DolphinsIntuition',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    url: 'https://dolphinsintuition.com/contact',
    contactType: 'Customer Service',
  },
}

const jsonLdResearchProject = {
  '@context': 'https://schema.org',
  '@type': 'ResearchProject',
  name: 'Dolphins Intuition',
  description:
    'Open-source research into cetacean communication using AI models, bioacoustics analysis, and peer-reviewed science.',
  url: 'https://dolphinsintuition.com/research',
  sponsor: {
    '@type': 'Organization',
    name: 'Dolphins Intuition',
  },
  keywords: ['dolphin communication', 'AI', 'cetacean research', 'DolphinGemma', 'bioacoustics'],
  isAccessibleForFree: true,
  license: 'https://creativecommons.org/licenses/by-sa/4.0/',
}

const jsonLdBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://dolphinsintuition.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Research',
      item: 'https://dolphinsintuition.com/research',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'About',
      item: 'https://dolphinsintuition.com/about',
    },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* ── Consent Mode v2 defaults ──
            Must run before gtag.js. Analytics starts denied unless this visitor
            has already accepted; ad storage is always denied. */}
        <script
          id="consent-defaults"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              (function () {
                var granted = false;
                try {
                  var stored = JSON.parse(window.localStorage.getItem('${CONSENT_STORAGE_KEY}') || 'null');
                  granted = !!(stored && stored.analytics === true);
                } catch (e) {}
                gtag('consent', 'default', {
                  ad_storage: 'denied',
                  ad_user_data: 'denied',
                  ad_personalization: 'denied',
                  analytics_storage: granted ? 'granted' : 'denied',
                  functionality_storage: 'granted',
                  security_storage: 'granted',
                  wait_for_update: 500
                });
                window.__diConsentGranted = granted;
              })();
              gtag('js', new Date());
            `,
          }}
        />

        {/* ── Google Analytics 4 ── */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                // The production alias (*.pages.dev) and preview deployments share
                // this build. They must never report into the property.
                var gaHost = location.hostname;
                var gaIsPagesDev = gaHost === 'pages.dev' || gaHost.endsWith('.pages.dev');
                if (!gaIsPagesDev) {
                  gtag('config', '${GA_ID}', {
                    allow_google_signals: false,
                    allow_ad_personalization_signals: false,
                  });
                }
              `}
            </Script>
          </>
        )}

        {/* ── Umami Analytics (Privacy-Friendly, No Cookies) ── */}
        {UMAMI_WEBSITE_ID && (
          <Script
            src={UMAMI_SCRIPT_URL}
            data-website-id={UMAMI_WEBSITE_ID}
            strategy="afterInteractive"
            async
            defer
          />
        )}

        {/* ── JSON-LD Structured Data ──
            Plain <script> so it is present in the server-rendered HTML.
            next/script injects after hydration, which crawlers may never see. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdResearchProject) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
        />

        {/* ── Preconnect for performance ── */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        {CLARITY_ID && <link rel="preconnect" href="https://www.clarity.ms" />}
        {UMAMI_WEBSITE_ID && (
          <link rel="preconnect" href="https://analytics.umami.is" />
        )}

        {/* ── Sitemap & RSS ── */}
        <link rel="sitemap" href="https://dolphinsintuition.com/sitemap.xml" />
      </head>
      <body className="bg-ocean-black min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <ConsentBanner />
        <ClarityAnalytics />
        <MetaPixel />
        <ChannelClickTracker />
        <PageExitTracker />
      </body>
    </html>
  )
}
