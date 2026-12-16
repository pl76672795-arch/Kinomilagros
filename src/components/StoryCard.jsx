import React from 'react'
import { motion } from 'framer-motion'
import { XV_CONFIG } from '../config/xvConfig'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
}

function RoseCrest() {
  return (
    <div className="pointer-events-none flex items-center justify-center gap-3" aria-hidden="true">
      <svg className="h-4 w-16 text-gold" viewBox="0 0 80 18" fill="none">
        <path
          d="M78 9 C62 9, 54 2, 40 9 C26 16, 16 4, 2 9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="40" cy="9" r="2.3" fill="currentColor" />
      </svg>

      {/* Crimson Enchanted Rose Emblem */}
      <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold bg-gradient-to-b from-[#A3162D] to-[#650918] shadow-[0_6px_16px_rgba(128,15,34,0.45)] ring-2 ring-gold-pale/80">
        <svg className="h-5 w-5 text-gold-pale" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.5c1.9 0 3.5 1.2 4.1 2.9 1.6.4 2.9 1.8 2.9 3.6 0 1.4-.8 2.7-2 3.3.1.5.2 1 .2 1.5 0 2.9-2.3 5.2-5.2 5.2s-5.2-2.3-5.2-5.2c0-.5.1-1 .2-1.5-1.2-.6-2-1.9-2-3.3 0-1.8 1.3-3.2 2.9-3.6C8.5 3.7 10.1 2.5 12 2.5zm0 2.6c-1.4 0-2.5 1.1-2.5 2.5S10.6 10 12 10s2.5-1.1 2.5-2.4S13.4 5.1 12 5.1z" />
        </svg>
      </div>

      <svg className="h-4 w-16 -scale-x-100 text-gold" viewBox="0 0 80 18" fill="none">
        <path
          d="M78 9 C62 9, 54 2, 40 9 C26 16, 16 4, 2 9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="40" cy="9" r="2.3" fill="currentColor" />
      </svg>
    </div>
  )
}

export default function StoryCard({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className="relative scroll-mt-4 overflow-hidden border-t border-gold/30 bg-royal-deep px-5 pb-24 pt-12"
    >
      {/* Full Illustrated Candlelit Ballroom Backdrop: blue velvet curtains, chandeliers, enchanted rose dome & candelabra */}
      <img
        src={XV_CONFIG.media.medallionPage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom"
      />
      {/* Subtle royal edge vignette for luxury depth without hiding the rose dome or candelabra */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,19,43,0.34) 0%, rgba(8,19,43,0.12) 45%, rgba(8,19,43,0.08) 78%, rgba(8,19,43,0.42) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Self-expanding tall Royal Baroque Parchment Cartouche — NEVER clips text on any phone! */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        className={`baroque-cartouche relative z-10 mx-auto w-full max-w-[378px] rounded-[34px] border-[2.5px] border-gold p-2 ${className}`}
      >
        <div className="relative rounded-[26px] border border-gold/60 px-6 pb-9 pt-6 text-center">
          {/* Corner filigree jewels */}
          <span
            className="pointer-events-none absolute left-3.5 top-3.5 h-2.5 w-2.5 rounded-full border border-gold/75 bg-gold-pale"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-3.5 top-3.5 h-2.5 w-2.5 rounded-full border border-gold/75 bg-gold-pale"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-3.5 left-3.5 h-2.5 w-2.5 rounded-full border border-gold/75 bg-gold-pale"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-3.5 right-3.5 h-2.5 w-2.5 rounded-full border border-gold/75 bg-gold-pale"
            aria-hidden="true"
          />

          <div className="-mt-11 mb-4">
            <RoseCrest />
          </div>

          <div className="flex flex-col items-center">{children}</div>
        </div>
      </motion.div>
    </section>
  )
}
