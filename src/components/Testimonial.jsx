import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Testimonial() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="tribe" style={{ padding: '110px 6%' }}>
      <div ref={ref} style={s.wrap}>
        <motion.div
          style={s.quoteMark}
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 0.5, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >"</motion.div>

        <motion.blockquote
          style={s.quote}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          I missed three weeks of Senior Year because of a hip complication. With He-Mo,
          I didn't just pass my JAMB; I felt like I never left my friends.
        </motion.blockquote>

        <motion.cite
          style={s.cite}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          — <span style={{ color: 'var(--oxygen-teal)' }}>Tunde, 17</span> · Lagos, Nigeria
        </motion.cite>
      </div>
    </section>
  )
}

const s = {
  wrap: { maxWidth: 760, margin: '0 auto', textAlign: 'center' },
  quoteMark: { fontSize: '5rem', color: 'var(--gold)', lineHeight: 1, fontFamily: 'Space Grotesk, sans-serif' },
  quote: { fontSize: 'clamp(1.3rem,3vw,1.8rem)', fontWeight: 500, lineHeight: 1.5, fontFamily: 'Space Grotesk, sans-serif', margin: '10px 0 28px', fontStyle: 'normal' },
  cite: { color: 'var(--text-dim)', fontStyle: 'normal', fontSize: '0.95rem', letterSpacing: 1 },
}
