import Nav from './components/Nav'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Bridge from './components/Bridge'
import Features from './components/Features'
import ModeSlider from './components/ModeSlider'
import Testimonial from './components/Testimonial'
import Partners from './components/Partners'
import About from './components/About'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.7; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.22); }
        }
        input[type=range] { -webkit-appearance: none; appearance: none; }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 22px; height: 22px; border-radius: 50%;
          background: var(--oxygen-teal); cursor: pointer;
          box-shadow: 0 0 12px rgba(45,226,197,0.6);
        }
        input[type=range]::-moz-range-thumb {
          width: 22px; height: 22px; border-radius: 50%;
          background: var(--oxygen-teal); cursor: pointer; border: none;
          box-shadow: 0 0 12px rgba(45,226,197,0.6);
        }
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
        @media (min-width: 769px) {
          .nav-hamburger { display: none !important; }
        }
        * { -webkit-tap-highlight-color: transparent; }
        ::selection { background: rgba(45,226,197,0.3); color: var(--warrior-bright); }
      `}</style>

      <Nav />
      <Hero />
      <Ticker />
      <Bridge />
      <Features />
      <ModeSlider />
      <Testimonial />
      <Partners />
      <About />
      <Footer />
    </>
  )
}
