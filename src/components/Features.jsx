import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const features = [
  { icon: '⚡', title: 'Crisis-Responsive Syllabus', body: 'AI that condenses your WAEC/IGCSE curriculum into a prioritized list the moment you\'re unwell — so you focus only on what matters most to catch up.', teal: true },
  { icon: '🌙', title: 'Hospital Mode', body: 'A low-strain, audio-centric interface for your toughest days. Listen to lessons, dim the screen, and keep learning without straining your eyes or energy.', teal: false },
  { icon: '⬇', title: 'Offline-First Sync', body: 'Download once. Learn anywhere. No data? No problem — every lesson, quiz, and note works fully offline until you\'re back online.', teal: true },
  { icon: '🌍', title: 'The Common Room', body: 'A private global square for warriors to study and belong — from Lagos to London, find your people and never feel alone in the fight.', teal: false },
]

function FeatureCard({ icon, title, body, teal, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      style={{
        background: 'linear-gradient(160deg, rgba(255,255,255,0.045), rgba(255,255,255,0.01))',
        border: `1px solid ${teal ? 'var(--glass-border)' : 'var(--glass-border-gold)'}`,
        borderRadius: 16, padding: 30,
        backdropFilter: 'blur(6px)',
        cursor: 'default', position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Hover glow layer */}
      <motion.div
        style={{
          position: 'absolute', inset: 0, borderRadius: 16, pointerEvents: 'none',
          background: teal
            ? 'radial-gradient(circle at 50% 0%, rgba(45,226,197,0.06) 0%, transparent 70%)'
            : 'radial-gradient(circle at 50% 0%, rgba(232,177,76,0.06) 0%, transparent 70%)',
          opacity: 0,
        }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        style={{
          width: 44, height: 44, borderRadius: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: teal ? 'rgba(45,226,197,0.1)' : 'rgba(232,177,76,0.1)',
          color: teal ? 'var(--oxygen-teal)' : 'var(--gold)',
          fontSize: '1.3rem', marginBottom: 18,
        }}
        whileHover={{ scale: 1.12, rotate: [0, -6, 6, 0] }}
        transition={{ duration: 0.4 }}
      >
        {icon}
      </motion.div>

      <h4 style={{ fontSize: '1.2rem', marginBottom: 10, fontWeight: 600 }}>{title}</h4>
      <p style={{ color: 'var(--text-mid)', lineHeight: 1.65, fontSize: '0.96rem' }}>{body}</p>
    </motion.div>
  )
}

export default function Features() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-60px' })

  return (
    <section id="features" style={{ padding: '110px 6%' }}>
      <motion.h2
        ref={titleRef}
        style={s.title}
        initial={{ opacity: 0, y: 28 }}
        animate={titleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        Bridging Sickle Cell <span style={{ color: 'var(--oxygen-teal)' }}>Education Gaps</span>
      </motion.h2>

      <motion.p
        style={s.sub}
        initial={{ opacity: 0, y: 20 }}
        animate={titleInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
      >
        Four systems, built around the realities of crisis, recovery, and the road back to the classroom.
      </motion.p>

      <div style={s.grid}>
        {features.map((f, i) => <FeatureCard key={f.title} {...f} index={i} />)}
      </div>
    </section>
  )
}

const s = {
  title: { fontSize: 'clamp(2rem,4.5vw,3.2rem)', fontWeight: 700, letterSpacing: -0.5, marginBottom: 18, textAlign: 'center' },
  sub: { textAlign: 'center', color: 'var(--text-dim)', maxWidth: 640, margin: '0 auto 70px', fontSize: '1.05rem', lineHeight: 1.7 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, maxWidth: 1100, margin: '0 auto' },
}
