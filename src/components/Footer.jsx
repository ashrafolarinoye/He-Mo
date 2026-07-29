import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const links = ['The Academy', 'The Research', 'The Tribe', 'Support a Warrior']

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <footer id="footer" style={s.footer} ref={ref}>
      <div style={s.top}>
        <motion.div
          style={s.tagline}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          Stay Smart. Stay Strong.{' '}
          <span style={{ color: 'var(--oxygen-teal)' }}>Stay Home.</span>
        </motion.div>

        <motion.div
          style={s.links}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {links.map(l => (
            <motion.a
              key={l} href="#" style={s.link}
              whileHover={{ color: 'var(--oxygen-teal)', x: 4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >{l}</motion.a>
          ))}
        </motion.div>

        <motion.div
          style={s.newsletter}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 600 }}>
            Get Warrior Wisdom in your inbox.
          </h4>
          {submitted ? (
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ color: 'var(--oxygen-teal)', fontSize: '0.95rem' }}
            >✓ You're in. Welcome, Warrior.</motion.p>
          ) : (
            <form onSubmit={e => { e.preventDefault(); if (email) setSubmitted(true) }} style={s.form}>
              <input
                type="email" placeholder="you@email.com" value={email}
                onChange={e => setEmail(e.target.value)}
                required style={s.input}
              />
              <motion.button
                type="submit" style={s.subBtn}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
              >Join</motion.button>
            </form>
          )}
        </motion.div>
      </div>

      <motion.div
        style={s.bottom}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <span>© 2026 He-Mo Global. Built by Warriors, for Warriors.</span>
        <span style={{ color: 'var(--text-dim)' }}>Lagos · London · Decentralized</span>
      </motion.div>
    </footer>
  )
}

const s = {
  footer: { background: 'var(--deep-space-2)', padding: '80px 6% 40px', borderTop: '1px solid rgba(255,255,255,0.06)' },
  top: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 50, maxWidth: 1100, margin: '0 auto 60px' },
  tagline: { fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.5rem', fontWeight: 600, maxWidth: 340, lineHeight: 1.4 },
  links: { display: 'flex', flexDirection: 'column', gap: 14 },
  link: { color: 'var(--text-mid)', textDecoration: 'none', fontSize: '0.96rem' },
  newsletter: { display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 320 },
  form: { display: 'flex', gap: 8 },
  input: { flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '12px 14px', color: 'var(--warrior-bright)', fontSize: '0.9rem', outline: 'none', fontFamily: 'Inter, sans-serif' },
  subBtn: { background: 'var(--oxygen-teal)', border: 'none', borderRadius: 8, padding: '0 18px', color: 'var(--deep-space)', fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif' },
  bottom: { maxWidth: 1100, margin: '0 auto', paddingTop: 30, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, color: 'var(--text-dim)', fontSize: '0.85rem' },
}
