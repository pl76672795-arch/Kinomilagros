import React from 'react'
import { Crown, Heart } from 'lucide-react'

const WEEKDAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S']

// Verified January 2027 (Jan 1 = Friday, Jan 9 = Saturday)
const JAN_2027_DAYS = [
  null, null, null, null, null, 1, 2,
  3, 4, 5, 6, 7, 8, 9,
  10, 11, 12, 13, 14, 15, 16,
  17, 18, 19, 20, 21, 22, 23,
  24, 25, 26, 27, 28, 29, 30,
  31, null, null, null, null, null, null,
]

export default function RoyalCalendar() {
  return (
    <div className="mt-5 w-full rounded-2xl border border-gold/65 bg-white/80 px-3.5 py-4 shadow-[inset_0_1px_12px_rgba(200,155,60,0.12)]">
      <div className="flex items-center justify-between border-b border-gold/40 pb-2.5">
        <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-royal-deep">
          Enero
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-gold-pale/85 px-2.5 py-0.5 font-display text-[10px] font-bold tracking-[0.18em] text-gold-dark">
          <Crown className="h-3 w-3 text-gold-dark" />
          2027
        </span>
      </div>

      {/* Weekday headers */}
      <div className="mt-2.5 grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d, idx) => (
          <span
            key={idx}
            className={`font-display text-[10px] font-bold uppercase ${
              idx === 6 ? 'text-gold-dark' : 'text-royal/70'
            }`}
          >
            {d}
          </span>
        ))}
      </div>

      {/* Days grid */}
      <div className="mt-1.5 grid grid-cols-7 gap-y-1.5 text-center">
        {JAN_2027_DAYS.map((day, idx) => {
          if (!day) return <span key={idx} className="h-8" />
          const isEventDay = day === 9
          return (
            <div key={idx} className="flex items-center justify-center">
              {isEventDay ? (
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-gold-light bg-gradient-to-br from-royal via-royal-deep to-[#08132B] font-display text-sm font-bold text-gold-light shadow-[0_0_16px_rgba(200,155,60,0.65)]">
                  <span>9</span>
                  <Heart className="absolute -right-1 -top-1 h-3.5 w-3.5 fill-crimson text-crimson drop-shadow" />
                </div>
              ) : (
                <span className="flex h-8 w-8 items-center justify-center font-serif text-sm font-semibold text-royal-deep/80">
                  {day}
                </span>
              )}
            </div>
          )
        })}
      </div>

      <p className="mt-3 border-t border-gold/35 pt-2 font-serif text-xs font-semibold italic text-royal">
        Sábado 09 de enero · 9:00 p. m. · ¡Reserva esta fecha!
      </p>
    </div>
  )
}
