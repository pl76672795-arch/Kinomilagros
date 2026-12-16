import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, BookOpen } from 'lucide-react'
import { XV_CONFIG } from '../config/xvConfig'

export default function BookGate({
  guestName,
  guestPasses,
  onOpened,
  onStartMusic,
  onMusicBoost,
}) {
  const [stage, setStage] = useState('idle') // 'idle' | 'opening' | 'exiting'
  const [videoAvailable, setVideoAvailable] = useState(false)
  const videoRef = useRef(null)
  const doneRef = useRef(false)

  const finishOpening = () => {
    if (doneRef.current) return
    doneRef.current = true
    if (onMusicBoost) onMusicBoost()
    setStage('exiting')
    setTimeout(() => {
      onOpened()
    }, 620)
  }

  const handleTapOpen = () => {
    if (stage !== 'idle') return
    setStage('opening')

    const vid = videoRef.current
    if (videoAvailable && vid) {
      // Unlock background instrumental at gentle volume so the book narration shines
      onStartMusic(0.16)
      vid.currentTime = 0
      vid.muted = false
      vid.volume = 1.0
      const p = vid.play()
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Fallback muted play if browser blocks unmuted video
          vid.muted = true
          vid.play().catch(() => setTimeout(finishOpening, 1050))
        })
      }
    } else {
      onStartMusic(0.78)
      setTimeout(finishOpening, 1050)
    }
  }

  const handleTimeUpdate = () => {
    const vid = videoRef.current
    if (!vid || !vid.duration) return
    if (vid.duration - vid.currentTime <= 0.55) {
      finishOpening()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === 'exiting' ? 0 : 1 }}
      transition={{ duration: 0.62, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-royal-deep"
    >
      <div className="relative h-full w-full max-w-[460px] overflow-hidden bg-royal-deep shadow-2xl">
        {/* HD Storybook Cover */}
        <motion.img
          src={XV_CONFIG.media.bookCover}
          alt="Libro encantado Mis XV Años"
          animate={
            stage === 'opening' && !videoAvailable
              ? { scale: 1.12, filter: 'brightness(1.35)' }
              : { scale: 1, filter: 'brightness(1)' }
          }
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            stage === 'opening' && videoAvailable ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Flow 3D Book Opening Video (640x1152 H.264 Constrained Baseline with Spanish narration) */}
        <video
          ref={videoRef}
          src={XV_CONFIG.media.bookVideo}
          poster={XV_CONFIG.media.bookCover}
          playsInline
          preload="auto"
          onCanPlay={() => setVideoAvailable(true)}
          onError={() => setVideoAvailable(false)}
          onTimeUpdate={handleTimeUpdate}
          onEnded={finishOpening}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            stage === 'opening' && videoAvailable ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />

        {/* Golden magical light burst on open (fallback when no video) */}
        {stage === 'opening' && !videoAvailable && (
          <motion.div
            initial={{ opacity: 0, scale: 0.25 }}
            animate={{ opacity: [0, 0.95, 1], scale: [0.25, 1.4, 2.2] }}
            transition={{ duration: 1.05, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                'radial-gradient(circle at 50% 52%, rgba(255,248,220,1) 0%, rgba(240,215,140,0.85) 35%, rgba(200,155,60,0.25) 70%, transparent 100%)',
            }}
          />
        )}

        {/* Idle Overlay UI */}
        {stage === 'idle' && (
          <>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-royal-deep/85 via-transparent to-royal-deep/45" />
            <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-10 text-center">
              <div className="flex flex-col items-center">
                {guestName && (
                  <div className="rounded-full border border-gold-light/55 bg-royal-deep/75 px-5 py-2 backdrop-blur-md">
                    <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                      Invitación especial para
                    </p>
                    <p className="mt-0.5 font-serif text-lg italic text-parchment">
                      {guestName}
                      {guestPasses
                        ? ` · ${guestPasses} ${Number(guestPasses) === 1 ? 'pase' : 'pases'}`
                        : ''}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center gap-3 pb-3">
                <motion.button
                  type="button"
                  onClick={handleTapOpen}
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-gold-light/80 bg-gradient-to-r from-royal via-royal-light to-royal px-8 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.24em] text-gold-pale shadow-[0_12px_35px_rgba(0,0,0,0.55)] transition active:scale-95"
                >
                  <BookOpen className="h-4 w-4 text-gold-light" />
                  <span>Toca para abrir</span>
                  <Sparkles className="h-3.5 w-3.5 text-gold-light" />
                </motion.button>
                <span className="font-sans text-[9.5px] uppercase tracking-[0.22em] text-gold-pale/80">
                  Abre el cuento con música
                </span>
              </div>
            </div>
          </>
        )}

        {/* Skip button while book opening video plays */}
        {stage === 'opening' && videoAvailable && (
          <button
            type="button"
            onClick={finishOpening}
            className="absolute right-4 top-5 z-30 rounded-full border border-gold-light/50 bg-royal-deep/70 px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-gold-pale backdrop-blur-md"
          >
            Saltar →
          </button>
        )}
      </div>
    </motion.div>
  )
}
