import React from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw, Volume2 } from 'lucide-react'
import { XV_CONFIG } from '../config/xvConfig'

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export function RoyalMusicCard({ isPlaying, currentTime, duration, onToggle, onRestart }) {
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <div className="mx-auto mt-4 w-full max-w-[340px] rounded-2xl border-2 border-gold/75 bg-gradient-to-b from-royal via-royal-deep to-[#08132B] px-5 py-4 text-center text-parchment shadow-[0_14px_34px_rgba(8,19,43,0.45)]">
      <p className="font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
        Reproduce mi canción
      </p>
      <p className="mt-0.5 font-serif text-sm italic text-gold-pale/90">
        {XV_CONFIG.media.musicTitle}
      </p>

      {/* Non-scrubbing visual gold progress bar (zero accidental seek while scrolling on mobile!) */}
      <div className="mt-3 flex items-center gap-2.5">
        <span className="font-mono text-[10px] text-gold-pale/80">{formatTime(currentTime)}</span>
        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-mono text-[10px] text-gold-pale/80">{formatTime(duration)}</span>
      </div>

      <div className="mt-3.5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={onRestart}
          aria-label="Reiniciar canción"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-white/5 text-gold-light transition hover:bg-white/15 active:scale-95"
        >
          <RotateCcw className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onToggle}
          aria-label={isPlaying ? 'Pausar canción' : 'Reproducir canción'}
          className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-light bg-gradient-to-br from-gold-light via-gold to-gold-dark text-royal-deep shadow-[0_0_20px_rgba(240,215,140,0.45)] transition hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          )}
        </button>

        <span
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 bg-white/5 text-gold-light/85"
          aria-hidden="true"
        >
          <Volume2 className={`h-4 w-4 ${isPlaying ? 'animate-pulse' : 'opacity-50'}`} />
        </span>
      </div>
    </div>
  )
}

export function FloatingRoyalVinyl({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.35, duration: 0.4 }}
      aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-light bg-royal-deep p-0.5 shadow-2xl transition hover:scale-105 active:scale-95"
    >
      <div
        className={`flex h-full w-full items-center justify-center rounded-full bg-[repeating-radial-gradient(circle,#10234d_0px,#10234d_2px,#08132b_3.5px)] ${
          isPlaying ? 'animate-spin-royal' : 'animate-spin-royal-paused'
        }`}
      >
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold-light text-royal-deep">
          {isPlaying ? (
            <Pause className="h-2.5 w-2.5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
          )}
        </span>
      </div>
    </motion.button>
  )
}
