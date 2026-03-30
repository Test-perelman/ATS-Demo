import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LayoutDashboard, Users, Briefcase, Calendar, FileText, Building2, Zap, Bell, Search, ChevronRight } from 'lucide-react';
import DashboardView from './views/DashboardView';
import CandidatesView from './views/CandidatesView';
import JobsView from './views/JobsView';
import InterviewsView from './views/InterviewsView';
import InvoicesView from './views/InvoicesView';
import VendorsView from './views/VendorsView';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'candidates', label: 'Candidates', icon: Users },
  { id: 'jobs', label: 'Jobs', icon: Briefcase },
  { id: 'interviews', label: 'Interviews', icon: Calendar },
  { id: 'invoices', label: 'Invoices', icon: FileText },
  { id: 'vendors', label: 'Vendors', icon: Building2 },
];

const VIEW_MAP = {
  dashboard: DashboardView,
  candidates: CandidatesView,
  jobs: JobsView,
  interviews: InterviewsView,
  invoices: InvoicesView,
  vendors: VendorsView,
};

export default function DemoShell({ onClose }) {
  const [active, setActive] = useState('dashboard');
  const ActiveView = VIEW_MAP[active];
  const activeItem = NAV_ITEMS.find(n => n.id === active);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(3,3,10,0.88)',
        backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
      }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: '100%', maxWidth: 1200,
          height: 'min(88vh, 780px)',
          background: '#0A0A16',
          border: '1px solid rgba(0,173,181,0.18)',
          borderRadius: 18,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 40px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,173,181,0.1)',
          minHeight: 0,
        }}
      >
        {/* Title bar */}
        <div style={{
          background: 'rgba(0,0,0,0.5)', borderBottom: '1px solid rgba(255,255,255,0.06)',
          padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 10,
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', gap: 6 }}>
            <button onClick={onClose} style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF5F57', border: 'none', cursor: 'pointer' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FFBD2E' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28C840' }} />
          </div>
          <div style={{ flex: 1, textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-mono)' }}>
            ATS-AntiGravity — Interactive Demo
          </div>
          <button onClick={onClose} style={{
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 6, padding: '4px 10px', color: 'rgba(255,255,255,0.5)', fontSize: 12,
            display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer',
            fontFamily: 'var(--font-body)',
          }}>
            <X size={11} /> Close
          </button>
        </div>

        {/* App layout */}
        <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
          {/* Sidebar */}
          <div style={{
            width: 210, background: 'rgba(0,0,0,0.3)', borderRight: '1px solid rgba(255,255,255,0.05)',
            display: 'flex', flexDirection: 'column', flexShrink: 0,
          }}>
            {/* Logo */}
            <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid rgba(255,255,255,0.05)', flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg, #00ADB5, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Zap size={14} fill="#fff" color="#fff" />
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, lineHeight: 1 }}>ATS</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>AntiGravity</div>
                </div>
              </div>
            </div>

            {/* Nav */}
            <nav style={{ padding: '10px 8px', flex: 1, overflowY: 'auto' }}>
              {NAV_ITEMS.map(item => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActive(item.id)}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: '9px 10px', borderRadius: 8, marginBottom: 2,
                      background: isActive ? 'rgba(0,173,181,0.12)' : 'transparent',
                      border: isActive ? '1px solid rgba(0,173,181,0.22)' : '1px solid transparent',
                      color: isActive ? '#00ADB5' : 'var(--text2)',
                      fontSize: 13, fontWeight: isActive ? 600 : 400,
                      cursor: 'pointer', transition: 'all 0.15s',
                      textAlign: 'left',
                    }}
                    onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'var(--text)'; } }}
                    onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text2)'; } }}
                  >
                    <Icon size={15} />
                    {item.label}
                    {isActive && <ChevronRight size={12} style={{ marginLeft: 'auto' }} />}
                  </button>
                );
              })}
            </nav>

            {/* User */}
            <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.05)', flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #00ADB5, #7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff' }}>
                  RK
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>Rachel Kim</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)' }}>Admin</div>
                </div>
              </div>
            </div>
          </div>

          {/* Main */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, minWidth: 0 }}>
            {/* Top bar */}
            <div style={{
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              padding: '0 20px', height: 50, display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', flexShrink: 0,
              background: 'rgba(0,0,0,0.2)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700 }}>
                  {activeItem?.label}
                </span>
                <div style={{
                  fontSize: 10, fontFamily: 'var(--font-mono)',
                  background: 'rgba(0,173,181,0.1)', color: '#00ADB5',
                  border: '1px solid rgba(0,173,181,0.2)', borderRadius: 4, padding: '2px 7px',
                }}>LIVE DEMO</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 7, padding: '6px 12px',
                }}>
                  <Search size={12} color="var(--text3)" />
                  <span style={{ fontSize: 12, color: 'var(--text3)' }}>Search...</span>
                </div>
                <div style={{ position: 'relative' }}>
                  <Bell size={16} color="var(--text2)" style={{ cursor: 'pointer' }} />
                  <div style={{ position: 'absolute', top: -3, right: -3, width: 8, height: 8, borderRadius: '50%', background: '#EF4444', border: '1.5px solid #0A0A16' }} />
                </div>
              </div>
            </div>

            {/* View */}
            <div style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.2 }}
                  style={{ minHeight: '100%' }}
                >
                  <ActiveView />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
