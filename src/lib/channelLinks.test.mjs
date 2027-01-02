import assert from 'node:assert/strict'
import { channelForHref } from './channelLinks.mjs'

const cases = [
  ['https://www.youtube.com/@DolphinsIntuition', 'youtube'],
  ['https://www.youtube.com/watch?v=XLfc0WO4lwc', 'youtube'],
  ['https://youtu.be/XLfc0WO4lwc', 'youtube'],
  ['https://dolphinsintuition.substack.com/', 'substack'],
  ['https://substack.com/@dolphinsintuition', 'substack'],
  ['https://x.com/DolphinsIntuition', 'x'],
  ['https://twitter.com/DolphinsIntuition', 'x'],
  ['https://www.linkedin.com/company/dolphins-intuition/', 'linkedin'],
  ['https://www.tiktok.com/@dolphinsintuition', 'tiktok'],
  ['https://www.facebook.com/DolphinsIntuition', 'facebook'],
  ['https://www.facebook.com/profile.php?id=886658975007170', 'facebook'],
  ['https://github.com/dolphinsintuition', 'github'],
  ['https://github.com/dolphinsintuition/DolphinsINTuition', 'github'],
  ['https://bsky.app/profile/dolphinsintuition.bsky.social', 'bluesky'],
  ['https://www.bsky.app/profile/DolphinsIntuition.bsky.social/', 'bluesky'],
  ['https://huggingface.co/dolphinsintuition', 'huggingface'],
  ['https://huggingface.co/datasets/dolphinteam/OpenWhistle-Classification-Finetuning', 'huggingface'],
  ['/', null],
  ['https://example.com/@DolphinsIntuition', null],
  ['https://github.com/someone-else/dolphinsintuition', null],
  ['https://www.youtube.com/watch?v=notOurs123', null],
  ['https://x.com/someoneelse', null],
  ['https://bsky.app/profile/someoneelse.bsky.social', null],
  ['https://bsky.app/profile/dolphinsintuition.bsky.social.evil.example', null],
  ['https://huggingface.co/google/dolphin-gemma', null],
  ['mailto:hello@dolphinsintuition.com', null],
]

let failed = 0
for (const [href, expected] of cases) {
  try {
    assert.equal(channelForHref(href), expected, href)
  } catch (error) {
    failed++
    console.error(error.message)
  }
}
console.log(`${cases.length - failed}/${cases.length} channel-link cases passed`)
process.exit(failed ? 1 : 0)
