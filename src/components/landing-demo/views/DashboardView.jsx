import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Briefcase, Calendar, DollarSign, TrendingUp, Activity } from 'lucide-react';
import { mockStats, mockActivityFeed } from '../../../lib/demo-state/mockData';

function AnimatedNumber({ target, prefix = '', suffix = '' }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.floor(start));
    }, 20);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{prefix}{val.toLocaleString()}{suffix}</span>;
}

function MiniBarChart({ data, color }) {
  const max = Math.max(...data);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 36 }}>
      {data.map((v, i) => (
        <motion.div
          key={i}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: i * 0.04, duration: 0.4 }}
          style={{
            flex: 1, background: color + (i === data.length - 1 ? 'CC' : '44'),
            borderRadius: '2px 2px 0 0',
            height: `${(v / max) * 100}%`,
            transformOrigin: 'bottom',
          }}
        />
      ))}
    </div>
  );
}

const statCards = [
  { label: 'Total Candidates', val: 247, icon: Users, color: '#00ADB5', chart: [18,22,19,28,31,26,35,29,33,38,42,40] },
  { label: 'Open Jobs', val: 18, icon: Briefcase, color: '#7C3AED', chart: [4,6,5,8,7,9,10,8,11,12,14,18] },
  { label: 'Interviews / Week', val: 14, icon: Calendar, color: '#F59E0B', chart: [5,8,6,9,11,7,12,9,14,10,13,14] },
  { label: 'Monthly Revenue', val: 284500, icon: DollarSign, color: '#10B981', prefix: '$', chart: [180,210,195,240,220,260,235,270,255,290,275,285] },
  { label: 'Placement Rate', val: 68, icon: TrendingUp, color: '#00ADB5', suffix: '%', chart: [50,55,52,58,60,56,62,59,64,61,66,68] },
  { label: 'Active Submissions', val: 43, icon: Activity, color: '#7C3AED', chart: [20,24,22,28,30,26,33,29,35,31,38,43] },
];

export default function DashboardView() {
  return (
    <div style={{ padding: 20 }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Good morning, Rachel 👋</h2>
        <p style={{ fontSize: 13, color: 'var(--text2)' }}>Here's what's happening across your pipeline today.</p>
      </div>

      {/* Stat grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
        {statCards.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              style={{
                background: 'rgba(255,255,255,0.03)', border: `1px solid ${s.color}22`,
                borderRadius: 12, padding: '14px 16px',
                cursor: 'default',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: s.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={14} color={s.color} />
                </div>
                <MiniBarChart data={s.chart} color={s.color} />
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: s.color }}>
                <AnimatedNumber target={s.val} prefix={s.prefix || ''} suffix={s.suffix || ''} />
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{s.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {/* Pipeline chart */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: '16px 18px' }}>
          <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text3)', marginBottom: 14, letterSpacing: '0.06em' }}>PIPELINE OVERVIEW</div>
          {[
            { stage: 'Applied', count: 68, color: '#00ADB5' },
            { stage: 'Screening', count: 52, color: '#7C3AED' },
            { stage: 'Interview', count: 41, color: '#F59E0B' },
            { stage: 'Offer', count: 18, color: '#10B981' },
            { stage: 'Hired', count: 12, color: '#00D4DE' },
          ].map((row, i) => (
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: 'var(--text2)' }}>{row.stage}</span>
                <span style={{ fontSize: 12, color: row.color, fontFamily: 'var(--font-mono)' }}>{row.count}</span>
              </div>
              <div style={{ height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(row.count / 68) * 100}%` }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
                  style={{ height: '100%', background: row.color, borderRadius: 3 }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Activity feed */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, padding: '16px 18px', overflowY: 'auto', maxHeight: 260 }}>
          <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text3)', marginBottom: 14, letterSpacing: '0.06em' }}>RECENT ACTIVITY</div>
          {mockActivityFeed.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.06 }}
              style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}
            >
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: item.color, marginTop: 5, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: 'var(--text)', lineHeight: 1.4 }}>{item.text}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>{item.time}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
