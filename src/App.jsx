import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import {
  CalendarPlus,
  Check,
  Copy,
  Crown,
  Download,
  Gift,
  Heart,
  MapPin,
  Minus,
  Plus,
  Shirt,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import { XV_CONFIG } from './config/xvConfig'
import BookGate from './components/BookGate'
import EnchantedParticles from './components/EnchantedParticles'
import PasesGenerator from './components/PasesGenerator'
import { RoyalMusicCard, FloatingRoyalVinyl } from './components/RoyalPlayer'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
}

function useCountdown(targetIso) {
  const calc = () => {
    const diff = Math.max(0, new Date(targetIso).getTime() - Date.now())
    return {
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

function MedallionPage({ id, children }) {
  return (
    <section
      id={id}
      className="relative w-full scroll-mt-4 overflow-hidden bg-royal-deep"
      style={{ aspectRatio: '9 / 16' }}
    >
      <img
        src={XV_CONFIG.media.medallionPage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-[17%] pb-[21%] pt-[22%] text-center"
      >
        {children}
      </motion.div>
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
      startMusic()
    }
  }

  const restartMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    setCurrentTime(0)
    startMusic()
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

      {/* Thin unobtrusive royal gold scroll bar */}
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
      <main className="mx-auto max-w-[460px] bg-royal-deep shadow-[0_0_80px_rgba(0,0,0,0.65)]">
        {/* ================= LÁMINA 1: PORTADA BALCÓN REAL (BELLA Y BESTIA BAILANDO) ================= */}
        <header className="relative w-full overflow-hidden bg-royal-deep">
          <div className="relative w-full" style={{ aspectRatio: '9 / 16' }}>
            <img
              src={XV_CONFIG.media.heroBalcony}
              alt="Balcón real de La Bella y la Bestia"
              className="h-full w-full object-cover"
            />

            {/* Typography cleanly positioned in the luminous sky between chandelier & dancers */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-[13%] top-[36%] flex flex-col items-center rounded-3xl px-3 py-3 text-center"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(252,248,238,0.82) 0%, rgba(252,248,238,0.45) 62%, transparent 100%)',
              }}
            >
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-royal">
                {XV_CONFIG.celebrant.eventTitle}
              </span>

              <h1 className="mt-1 font-script text-[2.65rem] leading-[1.02] text-royal-deep drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)] sm:text-[3rem]">
                {XV_CONFIG.celebrant.firstNames}
              </h1>

              <p className="font-serif text-[1.15rem] font-semibold italic leading-tight text-royal">
                {XV_CONFIG.celebrant.lastNames}
              </p>

              <div className="mt-1.5 flex items-center gap-2 border-y border-gold/60 px-3 py-1">
                <span className="font-display text-[10px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                  {XV_CONFIG.date.dayLabel} · {XV_CONFIG.date.year} · {XV_CONFIG.date.time}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Floating Greeting + 4 Royal Quick Buttons + Royal Music Card (ONLY below Hero!) */}
          <div className="relative z-20 -mt-10 bg-gradient-to-b from-transparent via-royal-deep/95 to-royal-deep px-4 pb-8 pt-2 text-center">
            <div className="mx-auto max-w-[300px] rounded-2xl border border-gold/65 bg-parchment/95 px-4 py-2.5 shadow-lg">
              <p className="font-serif text-base font-semibold italic text-royal-deep">
                {XV_CONFIG.celebrant.greeting}
              </p>
              {urlParams.name && (
                <p className="mt-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                  Pase para {urlParams.name}
                  {urlParams.passes ? ` · ${urlParams.passes}` : ''}
                </p>
              )}
            </div>

            {/* 4 Royal Blue Circular Buttons right under Hero */}
            <nav
              aria-label="Accesos rápidos"
              className="mx-auto mt-5 grid max-w-[350px] grid-cols-4 gap-2"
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
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-light/85 bg-gradient-to-b from-royal-light to-royal text-gold-pale shadow-lg transition group-hover:scale-105 group-active:scale-95">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-sans text-[9.5px] font-semibold leading-tight text-gold-pale/95">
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
          </div>
        </header>

        {/* ================= LÁMINA 2: CASTILLO — ÉRASE UNA VEZ UNA PRINCESA ================= */}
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
            viewport={{ once: true, amount: 0.25 }}
            className="relative z-10 flex h-full flex-col items-center justify-center px-10 pb-24 pt-12 text-center"
          >
            <div className="medallion-halo rounded-3xl px-6 py-7">
              <Crown className="mx-auto h-7 w-7 text-gold-dark" />
              <p className="mt-3 font-serif text-lg italic text-royal-deep">Érase una vez</p>
              <p className="font-script text-5xl text-gold-dark">una princesa</p>
              <p className="mt-2 font-serif text-base font-medium italic text-royal">
                Destinada a cumplir un sueño
              </p>
              <div className="mx-auto my-3 h-[1px] w-16 bg-gold/60" />
              <p className="font-serif text-lg text-royal-deep">Los</p>
              <p className="font-script text-5xl leading-none text-gold-dark">sueños</p>
              <p className="mt-1 font-serif text-base font-medium text-royal-deep">
                se cumplen y hoy uno de los míos se hace
              </p>
              <p className="font-script text-5xl text-gold-dark">realidad.</p>
            </div>
          </motion.div>
        </section>

        {/* ================= LÁMINA 3: SALÓN DEL TÉ — INVITACIÓN FORMAL ================= */}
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
            viewport={{ once: true, amount: 0.25 }}
            className="relative z-10 flex h-full flex-col items-center justify-center px-[23%] pb-[31%] pt-[26%] text-center"
          >
            <p className="font-serif text-sm font-semibold leading-snug text-royal-deep sm:text-base">
              Con la bendición de Dios y el amor de mi familia te invito a celebrar mis
            </p>
            <p className="mt-2 font-display text-3xl font-bold tracking-[0.14em] text-gold-dark sm:text-4xl">
              XV AÑOS
            </p>
            <p className="mt-2 font-script text-4xl leading-none text-royal-deep sm:text-[2.6rem]">
              {XV_CONFIG.celebrant.firstNames}
            </p>
            <p className="mt-0.5 font-serif text-base font-semibold italic text-royal">
              {XV_CONFIG.celebrant.lastNames}
            </p>
            <p className="mt-3 font-serif text-xs italic leading-snug text-royal-deep/85 sm:text-sm">
              Espero compartir contigo este momento inolvidable.
            </p>
            <div className="mt-3 border-t border-gold/55 pt-2">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                {XV_CONFIG.date.dayLabel} de {XV_CONFIG.date.year}
              </p>
              <p className="font-display text-xs font-bold tracking-[0.18em] text-royal-deep">
                {XV_CONFIG.date.time}
              </p>
            </div>
          </motion.div>
        </section>

        {/* ================= LÁMINA 4: CUENTA REGRESIVA EN VIVO ================= */}
        <MedallionPage id="cuenta-regresiva">
          <div className="relative mb-2.5">
            <div className="h-32 w-32 overflow-hidden rounded-full border-[3px] border-gold bg-royal-deep p-0.5 shadow-[0_8px_28px_rgba(200,155,60,0.45)] ring-2 ring-gold-light/60 ring-offset-2 ring-offset-parchment sm:h-36 sm:w-36">
              <img
                src={XV_CONFIG.media.danceSticker}
                alt="La Bella y la Bestia bailando"
                loading="lazy"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-full border border-gold-light bg-royal-deep px-2.5 py-0.5 font-display text-[8px] font-semibold uppercase tracking-[0.2em] text-gold-pale shadow">
              Vals Real
            </span>
          </div>
          <h2 className="mt-2 font-display text-lg font-bold uppercase tracking-[0.16em] text-gold-dark">
            Falta Muy Poco
          </h2>
          <p className="mt-1 font-serif text-sm italic text-royal-deep/85">
            {XV_CONFIG.date.fullText}
          </p>

          <div className="mt-4 grid w-full grid-cols-4 gap-1.5">
            {[
              { label: 'Días', val: countdown.days },
              { label: 'Hrs', val: countdown.hours },
              { label: 'Min', val: countdown.minutes },
              { label: 'Seg', val: countdown.seconds },
            ].map((c) => (
              <div
                key={c.label}
                className="rounded-xl border border-gold/50 bg-royal-deep px-1 py-2.5 text-parchment shadow-sm"
              >
                <span className="block font-display text-lg font-bold text-gold-light">
                  {String(c.val).padStart(2, '0')}
                </span>
                <span className="block font-sans text-[8px] font-semibold uppercase tracking-[0.14em] text-gold-pale/80">
                  {c.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex w-full flex-col gap-2">
            <a
              href={XV_CONFIG.date.googleCalendarUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-royal px-4 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-pale shadow transition hover:bg-royal-deep"
            >
              <CalendarPlus className="h-3.5 w-3.5 text-gold-light" />
              Agendar en Google Calendar
            </a>
            <button
              type="button"
              onClick={downloadIcs}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/65 bg-parchment px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-royal-deep transition hover:bg-gold-pale"
            >
              <Download className="h-3.5 w-3.5 text-gold-dark" />
              Apple / iPhone (.ics)
            </button>
          </div>
        </MedallionPage>

        {/* ================= LÁMINA 5: AGRADECIMIENTO & MIS PADRES ================= */}
        <MedallionPage id="padres">
          <h2 className="font-script text-4xl text-gold-dark">Gracias</h2>
          <p className="mt-2 font-serif text-[13px] leading-snug text-royal-deep sm:text-sm">
            Hoy quiero agradecer a Dios y a la vida por permitirme llegar a este día tan especial y
            rodearme de tanto amor.
          </p>

          <div className="my-3 h-[1px] w-14 bg-gold/55" />

          <p className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-gold-dark">
            Mis Padres
          </p>
          <p className="mt-1.5 font-serif text-base font-bold leading-snug text-royal-deep">
            {XV_CONFIG.parents.mother}
          </p>
          <p className="font-script text-2xl leading-none text-gold-dark">&amp;</p>
          <p className="font-serif text-base font-bold leading-snug text-royal-deep">
            {XV_CONFIG.parents.father}
          </p>

          <p className="mt-3 font-serif text-xs italic leading-snug text-royal-deep/85">
            Gracias por cuidarme, guiarme y darme todo su cariño en cada etapa de mi vida.
          </p>
          <p className="mt-2 font-script text-3xl text-royal">{XV_CONFIG.celebrant.shortName}</p>
        </MedallionPage>

        {/* ================= LÁMINA 6: MIS PADRINOS ================= */}
        <MedallionPage id="padrinos">
          <Heart className="h-5 w-5 text-crimson" />
          <p className="mt-2 font-display text-[10px] font-bold uppercase tracking-[0.26em] text-gold-dark">
            Con Mucho Cariño
          </p>
          <h2 className="mt-1 font-display text-xl font-bold uppercase tracking-[0.14em] text-royal-deep">
            Mis Padrinos
          </h2>
          <div className="my-4 h-[1px] w-16 bg-gold/60" />
          <div className="space-y-3">
            {XV_CONFIG.godparents.map((gp) => (
              <p
                key={gp}
                className="font-serif text-lg font-bold leading-snug text-royal-deep sm:text-xl"
              >
                {gp}
              </p>
            ))}
          </div>
          <p className="mt-4 font-serif text-xs italic text-royal-deep/80">
            Gracias por acompañarme y bendecir esta noche mágica.
          </p>
        </MedallionPage>

        {/* ================= LÁMINA 7: RECEPCIÓN (MARIAM EVENTOS) ================= */}
        <MedallionPage id="recepcion">
          <h2 className="font-display text-xl font-bold uppercase tracking-[0.18em] text-gold-dark">
            Recepción
          </h2>
          <MapPin className="mt-2.5 h-7 w-7 text-gold-dark" />
          <p className="mt-2 font-serif text-2xl font-bold text-royal-deep">
            {XV_CONFIG.venue.name}
          </p>
          <p className="mt-1 font-serif text-sm font-semibold text-royal-deep/90">
            {XV_CONFIG.venue.address}
          </p>
          <p className="font-serif text-xs italic text-royal-deep/80">{XV_CONFIG.venue.sector}</p>

          <div className="mt-2.5 rounded-full border border-gold/45 bg-gold-pale/60 px-3.5 py-1">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.14em] text-royal-deep">
              {XV_CONFIG.date.dayLabel} · {XV_CONFIG.date.time}
            </p>
          </div>

          <div className="mt-4 flex w-full flex-col gap-2">
            <a
              href={XV_CONFIG.venue.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-royal px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-pale shadow-md transition hover:bg-royal-deep"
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
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-gold/60 bg-parchment px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-royal-deep transition hover:bg-gold-pale"
            >
              <Copy className="h-3.5 w-3.5 text-gold-dark" />
              Copiar dirección
            </button>
          </div>
        </MedallionPage>

        {/* ================= LÁMINA 8: CÓDIGO DE VESTIMENTA (SPORT ELEGANTE · DORADO RESERVADO) ================= */}
        <MedallionPage id="vestimenta">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-royal">
            Código de
          </p>
          <h2 className="font-display text-xl font-bold uppercase tracking-[0.14em] text-gold-dark">
            Vestimenta
          </h2>
          <p className="mt-1 font-script text-4xl text-royal-deep">{XV_CONFIG.dressCode.style}</p>

          <div className="mt-3 grid w-full grid-cols-2 gap-2 text-center">
            <div className="rounded-xl border border-gold/45 bg-parchment/90 p-2.5">
              <p className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-royal">
                Ellas
              </p>
              <p className="mt-1 font-serif text-xs leading-tight text-royal-deep">
                Vestido cóctel o conjunto elegante
              </p>
            </div>
            <div className="rounded-xl border border-gold/45 bg-parchment/90 p-2.5">
              <p className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-royal">
                Ellos
              </p>
              <p className="mt-1 font-serif text-xs leading-tight text-royal-deep">
                Camisa y pantalón de vestir o blazer
              </p>
            </div>
          </div>

          {/* Reserved Color: Gold */}
          <div className="mt-3.5 w-full rounded-2xl border-2 border-gold bg-gradient-to-r from-gold-pale via-parchment to-gold-pale px-3 py-2.5 shadow-sm">
            <div className="flex items-center justify-center gap-1.5">
              <Crown className="h-4 w-4 text-gold-dark" />
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                Color reservado: {XV_CONFIG.dressCode.reservedColor}
              </span>
            </div>
            <p className="mt-0.5 font-serif text-[11px] italic text-royal-deep/90">
              {XV_CONFIG.dressCode.note}
            </p>
          </div>
        </MedallionPage>

        {/* ================= LÁMINA 9: MESA DE REGALOS + QR YAPE DESCARGABLE ================= */}
        <MedallionPage id="regalos">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-royal">
            Mesa de
          </p>
          <h2 className="font-display text-xl font-bold uppercase tracking-[0.14em] text-gold-dark">
            Regalos
          </h2>

          <div className="mt-2 flex flex-wrap justify-center gap-1">
            {XV_CONFIG.gifts.items.map((item) => (
              <span
                key={item}
                className="rounded-full border border-gold/45 bg-gold-pale/60 px-2.5 py-0.5 font-serif text-[11px] font-semibold text-royal-deep"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="mt-2 font-serif text-xs italic text-royal-deep/85">
            Tu presencia es mi mejor regalo. Si deseas hacer un detalle por Yape:
          </p>

          <div className="mt-2.5 overflow-hidden rounded-2xl border-2 border-gold/70 bg-white p-1 shadow-md">
            <img
              src={XV_CONFIG.gifts.yapeQr}
              alt={`QR Yape de ${XV_CONFIG.gifts.yapeHolder}`}
              className="mx-auto h-36 w-auto rounded-xl object-contain sm:h-40"
              loading="lazy"
            />
          </div>

          <a
            href={XV_CONFIG.gifts.yapeQr}
            download="Yape-XV-Adriana-Milagros.jpg"
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-royal px-5 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-pale shadow transition hover:bg-royal-deep"
          >
            <Download className="h-3.5 w-3.5 text-gold-light" />
            Guardar QR
          </a>
        </MedallionPage>

        {/* ================= LÁMINA 10: CONFIRMA TU ASISTENCIA ================= */}
        <MedallionPage id="asistencia">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-royal">
            Confirma tu
          </p>
          <h2 className="font-display text-xl font-bold uppercase tracking-[0.14em] text-gold-dark">
            Asistencia
          </h2>
          <p className="mt-1 font-serif text-xs italic text-royal-deep/85">
            Sin ti este día no sería igual. Agradeceré tu confirmación.
          </p>

          <form onSubmit={handleRsvp} className="mt-3 w-full space-y-2 text-left">
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Tu nombre y apellido"
              className="w-full rounded-xl border border-gold/55 bg-white/95 px-3 py-2 font-serif text-sm text-royal-deep outline-none focus:border-royal"
            />

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setAttending('si')}
                className={`rounded-xl border py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.08em] transition ${
                  attending === 'si'
                    ? 'border-royal bg-royal text-gold-pale'
                    : 'border-gold/45 bg-white/90 text-royal-deep'
                }`}
              >
                Sí, allí estaré
              </button>
              <button
                type="button"
                onClick={() => setAttending('no')}
                className={`rounded-xl border py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.08em] transition ${
                  attending === 'no'
                    ? 'border-royal bg-royal text-gold-pale'
                    : 'border-gold/45 bg-white/90 text-royal-deep'
                }`}
              >
                No podré ir
              </button>
            </div>

            {attending === 'si' && (
              <div className="flex items-center justify-between rounded-xl border border-gold/45 bg-white/90 px-3 py-1.5">
                <span className="font-sans text-[9.5px] font-bold uppercase tracking-[0.1em] text-royal-deep">
                  Invitados
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-gold/60 bg-gold-pale text-royal-deep"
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
                    className="flex h-6 w-6 items-center justify-center rounded-full border border-gold/60 bg-gold-pale text-royal-deep"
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
              className="w-full rounded-xl border border-gold/50 bg-white/95 px-3 py-2 font-serif text-sm text-royal-deep outline-none focus:border-royal"
            />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-royal py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-gold-pale shadow-md transition hover:bg-royal-deep active:scale-95"
            >
              <Check className="h-3.5 w-3.5 text-gold-light" />
              Confirmar
            </button>
          </form>

          <p className="mt-2 font-script text-2xl text-gold-dark">¡Te espero!</p>
        </MedallionPage>

        {/* ================= CIERRE CINEMATOGRÁFICO: EL VALS COMPLETO ================= */}
        <section
          id="vals-final"
          className="relative border-t border-gold/30 bg-gradient-to-b from-royal-deep via-[#0A1836] to-royal-deep px-5 py-10 text-center text-parchment"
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
            <h2 className="mt-1 font-script text-4xl text-gold-pale">
              El Vals Encantado
            </h2>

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
