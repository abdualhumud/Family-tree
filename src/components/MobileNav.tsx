'use client';

import { useState } from 'react';
import { useAccessState } from '@/lib/access';
import { useTenant, isTabEnabled } from '@/lib/tenant-context';

interface MobileNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  primaryColor: string;
  primaryGlow: string;
}

const navItems = [
  { id: 'home',      icon: '🏠', label: 'الرئيسية' },
  { id: 'tree',      icon: '🌳', label: 'الشجرة' },
  { id: 'diwaniya',  icon: '🏛️', label: 'الديوانية' },
  { id: 'ecosystem', icon: '💼', label: 'الاقتصاد' },
  { id: 'heritage',  icon: '📜', label: 'التراث' },
];

/* Everything that does not fit in the bar lives in the "More" sheet,
   so every desktop section is reachable on mobile too. */
const moreItems = [
  { id: 'mabarrah',  icon: '💰', label: 'المبرّة' },
  { id: 'directory', icon: '🗂️', label: 'دليل الأعمال' },
  { id: 'alerts',    icon: '🔔', label: 'صلة الرحم' },
  { id: 'ai',        icon: '🤖', label: 'نسب AI' },
  { id: 'haraj',     icon: '🏺', label: 'الحراج' },
  { id: 'flows',     icon: '🔄', label: 'المسارات' },
  { id: 'profile',   icon: '👤', label: 'صفحتي' },
  { id: 'admin',     icon: '👑', label: 'إدارة العائلة' },
  { id: 'members',     icon: '👥', label: 'الأعضاء' },
  { id: 'super',     icon: '🛡️', label: 'السوبر أدمن' },
];

export default function MobileNav({ activeTab, onTabChange, primaryColor, primaryGlow }: MobileNavProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const tenant = useTenant();
  const { role } = useAccessState();
  const roleOk = (id: string) => (id === 'admin' || id === 'members' ? role !== 'member' : id === 'super' ? role === 'super' : true);
  const mainItems = navItems.filter(i => isTabEnabled(tenant, i.id));
  const extraItems = moreItems.filter(i => isTabEnabled(tenant, i.id) && roleOk(i.id));
  const moreActive = extraItems.some(m => m.id === activeTab);
  const go = (id: string) => { setMoreOpen(false); onTabChange(id); };
  return (
    <>
    {moreOpen && (
      <div role="dialog" aria-label="المزيد" onClick={() => setMoreOpen(false)}
        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 999 }}>
        <div onClick={e => e.stopPropagation()} style={{
          position: 'absolute', left: 0, right: 0, bottom: '72px', padding: '16px',
          background: 'rgba(22,19,16,0.98)', borderTop: `1px solid ${primaryColor}40`, borderRadius: '20px 20px 0 0',
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', direction: 'rtl',
        }}>
          {extraItems.map(m => (
            <button key={m.id} onClick={() => go(m.id)} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', padding: '14px 6px',
              borderRadius: '14px', cursor: 'pointer', fontFamily: "'IBM Plex Sans Arabic', sans-serif",
              background: activeTab === m.id ? `${primaryColor}20` : 'rgba(255,255,255,0.04)',
              border: `1px solid ${activeTab === m.id ? primaryColor : 'rgba(255,255,255,0.06)'}`,
              color: activeTab === m.id ? primaryColor : '#E8E2D9', fontSize: '12px',
            }}>
              <span style={{ fontSize: '24px' }}>{m.icon}</span>{m.label}
            </button>
          ))}
        </div>
      </div>
    )}
    <nav style={{
      position: 'fixed',
      bottom: 0, left: 0, right: 0,
      height: '72px',
      background: 'rgba(13,11,9,0.97)',
      backdropFilter: 'blur(24px)',
      borderTop: `1px solid ${primaryColor}25`,
      display: 'flex',
      alignItems: 'center',
      zIndex: 1001,
      paddingBottom: 'env(safe-area-inset-bottom)',
      boxShadow: `0 -8px 32px rgba(0,0,0,0.4), 0 -1px 0 ${primaryColor}20`,
    }}>
      {mainItems.map(item => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              padding: '8px 4px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
            }}
          >
            {/* Active indicator dot */}
            {isActive && (
              <div style={{
                position: 'absolute',
                top: '4px',
                width: '4px', height: '4px',
                background: primaryColor,
                borderRadius: '50%',
                boxShadow: `0 0 8px ${primaryGlow}`,
              }} />
            )}

            {/* Icon */}
            <div style={{
              fontSize: isActive ? '22px' : '20px',
              transform: isActive ? 'translateY(-2px) scale(1.15)' : 'scale(1)',
              transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
              filter: isActive ? `drop-shadow(0 0 6px ${primaryColor})` : 'none',
              lineHeight: 1,
            }}>
              {item.icon}
            </div>

            {/* Label */}
            <span style={{
              fontSize: '10px',
              fontWeight: isActive ? '700' : '400',
              color: isActive ? primaryColor : '#9A928A',
              fontFamily: "'IBM Plex Sans Arabic', sans-serif",
              transition: 'color 0.2s ease',
              lineHeight: 1,
            }}>
              {item.label}
            </span>
          </button>
        );
      })}
      <button onClick={() => setMoreOpen(o => !o)} aria-expanded={moreOpen} style={{
        flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: '3px', padding: '8px 4px', background: 'none', border: 'none', cursor: 'pointer',
      }}>
        <div style={{ fontSize: '20px', lineHeight: 1, filter: moreActive ? `drop-shadow(0 0 6px ${primaryColor})` : 'none' }}>☰</div>
        <span style={{ fontSize: '10px', fontWeight: moreActive ? 700 : 400, color: moreActive || moreOpen ? primaryColor : '#9A928A', fontFamily: "'IBM Plex Sans Arabic', sans-serif", lineHeight: 1 }}>المزيد</span>
      </button>
    </nav>
    </>
  );
}
