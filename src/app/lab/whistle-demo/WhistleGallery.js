'use client'

import { useRef, useState } from 'react'

// Stage 2 teaching notes for the six selected clips. Shown only after the
// prediction has been revealed, so the example never gives the answer away.
const EXAMPLE_NOTES = {
  5: 'Strong: correct with very high confidence.',
  340: 'Strong: correct with very high confidence.',
  3: 'Weak: correct, but only just ahead of the runner-up; this is the known weakest class.',
  80: 'Weak: correct, but confidence is low.',
  447: 'Wrong: confidently wrong.',
  25: 'Wrong: low-confidence miss.',
}

function percent(confidence) {
  return `${(confidence * 100).toFixed(2)}%`
}

export default function WhistleGallery({ clips }) {
  const audioRefs = useRef(new Map())
  const [playing, setPlaying] = useState(null)
  const [revealed, setRevealed] = useState({})
  const [trueRevealed, setTrueRevealed] = useState({})
  const [errors, setErrors] = useState({})

  const markError = (index) => {
    setErrors((prev) => ({ ...prev, [index]: true }))
  }

  const togglePlayback = async (index) => {
    const audio = audioRefs.current.get(index)
    if (!audio) return
    setErrors((prev) => {
      if (!prev[index]) return prev
      const next = { ...prev }
      delete next[index]
      return next
    })
    if (!audio.paused) {
      audio.pause()
      return
    }
    for (const [otherIndex, other] of audioRefs.current) {
      if (otherIndex !== index && !other.paused) {
        other.pause()
        other.currentTime = 0
      }
    }
    try {
      audio.currentTime = 0
      await audio.play()
    } catch {
      markError(index)
    }
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {clips.map((clip, position) => {
        const isPlaying = playing === clip.index
        const isRevealed = Boolean(revealed[clip.index])
        const isTrueRevealed = Boolean(trueRevealed[clip.index])
        return (
          <article
            key={clip.index}
            className={`rounded-xl border bg-ocean-deep/60 p-5 flex flex-col transition-colors ${
              isPlaying ? 'border-teal-bio/50' : 'border-white/10'
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h3 className="font-display text-base font-semibold text-white">
                Clip {position + 1}{' '}
                <span className="text-white/40 text-sm font-normal">
                  · test index {clip.index}
                </span>
              </h3>
              <span className="text-[11px] uppercase tracking-widest text-white/35">
                {clip.duration_seconds.toFixed(2)} s
              </span>
            </div>

            <audio
              ref={(el) => {
                if (el) audioRefs.current.set(clip.index, el)
                else audioRefs.current.delete(clip.index)
              }}
              src={`/lab/whistle-demo/test-${clip.index}.wav`}
              preload="metadata"
              onPlay={() => setPlaying(clip.index)}
              onPause={() =>
                setPlaying((current) => (current === clip.index ? null : current))
              }
              onEnded={() => {
                setPlaying((current) => (current === clip.index ? null : current))
                const audio = audioRefs.current.get(clip.index)
                if (audio) audio.currentTime = 0
              }}
              onError={() => markError(clip.index)}
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => togglePlayback(clip.index)}
                aria-label={`${isPlaying ? 'Pause' : 'Play'} clip ${position + 1}, test index ${clip.index}`}
                className="rounded-full bg-teal-bio px-5 py-2 font-display text-sm font-medium text-ocean-black transition-colors hover:bg-teal-glow"
              >
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              {!isRevealed && (
                <button
                  type="button"
                  onClick={() =>
                    setRevealed((prev) => ({ ...prev, [clip.index]: true }))
                  }
                  className="rounded-full border border-white/20 px-5 py-2 font-display text-sm text-white/85 transition-colors hover:border-teal-bio/50 hover:text-teal-bio"
                >
                  Show prediction
                </button>
              )}
            </div>

            {errors[clip.index] && (
              <p role="alert" className="mt-3 text-sm text-amber-200/90">
                We could not play this clip. Try another one.
              </p>
            )}

            {isRevealed && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 rounded-lg border border-white/10 bg-ocean-black/60 p-4 text-[15px] leading-relaxed"
              >
                <p className="text-white/85">
                  <strong className="text-white">Predicted signature-whistle type:</strong>{' '}
                  {clip.predicted_class}
                </p>
                <p className="text-white/85 mb-3">
                  <strong className="text-white">Confidence:</strong>{' '}
                  {percent(clip.confidence)}
                </p>

                {!isTrueRevealed ? (
                  <button
                    type="button"
                    onClick={() =>
                      setTrueRevealed((prev) => ({ ...prev, [clip.index]: true }))
                    }
                    className="rounded-full border border-teal-bio/40 px-4 py-1.5 font-display text-sm text-teal-bio transition-colors hover:bg-teal-bio/10"
                  >
                    Reveal true type
                  </button>
                ) : (
                  <div className="mb-3 border-t border-white/10 pt-3">
                    <p className="text-white/85">
                      <strong className="text-white">True type:</strong>{' '}
                      {clip.true_label} — {clip.correct ? 'correct' : 'incorrect'}.
                    </p>
                    <p className="mt-2 text-sm text-white/50">{EXAMPLE_NOTES[clip.index]}</p>
                  </div>
                )}

                <p className="mt-3 text-sm text-white/50">
                  Confidence is the model’s score for that type. It is not a guarantee,
                  and a high score can still be wrong.
                </p>
                <p className="mt-2 text-sm text-white/50">
                  This is a type prediction, not an identification of an individual
                  dolphin or a statement about meaning.
                </p>
              </div>
            )}
          </article>
        )
      })}
    </div>
  )
}
