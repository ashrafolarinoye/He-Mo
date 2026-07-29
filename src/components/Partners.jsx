import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const partners = ['Sickle Cell Foundation', 'Ministry of Education', 'MTN Zero-Data', 'AtlasGridAI']

export default function Partners() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section style={{ padding: '80px 6%' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }} ref={ref}>
        <motion.h2
          style={s.title}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >Partnering With</motion.h2>

        <div style={s.grid}>
          {partners.map((name, i) => (
            <motion.div
              key={name}
              style={s.name}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 0.6, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.09 }}
              whileHover={{ opacity: 1, scale: 1.04, filter: 'grayscale(0)' }}
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

const s = {
  title: { fontSize: 'clamp(2rem,4.5vw,3.2rem)', fontWeight: 700, letterSpacing: -0.5, marginBottom: 18 },
  grid: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 60, flexWrap: 'wrap', marginTop: 50, filter: 'grayscale(1)' },
  name: { fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.1rem', fontWeight: 600, letterSpacing: 1, color: 'var(--text-mid)', padding: '10px 0', cursor: 'default' },
}
