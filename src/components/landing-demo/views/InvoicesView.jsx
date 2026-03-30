import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, DollarSign, Calendar, Building2, ChevronRight } from 'lucide-react';
import { mockInvoices } from '../../../lib/demo-state/mockData';

const statusColors = { Paid: '#10B981', Pending: '#F59E0B', Overdue: '#EF4444', Draft: '#9090B0' };

function InvoiceModal({ invoice, onClose }) {
  const color = statusColors[invoice.status];
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.92, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 16 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        style={{ background: '#0E0E1E', border: `1px solid ${color}33`, borderRadius: 16, width: '100%', maxWidth: 520, overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.5)' }}
      >
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <span style={{ fontSize: 11, background: color + '20', color, border: `1px solid ${color}44`, borderRadius: 6, padding: '3px 10px', fontFamily: 'var(--font-mono)', display: 'inline-block', marginBottom: 10 }}>{invoice.status}</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{invoice.number}</h3>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>{invoice.client}</div>
          </div>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.07)', border: 'none', borderRadius: 6, padding: 6, cursor: 'pointer', color: 'var(--text2)', display: 'flex' }}><X size={14} /></button>
        </div>
        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', gap: 24 }}>
            {[
              { icon: <Calendar size={12} />, label: 'Issued', val: invoice.issued },
              { icon: <Calendar size={12} />, label: 'Due', val: invoice.due },
              { icon: <DollarSign size={12} />, label: 'Amount', val: `$${invoice.amount.toLocaleString()}` },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text2)' }}>
                <span style={{ color: '#00ADB5' }}>{r.icon}</span>
                <span style={{ color: 'var(--text3)' }}>{r.label}:</span> {r.val}
              </div>
            ))}
          </div>

          <div>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', marginBottom: 10 }}>LINE ITEMS</div>
            <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 10, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 60px 80px 90px', padding: '8px 14px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--text3)' }}>
                <span>DESCRIPTION</span><span>QTY</span><span>RATE</span><span style={{ textAlign: 'right' }}>TOTAL</span>
              </div>
              {invoice.items.map((item, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '2.5fr 60px 80px 90px', padding: '10px 14px', fontSize: 12, alignItems: 'center' }}>
                  <span style={{ color: 'var(--text)' }}>{item.desc}</span>
                  <span style={{ color: 'var(--text2)' }}>{item.qty}</span>
                  <span style={{ color: 'var(--text2)' }}>${item.rate}</span>
                  <span style={{ textAlign: 'right', color: '#00ADB5', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>${item.total.toLocaleString()}</span>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px 14px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--text3)' }}>TOTAL DUE</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: color }}>${invoice.amount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            {invoice.status !== 'Paid' && (
              <button style={{ background: '#10B98122', border: '1px solid #10B98144', color: '#10B981', borderRadius: 8, padding: '8px 18px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Mark as Paid</button>
            )}
            <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text2)', borderRadius: 8, padding: '8px 18px', fontSize: 12, cursor: 'pointer' }}>Download PDF</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function InvoicesView() {
  const [selected, setSelected] = useState(null);
  const total = mockInvoices.reduce((s, i) => s + i.amount, 0);
  const paid = mockInvoices.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const overdue = mockInvoices.filter(i => i.status === 'Overdue').reduce((s, i) => s + i.amount, 0);

  return (
    <div style={{ padding: 20, position: 'relative' }}>
      <div style={{ marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>Invoices</h2>
          <p style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>{mockInvoices.length} invoices</p>
        </div>
        <button style={{ background: 'rgba(0,173,181,0.12)', border: '1px solid rgba(0,173,181,0.22)', color: '#00ADB5', borderRadius: 8, padding: '7px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>+ New Invoice</button>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 16 }}>
        {[
          { label: 'Total Invoiced', val: total, color: '#00ADB5' },
          { label: 'Collected', val: paid, color: '#10B981' },
          { label: 'Overdue', val: overdue, color: '#EF4444' },
        ].map((s, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.025)', border: `1px solid ${s.color}22`, borderRadius: 10, padding: '12px 16px' }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>{s.label.toUpperCase()}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: s.color }}>${s.val.toLocaleString()}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '110px 1.2fr 1fr 90px 110px 36px', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text3)', letterSpacing: '0.06em' }}>
          <span>INVOICE #</span><span>CLIENT</span><span>AMOUNT</span><span>STATUS</span><span>DUE DATE</span><span></span>
        </div>
        {mockInvoices.map((inv, i) => {
          const color = statusColors[inv.status];
          return (
            <motion.div
              key={inv.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(inv)}
              style={{
                display: 'grid', gridTemplateColumns: '110px 1.2fr 1fr 90px 110px 36px',
                padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.04)',
                cursor: 'pointer', alignItems: 'center', transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.025)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: '#00ADB5' }}>{inv.number}</div>
              <div style={{ fontSize: 13, color: 'var(--text)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Building2 size={12} color="var(--text3)" /> {inv.client}
              </div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', fontFamily: 'var(--font-mono)' }}>${inv.amount.toLocaleString()}</div>
              <div>
                <span style={{ fontSize: 10, background: color + '18', color, border: `1px solid ${color}33`, borderRadius: 5, padding: '2px 8px', fontFamily: 'var(--font-mono)' }}>{inv.status}</span>
              </div>
              <div style={{ fontSize: 12, color: inv.status === 'Overdue' ? '#EF4444' : 'var(--text2)' }}>{inv.due}</div>
              <ChevronRight size={14} color="var(--text3)" />
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {selected && <InvoiceModal invoice={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
