import { Zap } from 'lucide-react';

const links = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
};

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '60px 6% 40px',
      position: 'relative', zIndex: 1,
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'linear-gradient(135deg, #00ADB5, #7C3AED)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Zap size={16} fill="#fff" color="#fff" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, letterSpacing: '-0.5px' }}>
                ATS-AntiGravity
              </span>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text2)', lineHeight: 1.7, maxWidth: 280 }}>
              The recruitment OS for teams that move fast. From sourcing to placement, every workflow in one place.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {['TW', 'LI', 'GH'].map(s => (
                <div key={s} style={{
                  width: 34, height: 34, borderRadius: 8,
                  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,173,181,0.1)'; e.currentTarget.style.color = '#00ADB5'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text3)'; }}
                >{s}</div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([col, items]) => (
            <div key={col}>
              <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text3)', letterSpacing: '0.08em', marginBottom: 16 }}>
                {col.toUpperCase()}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {items.map(item => (
                  <a key={item} href="#" style={{ fontSize: 14, color: 'var(--text2)', transition: 'color 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#00ADB5'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}
                  >{item}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: 28,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: 13, color: 'var(--text3)',
        }}>
          <span>© 2025 ATS-AntiGravity. All rights reserved.</span>
          <span style={{ fontFamily: 'var(--font-mono)', color: 'rgba(0,173,181,0.5)' }}>v2.4.1</span>
        </div>
      </div>
    </footer>
  );
}
