import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, TrendingUp, Users, DollarSign, ChevronRight } from 'lucide-react';
import { mockVendors } from '../../../lib/demo-state/mockData';

function VendorModal({ vendor, onClose }) {
  const isActive = vendor.status === 'Active';
  const color = isActive ? '#10B981' : '#9090B0';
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
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', background: `linear-gradient(135deg, ${color}0A, transparent)` }}>
          <div>
            <span style={{ fontSize: 11, background: color + '20', color, border: `1px solid ${color}44`, borderRadius: 6, padding: '3px 10px', fontFamily: 'var(--font-mono)', display: 'inline-block', marginBottom: 10 }}>{vendor.status}</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{vendor.name}</h3>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>{vendor.type}</div>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.07)', border: 'none', borderRadius: 6, padding: 6, cursor: 'pointer', color: 'var(--text2)', display: 'flex' }}><X size={14} /></button>
        </div>
        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
            {[
              { icon: <Users size={13} />, label: 'Placements', val: vendor.placements, color: '#00ADB5' },
              { icon: <DollarSign size={13} />, label: 'Revenue', val: `$${(vendor.revenue / 1000).toFixed(0)}k`, color: '#10B981' },
              { icon: <TrendingUp size={13} />, label: 'Since', val: vendor.since, color: '#7C3AED' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${s.color}22`, borderRadius: 9, padding: '10px 12px', textAlign: 'center' }}>
                <div style={{ color: s.color, marginBottom: 4 }}>{s.icon}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: s.color }}>{s.val}</div>
                <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>{s.label.toUpperCase()}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: 7, background: 'rgba(0,173,181,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00ADB5', flexShrink: 0 }}><Users size={13} /></div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>CONTACT</div>
                <div style={{ fontSize: 13, color: 'var(--text)' }}>{vendor.contact}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: 7, background: 'rgba(0,173,181,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00ADB5', flexShrink: 0 }}><Mail size={13} /></div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>EMAIL</div>
                <div style={{ fontSize: 13, color: '#00ADB5' }}>{vendor.email}</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <button style={{ flex: 1, background: '#00ADB522', border: '1px solid #00ADB544', color: '#00ADB5', borderRadius: 8, padding: '9px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>View Placements</button>
            <button style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text2)', borderRadius: 8, padding: '9px', fontSize: 12, cursor: 'pointer' }}>Send Message</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function VendorsView() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ padding: 20, position: 'relative' }}>
      <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>Vendors & Partners</h2>
          <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{mockVendors.filter(v => v.status === 'Active').length} active · {mockVendors.length} total</p>
        </div>
        <button style={{ background: 'rgba(0,173,181,0.12)', border: '1px solid rgba(0,173,181,0.22)', color: '#00ADB5', borderRadius: 8, padding: '7px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>+ Add Vendor</button>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr 1fr 80px 90px 90px 36px', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', letterSpacing: '0.06em' }}>
          <span>VENDOR</span><span>TYPE</span><span>CONTACT</span><span>STATUS</span><span>PLACEMENTS</span><span>REVENUE</span><span></span>
        </div>
        {mockVendors.map((vendor, i) => {
          const color = vendor.status === 'Active' ? '#10B981' : '#9090B0';
          return (
            <motion.div
              key={vendor.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(vendor)}
              style={{
                display: 'grid', gridTemplateColumns: '1.8fr 1fr 1fr 80px 90px 90px 36px',
                padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.04)',
                cursor: 'pointer', alignItems: 'center', transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.025)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{vendor.name}</div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>{vendor.type}</div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>{vendor.contact}</div>
              <div>
                <span style={{ fontSize: 10, background: color + '18', color, border: `1px solid ${color}33`, borderRadius: 5, padding: '2px 8px', fontFamily: 'var(--font-mono)' }}>{vendor.status}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <Users size={10} /> {vendor.placements}
              </div>
              <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: '#10B981' }}>${(vendor.revenue / 1000).toFixed(0)}k</div>
              <ChevronRight size={14} color="var(--text3)" />
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selected && <VendorModal vendor={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
