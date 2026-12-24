'use client'
import { useState, useRef } from 'react'
import { trackEvent } from '../../lib/consent'

export default function Demo() {
  const [file, setFile]         = useState(null)
  const [status, setStatus]     = useState('idle')
  const [result, setResult]     = useState(null)
  const [errorMsg, setErrorMsg] = useState('')
  const inputRef = useRef(null)

  async function handleAnalyse() {
    if (!file) return
    setStatus('loading')
    setResult(null)
    setErrorMsg('')

    try {
      // The HuggingFace token stays on the server: see functions/api/transcribe.js
      const response = await fetch('/api/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': file.type.startsWith('audio/') ? file.type : 'audio/wav' },
        body: file,
      })

      if (!response.ok) {
        const err = await response.json().catch(() => ({}))
        throw new Error(err.error || `HTTP ${response.status}`)
      }

      const data = await response.json()
      setResult(data)
      setStatus('done')
      trackEvent('demo_analysis_completed', { model: 'whisper-large-v3' })
    } catch (e) {
      setErrorMsg(e.message)
      setStatus('error')
      trackEvent('demo_analysis_failed', {
        model: 'whisper-large-v3',
        reason: String(e.message || 'unknown').slice(0, 100),
      })
    }
  }

  const transcript = result?.text || (typeof result === 'string' ? result : null)

  return (
    <div className="max-w-2xl mx-auto px-6 py-20">
      <p className="text-teal-bio text-sm tracking-widest uppercase mb-4">Failure-mode explorer</p>
      <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
        Watch a speech model invent words from dolphin audio.
      </h1>
      <p className="text-white/50 mb-4 leading-relaxed">
        Whisper was trained on human speech. It has never heard a dolphin. Upload a
        recording and see what it produces anyway — the output is a failure mode, not a
        translation, and publishing that failure is the point. It is how we test what AI
        can and cannot do with cetacean audio.
      </p>
      <ul className="text-white/40 text-sm space-y-1 mb-6">
        <li>· confident punctuation over clicks</li>
        <li>· invented words, borrowed from human speech</li>
        <li>· no distinction between a whistle and a burst pulse</li>
      </ul>
      <div className="flex items-center gap-2 mb-10 flex-wrap">
        <span className="text-xs text-teal-bio/60 border border-teal-bio/20 rounded-full px-3 py-1">
          Whisper large-v3 — never trained on dolphins
        </span>
        <span className="text-xs text-white/20 border border-white/10 rounded-full px-3 py-1">
          DolphinGemma — not yet evaluable
        </span>
      </div>

      {/* Drop zone */}
      <div
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-colors mb-6
          ${file ? 'border-teal-bio/60 bg-teal-bio/5' : 'border-white/10 hover:border-teal-bio/40 bg-ocean-deep'}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="audio/*"
          className="hidden"
          onChange={e => { setFile(e.target.files[0]); setStatus('idle') }}
        />
        {file ? (
          <>
            <p className="text-teal-bio font-medium">{file.name}</p>
            <p className="text-white/30 text-sm mt-1">{(file.size / 1024).toFixed(1)} KB · Click to change</p>
          </>
        ) : (
          <>
            <p className="text-4xl mb-3">🎵</p>
            <p className="text-white/60">Click to select an audio file</p>
            <p className="text-white/30 text-sm mt-1">WAV, MP3, FLAC — max 25 MB</p>
          </>
        )}
      </div>

      <button
        onClick={handleAnalyse}
        disabled={!file || status === 'loading'}
        className="w-full py-4 rounded-xl font-display font-semibold text-ocean-black bg-teal-bio hover:bg-teal-glow disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        {status === 'loading' ? 'Analysing…' : 'Analyse Audio'}
      </button>

      {status === 'loading' && (
        <div className="mt-8 glow-border rounded-xl p-6 bg-ocean-deep text-center">
          <div className="flex justify-center gap-1 mb-3">
            {[0,1,2,3,4].map(i => (
              <div key={i} className="w-1 bg-teal-bio rounded-full animate-wave-pulse"
                style={{ height: `${12 + i * 4}px`, animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
          <p className="text-white/50 text-sm">Transcribing…<br/>First run may take 20–30 seconds (cold start).</p>
        </div>
      )}

      {status === 'error' && (
        <div className="mt-8 border border-red-500/30 rounded-xl p-5 bg-red-500/5">
          <p className="text-red-400 font-medium mb-1">Analysis failed</p>
          <p className="text-red-300/60 text-sm">{errorMsg}</p>
        </div>
      )}

      {status === 'done' && result && (
        <div className="mt-8 glow-border rounded-xl p-6 bg-ocean-deep">
          <p className="text-teal-bio text-xs uppercase tracking-widest mb-1">What Whisper produced</p>
          <p className="text-white/30 text-xs mb-4">Failure mode — not a translation</p>
          {transcript ? (
            <p className="text-white/80 text-base leading-relaxed">{transcript}</p>
          ) : (
            <pre className="text-white/80 text-sm whitespace-pre-wrap font-mono leading-relaxed overflow-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          )}
        </div>
      )}

      <p className="text-white/20 text-xs mt-8 text-center">
        Using{' '}
        <a href="https://huggingface.co/openai/whisper-large-v3" target="_blank" rel="noopener" className="underline hover:text-white/40">
          openai/whisper-large-v3
        </a>
        {' '}via HuggingFace · Will upgrade to DolphinGemma on public release.
      </p>
    </div>
  )
}
