import { motion } from 'framer-motion'

const stats = [
  { value: '1,245', label: 'Warriors Online Now' },
  { value: '42,000', label: 'Lessons Completed in Crisis' },
  { value: '18', label: 'Countries Connected' },
  { value: '98%', label: 'Exam Pass Rate' },
]

const doubled = [...stats, ...stats, ...stats]

export default function Ticker() {
  return (
    <div style={s.wrap}>
      <motion.div
        style={s.track}
        animate={{ x: ['0%', '-33.33%'] }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        {doubled.map((stat, i) => (
          <span key={i} style={s.item}>
            <strong style={{ color: 'var(--warrior-bright)' }}>{stat.value}</strong>
            &nbsp;{stat.label}
            <span style={{ color: 'var(--gold)', margin: '0 32px' }}>•</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

const s = {
  wrap: {
    borderTop: '1px solid rgba(255,255,255,0.06)',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    background: 'var(--deep-space-2)',
    overflow: 'hidden', padding: '16px 0',
  },
  track: {
    display: 'flex', whiteSpace: 'nowrap',
    fontFamily: 'Space Grotesk, sans-serif',
    fontWeight: 500, fontSize: '0.95rem', color: 'var(--text-mid)',
    width: 'max-content',
  },
  item: { display: 'inline-flex', alignItems: 'center' },
}
