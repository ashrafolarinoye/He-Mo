import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Bridge() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section style={s.section} ref={ref}>
      <div style={s.grid}>
        {/* Left col */}
        <motion.div
          style={s.col}
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={s.eyebrow}>The Reality</div>
          <h4 style={{ ...s.heading, color: 'var(--text-mid)' }}>The Hospital Gap.</h4>
          <p style={s.body}>
            Absence. Missed notes. The fear of falling behind while your body fights its own battle —
            and the quiet dread of walking back into a classroom that moved on without you.
          </p>
        </motion.div>

        {/* Center icon */}
        <motion.div
          style={s.iconWrap}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            style={s.circle}
            animate={{ scale: [1, 1.08, 1], boxShadow: ['0 0 0px rgba(232,177,76,0)', '0 0 24px rgba(232,177,76,0.3)', '0 0 0px rgba(232,177,76,0)'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span style={s.iconLabel}>Crescent → Circle</span>
        </motion.div>

        {/* Right col */}
        <motion.div
          style={s.col}
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={s.eyebrow}>The Solution</div>
          <h4 style={{ ...s.heading, color: 'var(--oxygen-teal)' }}>He-Mo.</h4>
          <p style={s.body}>
            Adaptive learning that breathes with you. Your syllabus reorganizes around your reality,
            your tribe stays one tap away, and when you pause — we don't.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

const s = {
  section: { padding: '110px 6%' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 50, alignItems: 'center', maxWidth: 1100, margin: '0 auto',
  },
  col: {},
  eyebrow: { fontSize: '0.78rem', letterSpacing: 3, textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: 18, fontWeight: 600, fontFamily: 'Space Grotesk, sans-serif' },
  heading: { fontSize: '1.6rem', marginBottom: 14, fontWeight: 600 },
  body: { color: 'var(--text-mid)', lineHeight: 1.75, fontSize: '1.02rem' },
  iconWrap: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, justifyContent: 'center' },
  circle: { width: 64, height: 64, borderRadius: '50%', border: '3px solid var(--gold)' },
  iconLabel: { fontSize: '0.7rem', letterSpacing: 2, color: 'var(--text-dim)', textTransform: 'uppercase', fontFamily: 'Space Grotesk, sans-serif' },
}
