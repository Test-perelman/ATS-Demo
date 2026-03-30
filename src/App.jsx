import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import AnimatedBackground, { FloatingOrbs } from './components/landing-animations/AnimatedBackground';
import Hero from './components/landing-ui/Hero';
import Features from './components/landing-ui/Features';
import HowItWorks from './components/landing-ui/HowItWorks';
import CTA from './components/landing-ui/CTA';
import Footer from './components/landing-ui/Footer';
import DemoShell from './components/landing-demo/DemoShell';
import { Zap } from 'lucide-react';

function Navbar({ onDemo }) {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '0 6%', height: 60,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: 'rgba(7,7,15,0.7)', backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg, #00ADB5, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Zap size={14} fill="#fff" color="#fff" />
        </div>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 800, letterSpacing: '-0.5px' }}>ATS-AntiGravity</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {['Features', 'How it works'].map(l => (
          <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`}
            style={{ fontSize: 13, color: 'var(--text2)', padding: '6px 12px', borderRadius: 7, transition: 'color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}
          >{l}</a>
        ))}
        <button onClick={onDemo} style={{
          background: 'rgba(0,173,181,0.12)', border: '1px solid rgba(0,173,181,0.25)',
          color: '#00ADB5', padding: '7px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600,
          cursor: 'pointer', marginLeft: 6,
          transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,173,181,0.2)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,173,181,0.12)'; }}
        >
          Try Demo
        </button>
      </div>
    </nav>
  );
}

export default function App() {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <AnimatedBackground />
      <FloatingOrbs />

      <Navbar onDemo={() => setShowDemo(true)} />

      <main>
        <Hero onDemo={() => setShowDemo(true)} />
        <Features />
        <HowItWorks />
        <CTA onDemo={() => setShowDemo(true)} />
      </main>

      <Footer />

      <AnimatePresence>
        {showDemo && <DemoShell onClose={() => setShowDemo(false)} />}
      </AnimatePresence>
    </div>
  );
}
