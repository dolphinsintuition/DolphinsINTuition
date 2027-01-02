# Dolphins Intuition

We test AI on dolphin audio and publish what breaks.

- Site: https://dolphinsintuition.com
- The lab (evaluations, benchmark designs): https://dolphinsintuition.com/lab
- Corrections: https://dolphinsintuition.com/lab/corrections

## What is here

- `src/app/` — the Next.js 15 site, exported statically (`output: 'export'`).
- `functions/api/transcribe.js` — the Cloudflare Pages Function behind `POST /api/transcribe`.
  Raw audio body (`audio/*`), 25 MB cap, Whisper large-v3 via Hugging Face Inference.
  Needs `HF_TOKEN` as a Pages secret (Production and Preview). Never prefix it with `NEXT_PUBLIC_`.
- `src/models/data/` — the Watkins classification pipeline (`preprocessing.py`, `watkins_pipeline.py`).
- `scripts/verify-export.js` — asserts the static export is complete before anything is deployed.

## Run locally

```bash
npm ci
npm run build
npx wrangler pages dev out --binding HF_TOKEN=...
```

`npm run dev` serves the site, but not the Pages Function — `/api/transcribe` only exists
under `wrangler pages dev` (or in production).

## Deploy

Push to `main` → GitHub Actions → Cloudflare Pages. Both workflows must pass:
`Verify export` and `Deploy to Cloudflare Pages`.

## How the site is measured

Google Analytics 4 with Consent Mode v2: analytics storage is denied until the visitor
accepts the banner. The tag is not loaded on `*.pages.dev` hostnames.

Meta Pixel is configured once as `NEXT_PUBLIC_META_PIXEL_ID` in `.env.production`. It uses the
same analytics consent gate as Google Analytics and Microsoft Clarity: its script is loaded only
after consent, PageView fires on every page and client-side route change, and Lead fires when
the live newsletter Subscribe control is clicked. Before consent, no request is made to
`connect.facebook.net` or `facebook.com`.

## More

- Evaluations: https://dolphinsintuition.com/lab
- Whisper on dolphin audio: https://dolphinsintuition.com/lab/whisper
- Reproducibility: https://dolphinsintuition.com/lab/reproducibility
