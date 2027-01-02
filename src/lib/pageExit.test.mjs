import assert from 'node:assert/strict'
import { shouldTrackPageExit } from './pageExit.mjs'

assert.equal(shouldTrackPageExit({ analyticsConsent: true }), true)
assert.equal(shouldTrackPageExit({ analyticsConsent: false }), false)
assert.equal(shouldTrackPageExit({}), false)
assert.equal(shouldTrackPageExit({ analyticsConsent: true, persisted: true }), false)
assert.equal(shouldTrackPageExit({ analyticsConsent: true, alreadySent: true }), false)
console.log('5/5 page-exit cases passed')
