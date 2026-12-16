import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import {
  CalendarPlus,
  Check,
  Copy,
  Crown,
  Download,
  Footprints,
  Gem,
  Gift,
  Heart,
  MapPin,
  Minus,
  Plus,
  Shirt,
  Sparkles,
  UserCheck,
  Wand2,
} from 'lucide-react'
import { XV_CONFIG } from './config/xvConfig'
import BookGate from './components/BookGate'
import EnchantedParticles from './components/EnchantedParticles'
import PasesGenerator from './components/PasesGenerator'
import StoryCard from './components/StoryCard'
import { RoyalMusicCard, FloatingRoyalVinyl } from './components/RoyalPlayer'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
  },
}

function DressIcon() {
  return (
    <svg
      className="mx-auto h-7 w-7 text-royal"
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13 6l2.5 4h5L23 6" />
      <path d="M14 10l-1.5 6.5h11L22 10" />
      <path d="M12.5 16.5L7.5 30h21l-5-13.5" />
      <path d="M12.5 16.5h11" stroke="#C89B3C" strokeWidth="1.9" />
    </svg>
  )
}

function SuitIcon() {
  return (
    <svg
      className="mx-auto h-7 w-7 text-royal"
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 7l6 8 6-8" />
      <path d="M12 7L7 10.5V29h22V10.5L24 7" />
      <path d="M18 15v14" />
      <path d="M15.5 9.5L18 12l2.5-2.5" stroke="#C89B3C" strokeWidth="1.9" />
    </svg>
  )
}

const GIFT_ICONS = [Shirt, Footprints, Sparkles, Wand2, Gem]

function useCountdown(targetIso) {
  const calc = () => {
    const rawDiff = new Date(targetIso).getTime() - Date.now()
    const isFinished = rawDiff <= 0
    const diff = Math.max(0, rawDiff)
    return {
      isFinished,
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }
  const [left, setLeft] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setLeft(calc()), 1000)
    return () => clearInterval(id)
  }, [targetIso])
  return left
}

function downloadIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CyP Invitaciones//XV Adriana Milagros//ES',
    'BEGIN:VEVENT',
    'DTSTART:20270110T020000Z',
    'DTEND:20270110T080000Z',
    'SUMMARY:Mis XV Anos - Adriana Milagros',
    'DESCRIPTION:Te invito a celebrar mis XV Anos. Sport Elegante (color reservado: dorado).',
    'LOCATION:Mariam Eventos, Av. Tupac Amaru Mz. M1 Lt. 7, Sector Sur, Jicamarca Anexo 8',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'XV-Adriana-Milagros-2027.ics'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function BigCalendarShowcase() {
  const [hasCalVideo, setHasCalVideo] = useState(false)

  return (
    <section id="calendario" className="relative w-full scroll-mt-4 overflow-hidden bg-royal-deep">
      {/* Large 9:16 Royal Calendar Showcase (auto-activates Flow video when calendario-enero-2027.mp4 is present!) */}
      <div className="relative w-full" style={{ aspectRatio: '9 / 16' }}>
        <img
          src={XV_CONFIG.media.calendarImg}
          alt="Calendario Enero 2027 — Sábado 9 de enero Mis XV Años Adriana Milagros"
          loading="lazy"
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            hasCalVideo ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <video
          src={XV_CONFIG.media.calendarVideo}
          poster={XV_CONFIG.media.calendarImg}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => setHasCalVideo(true)}
          onError={() => setHasCalVideo(false)}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            hasCalVideo ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Google & Apple Calendar buttons cleanly anchored at the bottom marble ledge */}
        <div className="absolute inset-x-6 bottom-5 z-20 grid grid-cols-2 gap-2.5">
          <a
            href={XV_CONFIG.date.googleCalendarUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold-light/80 bg-royal/95 px-3 py-2.5 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-gold-pale shadow-lg backdrop-blur-sm transition hover:bg-royal-deep"
          >
            <CalendarPlus className="h-3.5 w-3.5 shrink-0 text-gold-light" />
            <span>Google Cal</span>
          </a>
          <button
            type="button"
            onClick={downloadIcs}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold bg-parchment/95 px-3 py-2.5 font-sans text-[10px] font-bold uppercase tracking-[0.1em] text-royal-deep shadow-lg backdrop-blur-sm transition hover:bg-gold-pale"
          >
            <Download className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
            <span>iPhone (.ics)</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const isPasesRoute = useMemo(() => {
    if (typeof window === 'undefined') return false
    return window.location.pathname.toLowerCase().includes('/pases')
  }, [])

  const urlParams = useMemo(() => {
    if (typeof window === 'undefined') return { name: '', passes: '' }
    const sp = new URLSearchParams(window.location.search)
    return {
      name: (sp.get('invitado') || '').trim(),
      passes: (sp.get('pases') || '').trim(),
    }
  }, [])

  const [isGateOpen, setIsGateOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [toastMsg, setToastMsg] = useState('')

  const [guestName, setGuestName] = useState(urlParams.name)
  const [attending, setAttending] = useState('si')
  const [guestCount, setGuestCount] = useState(Math.max(1, Number(urlParams.passes) || 1))
  const [guestNote, setGuestNote] = useState('')

  const audioRef = useRef(null)
  const countdown = useCountdown(XV_CONFIG.date.iso)
  const { scrollYProgress } = useScroll()
  const topLine = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onTime = () => setCurrentTime(audio.currentTime || 0)
    const onMeta = () => setDuration(audio.duration || 0)
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  if (isPasesRoute) {
    return <PasesGenerator />
  }

  const startMusic = (initialVol = 0.78) => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = typeof initialVol === 'number' ? initialVol : 0.78
    const p = audio.play()
    if (p && typeof p.then === 'function') {
      p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
    }
  }

  const boostMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    const target = 0.78
    let current = audio.volume || 0.16
    const step = () => {
      current = Math.min(target, current + 0.06)
      audio.volume = current
      if (current < target) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
    } else {
      startMusic(0.78)
    }
  }

  const restartMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    setCurrentTime(0)
    startMusic(0.78)
  }

  const showToast = (msg) => {
    setToastMsg(msg)
    setTimeout(() => setToastMsg(''), 2300)
  }

  const copyText = async (val, label) => {
    try {
      await navigator.clipboard.writeText(val)
      showToast(`${label} copiada`)
    } catch {
      // Fallback
    }
  }

  const handleRsvp = (e) => {
    e.preventDefault()
    const who = guestName.trim() || 'Invitado'
    const statusText =
      attending === 'si'
        ? `Sí, allí estaré celebrando los XV Años de Adriana Milagros (${guestCount} ${
            guestCount === 1 ? 'invitado' : 'invitados'
          }).`
        : 'Con mucha pena no podré asistir, pero le envío mis mejores deseos a Adriana Milagros.'
    const extra = guestNote.trim() ? `\nMensaje: ${guestNote.trim()}` : ''
    const text = `¡Hola! Soy *${who}*.\n${statusText}${extra}`
    window.open(
      `https://wa.me/${XV_CONFIG.rsvp.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <div className="relative min-h-screen bg-royal-deep">
      <audio ref={audioRef} src={XV_CONFIG.media.musicSrc} loop preload="auto" />

      {/* Thin unobtrusive royal gold scroll progress bar */}
      {isGateOpen && (
        <motion.div
          style={{ scaleX: topLine, transformOrigin: '0%' }}
          className="fixed left-0 right-0 top-0 z-40 h-[2.5px] bg-gradient-to-r from-gold-dark via-gold to-gold-light"
          aria-hidden="true"
        />
      )}

      {!isGateOpen && (
        <BookGate
          guestName={urlParams.name}
          guestPasses={urlParams.passes}
          onOpened={() => setIsGateOpen(true)}
          onStartMusic={startMusic}
          onMusicBoost={boostMusic}
        />
      )}

      {isGateOpen && <EnchantedParticles />}
      {isGateOpen && <FloatingRoyalVinyl isPlaying={isPlaying} onToggle={toggleMusic} />}

      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-gold-light bg-royal-deep px-5 py-2 font-sans text-xs font-semibold text-gold-pale shadow-2xl"
          >
            ✓ {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== STORYBOOK VERTICAL COLUMN ==================== */}
      <main className="mx-auto max-w-[460px] overflow-x-hidden bg-royal-deep shadow-[0_0_80px_rgba(0,0,0,0.65)]">
        {/* ================= LÁMINA 1: PORTADA BALCÓN REAL (BAILE CENTRADO + TEXTO LIMPIO) ================= */}
        <header className="relative w-full overflow-hidden bg-royal-deep">
          <div className="relative w-full" style={{ aspectRatio: '9 / 16' }}>
            <img
              src={XV_CONFIG.media.heroBalcony}
              alt="Balcón real de cuento de hadas"
              className="h-full w-full object-cover"
            />

            {/* Monumental Royal Hero Typography floating cleanly in the sunlit sky */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="hero-sky-halo absolute inset-x-[11%] top-[28.5%] flex flex-col items-center px-2 py-3 text-center"
            >
              <div className="flex items-center justify-center gap-2">
                <span className="h-[1px] w-6 bg-gold-dark/75" />
                <Crown className="h-3.5 w-3.5 text-gold-dark drop-shadow-[0_1px_4px_rgba(255,250,236,0.95)]" />
                <span className="h-[1px] w-6 bg-gold-dark/75" />
              </div>

              <span className="sky-text-glow mt-1 font-display text-[clamp(10.5px,3vw,13px)] font-bold uppercase tracking-[0.28em] text-gold-dark">
                {XV_CONFIG.celebrant.eventTitle}
              </span>

              <h1 className="hero-name-royal mt-1 font-script text-[clamp(2.9rem,13.5vw,3.95rem)] leading-[0.92]">
                <span className="block">Adriana</span>
                <span className="block">Milagros</span>
              </h1>

              <p className="sky-text-glow mt-1.5 font-display text-[clamp(10.5px,3vw,13px)] font-bold uppercase tracking-[0.22em] text-royal">
                {XV_CONFIG.celebrant.lastNames}
              </p>

              <p className="mt-2.5 inline-flex items-center whitespace-nowrap rounded-full border border-gold/85 bg-parchment/85 px-3.5 py-1 font-display text-[clamp(8px,2.2vw,10px)] font-bold uppercase tracking-[0.11em] text-royal-deep shadow-[0_4px_14px_rgba(8,19,43,0.18)] backdrop-blur-[2px]">
                {XV_CONFIG.date.dayLabel} · {XV_CONFIG.date.year} · {XV_CONFIG.date.time}
              </p>
            </motion.div>

            {/* Full 360° 30fps Belle & Beast Waltz melting smoothly onto the sunlit royal balcony */}
            <div className="pointer-events-none absolute inset-x-0 bottom-[2%] flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-56 w-56 sm:h-64 sm:w-64"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 48% 48% at 50% 50%, #000 46%, rgba(0,0,0,0.58) 68%, transparent 94%)',
                  maskImage:
                    'radial-gradient(ellipse 48% 48% at 50% 50%, #000 46%, rgba(0,0,0,0.58) 68%, transparent 94%)',
                }}
              >
                <video
                  src={XV_CONFIG.media.danceBalconyVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </header>

        {/* ================= LÁMINA 2: CUENTA REGRESIVA + 4 ACCESOS + REPRODUCTOR (FONDO SALÓN DE VELAS) ================= */}
        <StoryCard id="cuenta-regresiva" variant="ballroom">
          {urlParams.name && (
            <div className="mb-2 rounded-full border border-gold/60 bg-gold-pale/80 px-3.5 py-0.5">
              <p className="font-sans text-[9.5px] font-bold uppercase tracking-[0.14em] text-royal-deep">
                Pase para {urlParams.name}
                {urlParams.passes ? ` · ${urlParams.passes}` : ''}
              </p>
            </div>
          )}

          {countdown.isFinished ? (
            <p className="font-serif text-xl font-bold italic text-royal-deep">
              {XV_CONFIG.celebrant.greeting}
            </p>
          ) : (
            <>
              <p className="font-display text-[10px] font-bold uppercase tracking-[0.26em] text-royal">
                Falta Muy Poco
              </p>
              <h2 className="mt-0.5 font-script text-[clamp(2rem,8.5vw,2.6rem)] leading-tight text-gold-dark">
                Cuenta Regresiva
              </h2>

              <div className="mt-3 grid w-full grid-cols-4 gap-1.5">
                {[
                  { label: 'Días', val: countdown.days },
                  { label: 'Hrs', val: countdown.hours },
                  { label: 'Min', val: countdown.minutes },
                  { label: 'Seg', val: countdown.seconds },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="rounded-xl border border-gold/65 bg-gradient-to-b from-royal to-royal-deep px-1 py-2.5 text-parchment shadow-md"
                  >
                    <span className="block font-display text-lg font-bold leading-none text-gold-light">
                      {String(c.val).padStart(2, '0')}
                    </span>
                    <span className="mt-1 block font-sans text-[7.5px] font-semibold uppercase tracking-[0.12em] text-gold-pale/85">
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* 4 Royal Blue Circular Quick-Access Buttons ONLY below Hero */}
          <nav
            aria-label="Accesos rápidos"
            className="mt-4 grid w-full grid-cols-4 gap-1.5 border-t border-gold/40 pt-3.5"
          >
            {[
              { href: '#recepcion', label: 'Ubicación', icon: MapPin },
              { href: '#asistencia', label: 'Asistencia', icon: UserCheck },
              { href: '#regalos', label: 'Regalos', icon: Gift },
              { href: '#vestimenta', label: 'Vestimenta', icon: Shirt },
            ].map((btn) => {
              const Icon = btn.icon
              return (
                <a
                  key={btn.href}
                  href={btn.href}
                  className="group flex flex-col items-center gap-1 text-center"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold bg-gradient-to-b from-royal-light to-royal text-gold-pale shadow-md transition group-hover:scale-105 group-active:scale-95">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-sans text-[8.5px] font-bold leading-tight text-royal-deep">
                    {btn.label}
                  </span>
                </a>
              )
            })}
          </nav>

          {/* Royal Blue & Gold Music Player */}
          <RoyalMusicCard
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            onToggle={toggleMusic}
            onRestart={restartMusic}
          />
        </StoryCard>

        {/* ================= LÁMINA 3: GRAN CALENDARIO ENERO 2027 (LISTO PARA VIDEO DE FLOW) ================= */}
        <BigCalendarShowcase />

        {/* ================= LÁMINA 4: EL VALS ENCANTADO (VIDEO COMPLETO ARRIBA) ================= */}
        <section
          id="vals-final"
          className="relative border-y border-gold/35 bg-gradient-to-b from-royal-deep via-[#0A1836] to-royal-deep px-5 py-9 text-center text-parchment"
        >
          <div>
            <Sparkles className="mx-auto h-5 w-5 text-gold-light" />
            <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-[0.26em] text-gold-light">
              Un Cuento Hecho Realidad
            </p>
            <h2 className="mt-0.5 font-script text-4xl text-gold-pale">El Vals Encantado</h2>

            <div className="mx-auto mt-4 overflow-hidden rounded-2xl border-2 border-gold/75 bg-[#060F24] p-1 shadow-[0_14px_40px_rgba(0,0,0,0.65)] ring-1 ring-gold-light/35">
              <video
                src={XV_CONFIG.media.danceFullVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full rounded-xl object-cover"
              />
            </div>

            <p className="mx-auto mt-3.5 max-w-[300px] font-serif text-xs italic leading-relaxed text-gold-pale/85">
              “La magia existe cuando compartimos los sueños con quienes más queremos.”
            </p>
          </div>
        </section>

        {/* ================= LÁMINA 5: CASTILLO — ÉRASE UNA VEZ UNA PRINCESA ================= */}
        <section
          className="relative w-full overflow-hidden bg-parchment"
          style={{ aspectRatio: '9 / 16' }}
        >
          <img
            src={XV_CONFIG.media.castlePage}
            alt="Castillo de cuento de hadas"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative z-10 flex h-full flex-col items-center justify-center px-10 pb-24 pt-10 text-center"
          >
            <Crown className="mx-auto h-6 w-6 text-gold-dark drop-shadow" />
            <p className="sky-text-glow mt-2 font-serif text-base font-semibold italic text-royal-deep">
              Érase una vez
            </p>
            <p className="sky-text-glow font-script text-[clamp(2.4rem,10vw,3.1rem)] leading-tight text-gold-dark">
              una princesa
            </p>
            <p className="sky-text-glow mt-1 font-serif text-sm font-bold italic text-royal">
              Destinada a cumplir un sueño
            </p>
            <div className="mx-auto my-3 h-[1px] w-16 bg-gold/75" />
            <p className="sky-text-glow font-serif text-base font-semibold text-royal-deep">Los</p>
            <p className="sky-text-glow font-script text-[clamp(2.4rem,10vw,3.1rem)] leading-none text-gold-dark">
              sueños
            </p>
            <p className="sky-text-glow mt-1.5 max-w-[230px] font-serif text-sm font-bold leading-snug text-royal-deep">
              se cumplen y hoy uno de los míos se hace
            </p>
            <p className="sky-text-glow font-script text-[clamp(2.4rem,10vw,3.1rem)] leading-tight text-gold-dark">
              realidad.
            </p>
          </motion.div>
        </section>

        {/* ================= LÁMINA 6: SALÓN DEL TÉ — INVITACIÓN FORMAL ================= */}
        <section
          className="relative w-full overflow-hidden bg-royal-deep"
          style={{ aspectRatio: '9 / 16' }}
        >
          <img
            src={XV_CONFIG.media.teaPage}
            alt="Salón real con reloj dorado, tetera y rosa encantada"
            loading="lazy"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            style={{ top: '38%', bottom: '22%', left: '25%', right: '24%' }}
            className="absolute z-10 flex flex-col items-center justify-center text-center"
          >
            <p className="font-serif text-[clamp(11.5px,3.1vw,14px)] font-bold leading-snug text-royal-deep">
              Con la bendición de Dios y el amor de mi familia te invito a celebrar mis
            </p>
            <p className="mt-1.5 font-display text-[clamp(1.35rem,6.2vw,1.95rem)] font-bold tracking-[0.14em] text-gold-dark">
              XV AÑOS
            </p>
            <p className="mt-1 font-script text-[clamp(1.7rem,7.2vw,2.35rem)] leading-none text-royal-deep">
              {XV_CONFIG.celebrant.firstNames}
            </p>
            <p className="mt-0.5 font-serif text-[clamp(12px,3.4vw,15px)] font-bold italic text-royal">
              {XV_CONFIG.celebrant.lastNames}
            </p>
            <p className="mt-2 font-serif text-[clamp(10.5px,2.8vw,13px)] font-medium italic leading-snug text-royal-deep/90">
              Espero compartir contigo este momento inolvidable.
            </p>
            <div className="mt-2.5 border-t border-gold/60 pt-1.5">
              <p className="font-display text-[clamp(9px,2.4vw,11px)] font-bold uppercase tracking-[0.12em] text-gold-dark">
                {XV_CONFIG.date.dayLabel} de {XV_CONFIG.date.year}
              </p>
              <p className="font-display text-[clamp(10px,2.7vw,12px)] font-bold tracking-[0.16em] text-royal-deep">
                {XV_CONFIG.date.time}
              </p>
            </div>
          </motion.div>
        </section>

        {/* ================= LÁMINA 7: AGRADECIMIENTO & MIS PADRES (FONDO ÓVALO BARROCO) ================= */}
        <StoryCard id="padres" variant="oval">
          <h2 className="font-script text-[clamp(2rem,8.4vw,2.65rem)] leading-none text-gold-dark">
            Gracias
          </h2>
          <p className="mt-2 font-serif text-[clamp(11.5px,3.1vw,13.5px)] font-semibold leading-snug text-royal-deep">
            Hoy quiero agradecer a Dios y a la vida por permitirme llegar a este día tan especial y
            rodearme de tanto amor.
          </p>

          <div className="my-2.5 h-[1px] w-14 bg-gold/65" />

          <p className="font-display text-[9.5px] font-bold uppercase tracking-[0.22em] text-gold-dark">
            Mis Padres
          </p>
          <p className="mt-1 font-serif text-[clamp(12.5px,3.5vw,15.5px)] font-bold leading-snug text-royal-deep">
            {XV_CONFIG.parents.mother}
          </p>
          <p className="font-script text-xl leading-none text-gold-dark">&amp;</p>
          <p className="font-serif text-[clamp(12.5px,3.5vw,15.5px)] font-bold leading-snug text-royal-deep">
            {XV_CONFIG.parents.father}
          </p>

          <p className="mt-2 font-serif text-[clamp(10.5px,2.8vw,12px)] font-medium italic leading-snug text-royal-deep/90">
            Gracias por cuidarme, guiarme y darme todo su cariño en cada etapa de mi vida.
          </p>
          <p className="mt-1 font-script text-[clamp(1.5rem,6vw,2rem)] text-royal">
            {XV_CONFIG.celebrant.shortName}
          </p>
        </StoryCard>

        {/* ================= LÁMINA 8: MIS PADRINOS (FONDO PERGAMINO ROSA) ================= */}
        <StoryCard id="padrinos" variant="rose">
          <Heart className="h-6 w-6 fill-crimson/15 text-crimson" />
          <p className="mt-2 font-display text-[10px] font-bold uppercase tracking-[0.26em] text-gold-dark">
            Con Mucho Cariño
          </p>
          <h2 className="mt-1 font-display text-[clamp(1.35rem,6vw,1.8rem)] font-bold uppercase tracking-[0.14em] text-royal-deep">
            Mis Padrinos
          </h2>
          <div className="my-5 h-[1px] w-20 bg-gold/65" />
          <div className="space-y-4">
            {XV_CONFIG.godparents.map((gp) => (
              <p
                key={gp}
                className="font-serif text-[clamp(17px,4.8vw,22px)] font-bold leading-snug text-royal-deep"
              >
                {gp}
              </p>
            ))}
          </div>
          <p className="mt-6 max-w-[240px] font-serif text-[clamp(12px,3.3vw,14px)] font-medium italic leading-relaxed text-royal-deep/90">
            Gracias por acompañarme y bendecir esta noche mágica.
          </p>
        </StoryCard>

        {/* ================= LÁMINA 9: RECEPCIÓN + SILUETA DORADA ANIMADA REAL (FONDO ÓVALO BARROCO) ================= */}
        <StoryCard id="recepcion" variant="oval">
          <h2 className="font-display text-[clamp(1.1rem,4.6vw,1.4rem)] font-bold uppercase tracking-[0.16em] text-gold-dark">
            Recepción
          </h2>
          <MapPin className="mt-1 h-4 w-4 text-gold-dark" />
          <p className="mt-0.5 font-serif text-[clamp(1.15rem,4.8vw,1.5rem)] font-bold leading-tight text-royal-deep">
            {XV_CONFIG.venue.name}
          </p>
          <p className="mt-0.5 font-serif text-[clamp(11px,3vw,13px)] font-bold leading-tight text-royal-deep/95">
            {XV_CONFIG.venue.address}
          </p>
          <p className="font-serif text-[clamp(10px,2.7vw,12px)] font-medium italic text-royal-deep/85">
            {XV_CONFIG.venue.sector}
          </p>
          <p className="mt-1 font-display text-[8.5px] font-bold uppercase tracking-[0.12em] text-gold-dark">
            {XV_CONFIG.date.dayLabel} · {XV_CONFIG.date.time}
          </p>

          <div className="mt-2 flex w-full flex-col gap-1.5">
            <a
              href={XV_CONFIG.venue.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-royal px-3 py-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-pale shadow-md transition hover:bg-royal-deep"
            >
              <MapPin className="h-3 w-3 text-gold-light" />
              Ver ubicación
            </a>
            <button
              type="button"
              onClick={() =>
                copyText(
                  `${XV_CONFIG.venue.name}, ${XV_CONFIG.venue.address}, ${XV_CONFIG.venue.sector}`,
                  'Dirección'
                )
              }
              className="inline-flex items-center justify-center gap-1 rounded-full border border-gold/65 bg-white/80 px-3 py-1 font-sans text-[8.5px] font-bold uppercase tracking-[0.1em] text-royal-deep transition hover:bg-gold-pale"
            >
              <Copy className="h-3 w-3 text-gold-dark" />
              Copiar dirección
            </button>
          </div>

          {/* Real moving transparent golden dancing silhouette */}
          <img
            src={XV_CONFIG.media.danceSilhouette}
            alt="Silueta dorada de La Bella y la Bestia bailando"
            loading="lazy"
            className="mt-1.5 h-20 w-20 object-contain sm:h-24 sm:w-24"
          />
        </StoryCard>

        {/* ================= LÁMINA 10: CÓDIGO DE VESTIMENTA (FONDO SALÓN DE VELAS) ================= */}
        <StoryCard id="vestimenta" variant="ballroom">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-royal">
            Código de
          </p>
          <h2 className="font-display text-[clamp(1.25rem,5.4vw,1.65rem)] font-bold uppercase tracking-[0.14em] text-gold-dark">
            Vestimenta
          </h2>
          <p className="mt-0.5 font-script text-[clamp(2rem,8.2vw,2.6rem)] leading-tight text-royal-deep">
            {XV_CONFIG.dressCode.style}
          </p>

          <div className="mt-3 grid w-full grid-cols-2 gap-2 text-center">
            <div className="rounded-xl border border-gold/60 bg-white/85 px-2 py-3 shadow-sm">
              <DressIcon />
              <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-[0.14em] text-royal">
                Ellas
              </p>
              <p className="mt-1 font-serif text-[12px] font-semibold leading-snug text-royal-deep">
                Vestido cóctel o conjunto elegante
              </p>
            </div>
            <div className="rounded-xl border border-gold/60 bg-white/85 px-2 py-3 shadow-sm">
              <SuitIcon />
              <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-[0.14em] text-royal">
                Ellos
              </p>
              <p className="mt-1 font-serif text-[12px] font-semibold leading-snug text-royal-deep">
                Camisa y pantalón de vestir o blazer
              </p>
            </div>
          </div>

          <div className="mt-3.5 w-full rounded-xl border-2 border-gold bg-gradient-to-r from-gold-pale via-parchment to-gold-pale px-3 py-2.5 shadow-sm">
            <div className="flex items-center justify-center gap-1.5">
              <Crown className="h-4 w-4 text-gold-dark" />
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                Color reservado: {XV_CONFIG.dressCode.reservedColor}
              </span>
            </div>
            <p className="mt-1 font-serif text-[11.5px] font-semibold italic leading-snug text-royal-deep/95">
              {XV_CONFIG.dressCode.note}
            </p>
          </div>
        </StoryCard>

        {/* ================= LÁMINA 11: MESA DE REGALOS (FONDO PERGAMINO ROSA — ESPACIO GIGANTE!) ================= */}
        <StoryCard id="regalos" variant="rose">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-royal">
            Mesa de
          </p>
          <h2 className="font-display text-[clamp(1.25rem,5.4vw,1.65rem)] font-bold uppercase tracking-[0.14em] text-gold-dark">
            Regalos
          </h2>

          <ul className="mt-2.5 w-full max-w-[225px] space-y-1.5 text-left">
            {XV_CONFIG.gifts.items.map((item, idx) => {
              const Icon = GIFT_ICONS[idx % GIFT_ICONS.length]
              return (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-lg border border-gold/45 bg-white/80 px-3 py-1"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-royal" />
                  <span className="font-serif text-[13.5px] font-bold text-royal-deep">{item}</span>
                </li>
              )
            })}
          </ul>

          <p className="mt-2.5 font-serif text-[12px] font-semibold italic leading-snug text-royal-deep/95">
            Tu presencia es mi mejor regalo. Si deseas hacer un detalle por Yape:
          </p>

          <div className="mt-2 overflow-hidden rounded-xl border-2 border-gold bg-white p-1 shadow-md">
            <img
              src={XV_CONFIG.gifts.yapeQr}
              alt={`QR Yape de ${XV_CONFIG.gifts.yapeHolder}`}
              className="mx-auto h-36 w-auto rounded-lg object-contain sm:h-40"
              loading="lazy"
            />
          </div>

          <a
            href={XV_CONFIG.gifts.yapeQr}
            download="Yape-XV-Adriana-Milagros.jpg"
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-royal px-5 py-2 font-display text-[10px] font-bold uppercase tracking-[0.15em] text-gold-pale shadow transition hover:bg-royal-deep"
          >
            <Download className="h-3.5 w-3.5 text-gold-light" />
            Guardar QR
          </a>
        </StoryCard>

        {/* ================= LÁMINA 12: CONFIRMA TU ASISTENCIA (FONDO JARDÍN NOCHE ESTRELLADA — CERO CHOQUES!) ================= */}
        <StoryCard id="asistencia" variant="night">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-royal">
            Confirma tu
          </p>
          <h2 className="font-display text-[clamp(1.25rem,5.4vw,1.65rem)] font-bold uppercase tracking-[0.14em] text-gold-dark">
            Asistencia
          </h2>
          <p className="mt-1 font-serif text-[12px] font-semibold italic leading-snug text-royal-deep/90">
            Sin ti este día no sería igual. Agradeceré tu confirmación por WhatsApp.
          </p>

          <form onSubmit={handleRsvp} className="mt-3 w-full space-y-2 text-left">
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Tu nombre y apellido"
              className="w-full rounded-xl border border-gold/65 bg-white px-3 py-2 font-serif text-sm font-semibold text-royal-deep outline-none focus:border-royal"
            />

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setAttending('si')}
                className={`rounded-xl border py-2 font-sans text-[10px] font-bold uppercase tracking-[0.06em] transition ${
                  attending === 'si'
                    ? 'border-royal bg-royal text-gold-pale'
                    : 'border-gold/55 bg-white text-royal-deep'
                }`}
              >
                Sí, allí estaré
              </button>
              <button
                type="button"
                onClick={() => setAttending('no')}
                className={`rounded-xl border py-2 font-sans text-[10px] font-bold uppercase tracking-[0.06em] transition ${
                  attending === 'no'
                    ? 'border-royal bg-royal text-gold-pale'
                    : 'border-gold/55 bg-white text-royal-deep'
                }`}
              >
                No podré ir
              </button>
            </div>

            {attending === 'si' && (
              <div className="flex items-center justify-between rounded-xl border border-gold/55 bg-white px-3 py-1.5">
                <span className="font-display text-[9.5px] font-bold uppercase tracking-[0.1em] text-royal-deep">
                  Invitados
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-gold/70 bg-gold-pale text-royal-deep"
                    aria-label="Restar invitado"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center font-display text-sm font-bold text-royal-deep">
                    {guestCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-gold/70 bg-gold-pale text-royal-deep"
                    aria-label="Sumar invitado"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            )}

            <input
              type="text"
              value={guestNote}
              onChange={(e) => setGuestNote(e.target.value)}
              placeholder="Mensaje para Adriana (opcional)"
              className="w-full rounded-xl border border-gold/60 bg-white px-3 py-2 font-serif text-sm font-semibold text-royal-deep outline-none focus:border-royal"
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-royal py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-gold-pale shadow-md transition hover:bg-royal-deep active:scale-95"
            >
              <Check className="h-3.5 w-3.5 text-gold-light" />
              Confirmar
            </button>
          </form>

          <p className="mt-2 font-script text-2xl text-gold-dark">¡Te espero!</p>
        </StoryCard>

        {/* ================= FOOTER REAL & CRÉDITO DISCRETO CYP ================= */}
        <footer className="border-t border-gold/25 bg-gradient-to-b from-royal-deep to-[#060F24] px-5 pb-20 pt-9 text-center text-parchment">
          <Crown className="mx-auto h-5 w-5 text-gold-light/85" />
          <p className="gold-royal-text mt-2 font-script text-4xl">
            {XV_CONFIG.celebrant.shortName}
          </p>
          <p className="mt-0.5 font-display text-[10px] uppercase tracking-[0.28em] text-gold-pale/80">
            09 · 01 · 2027
          </p>

          <div className="mt-7 flex flex-col items-center gap-1 text-[10px] tracking-[0.12em] text-parchment/55">
            <a
              href={XV_CONFIG.branding.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-gold-light"
            >
              {XV_CONFIG.branding.label}
            </a>
            <div className="flex items-center gap-2.5 text-[9.5px] text-parchment/50">
              <a
                href={XV_CONFIG.branding.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-gold-light/40 underline-offset-2 transition hover:text-parchment"
              >
                Pedir uno igual
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={XV_CONFIG.branding.catalogUrl}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-gold-light/40 underline-offset-2 transition hover:text-parchment"
              >
                Ver modelos
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
