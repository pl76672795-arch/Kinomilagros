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
import RoyalCalendar from './components/RoyalCalendar'
import StoryCard from './components/StoryCard'
import { RoyalMusicCard, FloatingRoyalVinyl } from './components/RoyalPlayer'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

function DressIcon() {
  return (
    <svg className="mx-auto h-9 w-9 text-royal" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 6l2.5 4h5L23 6" />
      <path d="M14 10l-1.5 6.5h11L22 10" />
      <path d="M12.5 16.5L7.5 30h21l-5-13.5" />
      <path d="M12.5 16.5h11" stroke="#C89B3C" strokeWidth="1.8" />
    </svg>
  )
}

function GoldenWaltzSilhouette() {
  return (
    <div className="mt-5 flex flex-col items-center" aria-hidden="true">
      <svg className="h-24 w-24 drop-shadow-[0_4px_10px_rgba(184,134,37,0.35)]" viewBox="0 0 120 120" fill="none">
        <defs>
          <linearGradient id="goldWaltzGrad" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#9C711C" />
            <stop offset="45%" stopColor="#D9AC4B" />
            <stop offset="70%" stopColor="#F2D785" />
            <stop offset="100%" stopColor="#8C671E" />
          </linearGradient>
        </defs>
        {/* Noble partner silhouette (right) */}
        <path
          d="M66 20c3.6 0 6.5 2.9 6.5 6.5 0 2.5-1.4 4.7-3.5 5.8 3.2 1.8 6.4 5.2 7.5 10.5l3.2 16.5c.4 2.1-.6 4.2-2.4 5.2l-3.6 2 3.8 25.5c.3 2-1.2 3.8-3.2 3.8h-4.5c-1.5 0-2.8-1-3.1-2.5l-4.2-19.3-3.5 19.3c-.3 1.5-1.6 2.5-3.1 2.5h-4.2c-2 0-3.5-1.8-3.2-3.8l4.1-27.5-4.3-8.5c-1.3-2.6-.7-5.8 1.4-7.7l7.1-6.5c1.5-1.4 2.8-3.1 3.5-5-1.2-1.2-2-2.8-2-4.6 0-3.6 2.9-6.5 6.5-6.5z"
          fill="url(#goldWaltzGrad)"
        />
        {/* Princess in flowing golden ballgown (left) */}
        <path
          d="M49 27c3.3 0 6 2.7 6 6 0 2.1-1.1 4-2.7 5.1 2.4 1.5 4.9 3.6 7.5 5.4 1.8 1.2 2.4 3.5 1.4 5.4l-2.8 5.2c7.5 7.2 13.8 18.8 15.6 33.4.3 2.5-1.5 4.8-4 5.1-13.2 1.6-26.6 1.6-40.2 0-2.7-.3-4.5-2.9-3.9-5.5 3.6-15.4 10.2-26.7 16.9-33.5l-2.4-7.1c-.9-2.7.1-5.6 2.4-7.2l1.6-1.1c-1.3-1.1-2.1-2.8-2.1-4.6 0-3.3 2.7-6 6-6z"
          fill="url(#goldWaltzGrad)"
        />
        {/* Delicate floating sparkle stars */}
        <circle cx="28" cy="40" r="1.8" fill="#D9AC4B" opacity="0.85" />
        <circle cx="91" cy="34" r="2.1" fill="#D9AC4B" opacity="0.85" />
        <circle cx="86" cy="54" r="1.4" fill="#B88625" opacity="0.75" />
      </svg>
    </div>
  )
}

function SuitIcon() {
  return (
    <svg className="mx-auto h-9 w-9 text-royal" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 7l6 8 6-8" />
      <path d="M12 7L7 10.5V29h22V10.5L24 7" />
      <path d="M18 15v14" />
      <path d="M15.5 9.5L18 12l2.5-2.5" stroke="#C89B3C" strokeWidth="1.8" />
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
        {/* ================= LÁMINA 1: PORTADA BALCÓN REAL (CON BAILE ANIMADO EN EL BALCÓN) ================= */}
        <header className="relative w-full overflow-hidden bg-royal-deep">
          <div className="relative w-full" style={{ aspectRatio: '9 / 16' }}>
            <img
              src={XV_CONFIG.media.heroBalcony}
              alt="Balcón real de cuento de hadas"
              className="h-full w-full object-cover"
            />

            {/* Clean airy typography floating directly over the luminous sunlit sky (zero boxy card, safe inside curtains!) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-[17%] top-[32%] flex flex-col items-center text-center"
            >
              <span className="sky-text-glow font-display text-[clamp(9.5px,2.7vw,12px)] font-bold uppercase tracking-[0.26em] text-royal-deep">
                {XV_CONFIG.celebrant.eventTitle}
              </span>

              <h1 className="sky-text-glow mt-1 font-script text-[clamp(2.1rem,9.5vw,2.95rem)] leading-[1.02] text-royal-deep">
                {XV_CONFIG.celebrant.firstNames}
              </h1>

              <p className="sky-text-glow mt-0.5 font-serif text-[clamp(0.95rem,4vw,1.25rem)] font-bold italic leading-tight text-royal">
                {XV_CONFIG.celebrant.lastNames}
              </p>

              <div className="mt-2 border-y border-gold-dark/55 bg-parchment/55 px-3 py-0.5 backdrop-blur-[2px]">
                <span className="font-display text-[clamp(8.5px,2.4vw,10.5px)] font-bold uppercase tracking-[0.12em] text-royal-deep">
                  {XV_CONFIG.date.dayLabel} · {XV_CONFIG.date.year} · {XV_CONFIG.date.time}
                </span>
              </div>
            </motion.div>

            {/* Animated Belle & Beast Dancing Medallion right on the sunlit royal balcony */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-[5.5%] left-1/2 -translate-x-1/2"
            >
              <div className="relative h-36 w-36 overflow-hidden rounded-full border-[3px] border-gold-light bg-royal-deep p-0.5 shadow-[0_12px_36px_rgba(8,19,43,0.65)] ring-2 ring-gold/65 ring-offset-2 ring-offset-parchment/70 sm:h-40 sm:w-40">
                <img
                  src={XV_CONFIG.media.danceSticker}
                  alt="La Bella y la Bestia bailando en el balcón"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </header>

        {/* ================= LÁMINA 2: CUENTA REGRESIVA + CALENDARIO ENERO 2027 + 4 ACCESOS + MÚSICA ================= */}
        <StoryCard id="cuenta-regresiva">
          {urlParams.name && (
            <div className="mb-3 rounded-full border border-gold/60 bg-gold-pale/75 px-4 py-1">
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-royal-deep">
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
              <h2 className="mt-0.5 font-script text-4xl text-gold-dark">Cuenta Regresiva</h2>

              <div className="mt-4 grid w-full grid-cols-4 gap-2">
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
                    <span className="block font-display text-xl font-bold leading-none text-gold-light">
                      {String(c.val).padStart(2, '0')}
                    </span>
                    <span className="mt-1 block font-sans text-[8.5px] font-semibold uppercase tracking-[0.14em] text-gold-pale/85">
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Calendario Real Enero 2027 justo debajo de la cuenta regresiva */}
          <RoyalCalendar />

          <div className="mt-4 grid w-full grid-cols-2 gap-2.5">
            <a
              href={XV_CONFIG.date.googleCalendarUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-royal px-3 py-2.5 font-display text-[9.5px] font-semibold uppercase tracking-[0.12em] text-gold-pale shadow transition hover:bg-royal-deep"
            >
              <CalendarPlus className="h-3.5 w-3.5 shrink-0 text-gold-light" />
              <span>Google Cal</span>
            </a>
            <button
              type="button"
              onClick={downloadIcs}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/75 bg-white/85 px-3 py-2.5 font-sans text-[9.5px] font-bold uppercase tracking-[0.1em] text-royal-deep transition hover:bg-gold-pale"
            >
              <Download className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
              <span>iPhone (.ics)</span>
            </button>
          </div>

          {/* 4 Royal Blue Circular Buttons right under Hero (ONLY here, never sticky!) */}
          <nav
            aria-label="Accesos rápidos"
            className="mt-6 grid w-full grid-cols-4 gap-2 border-t border-gold/40 pt-5"
          >
            {[
              { href: '#recepcion', label: 'Ubicación en Maps', icon: MapPin },
              { href: '#asistencia', label: 'Confirmar asistencia', icon: UserCheck },
              { href: '#regalos', label: 'Mesa de regalos', icon: Gift },
              { href: '#vestimenta', label: 'Código de vestimenta', icon: Shirt },
            ].map((btn) => {
              const Icon = btn.icon
              return (
                <a
                  key={btn.href}
                  href={btn.href}
                  className="group flex flex-col items-center gap-1.5 text-center"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-gradient-to-b from-royal-light to-royal text-gold-pale shadow-md transition group-hover:scale-105 group-active:scale-95">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-sans text-[9.5px] font-bold leading-tight text-royal-deep">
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

        {/* ================= LÁMINA 3: CASTILLO — ÉRASE UNA VEZ UNA PRINCESA ================= */}
        <section
          className="relative w-full overflow-hidden border-t border-gold/30 bg-parchment"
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
            className="relative z-10 flex h-full flex-col items-center justify-center px-8 pb-24 pt-10 text-center"
          >
            <div className="w-full max-w-[300px] rounded-3xl bg-parchment/80 px-5 py-6 backdrop-blur-[3px] shadow-sm">
              <Crown className="mx-auto h-6 w-6 text-gold-dark" />
              <p className="mt-2 font-serif text-base italic text-royal-deep">Érase una vez</p>
              <p className="font-script text-[clamp(2.3rem,10vw,3rem)] leading-tight text-gold-dark">
                una princesa
              </p>
              <p className="mt-1 font-serif text-sm font-medium italic text-royal">
                Destinada a cumplir un sueño
              </p>
              <div className="mx-auto my-3 h-[1px] w-16 bg-gold/65" />
              <p className="font-serif text-base text-royal-deep">Los</p>
              <p className="font-script text-[clamp(2.3rem,10vw,3rem)] leading-none text-gold-dark">
                sueños
              </p>
              <p className="mt-1.5 font-serif text-sm font-medium leading-snug text-royal-deep">
                se cumplen y hoy uno de los míos se hace
              </p>
              <p className="font-script text-[clamp(2.3rem,10vw,3rem)] leading-tight text-gold-dark">
                realidad.
              </p>
            </div>
          </motion.div>
        </section>

        {/* ================= LÁMINA 4: SALÓN DEL TÉ — INVITACIÓN FORMAL ================= */}
        <section
          className="relative w-full overflow-hidden border-t border-gold/30 bg-royal-deep"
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
            className="relative z-10 flex h-full flex-col items-center justify-center px-[24%] pb-[33%] pt-[26%] text-center"
          >
            <p className="font-serif text-[clamp(11.5px,3.2vw,14px)] font-semibold leading-snug text-royal-deep">
              Con la bendición de Dios y el amor de mi familia te invito a celebrar mis
            </p>
            <p className="mt-1.5 font-display text-[clamp(1.35rem,6.5vw,2rem)] font-bold tracking-[0.14em] text-gold-dark">
              XV AÑOS
            </p>
            <p className="mt-1 font-script text-[clamp(1.75rem,7.5vw,2.45rem)] leading-none text-royal-deep">
              {XV_CONFIG.celebrant.firstNames}
            </p>
            <p className="mt-0.5 font-serif text-[clamp(12px,3.5vw,15px)] font-bold italic text-royal">
              {XV_CONFIG.celebrant.lastNames}
            </p>
            <p className="mt-2 font-serif text-[clamp(10.5px,2.9vw,13px)] italic leading-snug text-royal-deep/85">
              Espero compartir contigo este momento inolvidable.
            </p>
            <div className="mt-2.5 border-t border-gold/55 pt-1.5">
              <p className="font-display text-[clamp(9px,2.5vw,11px)] font-bold uppercase tracking-[0.12em] text-gold-dark">
                {XV_CONFIG.date.dayLabel} de {XV_CONFIG.date.year}
              </p>
              <p className="font-display text-[clamp(10px,2.8vw,12px)] font-bold tracking-[0.16em] text-royal-deep">
                {XV_CONFIG.date.time}
              </p>
            </div>
          </motion.div>
        </section>

        {/* ================= LÁMINA 5: AGRADECIMIENTO & MIS PADRES ================= */}
        <StoryCard id="padres">
          <h2 className="font-script text-5xl leading-none text-gold-dark">Gracias</h2>
          <p className="mt-4 max-w-[300px] font-serif text-[15px] leading-relaxed text-royal-deep">
            Hoy quiero agradecer a Dios y a la vida por permitirme llegar a este día tan especial y
            rodearme de tanto amor.
          </p>

          <div className="my-5 h-[1px] w-20 bg-gold/60" />

          <p className="font-display text-[11px] font-bold uppercase tracking-[0.26em] text-gold-dark">
            Mis Padres
          </p>
          <p className="mt-2.5 font-serif text-lg font-bold leading-snug text-royal-deep">
            {XV_CONFIG.parents.mother}
          </p>
          <p className="my-1 font-script text-3xl leading-none text-gold-dark">&amp;</p>
          <p className="font-serif text-lg font-bold leading-snug text-royal-deep">
            {XV_CONFIG.parents.father}
          </p>

          <p className="mt-5 max-w-[290px] font-serif text-sm italic leading-relaxed text-royal-deep/85">
            Gracias por cuidarme, guiarme y darme todo su cariño en cada etapa de mi vida.
          </p>
          <p className="mt-4 font-script text-4xl text-royal">{XV_CONFIG.celebrant.shortName}</p>
        </StoryCard>

        {/* ================= LÁMINA 6: MIS PADRINOS ================= */}
        <StoryCard id="padrinos">
          <Heart className="h-5 w-5 fill-crimson/15 text-crimson" />
          <p className="mt-2.5 font-display text-[10px] font-bold uppercase tracking-[0.26em] text-gold-dark">
            Con Mucho Cariño
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.14em] text-royal-deep">
            Mis Padrinos
          </h2>
          <div className="my-5 h-[1px] w-20 bg-gold/60" />
          <div className="space-y-4">
            {XV_CONFIG.godparents.map((gp) => (
              <p key={gp} className="font-serif text-xl font-bold leading-snug text-royal-deep">
                {gp}
              </p>
            ))}
          </div>
          <p className="mt-5 max-w-[280px] font-serif text-sm italic leading-relaxed text-royal-deep/85">
            Gracias por acompañarme y bendecir esta noche mágica.
          </p>
        </StoryCard>

        {/* ================= LÁMINA 7: RECEPCIÓN (MARIAM EVENTOS) ================= */}
        <StoryCard id="recepcion">
          <MapPin className="h-8 w-8 text-gold-dark" />
          <p className="mt-2 font-display text-[10px] font-bold uppercase tracking-[0.24em] text-royal">
            Lugar del Evento
          </p>
          <h2 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-[0.14em] text-gold-dark">
            Recepción
          </h2>

          <div className="my-4 h-[1px] w-16 bg-gold/55" />

          <p className="font-serif text-2xl font-bold text-royal-deep">{XV_CONFIG.venue.name}</p>
          <p className="mt-1.5 font-serif text-base font-semibold text-royal-deep/90">
            {XV_CONFIG.venue.address}
          </p>
          <p className="mt-0.5 font-serif text-sm italic text-royal-deep/80">
            {XV_CONFIG.venue.sector}
          </p>

          <div className="mt-4 rounded-full border border-gold/55 bg-gold-pale/75 px-4 py-1.5">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-royal-deep">
              {XV_CONFIG.date.dayLabel} · {XV_CONFIG.date.time}
            </p>
          </div>

          <div className="mt-6 flex w-full flex-col gap-2.5">
            <a
              href={XV_CONFIG.venue.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-royal px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-pale shadow-md transition hover:bg-royal-deep"
            >
              <MapPin className="h-4 w-4 text-gold-light" />
              Ver ubicación en Maps
            </a>
            <button
              type="button"
              onClick={() =>
                copyText(
                  `${XV_CONFIG.venue.name}, ${XV_CONFIG.venue.address}, ${XV_CONFIG.venue.sector}`,
                  'Dirección'
                )
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/70 bg-white/85 px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-royal-deep transition hover:bg-gold-pale"
            >
              <Copy className="h-3.5 w-3.5 text-gold-dark" />
              Copiar dirección
            </button>
          </div>

          <GoldenWaltzSilhouette />
        </StoryCard>

        {/* ================= LÁMINA 8: CÓDIGO DE VESTIMENTA (CON ÍCONOS + DORADO RESERVADO) ================= */}
        <StoryCard id="vestimenta">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-royal">
            Código de
          </p>
          <h2 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-[0.14em] text-gold-dark">
            Vestimenta
          </h2>
          <p className="mt-1 font-script text-4xl text-royal-deep">{XV_CONFIG.dressCode.style}</p>
          <p className="mt-1 font-serif text-sm italic text-royal-deep/85">
            Ven con tu mejor elegancia para una noche de cuento.
          </p>

          <div className="mt-5 grid w-full grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl border border-gold/60 bg-white/90 px-3 py-4 shadow-sm">
              <DressIcon />
              <p className="mt-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-royal">
                Ellas
              </p>
              <p className="mt-1 font-serif text-sm leading-snug text-royal-deep">
                Vestido cóctel o conjunto elegante
              </p>
            </div>
            <div className="rounded-2xl border border-gold/60 bg-white/90 px-3 py-4 shadow-sm">
              <SuitIcon />
              <p className="mt-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-royal">
                Ellos
              </p>
              <p className="mt-1 font-serif text-sm leading-snug text-royal-deep">
                Camisa y pantalón de vestir o blazer
              </p>
            </div>
          </div>

          <div className="mt-5 w-full rounded-2xl border-2 border-gold bg-gradient-to-r from-gold-pale via-parchment to-gold-pale px-4 py-3.5 shadow-sm">
            <div className="flex items-center justify-center gap-1.5">
              <Crown className="h-4 w-4 text-gold-dark" />
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                Color reservado: {XV_CONFIG.dressCode.reservedColor}
              </span>
            </div>
            <p className="mt-1 font-serif text-xs italic text-royal-deep/90">
              {XV_CONFIG.dressCode.note}
            </p>
          </div>
        </StoryCard>

        {/* ================= LÁMINA 9: MESA DE REGALOS (LISTA CON ÍCONOS + QR YAPE) ================= */}
        <StoryCard id="regalos">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-royal">
            Mesa de
          </p>
          <h2 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-[0.14em] text-gold-dark">
            Regalos
          </h2>

          <ul className="mt-4 w-full max-w-[235px] space-y-2 text-left">
            {XV_CONFIG.gifts.items.map((item, idx) => {
              const Icon = GIFT_ICONS[idx % GIFT_ICONS.length]
              return (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-gold/40 bg-white/75 px-3.5 py-2 shadow-sm"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-royal/10 text-royal">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-serif text-[15px] font-semibold text-royal-deep">
                    {item}
                  </span>
                </li>
              )
            })}
          </ul>

          <p className="mt-4 max-w-[290px] font-serif text-sm italic text-royal-deep/90">
            Tu presencia es mi mejor regalo. Si deseas hacer un detalle por Yape:
          </p>

          <div className="mt-3.5 overflow-hidden rounded-2xl border-2 border-gold bg-white p-1.5 shadow-lg">
            <img
              src={XV_CONFIG.gifts.yapeQr}
              alt={`QR Yape de ${XV_CONFIG.gifts.yapeHolder}`}
              className="mx-auto h-52 w-auto rounded-xl object-contain"
              loading="lazy"
            />
          </div>

          <a
            href={XV_CONFIG.gifts.yapeQr}
            download="Yape-XV-Adriana-Milagros.jpg"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-royal px-6 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-pale shadow-md transition hover:bg-royal-deep"
          >
            <Download className="h-4 w-4 text-gold-light" />
            Guardar QR de Yape
          </a>
        </StoryCard>

        {/* ================= LÁMINA 10: CONFIRMA TU ASISTENCIA ================= */}
        <StoryCard id="asistencia">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-royal">
            Confirma tu
          </p>
          <h2 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-[0.14em] text-gold-dark">
            Asistencia
          </h2>
          <p className="mt-2 max-w-[280px] font-serif text-sm italic text-royal-deep/85">
            Sin ti este día no sería igual. Agradeceré tu confirmación por WhatsApp.
          </p>

          <form onSubmit={handleRsvp} className="mt-5 w-full space-y-3 text-left">
            <div>
              <label className="mb-1 block font-display text-[10px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                Tu nombre
              </label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Nombre y apellido"
                className="w-full rounded-xl border border-gold/65 bg-white px-3.5 py-2.5 font-serif text-base text-royal-deep outline-none focus:border-royal"
              />
            </div>

            <div>
              <label className="mb-1 block font-display text-[10px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                ¿Vas a venir?
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setAttending('si')}
                  className={`rounded-xl border py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.08em] transition ${
                    attending === 'si'
                      ? 'border-royal bg-royal text-gold-pale shadow-sm'
                      : 'border-gold/55 bg-white text-royal-deep'
                  }`}
                >
                  Sí, allí estaré
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  className={`rounded-xl border py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.08em] transition ${
                    attending === 'no'
                      ? 'border-royal bg-royal text-gold-pale shadow-sm'
                      : 'border-gold/55 bg-white text-royal-deep'
                  }`}
                >
                  No podré ir
                </button>
              </div>
            </div>

            {attending === 'si' && (
              <div className="flex items-center justify-between rounded-xl border border-gold/55 bg-white px-3.5 py-2">
                <span className="font-display text-[10px] font-bold uppercase tracking-[0.12em] text-royal-deep">
                  Invitados
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/70 bg-gold-pale text-royal-deep"
                    aria-label="Restar invitado"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center font-display text-base font-bold text-royal-deep">
                    {guestCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/70 bg-gold-pale text-royal-deep"
                    aria-label="Sumar invitado"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            <input
              type="text"
              value={guestNote}
              onChange={(e) => setGuestNote(e.target.value)}
              placeholder="Mensaje para Adriana (opcional)"
              className="w-full rounded-xl border border-gold/60 bg-white px-3.5 py-2.5 font-serif text-base text-royal-deep outline-none focus:border-royal"
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-royal py-3 font-display text-xs font-bold uppercase tracking-[0.2em] text-gold-pale shadow-md transition hover:bg-royal-deep active:scale-95"
            >
              <Check className="h-4 w-4 text-gold-light" />
              Confirmar
            </button>
          </form>

          <p className="mt-4 font-script text-3xl text-gold-dark">¡Te espero!</p>
        </StoryCard>

        {/* ================= CIERRE CINEMATOGRÁFICO: EL VALS COMPLETO ================= */}
        <section
          id="vals-final"
          className="relative border-t border-gold/30 bg-gradient-to-b from-royal-deep via-[#0A1836] to-royal-deep px-5 py-12 text-center text-parchment"
        >
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <Sparkles className="mx-auto h-5 w-5 text-gold-light" />
            <p className="mt-2 font-display text-[10px] font-bold uppercase tracking-[0.26em] text-gold-light">
              Un Cuento Hecho Realidad
            </p>
            <h2 className="mt-1 font-script text-4xl text-gold-pale">El Vals Encantado</h2>

            <div className="mx-auto mt-5 overflow-hidden rounded-2xl border-2 border-gold/75 bg-[#060F24] p-1 shadow-[0_14px_40px_rgba(0,0,0,0.65)] ring-1 ring-gold-light/35">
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

            <p className="mx-auto mt-4 max-w-[300px] font-serif text-xs italic leading-relaxed text-gold-pale/85">
              “La magia existe cuando compartimos los sueños con quienes más queremos.”
            </p>
          </motion.div>
        </section>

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
