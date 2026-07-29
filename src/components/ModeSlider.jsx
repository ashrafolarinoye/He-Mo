import { useState } from 'react'
import Reveal from './Reveal'

export default function ModeSlider() {
  const [value, setValue] = useState(50)
  const restClip = `inset(0 0 0 ${value}%)`

  return (
    <section style={{ padding: '110px 6%' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <Reveal>
          <h2 style={s.title}>
            A UI That <span style={{ color: 'var(--oxygen-teal)' }}>Breathes</span> With You.
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p style={{ ...s.sub, marginBottom: 0 }}>
            Drag the slider to feel the shift — from high-energy study mode to a calm, audio-first recovery space.
          </p>
        </Reveal>

        <Reveal delay={160}>
          <div style={s.frame}>
            {/* Warrior Mode */}
            <div style={s.warrior}>
              <div style={{ ...s.modeTag, color: '#555' }}>Warrior Mode</div>
              {[85,70,45,70,85].map((w,i) => (
                <div key={i} style={{ ...s.mline, width: `${w}%`, background: 'rgba(30,30,30,0.2)' }} />
              ))}
            </div>

            {/* Rest Mode — clipped */}
            <div style={{ ...s.rest, clipPath: restClip }}>
              <div style={{ ...s.modeTag, color: 'var(--oxygen-teal)' }}>Rest Mode</div>
              {[45,70,45].map((w,i) => (
                <div key={i} style={{ ...s.mline, width: `${w}%`, background: 'rgba(45,226,197,0.2)' }} />
              ))}
            </div>

            {/* Handle line */}
            <div style={{ ...s.handleLine, left: `${value}%` }}>
              <div style={s.handleKnob}>⇆</div>
            </div>
          </div>

          <input
            type="range" min={0} max={100} value={value}
            onChange={e => setValue(Number(e.target.value))}
            style={s.range}
          />
          <div style={s.rangeLabels}>
            <span>Warrior Mode</span>
            <span>Rest Mode</span>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <p style={s.copy}>
            He-Mo detects your energy levels and adapts. Because your education shouldn't be a source of stress.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

const s = {
  title: {
    fontSize: 'clamp(2rem,4.5vw,3.2rem)', fontWeight: 700, letterSpacing: -0.5,
    marginBottom: 18,
  },
  sub: {
    color: 'var(--text-dim)', maxWidth: 640, margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.7,
  },
  frame: {
    position: 'relative', height: 320, borderRadius: 16, overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.08)',
    marginTop: 50, boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
    cursor: 'ew-resize', userSelect: 'none',
  },
  warrior: {
    position: 'absolute', inset: 0, padding: 36, textAlign: 'left',
    background: 'linear-gradient(135deg,#f6f3ea,#eee7d8)',
    display: 'flex', flexDirection: 'column', gap: 14,
  },
  rest: {
    position: 'absolute', inset: 0, padding: 36, textAlign: 'left',
    background: 'linear-gradient(135deg,#0a0d18,#05070f)',
    display: 'flex', flexDirection: 'column', gap: 14,
    transition: 'clip-path 0.05s',
  },
  modeTag: {
    fontFamily: 'Space Grotesk, sans-serif', fontSize: '0.7rem',
    letterSpacing: 3, textTransform: 'uppercase', opacity: 0.7, marginBottom: 4,
  },
  mline: { height: 10, borderRadius: 5 },
  handleLine: {
    position: 'absolute', top: 0, bottom: 0, width: 3,
    background: 'var(--oxygen-teal)',
    boxShadow: '0 0 16px var(--oxygen-teal)',
    transform: 'translateX(-50%)',
    pointerEvents: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  handleKnob: {
    width: 42, height: 42, borderRadius: '50%',
    background: 'var(--oxygen-teal)', color: 'var(--deep-space)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '1.1rem', flexShrink: 0,
  },
  range: {
    width: '100%', marginTop: 24,
    WebkitAppearance: 'none', appearance: 'none',
    height: 4, borderRadius: 2,
    background: 'rgba(255,255,255,0.12)',
    outline: 'none', cursor: 'pointer',
  },
  rangeLabels: {
    display: 'flex', justifyContent: 'space-between',
    fontSize: '0.8rem', color: 'var(--text-dim)',
    marginTop: 10, letterSpacing: 1, textTransform: 'uppercase',
  },
  copy: {
    color: 'var(--text-mid)', marginTop: 36, fontSize: '1.1rem',
    lineHeight: 1.7, maxWidth: 600, margin: '36px auto 0',
  },
}
