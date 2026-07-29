import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } }
}
const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
}

// Floating particle
function Particle({ x, y, size, duration, delay }) {
  return (
    <motion.div
      style={{
        position: 'absolute', left: `${x}%`, top: `${y}%`,
        width: size, height: size, borderRadius: '50%',
        background: 'var(--oxygen-teal)', opacity: 0.18,
        pointerEvents: 'none',
      }}
      animate={{ y: [-12, 12, -12], opacity: [0.18, 0.35, 0.18] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

const particles = [
  { x: 12, y: 20, size: 5, duration: 5.5, delay: 0 },
  { x: 85, y: 15, size: 4, duration: 6.2, delay: 0.8 },
  { x: 70, y: 75, size: 6, duration: 4.8, delay: 1.4 },
  { x: 20, y: 70, size: 3, duration: 7,   delay: 0.3 },
  { x: 92, y: 50, size: 4, duration: 5,   delay: 2.1 },
  { x: 45, y: 88, size: 5, duration: 6.5, delay: 1 },
  { x: 8,  y: 45, size: 3, duration: 4.5, delay: 1.7 },
]

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollY } = useScroll()
  const pulseY = useTransform(scrollY, [0, 600], [0, 150])
  const contentY = useTransform(scrollY, [0, 600], [0, 60])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section ref={sectionRef} style={s.hero}>
      {/* Ambient pulse — parallax on scroll */}
      <motion.div style={{ ...s.pulse, y: pulseY }} />

      {/* Floating particles */}
      {particles.map((p, i) => <Particle key={i} {...p} />)}

      {/* Hero copy — staggered on mount */}
      <motion.div style={{ ...s.content, y: contentY, opacity }} variants={container} initial="hidden" animate="show">
        <motion.div variants={item}>
          <div style={s.eyebrow}>For Sickle Cell Warriors, Everywhere</div>
        </motion.div>

        <motion.h1 variants={item} style={s.h1}>
          The Mind Has{' '}
          <motion.span
            style={{ color: 'var(--oxygen-teal)', display: 'inline-block' }}
            animate={{ textShadow: ['0 0 0px rgba(45,226,197,0)', '0 0 28px rgba(45,226,197,0.5)', '0 0 0px rgba(45,226,197,0)'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          >No Crisis.</motion.span>
        </motion.h1>

        <motion.p variants={item} style={s.sub}>
          The global academic home for Sickle Cell Warriors. Stay on track with your studies,
          stay connected to your tribe — even when your body needs a pause.
        </motion.p>

        <motion.div variants={item} style={s.ctaRow}>
          <motion.button
            style={s.btnPrimary}
            whileHover={{ scale: 1.04, boxShadow: '0 0 36px rgba(45,226,197,0.55)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >Enter the Home</motion.button>

          <motion.button
            style={s.btnSecondary}
            whileHover={{ borderColor: 'var(--oxygen-teal)', color: 'var(--oxygen-teal)', scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            <motion.span
              style={s.playIcon}
              whileHover={{ scale: 1.15 }}
              animate={{ boxShadow: ['0 0 0px rgba(45,226,197,0)', '0 0 12px rgba(45,226,197,0.3)', '0 0 0px rgba(45,226,197,0)'] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 2 }}
            >▶</motion.span>
            Watch the Vision
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Tablet visual */}
      <motion.div
        style={s.tablet}
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div style={s.screen}>
          <div style={{ ...s.half, ...s.dayHalf }}>
            <div style={s.screenTag}>Physics · Unit 4</div>
            {[80,60,40,75,55].map((w, i) => (
              <motion.div
                key={i}
                style={{ ...s.screenLine, background: 'rgba(30,30,30,0.2)' }}
                initial={{ width: 0 }}
                animate={{ width: `${w}%` }}
                transition={{ duration: 0.6, delay: 1.1 + i * 0.08, ease: 'easeOut' }}
              />
            ))}
          </div>
          <div style={s.divider} />
          <div style={{ ...s.half, ...s.nightHalf }}>
            <div style={{ ...s.screenTag, color: 'var(--oxygen-teal)', opacity: 0.7 }}>Rest Mode · Audio On</div>
            {[40,65,40].map((w, i) => (
              <motion.div
                key={i}
                style={{ ...s.screenLine, background: 'rgba(45,226,197,0.2)' }}
                initial={{ width: 0 }}
                animate={{ width: `${w}%` }}
                transition={{ duration: 0.6, delay: 1.3 + i * 0.1, ease: 'easeOut' }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll nudge */}
      <motion.div
        style={s.scrollNudge}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          style={s.scrollDot}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}

const s = {
  hero: {
    position: 'relative', minHeight: '100vh',
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    textAlign: 'center', padding: '120px 6% 80px', overflow: 'hidden',
  },
  pulse: {
    position: 'absolute', top: '50%', left: '50%',
    width: 640, height: 640, borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(45,226,197,0.22) 0%, rgba(45,226,197,0.05) 45%, transparent 70%)',
    animation: 'pulse 6s ease-in-out infinite',
    translateX: '-50%', translateY: '-50%',
    pointerEvents: 'none',
  },
  content: { position: 'relative', zIndex: 2, maxWidth: 780 },
  eyebrow: {
    display: 'inline-block', fontSize: '0.78rem', letterSpacing: 3, textTransform: 'uppercase',
    color: 'var(--oxygen-teal)', marginBottom: 22, fontWeight: 600,
    border: '1px solid var(--glass-border)', borderRadius: 999, padding: '8px 18px',
  },
  h1: {
    fontSize: 'clamp(2.6rem,7vw,5.2rem)', lineHeight: 1.05, fontWeight: 700,
    letterSpacing: -1, marginBottom: 24,
  },
  sub: {
    fontSize: 'clamp(1rem,2vw,1.25rem)', color: 'var(--text-mid)',
    maxWidth: 620, margin: '0 auto 40px', lineHeight: 1.6,
  },
  ctaRow: { display: 'flex', gap: 18, justifyContent: 'center', flexWrap: 'wrap' },
  btnPrimary: {
    background: 'var(--oxygen-teal)', color: 'var(--deep-space)',
    border: 'none', padding: '16px 36px', borderRadius: 8,
    fontWeight: 600, fontSize: '1rem', cursor: 'pointer', fontFamily: 'Inter, sans-serif',
  },
  btnSecondary: {
    display: 'flex', alignItems: 'center', gap: 10,
    background: 'transparent', color: 'var(--warrior-bright)',
    border: '1px solid rgba(255,255,255,0.18)', padding: '16px 30px', borderRadius: 8,
    fontWeight: 500, fontSize: '1rem', cursor: 'pointer', fontFamily: 'Inter, sans-serif',
  },
  playIcon: {
    width: 22, height: 22, borderRadius: '50%',
    border: '1px solid currentColor', display: 'inline-flex',
    alignItems: 'center', justifyContent: 'center', fontSize: 9,
  },
  tablet: {
    position: 'relative', zIndex: 2, marginTop: 60,
    width: 'min(720px, 88vw)', borderRadius: 18, padding: 14,
    background: 'linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01))',
    border: '1px solid rgba(255,255,255,0.08)',
    boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
  },
  screen: { borderRadius: 10, overflow: 'hidden', height: 300, position: 'relative', display: 'flex' },
  half: { width: '50%', height: '100%', padding: 24, display: 'flex', flexDirection: 'column', gap: 12 },
  dayHalf: { background: 'linear-gradient(135deg,#fdfaf3,#f1ece0)' },
  nightHalf: { background: 'linear-gradient(135deg,#0c0f1c,#070a14)' },
  screenTag: { fontSize: '0.65rem', letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6, fontFamily: 'Space Grotesk, sans-serif', color: '#333', marginBottom: 4 },
  screenLine: { height: 8, borderRadius: 4 },
  divider: {
    position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1,
    background: 'linear-gradient(to bottom, transparent, var(--oxygen-teal), transparent)',
  },
  scrollNudge: {
    position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
    width: 28, height: 44, borderRadius: 14,
    border: '1px solid rgba(255,255,255,0.2)',
    display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: 6,
  },
  scrollDot: {
    width: 4, height: 8, borderRadius: 2, background: 'var(--oxygen-teal)',
  },
}
