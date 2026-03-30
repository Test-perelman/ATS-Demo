import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Users, Briefcase, Calendar, FileText, Clock, Building2, Star, Globe, Send, BarChart2, Shield, Zap } from 'lucide-react';

const features = [
  { icon: Users, title: 'Candidate Pipeline', desc: 'Kanban-style board tracking every candidate from Applied to Hired with drag-and-drop stages.', color: '#00ADB5' },
  { icon: Briefcase, title: 'Job Management', desc: 'Post and manage open roles, track client requirements, monitor submission counts per position.', color: '#7C3AED' },
  { icon: Calendar, title: 'Interview Scheduling', desc: 'Schedule phone, video, and onsite interviews with automatic calendar links and status tracking.', color: '#F59E0B' },
  { icon: FileText, title: 'Invoice Tracking', desc: 'Generate and track invoices with real-time status: Draft, Sent, Paid, or Overdue.', color: '#10B981' },
  { icon: Clock, title: 'Timesheet Management', desc: 'Log weekly consultant hours, track approvals, and auto-calculate billing from time entries.', color: '#00ADB5' },
  { icon: Building2, title: 'Vendor Management', desc: 'Manage your recruiter network with performance metrics, placement history, and revenue tracking.', color: '#7C3AED' },
  { icon: Star, title: 'Talent Bench', desc: 'Curated pool of bench-ready consultants with availability dates, visa status, and priority flags.', color: '#F59E0B' },
  { icon: Globe, title: 'Immigration Tracking', desc: 'Monitor visa types, expiry dates, and compliance status for international consultants.', color: '#10B981' },
  { icon: Send, title: 'Submission Workflow', desc: 'Track every candidate-to-job submission through pending, approved, rejected, and interviewing states.', color: '#00ADB5' },
  { icon: BarChart2, title: 'Analytics Dashboard', desc: 'Real-time KPIs, pipeline charts, team performance metrics, and submission trend visualizations.', color: '#7C3AED' },
  { icon: Shield, title: 'Role-Based Access', desc: 'Granular permissions: master admin, admin, manager, and recruiter roles across multi-tenant teams.', color: '#F59E0B' },
  { icon: Zap, title: 'Real-Time Updates', desc: 'Firestore-powered live sync — every change reflects instantly across your entire team.', color: '#10B981' },
];

function FeatureCard({ feature, index }) {
  const Icon = feature.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 14,
        padding: '24px',
        cursor: 'default',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = feature.color + '44';
        e.currentTarget.style.boxShadow = `0 8px 32px ${feature.color}18`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <div style={{
        position: 'absolute', top: 0, right: 0, width: 120, height: 120,
        background: `radial-gradient(circle at top right, ${feature.color}0D, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        background: feature.color + '18',
        border: `1px solid ${feature.color}33`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 14,
      }}>
        <Icon size={18} color={feature.color} />
      </div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 8, color: 'var(--text)' }}>{feature.title}</h3>
      <p style={{ fontSize: 13.5, color: 'var(--text2)', lineHeight: 1.65 }}>{feature.desc}</p>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="features" style={{ padding: '100px 6%', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)',
            borderRadius: 99, padding: '4px 14px', fontSize: 12, color: '#7C3AED',
            fontFamily: 'var(--font-mono)', marginBottom: 20,
          }}>
            FULL FEATURE SET
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: 16,
          }}>
            Everything your team needs.<br />
            <span style={{ background: 'linear-gradient(135deg, #7C3AED, #00ADB5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Nothing you don't.
            </span>
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text2)', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
            Built for staffing agencies and in-house recruiting teams who need speed, visibility, and control.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 16,
        }}>
          {features.map((f, i) => <FeatureCard key={i} feature={f} index={i} />)}
        </div>
      </div>
    </section>
  );
}
