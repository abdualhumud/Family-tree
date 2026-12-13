'use client';

import { tenants, Tenant, tierLabels } from '@/lib/tenants';

interface TenantSwitcherProps {
  currentTenant: Tenant;
  onSelect: (tenantId: string) => void;
  onClose: () => void;
}

const allNavItems = [
  { id: 'home',      icon: '🏠', label: 'الرئيسية' },
  { id: 'tree',      icon: '🌳', label: 'شجرة العائلة' },
  { id: 'diwaniya',  icon: '🏛️', label: 'الديوانية' },
  { id: 'ecosystem', icon: '💼', label: 'المنظومة الاقتصادية' },
  { id: 'mabarrah',  icon: '💰', label: 'صندوق المبرّة' },
  { id: 'heritage',  icon: '📜', label: 'خزانة التراث' },
  { id: 'alerts',    icon: '🤲', label: 'صلة الرحم الذكية' },
];

export default function TenantSwitcher({ currentTenant, onSelect, onClose }: TenantSwitcherProps) {
  const p = currentTenant.theme;

  return (
    <>
      {/* Overlay */}
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(4px)',
        zIndex: 900,
      }} />

      {/* Drawer */}
      <div style={{
        position: 'fixed',
        top: 0, right: 0, bottom: 0,
        width: '300px',
        background: `rgba(${hexToRgb(p.bg)}, 0.98)`,
        backdropFilter: 'blur(24px)',
        borderLeft: `1px solid ${p.border}`,
        zIndex: 901,
        display: 'flex', flexDirection: 'column',
        overflowY: 'auto',
      }}>

        {/* Header */}
        <div style={{
          padding: '24px 20px 16px',
          borderBottom: `1px solid ${p.border}`,
          background: `linear-gradient(180deg, ${p.primaryGlow} 0%, transparent 100%)`,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{
                fontSize: '20px', fontWeight: '900',
                color: p.primary, fontFamily: p.fontDisplay, lineHeight: 1.1,
              }}>نسب</div>
              <div style={{ fontSize: '10px', color: p.textMuted, letterSpacing: '0.1em' }}>NASAB PLATFORM</div>
            </div>
            <button onClick={onClose} style={{
              background: p.surface, border: `1px solid ${p.border}`,
              borderRadius: '8px', padding: '6px 10px', cursor: 'pointer',
              color: p.textMuted, fontSize: '16px',
            }}>✕</button>
          </div>

          {/* Current tenant card */}
          <div style={{
            marginTop: '16px', padding: '14px',
            background: p.surface,
            border: `1px solid ${p.borderHover}`,
            borderRadius: '12px',
          }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{
                width: '40px', height: '40px',
                background: `linear-gradient(135deg, ${p.primaryDark}, ${p.primary})`,
                borderRadius: '10px', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '20px',
                boxShadow: `0 4px 12px ${p.primaryGlow}`,
                flexShrink: 0,
              }}>{currentTenant.logoEmoji}</div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: p.text, fontFamily: p.fontDisplay }}>{currentTenant.nameAr}</div>
                <div style={{ fontSize: '10px', color: p.textMuted }}>{currentTenant.customDomain}</div>
              </div>
              <div style={{ marginRight: 'auto' }}>
                {(() => {
                  const t = tierLabels[currentTenant.tier];
                  return (
                    <span style={{
                      background: `${t.color}20`, color: t.color,
                      border: `1px solid ${t.color}30`,
                      padding: '3px 8px', borderRadius: '999px',
                      fontSize: '10px', fontWeight: '700',
                    }}>{t.icon} {t.ar}</span>
                  );
                })()}
              </div>
            </div>
            {currentTenant.anthem && (
              <div style={{
                marginTop: '10px', padding: '8px 10px',
                background: `${p.primary}10`, borderRadius: '8px',
                fontSize: '11px', color: p.textMuted,
                fontStyle: 'italic', lineHeight: 1.5,
                borderRight: `2px solid ${p.primary}`,
              }}>
                &ldquo;{currentTenant.anthem}&rdquo;
              </div>
            )}
          </div>
        </div>

        {/* Nav Links */}
        <div style={{ padding: '12px 0' }}>
          <div style={{ padding: '8px 20px', fontSize: '10px', color: p.textMuted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            القوائم الرئيسية
          </div>
          {allNavItems.map(item => (
            <button key={item.id} onClick={onClose} style={{
              width: '100%', display: 'flex', gap: '12px', alignItems: 'center',
              padding: '13px 20px', background: 'none', border: 'none', cursor: 'pointer',
              color: p.text, fontFamily: p.fontBody, fontSize: '13px', fontWeight: '500',
              textAlign: 'right', transition: 'background 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = p.surface}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'none'}
            >
              <span style={{ fontSize: '18px', width: '24px', textAlign: 'center' }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: `linear-gradient(90deg, transparent, ${p.border}, transparent)`, margin: '4px 0' }} />

        {/* White-Label Tenant Switcher */}
        <div style={{ padding: '12px 0', flex: 1 }}>
          <div style={{ padding: '8px 20px', fontSize: '10px', color: p.textMuted, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            🏷️ تبديل نسخة العائلة (ديمو)
          </div>

          {tenants.map(tenant => {
            const isActive = tenant.id === currentTenant.id;
            const t = tierLabels[tenant.tier];
            return (
              <button
                key={tenant.id}
                onClick={() => { onSelect(tenant.id); onClose(); }}
                style={{
                  width: '100%', display: 'flex', gap: '12px', alignItems: 'center',
                  padding: '12px 20px',
                  background: isActive ? `${tenant.theme.primary}15` : 'none',
                  borderRight: isActive ? `3px solid ${tenant.theme.primary}` : '3px solid transparent',
                  borderBottom: 'none', borderLeft: 'none', borderTop: `1px solid ${p.border}20`, cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = p.surface; }}
                onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = 'none'; }}
              >
                <div style={{
                  width: '36px', height: '36px', flexShrink: 0,
                  background: `linear-gradient(135deg, ${tenant.theme.primaryDark}, ${tenant.theme.primary})`,
                  borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '18px', boxShadow: `0 3px 8px ${tenant.theme.primaryGlow}`,
                }}>{tenant.logoEmoji}</div>
                <div style={{ flex: 1, textAlign: 'right' }}>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: isActive ? tenant.theme.primary : p.text, fontFamily: p.fontDisplay }}>{tenant.nameAr}</div>
                  <div style={{ fontSize: '10px', color: p.textMuted, marginTop: '1px' }}>
                    {tenant.totalMembers.toLocaleString('en-US')} فرد • {tenant.region}
                  </div>
                </div>
                <span style={{
                  background: `${t.color}20`, color: t.color,
                  border: `1px solid ${t.color}30`,
                  padding: '2px 7px', borderRadius: '999px', fontSize: '10px', fontWeight: '700',
                }}>{t.icon}</span>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 20px', borderTop: `1px solid ${p.border}` }}>
          <div style={{ fontSize: '10px', color: p.textMuted, textAlign: 'center', lineHeight: 1.6 }}>
            منصة نسب © 2026 • جميع الحقوق محفوظة<br />
            <span style={{ color: p.primary }}>support@nasab.sa</span>
          </div>
        </div>
      </div>
    </>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '13,11,9';
  return `${parseInt(result[1],16)},${parseInt(result[2],16)},${parseInt(result[3],16)}`;
}
