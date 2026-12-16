import React, { useState } from 'react'
import { Copy, Check, ExternalLink, Send, Sparkles, ArrowLeft } from 'lucide-react'
import { XV_CONFIG } from '../config/xvConfig'

export default function PasesGenerator() {
  const [guestName, setGuestName] = useState('')
  const [passes, setPasses] = useState('2')
  const [copied, setCopied] = useState(false)

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://xv-adriana-milagros.vercel.app'
  const trimmedName = guestName.trim()
  const generatedUrl = trimmedName
    ? `${origin}/?invitado=${encodeURIComponent(trimmedName)}&pases=${encodeURIComponent(passes)}`
    : `${origin}/`

  const whatsappMessage = trimmedName
    ? `Con la bendición de Dios y el amor de mi familia, te invito a celebrar mis XV Años 🌹✨\n\nInvitación especial para *${trimmedName}* (${passes} ${
        Number(passes) === 1 ? 'pase reservado' : 'pases reservados'
      }).\n\n👑 Adriana Milagros Laura Barzola\n📅 Sábado 9 de enero de 2027 · 9:00 p. m.\n\nAbre tu invitación aquí:\n${generatedUrl}`
    : `Con la bendición de Dios y el amor de mi familia, te invito a celebrar mis XV Años 🌹✨\n\n👑 Adriana Milagros Laura Barzola\n📅 Sábado 9 de enero de 2027 · 9:00 p. m.\n\nAbre tu invitación aquí:\n${generatedUrl}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback
    }
  }

  return (
    <div className="min-h-screen bg-royal-deep px-4 py-10 text-parchment">
      <div className="mx-auto max-w-lg">
        <a
          href="/"
          className="mb-6 inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-gold-pale/80 transition hover:text-gold-light"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver a la invitación
        </a>

        <div className="rounded-3xl border border-gold/45 bg-royal/90 p-6 shadow-2xl sm:p-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              <Sparkles className="h-3.5 w-3.5" />
              Panel privado de pases
            </span>
            <h1 className="mt-2 font-script text-5xl text-gold-light">
              {XV_CONFIG.celebrant.shortName}
            </h1>
            <p className="mt-1 font-serif text-base italic text-gold-pale/85">
              Generador de pases personalizados · Mis XV Años
            </p>
          </div>

          <div className="mt-7 space-y-5">
            <div>
              <label className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-pale/85">
                Nombre del invitado o familia
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Ej. Familia Quispe Laura"
                className="mt-2 w-full rounded-xl border border-gold/40 bg-royal-deep/80 px-4 py-3 font-serif text-lg text-parchment outline-none focus:border-gold-light"
              />
            </div>

            <div>
              <label className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-pale/85">
                Cantidad de pases reservados
              </label>
              <div className="mt-2 grid grid-cols-5 gap-2">
                {['1', '2', '3', '4', '5'].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPasses(n)}
                    className={`rounded-xl border py-2.5 font-display text-sm font-semibold transition ${
                      passes === n
                        ? 'border-gold-light bg-gold text-royal-deep'
                        : 'border-gold/35 bg-royal-deep/60 text-gold-pale hover:border-gold-light'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gold/30 bg-royal-deep/70 p-4">
              <p className="font-sans text-[9px] uppercase tracking-[0.24em] text-gold-light/80">
                Enlace personalizado
              </p>
              <p className="mt-1.5 break-all font-mono text-xs text-parchment">{generatedUrl}</p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/55 bg-royal-deep px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-pale transition hover:bg-royal"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-gold-light" />}
                {copied ? '¡Copiado!' : 'Copiar enlace'}
              </button>

              <a
                href={generatedUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/35 bg-white/10 px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-parchment transition hover:bg-white/15"
              >
                <ExternalLink className="h-4 w-4 text-gold-light" />
                Probar pase
              </a>
            </div>

            <a
              href={`https://wa.me/?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.22em] text-royal-deep shadow-lg transition hover:brightness-110"
            >
              <Send className="h-4 w-4" />
              Enviar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
