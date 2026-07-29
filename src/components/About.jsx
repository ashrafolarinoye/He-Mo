import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const commitments = [
  { label: 'To the Warrior', text: 'You will never be "left behind" again.' },
  { label: 'To the Parent', text: "Your child's future is secure, regardless of the crisis." },
  { label: 'To the World', text: 'We are proving that resilience is the ultimate academic advantage.' },
]

function FadeIn({ children, delay = 0, x = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, x }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  const commitRef = useRef(null)
  const commitInView = useInView(commitRef, { once: true, margin: '-60px' })

  return (
    <section id="about" style={{ padding: '110px 6%' }}>
      <div style={s.wrap}>
        <FadeIn>
          <div style={s.eyebrow}>About Us</div>
          <h2 style={s.h2}>
            Built by a Warrior.{' '}
            <span style={{ color: 'var(--oxygen-teal)' }}>Guided by Grit.</span>
          </h2>
          <p style={s.aboutSub}>We don't just build apps. We build lifelines.</p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <p style={s.p}>
            He-Mo didn't start in a boardroom or a tech lab. It started in the quiet, sterile stillness
            of a hospital ward — in the frustration of a student looking at a pile of textbooks that felt
            like mountains, while their body felt like it was under siege.
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <p style={s.p}>
            Our founder, <strong style={s.strong}>Egwu Success Ewere Austine</strong>, known as{' '}
            <strong style={s.strong}>DWorldSuccex</strong>, lived the cycle: the crisis, the absence, the
            isolation, and the uphill battle to "catch up" with peers who never had to choose between their
            health and their homework. As a financial market analyst and trader, also deep in the Web3 and
            design space, they saw a world moving toward the future — yet leaving the 100 million+ sickle
            cell warriors behind in an archaic school system.
          </p>
        </FadeIn>

        <FadeIn delay={0.14}><p style={s.p}>He-Mo is the answer to that inequality.</p></FadeIn>

        <FadeIn delay={0.16}>
          <h3 style={s.philosophyH}>Our Philosophy: Presence-Independent Excellence</h3>
          <p style={s.p}>
            We believe that a warrior's intellect is not bound by their physical location. Whether you
            are in a classroom, a bedroom, or a hospital ward, your potential remains unchanged.
          </p>
          <p style={s.p}>
            We are moving the world from "Remote Learning" to "Resilient Learning." We've stripped away
            the friction of high data costs, the anxiety of rigid deadlines, and the loneliness of the
            "sick kid" stigma — and replaced them with a global tribe and a UI that breathes when you breathe.
          </p>
        </FadeIn>

        <FadeIn delay={0.18}>
          <motion.div
            style={s.manifesto}
            whileInView={{ borderLeftColor: ['rgba(45,226,197,0.2)', 'rgba(45,226,197,1)', 'rgba(45,226,197,0.6)'] }}
            transition={{ duration: 1.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            In the tech world, we talk about "uptime" and "downtime." For a sickle cell warrior,
            downtime has historically meant lost time. He-Mo was built to ensure that even in our
            darkest hours, our light — our education, our dreams, and our community — remains 100% online.
            We are more than our hemoglobin. We are scholars, we are creators, and we are home.
          </motion.div>
        </FadeIn>

        {/* Commitment cards — staggered */}
        <div ref={commitRef} style={s.commitGrid}>
          {commitments.map((c, i) => (
            <motion.div
              key={c.label}
              style={s.commitCard}
              initial={{ opacity: 0, y: 30 }}
              animate={commitInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ borderColor: 'rgba(45,226,197,0.35)', y: -4 }}
            >
              <div style={s.commitLabel}>{c.label}</div>
              <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--text-mid)', lineHeight: 1.6 }}>{c.text}</p>
            </motion.div>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <p style={s.p}>
            He-Mo is a collaborative effort between medical professionals, elite educators, and most
            importantly, the warriors themselves — a decentralized global team focused on one mission:
            ensuring the mind stays sharp while the body heals.
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div style={s.ctaRow}>
            <motion.button
              style={s.btnPrimary}
              whileHover={{ scale: 1.04, boxShadow: '0 0 36px rgba(45,226,197,0.55)' }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >Join the Movement</motion.button>
            <motion.button
              style={s.btnSecondary}
              whileHover={{ borderColor: 'var(--oxygen-teal)', color: 'var(--oxygen-teal)', scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >Support the Vision</motion.button>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

const s = {
  wrap: { maxWidth: 820, margin: '0 auto' },
  eyebrow: {
    display: 'block', textAlign: 'center', fontSize: '0.78rem', letterSpacing: 3,
    textTransform: 'uppercase', color: 'var(--oxygen-teal)', marginBottom: 16, fontWeight: 600,
    fontFamily: 'Space Grotesk, sans-serif', border: '1px solid var(--glass-border)',
    borderRadius: 999, padding: '8px 18px', width: 'fit-content', margin: '0 auto 16px',
  },
  h2: { fontSize: 'clamp(2rem,4.5vw,3rem)', fontWeight: 700, textAlign: 'center', marginBottom: 14 },
  aboutSub: { textAlign: 'center', color: 'var(--text-dim)', fontSize: '1.15rem', marginBottom: 50, fontFamily: 'Space Grotesk, sans-serif' },
  p: { color: 'var(--text-mid)', lineHeight: 1.85, fontSize: '1.05rem', marginBottom: 24 },
  strong: { color: 'var(--warrior-bright)' },
  philosophyH: { fontSize: '1.4rem', margin: '50px 0 16px', color: 'var(--gold)', fontWeight: 600 },
  manifesto: {
    borderLeft: '2px solid var(--oxygen-teal)', paddingLeft: 28, margin: '50px 0',
    fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.1rem', lineHeight: 1.9, color: 'var(--warrior-bright)',
  },
  commitGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, margin: '50px 0' },
  commitCard: {
    border: '1px solid var(--glass-border)', borderRadius: 14, padding: 24,
    background: 'rgba(255,255,255,0.02)', transition: 'border-color 0.3s',
  },
  commitLabel: { fontSize: '0.72rem', letterSpacing: 2, textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 10, fontFamily: 'Space Grotesk, sans-serif' },
  ctaRow: { display: 'flex', justifyContent: 'center', gap: 18, marginTop: 60, flexWrap: 'wrap' },
  btnPrimary: { background: 'var(--oxygen-teal)', color: 'var(--deep-space)', border: 'none', padding: '16px 36px', borderRadius: 8, fontWeight: 600, fontSize: '1rem', cursor: 'pointer', fontFamily: 'Inter, sans-serif' },
  btnSecondary: { background: 'transparent', color: 'var(--warrior-bright)', border: '1px solid rgba(255,255,255,0.18)', padding: '16px 30px', borderRadius: 8, fontWeight: 500, fontSize: '1rem', cursor: 'pointer', fontFamily: 'Inter, sans-serif' },
}
