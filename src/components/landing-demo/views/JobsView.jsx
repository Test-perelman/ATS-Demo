import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, DollarSign, Users, Calendar, ChevronRight } from 'lucide-react';
import { mockJobs } from '../../../lib/demo-state/mockData';

const statusColors = { Open: '#10B981', Closed: '#EF4444', Draft: '#F59E0B' };

function JobModal({ job, onClose }) {
  const color = statusColors[job.status];
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.92, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 16 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background: '#0E0E1E', border: `1px solid ${color}33`,
          borderRadius: 16, width: '100%', maxWidth: 540,
          boxShadow: `0 24px 80px rgba(0,0,0,0.5)`,
          overflow: 'hidden',
        }}
      >
        <div style={{ padding: '20px 24px', borderBottom: `1px solid rgba(255,255,255,0.06)`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <span style={{ fontSize: 11, background: color + '20', color, border: `1px solid ${color}44`, borderRadius: 6, padding: '3px 10px', fontFamily: 'var(--font-mono)', display: 'inline-block', marginBottom: 10 }}>{job.status}</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{job.title}</h3>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>{job.client}</div>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.07)', border: 'none', borderRadius: 6, padding: 6, cursor: 'pointer', color: 'var(--text2)', display: 'flex' }}>
            <X size={14} />
          </button>
        </div>
        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[
              { icon: <MapPin size={12} />, val: job.location },
              { icon: <DollarSign size={12} />, val: job.rate },
              { icon: <Users size={12} />, val: `${job.candidates} candidates` },
              { icon: <Calendar size={12} />, val: `Posted ${job.posted}` },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text2)' }}>
                <span style={{ color: '#00ADB5' }}>{r.icon}</span> {r.val}
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', marginBottom: 8 }}>DESCRIPTION</div>
            <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7, background: 'rgba(255,255,255,0.02)', borderRadius: 8, padding: '12px 14px', border: '1px solid rgba(255,255,255,0.06)' }}>{job.description}</p>
          </div>
          <div>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', marginBottom: 8 }}>REQUIREMENTS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {job.requirements.map(r => (
                <span key={r} style={{ fontSize: 11, background: 'rgba(0,173,181,0.08)', color: '#00ADB5', border: '1px solid rgba(0,173,181,0.2)', borderRadius: 5, padding: '3px 8px', fontFamily: 'var(--font-mono)' }}>{r}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text2)', borderRadius: 8, padding: '8px 16px', fontSize: 12, cursor: 'pointer' }}>View Pipeline</button>
            <button style={{ background: '#00ADB522', border: '1px solid #00ADB544', color: '#00ADB5', borderRadius: 8, padding: '8px 16px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Submit Candidate →</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function JobsView() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ padding: 20, position: 'relative' }}>
      <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>Job Postings</h2>
          <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{mockJobs.length} jobs · {mockJobs.filter(j => j.status === 'Open').length} open</p>
        </div>
        <button style={{ background: 'rgba(0,173,181,0.12)', border: '1px solid rgba(0,173,181,0.22)', color: '#00ADB5', borderRadius: 8, padding: '7px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>+ New Job</button>
      </div>

      {/* Table */}
      <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 80px 70px 90px 36px',
          padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)',
          fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', letterSpacing: '0.06em',
        }}>
          <span>TITLE</span><span>CLIENT</span><span>LOCATION</span><span>STATUS</span><span>CANDS</span><span>POSTED</span><span></span>
        </div>
        {mockJobs.map((job, i) => {
          const color = statusColors[job.status];
          return (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setSelected(job)}
              style={{
                display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 80px 70px 90px 36px',
                padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.04)',
                cursor: 'pointer', alignItems: 'center', transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.025)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{job.title}</div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>{job.client}</div>
              <div style={{ fontSize: 12, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <MapPin size={10} /> {job.location}
              </div>
              <div>
                <span style={{ fontSize: 10, background: color + '18', color, border: `1px solid ${color}33`, borderRadius: 5, padding: '2px 8px', fontFamily: 'var(--font-mono)' }}>{job.status}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Users size={10} /> {job.candidates}
              </div>
              <div style={{ fontSize: 11, color: 'var(--text3)' }}>{job.posted}</div>
              <ChevronRight size={14} color="var(--text3)" />
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selected && <JobModal job={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
