import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Video, Phone, MapPin, User, Calendar, Clock, Link } from 'lucide-react';
import { mockInterviews } from '../../../lib/demo-state/mockData';

const statusColors = { Scheduled: '#00ADB5', Completed: '#10B981', Cancelled: '#EF4444' };
const typeIcons = { Video: <Video size={12} />, Phone: <Phone size={12} />, Onsite: <MapPin size={12} /> };

function InterviewModal({ interview, onClose }) {
  const color = statusColors[interview.status];
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.92, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 16 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        style={{ background: '#0E0E1E', border: `1px solid ${color}33`, borderRadius: 16, width: '100%', maxWidth: 480, overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.5)' }}
      >
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', background: `linear-gradient(135deg, ${color}10, transparent)` }}>
          <div>
            <span style={{ fontSize: 11, background: color + '20', color, border: `1px solid ${color}44`, borderRadius: 6, padding: '3px 10px', fontFamily: 'var(--font-mono)', display: 'inline-block', marginBottom: 10 }}>{interview.status}</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, marginBottom: 2 }}>{interview.candidate}</h3>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>{interview.job} · {interview.company}</div>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.07)', border: 'none', borderRadius: 6, padding: 6, cursor: 'pointer', color: 'var(--text2)', display: 'flex' }}><X size={14} /></button>
        </div>
        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { icon: <User size={13} />, label: 'Interviewer', val: interview.interviewer },
            { icon: <Calendar size={13} />, label: 'Date', val: interview.date },
            { icon: <Clock size={13} />, label: 'Time', val: interview.time },
            { icon: typeIcons[interview.type], label: 'Type', val: interview.type },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 30, height: 30, borderRadius: 7, background: 'rgba(0,173,181,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00ADB5', flexShrink: 0 }}>{r.icon}</div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>{r.label.toUpperCase()}</div>
                <div style={{ fontSize: 13, color: 'var(--text)', marginTop: 1 }}>{r.val}</div>
              </div>
            </div>
          ))}
          {interview.link && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 30, height: 30, borderRadius: 7, background: 'rgba(0,173,181,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00ADB5', flexShrink: 0 }}><Link size={13} /></div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>MEETING LINK</div>
                <div style={{ fontSize: 13, color: '#00ADB5', marginTop: 1 }}>{interview.link}</div>
              </div>
            </div>
          )}
          {interview.status === 'Scheduled' && (
            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <button style={{ flex: 1, background: '#10B98122', border: '1px solid #10B98144', color: '#10B981', borderRadius: 8, padding: '9px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Mark Complete</button>
              <button style={{ flex: 1, background: '#EF444422', border: '1px solid #EF444444', color: '#EF4444', borderRadius: 8, padding: '9px', fontSize: 12, cursor: 'pointer' }}>Cancel</button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function InterviewsView() {
  const [selected, setSelected] = useState(null);
  const scheduled = mockInterviews.filter(i => i.status === 'Scheduled');
  const completed = mockInterviews.filter(i => i.status === 'Completed');

  return (
    <div style={{ padding: 20, position: 'relative' }}>
      <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>Interviews</h2>
          <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{scheduled.length} upcoming · {completed.length} completed</p>
        </div>
        <button style={{ background: 'rgba(0,173,181,0.12)', border: '1px solid rgba(0,173,181,0.22)', color: '#00ADB5', borderRadius: 8, padding: '7px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>+ Schedule</button>
      </div>

      {[{ label: 'UPCOMING', items: scheduled }, { label: 'COMPLETED', items: completed }].map(({ label, items }) => (
        <div key={label} style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', marginBottom: 10, letterSpacing: '0.06em' }}>{label}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {items.map((interview, i) => {
              const color = statusColors[interview.status];
              return (
                <motion.div
                  key={interview.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelected(interview)}
                  style={{
                    background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 10, padding: '12px 16px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    transition: 'border-color 0.15s, background 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = color + '44'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.025)'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 9, background: color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', color }}>
                      {typeIcons[interview.type]}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{interview.candidate}</div>
                      <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 1 }}>{interview.job} · {interview.company}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 12, color: 'var(--text2)' }}>{interview.date}</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>{interview.time}</div>
                    </div>
                    <span style={{ fontSize: 10, background: color + '18', color, border: `1px solid ${color}33`, borderRadius: 5, padding: '3px 8px', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}>{interview.type}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}

      <AnimatePresence>
        {selected && <InterviewModal interview={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
