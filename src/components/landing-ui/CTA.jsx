import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

export default function CTA({ onDemo }) {
  return (
    <section style={{ padding: '100px 6%', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{
            background: 'linear-gradient(135deg, rgba(0,173,181,0.08), rgba(124,58,237,0.06))',
            border: '1px solid rgba(0,173,181,0.2)',
            borderRadius: 24, padding: '64px 48px',
            position: 'relative', overflow: 'hidden',
          }}
        >
          {/* Glow corners */}
          <div style={{ position: 'absolute', top: -60, left: -60, width: 200, height: 200, background: 'radial-gradient(circle, rgba(0,173,181,0.15), transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -60, right: -60, width: 200, height: 200, background: 'radial-gradient(circle, rgba(124,58,237,0.12), transparent 70%)', pointerEvents: 'none' }} />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{ marginBottom: 24 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(0,173,181,0.12)', border: '1px solid rgba(0,173,181,0.28)',
              borderRadius: 99, padding: '5px 16px', fontSize: 12, color: '#00ADB5',
              fontFamily: 'var(--font-mono)', marginBottom: 24,
            }}>
              START FREE · NO CREDIT CARD
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: 18,
            }}
          >
            Ready to hire at{' '}
            <span style={{ background: 'linear-gradient(135deg, #00ADB5, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              anti-gravity
            </span>{' '}speed?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            style={{ fontSize: 17, color: 'var(--text2)', marginBottom: 40, lineHeight: 1.7 }}
          >
            Join 200+ recruiting teams already using ATS-AntiGravity to place candidates 3x faster.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}
          >
            <button
              onClick={onDemo}
              style={{
                background: 'linear-gradient(135deg, #00ADB5, #0091A0)', color: '#fff',
                padding: '15px 32px', borderRadius: 10, fontSize: 15, fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: 8,
                boxShadow: '0 0 40px rgba(0,173,181,0.4)', transition: 'all 0.2s',
                animation: 'pulse-glow 3s ease-in-out infinite',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Try Interactive Demo <ArrowRight size={16} />
            </button>

            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10, padding: '0 4px 0 12px', overflow: 'hidden',
            }}>
              <Mail size={15} color="var(--text3)" />
              <input
                placeholder="your@email.com"
                style={{
                  background: 'transparent', border: 'none', outline: 'none',
                  color: 'var(--text)', fontSize: 14, padding: '12px 0', width: 200,
                  fontFamily: 'var(--font-body)',
                }}
              />
              <button style={{
                background: 'rgba(0,173,181,0.15)', border: '1px solid rgba(0,173,181,0.2)',
                color: '#00ADB5', padding: '10px 16px', borderRadius: 8, fontSize: 13, fontWeight: 600,
                margin: 4,
              }}>
                Get early access
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            style={{ display: 'flex', gap: 32, justifyContent: 'center', fontSize: 13, color: 'var(--text3)' }}
          >
            {['Free 14-day trial', 'No setup fees', 'Cancel anytime'].map((t, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ color: '#10B981' }}>✓</span> {t}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
