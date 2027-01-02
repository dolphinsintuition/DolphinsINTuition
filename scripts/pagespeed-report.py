#!/usr/bin/env python3
"""Dolphins Intuition — Lighthouse lab scores + CrUX field data via PageSpeed Insights.

One call per URL returns both:
  * LighthouseResult — lab scores (performance, accessibility, best-practices, SEO)
    and lab metrics (LCP, CLS, TBT)
  * loadingExperience / originLoadingExperience — real Chrome users (CrUX). This is
    empty when the URL or origin is below Chrome's traffic threshold, which is the
    normal state for a small site; say "not available", never 0.

Quota: the anonymous PSI quota is shared and runs out. This script uses the project's
own Google Cloud project (dolphins-intuition-web, 339486613553) through the owner's
gcloud Application Default Credentials. No API key is stored in the repo.

Usage:
    python3 scripts/pagespeed-report.py            # markdown to stdout
    python3 scripts/pagespeed-report.py --json     # JSON to stdout
    python3 scripts/pagespeed-report.py --urls https://dolphinsintuition.com/

Env overrides:
    PSI_QUOTA_PROJECT   Google Cloud project that owns the quota (default dolphins-intuition-web)
    PSI_ADC_FILE        path to the ADC json (default ~/.config/gcloud/application_default_credentials.json)
"""
import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

DEFAULT_URLS = [
    "https://dolphinsintuition.com/",
    "https://dolphinsintuition.com/lab/",
    "https://dolphinsintuition.com/lab/whisper/",
]
DEFAULT_PROJECT = "dolphins-intuition-web"
DEFAULT_ADC = "~/.config/gcloud/application_default_credentials.json"
PSI = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"
TOKEN_URL = "https://oauth2.googleapis.com/token"


def _post(url, data, headers=None, timeout=60):
    req = urllib.request.Request(url, data=data, headers=headers or {})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def access_token(adc_file):
    """Mint a short-lived access token from the gcloud ADC refresh token."""
    with open(os.path.expanduser(adc_file), encoding="utf-8") as fh:
        adc = json.load(fh)
    if adc.get("type") != "authorized_user":
        raise RuntimeError("ADC is not an authorized_user credential: %s" % adc.get("type"))
    body = urllib.parse.urlencode(
        {
            "grant_type": "refresh_token",
            "client_id": adc["client_id"],
            "client_secret": adc["client_secret"],
            "refresh_token": adc["refresh_token"],
        }
    ).encode()
    try:
        tok = _post(TOKEN_URL, body, {"Content-Type": "application/x-www-form-urlencoded"})
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")[:200]
        raise RuntimeError("could not refresh the Google token (HTTP %s): %s" % (exc.code, detail))
    return tok["access_token"]


def audit_metrics(lighthouse):
    audits = lighthouse.get("audits", {})

    def numeric(name):
        value = audits.get(name, {}).get("numericValue")
        return None if value is None else value

    lcp = numeric("largest-contentful-paint")
    cls = numeric("cumulative-layout-shift")
    tbt = numeric("total-blocking-time")
    return {
        "lcp_ms": None if lcp is None else round(lcp),
        "lcp_s": None if lcp is None else round(lcp / 1000, 2),
        "cls": None if cls is None else round(cls, 3),
        "tbt_ms": None if tbt is None else round(tbt),
    }


def crux_metrics(experience):
    """p75 values from a PSI loadingExperience block; None when there is no field data."""
    metrics = (experience or {}).get("metrics") or {}
    if not metrics:
        return None

    def p75(*keys):
        for key in keys:
            item = metrics.get(key)
            if item and item.get("percentile") is not None:
                return item["percentile"]
        return None

    return {
        "lcp_ms": p75("LARGEST_CONTENTFUL_PAINT_MS"),
        "inp_ms": p75("EXPERIMENTAL_INTERACTION_TO_NEXT_PAINT", "INTERACTION_TO_NEXT_PAINT"),
        "cls": p75("CUMULATIVE_LAYOUT_SHIFT_SCORE"),
        "ttfb_ms": p75("EXPERIMENTAL_TIME_TO_FIRST_BYTE"),
    }


def check_url(url, strategy, token, project, timeout=180):
    query = urllib.parse.urlencode(
        [
            ("url", url),
            ("strategy", strategy),
            ("category", "performance"),
            ("category", "accessibility"),
            ("category", "best-practices"),
            ("category", "seo"),
        ]
    )
    headers = {
        "Authorization": "Bearer " + token,
        "x-goog-user-project": project,
    }
    req = urllib.request.Request(PSI + "?" + query, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")[:400]
        return {"url": url, "strategy": strategy, "ok": False, "error": "HTTP %s: %s" % (exc.code, detail)}
    except Exception as exc:  # network, timeout, JSON
        return {"url": url, "strategy": strategy, "ok": False, "error": str(exc)}
    if "error" in data:
        return {"url": url, "strategy": strategy, "ok": False, "error": json.dumps(data["error"])[:400]}

    lighthouse = data.get("lighthouseResult", {})
    categories = {
        key: (None if value.get("score") is None else round(value["score"] * 100))
        for key, value in lighthouse.get("categories", {}).items()
    }
    fields = crux_metrics(data.get("loadingExperience"))
    origin_fields = crux_metrics(data.get("originLoadingExperience"))
    return {
        "url": url,
        "strategy": strategy,
        "ok": True,
        "fetch_time": lighthouse.get("fetchTime"),
        "lighthouse": {
            "performance": categories.get("performance"),
            "accessibility": categories.get("accessibility"),
            "best_practices": categories.get("best-practices"),
            "seo": categories.get("seo"),
            **(audit_metrics(lighthouse)),
        },
        "crux_url": fields,
        "crux_origin": origin_fields,
        "crux_available": bool(fields or origin_fields),
    }


def markdown(results, when):
    lines = ["# DI PageSpeed report — %s" % when, ""]
    lines.append("Mobile, PageSpeed Insights (Lighthouse lab + CrUX field where Chrome has enough traffic).")
    lines.append("")
    lines.append("| URL | Perf | A11y | Best practices | SEO | LCP | CLS | TBT | CrUX field data |")
    lines.append("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
    for item in results:
        if not item.get("ok"):
            lines.append("| %s | error: %s |" % (item["url"], item.get("error", "")[:160].replace("|", "/")))
            continue
        lh = item["lighthouse"]
        crux = "not available (below Chrome traffic threshold)"
        if item.get("crux_origin"):
            c = item["crux_origin"]
            crux = "origin p75: LCP %s ms, INP %s ms, CLS %s" % (c.get("lcp_ms"), c.get("inp_ms"), c.get("cls"))
        elif item.get("crux_url"):
            c = item["crux_url"]
            crux = "URL p75: LCP %s ms, INP %s ms, CLS %s" % (c.get("lcp_ms"), c.get("inp_ms"), c.get("cls"))
        lines.append(
            "| %s | %s | %s | %s | %s | %s s | %s | %s ms | %s |"
            % (
                item["url"],
                lh.get("performance"),
                lh.get("accessibility"),
                lh.get("best_practices"),
                lh.get("seo"),
                lh.get("lcp_s"),
                lh.get("cls"),
                lh.get("tbt_ms"),
                crux,
            )
        )
    lines.append("")
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--json", action="store_true", help="print JSON instead of markdown")
    parser.add_argument("--urls", nargs="*", default=None, help="URLs to test (default: home, /lab/, /lab/whisper/)")
    parser.add_argument("--strategy", default="mobile", choices=["mobile", "desktop"])
    parser.add_argument("--pause", type=float, default=2.0, help="seconds between PSI calls")
    args = parser.parse_args()

    urls = args.urls or DEFAULT_URLS
    project = os.environ.get("PSI_QUOTA_PROJECT", DEFAULT_PROJECT)
    adc = os.environ.get("PSI_ADC_FILE", DEFAULT_ADC)
    when = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    try:
        token = access_token(adc)
    except Exception as exc:
        message = "PSI credential error: %s" % exc
        if args.json:
            print(json.dumps({"ok": False, "when": when, "error": message, "results": []}))
        else:
            print("# DI PageSpeed report — %s\n\n%s" % (when, message))
        return 2

    results = []
    for index, url in enumerate(urls):
        if index:
            time.sleep(args.pause)
        results.append(check_url(url, args.strategy, token, project))
    any_ok = any(item.get("ok") for item in results)

    if args.json:
        print(json.dumps({"ok": any_ok, "when": when, "strategy": args.strategy, "project": project, "results": results}, indent=2))
    else:
        print(markdown(results, when))
    return 0 if any_ok else 1


if __name__ == "__main__":
    sys.exit(main())
