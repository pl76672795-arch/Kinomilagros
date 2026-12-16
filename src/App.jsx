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
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13 6l2.5 4h5L23 6" />
      <path d="M14 10l-1.5 6.5h11L22 10" />
      <path d="M12.5 16.5L7.5 30h21l-5-13.5" />
      <path d="M12.5 16.5h11" stroke="#C89B3C" strokeWidth="1.8" />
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
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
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

            {/* Clean airy typography floating directly on the sunlit sky (zero boxy card!) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-[17%] top-[31%] flex flex-col items-center text-center"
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

        {/* ================= LÁMINA 2: CUENTA REGRESIVA + CALENDARIO + 4 ACCESOS + MÚSICA (SIN HOJA ENCIMA!) ================= */}
        <StoryCard id="cuenta-regresiva" tall>
          {urlParams.name && (
            <div className="mb-2 rounded-full border border-gold/60 bg-gold-pale/75 px-3.5 py-0.5">
              <p className="font-sans text-[9.5px] font-bold uppercase tracking-[0.14em] text-royal-deep">
                Pase para {urlParams.name}
                {urlParams.passes ? ` · ${urlParams.passes}` : ''}
              </p>
            </div>
          )}

          {countdown.isFinished ? (
            <p className="font-serif text-lg font-bold italic text-royal-deep">
              {XV_CONFIG.celebrant.greeting}
            </p>
          ) : (
            <>
              <p className="font-display text-[9.5px] font-bold uppercase tracking-[0.24em] text-royal">
                Falta Muy Poco
              </p>
              <h2 className="font-script text-3xl text-gold-dark sm:text-4xl">Cuenta Regresiva</h2>

              <div className="mt-2.5 grid w-full grid-cols-4 gap-1.5">
                {[
                  { label: 'Días', val: countdown.days },
                  { label: 'Hrs', val: countdown.hours },
                  { label: 'Min', val: countdown.minutes },
                  { label: 'Seg', val: countdown.seconds },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="rounded-xl border border-gold/65 bg-gradient-to-b from-royal to-royal-deep px-1 py-2 text-parchment shadow-sm"
                  >
                    <span className="block font-display text-base font-bold leading-none text-gold-light sm:text-lg">
                      {String(c.val).padStart(2, '0')}
                    </span>
                    <span className="mt-0.5 block font-sans text-[7.5px] font-semibold uppercase tracking-[0.12em] text-gold-pale/85">
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Calendario Real Enero 2027 debajo de la cuenta regresiva */}
          <RoyalCalendar />

          <div className="mt-3 grid w-full grid-cols-2 gap-1.5">
            <a
              href={XV_CONFIG.date.googleCalendarUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-full bg-royal px-2.5 py-2 font-display text-[8.5px] font-semibold uppercase tracking-[0.1em] text-gold-pale shadow transition hover:bg-royal-deep"
            >
              <CalendarPlus className="h-3 w-3 shrink-0 text-gold-light" />
              <span>Google Cal</span>
            </a>
            <button
              type="button"
              onClick={downloadIcs}
              className="inline-flex items-center justify-center gap-1 rounded-full border border-gold/75 bg-white/80 px-2.5 py-2 font-sans text-[8.5px] font-bold uppercase tracking-[0.08em] text-royal-deep transition hover:bg-gold-pale"
            >
              <Download className="h-3 w-3 shrink-0 text-gold-dark" />
              <span>iPhone (.ics)</span>
            </button>
          </div>

          {/* 4 Royal Blue Circular Buttons ONLY below Hero */}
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

        {/* ================= LÁMINA 3: EL VALS ENCANTADO (SUBIDO ARRIBA COMO PEDISTE!) ================= */}
        <section
          id="vals-final"
          className="relative border-y border-gold/35 bg-gradient-to-b from-royal-deep via-[#0A1836] to-royal-deep px-5 py-9 text-center text-parchment"
        >
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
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
          </motion.div>
        </section>

        {/* ================= LÁMINA 4: CASTILLO — ÉRASE UNA VEZ UNA PRINCESA (SIN HOJA TAPANDO EL CASTILLO!) ================= */}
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
            <p className="sky-text-glow mt-2 font-serif text-base italic text-royal-deep">
              Érase una vez
            </p>
            <p className="sky-text-glow font-script text-[clamp(2.4rem,10vw,3.1rem)] leading-tight text-gold-dark">
              una princesa
            </p>
            <p className="sky-text-glow mt-1 font-serif text-sm font-semibold italic text-royal">
              Destinada a cumplir un sueño
            </p>
            <div className="mx-auto my-3 h-[1px] w-16 bg-gold/70" />
            <p className="sky-text-glow font-serif text-base text-royal-deep">Los</p>
            <p className="sky-text-glow font-script text-[clamp(2.4rem,10vw,3.1rem)] leading-none text-gold-dark">
              sueños
            </p>
            <p className="sky-text-glow mt-1.5 max-w-[230px] font-serif text-sm font-semibold leading-snug text-royal-deep">
              se cumplen y hoy uno de los míos se hace
            </p>
            <p className="sky-text-glow font-script text-[clamp(2.4rem,10vw,3.1rem)] leading-tight text-gold-dark">
              realidad.
            </p>
          </motion.div>
        </section>

        {/* ================= LÁMINA 5: SALÓN DEL TÉ — INVITACIÓN FORMAL ================= */}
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

        {/* ================= LÁMINA 6: AGRADECIMIENTO & MIS PADRES ================= */}
        <StoryCard id="padres">
          <h2 className="font-script text-[clamp(2.2rem,9vw,2.9rem)] leading-none text-gold-dark">
            Gracias
          </h2>
          <p className="mt-2 font-serif text-[clamp(11.5px,3.2vw,13.5px)] leading-snug text-royal-deep">
            Hoy quiero agradecer a Dios y a la vida por permitirme llegar a este día tan especial y
            rodearme de tanto amor.
          </p>

          <div className="my-2.5 h-[1px] w-14 bg-gold/60" />

          <p className="font-display text-[9.5px] font-bold uppercase tracking-[0.24em] text-gold-dark">
            Mis Padres
          </p>
          <p className="mt-1 font-serif text-[clamp(13px,3.8vw,16px)] font-bold leading-snug text-royal-deep">
            {XV_CONFIG.parents.mother}
          </p>
          <p className="font-script text-xl leading-none text-gold-dark">&amp;</p>
          <p className="font-serif text-[clamp(13px,3.8vw,16px)] font-bold leading-snug text-royal-deep">
            {XV_CONFIG.parents.father}
          </p>

          <p className="mt-2 font-serif text-[clamp(10.5px,2.9vw,12.5px)] italic leading-snug text-royal-deep/85">
            Gracias por cuidarme, guiarme y darme todo su cariño en cada etapa de mi vida.
          </p>
          <p className="mt-1.5 font-script text-[clamp(1.6rem,6.5vw,2.1rem)] text-royal">
            {XV_CONFIG.celebrant.shortName}
          </p>
        </StoryCard>

        {/* ================= LÁMINA 7: MIS PADRINOS ================= */}
        <StoryCard id="padrinos">
          <Heart className="h-5 w-5 fill-crimson/15 text-crimson" />
          <p className="mt-1.5 font-display text-[9.5px] font-bold uppercase tracking-[0.24em] text-gold-dark">
            Con Mucho Cariño
          </p>
          <h2 className="mt-0.5 font-display text-[clamp(1.1rem,5vw,1.45rem)] font-bold uppercase tracking-[0.14em] text-royal-deep">
            Mis Padrinos
          </h2>
          <div className="my-3 h-[1px] w-16 bg-gold/60" />
          <div className="space-y-3">
            {XV_CONFIG.godparents.map((gp) => (
              <p
                key={gp}
                className="font-serif text-[clamp(15px,4.4vw,19px)] font-bold leading-snug text-royal-deep"
              >
                {gp}
              </p>
            ))}
          </div>
          <p className="mt-3.5 font-serif text-[clamp(11px,3vw,13px)] italic leading-snug text-royal-deep/85">
            Gracias por acompañarme y bendecir esta noche mágica.
          </p>
        </StoryCard>

        {/* ================= LÁMINA 8: RECEPCIÓN + SILUETA DORADA ANIMADA REAL ================= */}
        <StoryCard id="recepcion">
          <h2 className="font-display text-[clamp(1.15rem,5vw,1.5rem)] font-bold uppercase tracking-[0.16em] text-gold-dark">
            Recepción
          </h2>
          <MapPin className="mt-1.5 h-5 w-5 text-gold-dark" />
          <p className="mt-1 font-serif text-[clamp(1.25rem,5.4vw,1.6rem)] font-bold leading-tight text-royal-deep">
            {XV_CONFIG.venue.name}
          </p>
          <p className="mt-0.5 font-serif text-[clamp(11.5px,3.2vw,13.5px)] font-semibold leading-tight text-royal-deep/90">
            {XV_CONFIG.venue.address}
          </p>
          <p className="font-serif text-[clamp(10.5px,2.9vw,12px)] italic text-royal-deep/80">
            {XV_CONFIG.venue.sector}
          </p>
          <p className="mt-1 font-display text-[9px] font-bold uppercase tracking-[0.14em] text-gold-dark">
            {XV_CONFIG.date.dayLabel} · {XV_CONFIG.date.time}
          </p>

          <div className="mt-2.5 flex w-full flex-col gap-1.5">
            <a
              href={XV_CONFIG.venue.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-royal px-4 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-pale shadow-md transition hover:bg-royal-deep"
            >
              <MapPin className="h-3.5 w-3.5 text-gold-light" />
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
              className="inline-flex items-center justify-center gap-1 rounded-full border border-gold/65 bg-white/75 px-3 py-1.5 font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-royal-deep transition hover:bg-gold-pale"
            >
              <Copy className="h-3 w-3 text-gold-dark" />
              Copiar dirección
            </button>
          </div>

          {/* Real moving transparent golden dancing silhouette extracted from the sample! */}
          <img
            src={XV_CONFIG.media.danceSilhouette}
            alt="Silueta dorada de La Bella y la Bestia bailando"
            loading="lazy"
            className="mt-2 h-24 w-24 object-contain sm:h-28 sm:w-28"
          />
        </StoryCard>

        {/* ================= LÁMINA 9: CÓDIGO DE VESTIMENTA (ÍCONOS + DORADO RESERVADO) ================= */}
        <StoryCard id="vestimenta">
          <p className="font-display text-[9px] font-bold uppercase tracking-[0.22em] text-royal">
            Código de
          </p>
          <h2 className="font-display text-[clamp(1.1rem,5vw,1.45rem)] font-bold uppercase tracking-[0.14em] text-gold-dark">
            Vestimenta
          </h2>
          <p className="mt-0.5 font-script text-[clamp(1.9rem,7.5vw,2.45rem)] leading-tight text-royal-deep">
            {XV_CONFIG.dressCode.style}
          </p>

          <div className="mt-2.5 grid w-full grid-cols-2 gap-2 text-center">
            <div className="rounded-xl border border-gold/55 bg-white/80 px-2 py-2.5 shadow-sm">
              <DressIcon />
              <p className="mt-1 font-display text-[9.5px] font-bold uppercase tracking-[0.14em] text-royal">
                Ellas
              </p>
              <p className="mt-0.5 font-serif text-[11px] leading-tight text-royal-deep">
                Vestido cóctel o conjunto elegante
              </p>
            </div>
            <div className="rounded-xl border border-gold/55 bg-white/80 px-2 py-2.5 shadow-sm">
              <SuitIcon />
              <p className="mt-1 font-display text-[9.5px] font-bold uppercase tracking-[0.14em] text-royal">
                Ellos
              </p>
              <p className="mt-0.5 font-serif text-[11px] leading-tight text-royal-deep">
                Camisa y pantalón de vestir o blazer
              </p>
            </div>
          </div>

          <div className="mt-3 w-full rounded-xl border-[1.5px] border-gold bg-gradient-to-r from-gold-pale via-parchment to-gold-pale px-2.5 py-2 shadow-sm">
            <div className="flex items-center justify-center gap-1">
              <Crown className="h-3.5 w-3.5 text-gold-dark" />
              <span className="font-display text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                Color reservado: {XV_CONFIG.dressCode.reservedColor}
              </span>
            </div>
            <p className="mt-0.5 font-serif text-[10.5px] italic leading-tight text-royal-deep/90">
              {XV_CONFIG.dressCode.note}
            </p>
          </div>
        </StoryCard>

        {/* ================= LÁMINA 10: MESA DE REGALOS (LISTA CON ÍCONOS + QR YAPE) ================= */}
        <StoryCard id="regalos" tall>
          <p className="font-display text-[9.5px] font-bold uppercase tracking-[0.22em] text-royal">
            Mesa de
          </p>
          <h2 className="font-display text-[clamp(1.15rem,5vw,1.45rem)] font-bold uppercase tracking-[0.14em] text-gold-dark">
            Regalos
          </h2>

          <ul className="mt-2.5 w-full max-w-[215px] space-y-1.5 text-left">
            {XV_CONFIG.gifts.items.map((item, idx) => {
              const Icon = GIFT_ICONS[idx % GIFT_ICONS.length]
              return (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-lg border border-gold/35 bg-white/70 px-2.5 py-1"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-royal" />
                  <span className="font-serif text-[13px] font-semibold text-royal-deep">
                    {item}
                  </span>
                </li>
              )
            })}
          </ul>

          <p className="mt-2.5 font-serif text-[11.5px] italic leading-snug text-royal-deep/90">
            Tu presencia es mi mejor regalo. Si deseas hacer un detalle por Yape:
          </p>

          <div className="mt-2 overflow-hidden rounded-xl border-2 border-gold bg-white p-1 shadow-md">
            <img
              src={XV_CONFIG.gifts.yapeQr}
              alt={`QR Yape de ${XV_CONFIG.gifts.yapeHolder}`}
              className="mx-auto h-40 w-auto rounded-lg object-contain"
              loading="lazy"
            />
          </div>

          <a
            href={XV_CONFIG.gifts.yapeQr}
            download="Yape-XV-Adriana-Milagros.jpg"
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-royal px-5 py-2 font-display text-[9.5px] font-semibold uppercase tracking-[0.15em] text-gold-pale shadow transition hover:bg-royal-deep"
          >
            <Download className="h-3.5 w-3.5 text-gold-light" />
            Guardar QR
          </a>
        </StoryCard>

        {/* ================= LÁMINA 11: CONFIRMA TU ASISTENCIA ================= */}
        <StoryCard id="asistencia" tall>
          <p className="font-display text-[9.5px] font-bold uppercase tracking-[0.22em] text-royal">
            Confirma tu
          </p>
          <h2 className="font-display text-[clamp(1.15rem,5vw,1.45rem)] font-bold uppercase tracking-[0.14em] text-gold-dark">
            Asistencia
          </h2>
          <p className="mt-1 font-serif text-[11.5px] italic leading-snug text-royal-deep/85">
            Sin ti este día no sería igual. Agradeceré tu confirmación por WhatsApp.
          </p>

          <form onSubmit={handleRsvp} className="mt-3 w-full space-y-2 text-left">
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Tu nombre y apellido"
              className="w-full rounded-xl border border-gold/65 bg-white/95 px-3 py-2 font-serif text-sm text-royal-deep outline-none focus:border-royal"
            />

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setAttending('si')}
                className={`rounded-xl border py-2 font-sans text-[10px] font-bold uppercase tracking-[0.06em] transition ${
                  attending === 'si'
                    ? 'border-royal bg-royal text-gold-pale'
                    : 'border-gold/55 bg-white/90 text-royal-deep'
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
                    : 'border-gold/55 bg-white/90 text-royal-deep'
                }`}
              >
                No podré ir
              </button>
            </div>

            {attending === 'si' && (
              <div className="flex items-center justify-between rounded-xl border border-gold/55 bg-white/90 px-3 py-1.5">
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
              className="w-full rounded-xl border border-gold/60 bg-white/95 px-3 py-2 font-serif text-sm text-royal-deep outline-none focus:border-royal"
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-royal py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-gold-pale shadow-md transition hover:bg-royal-deep active:scale-95"
            >
              <Check className="h-3.5 w-3.5 text-gold-light" />
              Confirmar
            </button>
          </form>

          <p className="mt-2.5 font-script text-2xl text-gold-dark">¡Te espero!</p>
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
