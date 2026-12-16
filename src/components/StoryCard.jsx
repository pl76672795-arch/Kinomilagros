import React from 'react'
import { motion } from 'framer-motion'
import { XV_CONFIG } from '../config/xvConfig'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
  },
}

/**
 * Renders content DIRECTLY inside the painted baroque gold oval of marco-salon.jpg —
 * ZERO extra rectangular box covering the enchanted rose dome, candelabra, or curtains!
 * Automatically expands gracefully for taller cards while keeping the artwork 100% visible.
 */
export default function StoryCard({ id, children, tall = false }) {
  return (
    <section
      id={id}
      className={`relative w-full scroll-mt-4 overflow-hidden bg-royal-deep ${
        tall ? 'min-h-[820px]' : ''
      }`}
      style={tall ? undefined : { aspectRatio: '9 / 16' }}
    >
      {/* Full painted baroque gold oval + enchanted rose dome + candelabra + royal blue curtains */}
      <img
        src={XV_CONFIG.media.medallionPage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-fill"
      />

      {/* Text positioned strictly INSIDE the measured cream oval (27.7% -> 72.9% vertical, 19% side margin) */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.16 }}
        className={`relative z-10 flex h-full w-full flex-col items-center justify-center text-center ${
          tall
            ? 'px-[18%] pb-[27%] pt-[30%]'
            : 'px-[20%] pb-[27%] pt-[28%]'
        }`}
      >
        {children}
      </motion.div>
    </section>
  )
}
