import { motion } from 'framer-motion';
import { PlusSquare, Cpu, CheckCircle } from 'lucide-react';

const steps = [
  {
    num: '01', icon: PlusSquare, color: '#00ADB5',
    title: 'Post jobs & build your pipeline',
    desc: 'Create job postings with requirements and rates. Candidates flow in and get automatically staged across your hiring pipeline — from Applied to Hired.',
    tags: ['Job Posting', 'Client Linking', 'Pipeline Stages', 'Submission Tracking'],
  },
  {
    num: '02', icon: Cpu, color: '#7C3AED',
    title: 'AI-assisted scoring & matching',
    desc: 'The platform surfaces bench-ready candidates who match open roles based on skills, availability, and visa status. Score, rank, and shortlist in minutes not days.',
    tags: ['Skill Matching', 'Bench Readiness', 'Visa Status', 'Priority Flags'],
  },
  {
    num: '03', icon: CheckCircle, color: '#10B981',
    title: 'One-click interview, offer, invoice',
    desc: 'Schedule interviews, extend offers, and generate invoices from a single workflow. Track everything from first contact to payment — all in one place.',
    tags: ['Interview Scheduling', 'Offer Management', 'Invoice Generation', 'Timesheet Billing'],
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ padding: '100px 6%', position: 'relative', zIndex: 1 }}>
      {/* Divider line */}
      <div style={{ position: 'absolute', top: 0, left: '6%', right: '6%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,173,181,0.2), transparent)' }} />

      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
            borderRadius: 99, padding: '4px 14px', fontSize: 12, color: '#10B981',
            fontFamily: 'var(--font-mono)', marginBottom: 20,
          }}>
            HOW IT WORKS
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(30px, 4vw, 50px)',
            fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1,
          }}>
            From job post to placement<br />
            <span style={{ background: 'linear-gradient(135deg, #10B981, #00ADB5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              in three clean steps.
            </span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, position: 'relative' }}>
          {/* Connector line */}
          <div style={{
            position: 'absolute', top: 48, left: '16%', right: '16%', height: 1,
            background: 'linear-gradient(90deg, #00ADB5, #7C3AED, #10B981)',
            opacity: 0.25,
          }} />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 18, padding: '32px 28px',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14,
                    background: step.color + '18', border: `1px solid ${step.color}33`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={22} color={step.color} />
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: 42, fontWeight: 700,
                    color: step.color + '18', lineHeight: 1,
                  }}>{step.num}</span>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700,
                  marginBottom: 12, color: 'var(--text)', lineHeight: 1.3,
                }}>{step.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 20 }}>{step.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {step.tags.map((tag, j) => (
                    <span key={j} style={{
                      fontSize: 11, fontFamily: 'var(--font-mono)',
                      background: step.color + '12', color: step.color,
                      border: `1px solid ${step.color}28`, borderRadius: 6, padding: '3px 8px',
                    }}>{tag}</span>
                  ))}
                </div>

                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
                  background: `linear-gradient(90deg, ${step.color}00, ${step.color}80, ${step.color}00)`,
                  borderRadius: '0 0 18px 18px',
                }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
