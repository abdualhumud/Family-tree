'use client';

import { Tenant } from '@/lib/tenants';
import { notifications } from '@/lib/data';

interface MobileHeaderProps {
  tenant: Tenant;
  activeTab: string;
  onMenuOpen: () => void;
  onNotifOpen: () => void;
}

const tabTitles: Record<string, { ar: string; icon: string }> = {
  home:      { ar: 'الرئيسية',           icon: '🏠' },
  tree:      { ar: 'شجرة العائلة',        icon: '🌳' },
  diwaniya:  { ar: 'الديوانية الرقمية',   icon: '🏛️' },
  ecosystem: { ar: 'المنظومة الاقتصادية', icon: '💼' },
  mabarrah:  { ar: 'صندوق المبرّة',       icon: '💰' },
  heritage:  { ar: 'خزانة التراث',        icon: '📜' },
  alerts:    { ar: 'صلة الرحم',           icon: '🤲' },
  directory: { ar: 'دليل الأعمال',         icon: '🗂️' },
  ai:        { ar: 'نسب AI',              icon: '🤖' },
  haraj:     { ar: 'حراج العائلة',        icon: '🏺' },
  flows:     { ar: 'مسارات المستخدم',     icon: '🔄' },
  profile:   { ar: 'صفحتي',               icon: '👤' },
  members:   { ar: 'إدارة الأعضاء',       icon: '👥' },
  admin:     { ar: 'إدارة العائلة',       icon: '👑' },
  super:     { ar: 'السوبر أدمن',         icon: '🛡️' },
};

export default function MobileHeader({ tenant, activeTab, onMenuOpen, onNotifOpen }: MobileHeaderProps) {
  const unread = notifications.filter(n => n.priority === 'high').length;
  const tab = tabTitles[activeTab] || tabTitles.home;
  const p = tenant.theme;

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 500,
      height: '60px',
      background: `rgba(${hexToRgb(p.bg)}, 0.96)`,
      backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${p.border}`,
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      gap: '12px',
    }}>
      {/* Logo / Brand */}
      <button onClick={onMenuOpen} style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
      }}>
        <div style={{
          width: '34px', height: '34px',
          background: `linear-gradient(135deg, ${p.primaryDark}, ${p.primary})`,
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '16px',
          boxShadow: `0 4px 12px ${p.primaryGlow}`,
          flexShrink: 0,
        }}>
          {tenant.logoEmoji}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontSize: '13px', fontWeight: '800',
            color: p.primary,
            fontFamily: p.fontDisplay,
            lineHeight: 1.1,
          }}>{tenant.nameAr}</div>
          <div style={{ fontSize: '9px', color: p.textMuted, letterSpacing: '0.05em' }}>
            {tenant.taglineAr.slice(0, 20)}...
          </div>
        </div>
      </button>

      {/* Page Title (center) */}
      <div style={{ flex: 1, textAlign: 'center' }}>
        <div style={{ fontSize: '13px', fontWeight: '700', color: p.text }}>
          {tab.icon} {tab.ar}
        </div>
      </div>

      {/* Notification Bell */}
      <button onClick={onNotifOpen} style={{
        position: 'relative',
        width: '38px', height: '38px',
        background: p.surface,
        border: `1px solid ${p.border}`,
        borderRadius: '12px', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '18px',
        flexShrink: 0,
      }}>
        🔔
        {unread > 0 && (
          <div style={{
            position: 'absolute', top: '-3px', right: '-3px',
            width: '16px', height: '16px',
            background: p.error, borderRadius: '50%',
            fontSize: '9px', fontWeight: '700', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `2px solid ${p.bg}`,
          }}>{unread}</div>
        )}
      </button>
    </header>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '13,11,9';
  return `${parseInt(result[1],16)},${parseInt(result[2],16)},${parseInt(result[3],16)}`;
}
