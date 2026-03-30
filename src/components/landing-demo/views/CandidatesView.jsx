import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Phone, MapPin, Star, Tag } from 'lucide-react';
import { mockCandidates, pipelineStages } from '../../../lib/demo-state/mockData';

const stageColors = {
  Applied: '#00ADB5', Screening: '#7C3AED', Interview: '#F59E0B', Offer: '#10B981', Hired: '#00D4DE',
};

function Avatar({ initials, color }) {
  return (
    <div style={{
      width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
      background: `linear-gradient(135deg, ${color}88, ${color}44)`,
      border: `1.5px solid ${color}55`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 11, fontWeight: 700, color,
      fontFamily: 'var(--font-display)',
    }}>{initials}</div>
  );
}

function CandidateModal({ candidate, onClose }) {
  const color = stageColors[candidate.stage];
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
          borderRadius: 16, width: '100%', maxWidth: 520, overflow: 'hidden',
          boxShadow: `0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px ${color}22`,
        }}
      >
        {/* Header */}
        <div style={{ background: `linear-gradient(135deg, ${color}14, ${color}06)`, padding: '20px 24px', borderBottom: `1px solid ${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Avatar initials={candidate.avatar} color={color} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>{candidate.name}</div>
              <div style={{ fontSize: 13, color: 'var(--text2)' }}>{candidate.title}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 11, background: color + '20', color, border: `1px solid ${color}44`, borderRadius: 6, padding: '3px 10px', fontFamily: 'var(--font-mono)' }}>{candidate.stage}</span>
            <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.07)', border: 'none', borderRadius: 6, padding: 6, cursor: 'pointer', color: 'var(--text2)', display: 'flex' }}>
              <X size={14} />
            </button>
          </div>
        </div>

        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Info row */}
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[
              { icon: <MapPin size={12} />, val: candidate.location },
              { icon: <Star size={12} />, val: `${candidate.experience} exp.` },
              { icon: <Mail size={12} />, val: candidate.email },
              { icon: <Phone size={12} />, val: candidate.phone },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text2)' }}>
                <span style={{ color }}>{r.icon}</span> {r.val}
              </div>
            ))}
          </div>

          {/* Skills */}
          <div>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', marginBottom: 8 }}>SKILLS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {candidate.skills.map(s => (
                <span key={s} style={{ fontSize: 11, background: 'rgba(255,255,255,0.05)', color: 'var(--text2)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 5, padding: '3px 8px', fontFamily: 'var(--font-mono)' }}>{s}</span>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', marginBottom: 8 }}>PROFILE SUMMARY</div>
            <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7, background: 'rgba(255,255,255,0.02)', borderRadius: 8, padding: '12px 14px', border: '1px solid rgba(255,255,255,0.06)' }}>{candidate.summary}</p>
          </div>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)' }}>AI SCORE</div>
              <div style={{ display: 'flex', gap: 3 }}>
                {[1,2,3,4,5].map(n => (
                  <Star key={n} size={13} fill={n <= Math.round(candidate.rating) ? color : 'transparent'} color={n <= Math.round(candidate.rating) ? color : 'var(--text3)'} />
                ))}
              </div>
              <span style={{ fontSize: 13, color, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{candidate.rating}</span>
            </div>
            <button style={{
              background: color + '22', border: `1px solid ${color}44`, color, borderRadius: 8,
              padding: '8px 16px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
            }}>
              Schedule Interview →
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CandidateCard({ candidate, onClick }) {
  const color = stageColors[candidate.stage];
  return (
    <motion.div
      whileHover={{ y: -2, boxShadow: `0 8px 24px ${color}18` }}
      onClick={onClick}
      style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 10, padding: '12px', cursor: 'pointer',
        transition: 'border-color 0.15s',
        marginBottom: 8,
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = color + '44'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <Avatar initials={candidate.avatar} color={color} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{candidate.name}</div>
          <div style={{ fontSize: 11, color: 'var(--text2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{candidate.title}</div>
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {candidate.skills.slice(0, 3).map(s => (
          <span key={s} style={{ fontSize: 10, background: 'rgba(255,255,255,0.04)', color: 'var(--text3)', borderRadius: 4, padding: '2px 6px', fontFamily: 'var(--font-mono)' }}>{s}</span>
        ))}
      </div>
    </motion.div>
  );
}

export default function CandidatesView() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ padding: 20, position: 'relative' }}>
      <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>Candidate Pipeline</h2>
          <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{mockCandidates.length} candidates across all stages</p>
        </div>
        <button style={{
          background: 'rgba(0,173,181,0.12)', border: '1px solid rgba(0,173,181,0.22)',
          color: '#00ADB5', borderRadius: 8, padding: '7px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer',
        }}>+ Add Candidate</button>
      </div>

      {/* Kanban board */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, overflowX: 'auto' }}>
        {pipelineStages.map(stage => {
          const color = stageColors[stage];
          const stageItems = mockCandidates.filter(c => c.stage === stage);
          return (
            <div key={stage} style={{ minWidth: 150 }}>
              <div style={{ marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
                  <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text2)' }}>{stage.toUpperCase()}</span>
                </div>
                <span style={{ fontSize: 11, background: color + '18', color, borderRadius: 5, padding: '2px 7px', fontFamily: 'var(--font-mono)' }}>{stageItems.length}</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.015)', borderRadius: 10, padding: '8px', minHeight: 100 }}>
                {stageItems.map(c => (
                  <CandidateCard key={c.id} candidate={c} onClick={() => setSelected(c)} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {selected && <CandidateModal candidate={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
