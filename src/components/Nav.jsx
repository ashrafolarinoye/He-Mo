import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  ['#features','The Academy'],
  ['#tribe','The Tribe'],
  ['#about','The Genesis'],
  ['#footer','Support a Warrior'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 6%',
          backdropFilter: 'blur(14px)',
          background: scrolled ? 'rgba(10,14,26,0.92)' : 'rgba(10,14,26,0.5)',
          borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)'}`,
          transition: 'background 0.4s, border-color 0.4s',
        }}
      >
        <motion.div
          style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '0.5px', cursor: 'default' }}
          whileHover={{ scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          He<span style={{ color: 'var(--oxygen-teal)' }}>-</span>Mo
        </motion.div>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 32, fontSize: '0.9rem' }} className="nav-links">
          {navLinks.map(([href, label], i) => (
            <motion.a
              key={href}
              href={href}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.07, duration: 0.4, ease: 'easeOut' }}
              style={{ color: 'var(--text-mid)', textDecoration: 'none', position: 'relative' }}
              whileHover={{ color: 'var(--oxygen-teal)' }}
            >
              {label}
            </motion.a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <motion.button
          className="nav-hamburger"
          onClick={() => setMobileOpen(o => !o)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, display: 'none' }}
          whileTap={{ scale: 0.9 }}
        >
          <div style={{ width: 22, display: 'flex', flexDirection: 'column', gap: 5 }}>
            {[0,1,2].map(i => (
              <motion.span
                key={i}
                style={{ display: 'block', height: 2, background: 'var(--warrior-bright)', borderRadius: 1 }}
                animate={mobileOpen ? {
                  rotate: i === 0 ? 45 : i === 2 ? -45 : 0,
                  y: i === 0 ? 7 : i === 2 ? -7 : 0,
                  opacity: i === 1 ? 0 : 1,
                } : { rotate: 0, y: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
              />
            ))}
          </div>
        </motion.button>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed', top: 70, left: 0, right: 0, zIndex: 99,
              background: 'rgba(10,14,26,0.97)', backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', flexDirection: 'column', padding: '24px 6% 32px',
              gap: 24,
            }}
          >
            {navLinks.map(([href, label], i) => (
              <motion.a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                style={{ color: 'var(--text-mid)', textDecoration: 'none', fontSize: '1.1rem' }}
              >
                {label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
