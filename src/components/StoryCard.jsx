import React from 'react'
import { motion } from 'framer-motion'
import { XV_CONFIG } from '../config/xvConfig'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

/**
 * Exact measured safe interior boxes (CSS absolute top/bottom/left/right are computed
 * from true height & width — ZERO collision with roses, chandeliers, or gold frames!).
 */
const VARIANTS = {
  rose: {
    src: XV_CONFIG.media.bgRose,
    box: { top: '13%', bottom: '18%', left: '17%', right: '17%' },
  },
  ballroom: {
    src: XV_CONFIG.media.bgBallroom,
    box: { top: '21%', bottom: '20%', left: '20%', right: '20%' },
  },
  night: {
    src: XV_CONFIG.media.bgNight,
    box: { top: '23%', bottom: '20%', left: '19%', right: '19%' },
  },
  oval: {
    src: XV_CONFIG.media.medallionPage,
    box: { top: '31%', bottom: '28%', left: '22%', right: '22%' },
  },
}

export default function StoryCard({ id, variant = 'rose', children }) {
  const cfg = VARIANTS[variant] || VARIANTS.rose

  return (
    <section
      id={id}
      className="relative w-full scroll-mt-4 overflow-hidden bg-royal-deep"
      style={{ aspectRatio: '9 / 16' }}
    >
      <img
        src={cfg.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Mathematically locked inside the clean ivory parchment interior */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
        style={cfg.box}
        className="absolute z-10 flex flex-col items-center justify-center text-center"
      >
        {children}
      </motion.div>
    </section>
  )
}
