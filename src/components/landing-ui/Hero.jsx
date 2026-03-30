import { motion } from 'framer-motion';
import { ArrowRight, Zap, Users, Briefcase } from 'lucide-react';

const pill = { background: 'rgba(0,173,181,0.1)', border: '1px solid rgba(0,173,181,0.25)', borderRadius: 99, padding: '4px 14px', fontSize: 13, color: '#00ADB5', display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: 'var(--font-mono)' };

const statStyle = { display: 'flex', flexDirection: 'column', gap: 2 };

function MockUI() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
    >
      <div style={{
        background: 'rgba(13,13,26,0.95)', border: '1px solid rgba(0,173,181,0.2)',
        borderRadius: 16, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,173,181,0.08)',
        width: '100%', maxWidth: 560,
      }}>
        {/* Title bar */}
        <div style={{ background: 'rgba(0,0,0,0.4)', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28C840' }} />
          <span style={{ marginLeft: 8, fontSize: 12, color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-mono)' }}>ATS-AntiGravity · Dashboard</span>
        </div>
        {/* Fake dashboard */}
        <div style={{ padding: 20, display: 'grid', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {[
              { label: 'Candidates', val: '247', color: '#00ADB5' },
              { label: 'Open Jobs', val: '18', color: '#7C3AED' },
              { label: 'Placements', val: '68%', color: '#10B981' },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.1 }}
                style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${s.color}22`, borderRadius: 10, padding: '12px 14px' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: s.color, fontFamily: 'var(--font-display)' }}>{s.val}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
          {/* Pipeline bar */}
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 10, padding: '14px 16px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 10, fontFamily: 'var(--font-mono)' }}>CANDIDATE PIPELINE</div>
            <div style={{ display: 'flex', gap: 4, height: 28 }}>
              {[{ w: '25%', c: '#00ADB5', l: 'Applied' }, { w: '20%', c: '#7C3AED', l: 'Screen' }, { w: '22%', c: '#F59E0B', l: 'Interview' }, { w: '15%', c: '#10B981', l: 'Offer' }, { w: '18%', c: '#00D4DE', l: 'Hired' }].map((b, i) => (
                <motion.div key={i} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.1 + i * 0.08, duration: 0.5 }}
                  style={{ width: b.w, background: b.c + '33', border: `1px solid ${b.c}55`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', transformOrigin: 'left' }}>
                  <span style={{ fontSize: 9, color: b.c, fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}>{b.l}</span>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Candidate rows */}
          {['Sarah Chen · EM · Interview', 'Marcus Webb · PM · Screening', 'Priya Sharma · ML · Offer'].map((row, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3 + i * 0.08 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.025)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{row.split('·')[0]}</span>
              <span style={{ fontSize: 11, color: '#00ADB5', fontFamily: 'var(--font-mono)' }}>{row.split('·')[2].trim()}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero({ onDemo }) {
  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 6% 80px', zIndex: 1, overflow: 'hidden' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div style={pill}>
              <Zap size={12} fill="#00ADB5" />
              AI-powered recruiting · enterprise grade
            </div>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(42px, 5vw, 72px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-2px' }}>
            Hire faster.<br />
            <span style={{ background: 'linear-gradient(135deg, #00ADB5 0%, #7C3AED 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Track smarter.
            </span><br />
            Place better.
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            style={{ fontSize: 18, color: 'var(--text2)', lineHeight: 1.7, maxWidth: 480 }}>
            ATS-AntiGravity is the end-to-end recruitment OS — candidate pipeline, interview scheduling, invoicing, vendor management, and AI-assisted matching in one unified platform.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button onClick={onDemo}
              style={{
                background: 'linear-gradient(135deg, #00ADB5, #0091A0)', color: '#fff',
                padding: '14px 28px', borderRadius: 10, fontSize: 15, fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: 8,
                boxShadow: '0 0 32px rgba(0,173,181,0.35)', transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Try the Demo <ArrowRight size={16} />
            </button>
            <a href="#features"
              style={{
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                color: 'var(--text2)', padding: '14px 28px', borderRadius: 10, fontSize: 15, fontWeight: 500,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text2)'; }}
            >
              See features
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            style={{ display: 'flex', gap: 32, marginTop: 8 }}>
            {[
              { icon: <Users size={14} />, val: '5,000+', label: 'Candidates tracked' },
              { icon: <Briefcase size={14} />, val: '98%', label: 'Uptime SLA' },
              { icon: <Zap size={14} />, val: '3x', label: 'Faster placements' },
            ].map((s, i) => (
              <div key={i} style={statStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#00ADB5', fontSize: 20, fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                  {s.icon} {s.val}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text3)' }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <MockUI />
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 120, background: 'linear-gradient(transparent, var(--bg))', pointerEvents: 'none' }} />
    </section>
  );
}
