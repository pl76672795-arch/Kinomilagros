import React from 'react'
import { motion } from 'framer-motion'

const SPARKLES = [
  { id: 1, left: '12%', size: 5, delay: 0, dur: 9.5, type: 'gold' },
  { id: 2, left: '28%', size: 7, delay: 1.8, dur: 11.5, type: 'petal' },
  { id: 3, left: '46%', size: 4, delay: 0.9, dur: 8.5, type: 'gold' },
  { id: 4, left: '64%', size: 8, delay: 2.6, dur: 12.2, type: 'petal' },
  { id: 5, left: '78%', size: 5, delay: 1.2, dur: 10.2, type: 'gold' },
  { id: 6, left: '90%', size: 4, delay: 3.1, dur: 9.8, type: 'gold' },
]

export default function EnchantedParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {SPARKLES.map((p) =>
        p.type === 'gold' ? (
          <motion.span
            key={p.id}
            className="absolute bottom-[-12px] rounded-full bg-gold-light/70 shadow-[0_0_8px_rgba(240,215,140,0.9)]"
            style={{ left: p.left, width: p.size, height: p.size }}
            animate={{
              y: ['0vh', '-105vh'],
              x: [0, 16, -12, 10, 0],
              opacity: [0, 0.85, 0.5, 0.8, 0],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ) : (
          <motion.span
            key={p.id}
            className="absolute top-[-16px] rounded-tl-full rounded-br-full bg-crimson/75 shadow-sm"
            style={{ left: p.left, width: p.size, height: p.size * 1.45 }}
            animate={{
              y: ['0vh', '108vh'],
              x: [0, 22, -18, 14, 0],
              rotate: [0, 120, 240, 360],
              opacity: [0, 0.85, 0.75, 0.5, 0],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        )
      )}
    </div>
  )
}
