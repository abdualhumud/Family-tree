'use client';

import { useState } from 'react';
import { useTenant, familyShortName } from '@/lib/tenant-context';
import { useAccessState, getFlag, isLive, addRequest, FEATURES, ROLE_INFO, allTenants } from '@/lib/access';
import { useToast } from '@/components/ui/QuickDialog';
import Toggle from '@/components/ui/Toggle';

const TAB_OF: Record<string, string> = {
  tree: 'tree', diwaniya: 'diwaniya', mabarrah: 'mabarrah', business: 'directory', heritage: 'heritage',
  alerts: 'alerts', marketplace: 'ecosystem', mentorship: 'ecosystem', investment: 'ecosystem',
  jobboard: 'ecosystem', ai: 'ai', haraj: 'haraj',
};

const card: React.CSSProperties = {
  background: 'rgba(28,25,22,0.85)', border: '1px solid rgba(var(--nasab-gold-rgb),0.15)',
  borderRadius: '14px', padding: '18px',
};

export default function MemberProfile({ onTabChange }: { onTabChange: (t: string) => void }) {
  const tenant = useTenant();
  const base = allTenants.find(t => t.id === tenant.id) ?? tenant;
  const s = useAccessState();
  const { toast, toastNode } = useToast();
  const [prefs, setPrefs] = useState({ birthdays: true, events: true, fund: false });
  const name = `خالد ${familyShortName(tenant)}`;
  const role = ROLE_INFO[s.role];
  const live = FEATURES.filter(f => isLive(s, base, f.key));

  return (
    <div style={{ padding: '24px', maxWidth: '960px', margin: '0 auto', direction: 'rtl' }}>
      <div className="page-head" style={{ marginBottom: '20px' }}>
        <h1 style={{ fontFamily: 'Tajawal, sans-serif', fontSize: '24px', color: 'var(--nasab-gold)', margin: 0 }}>صفحتي</h1>
        <p style={{ color: '#9A928A', fontSize: '13px', margin: '4px 0 0' }}>بياناتك وما فعّلته عائلتك من خصائص</p>
      </div>

      <div className="resp-stack" style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
        <div style={{ ...card, flex: 1, display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '30px', background: 'linear-gradient(135deg, var(--nasab-gold-deep), var(--nasab-gold))',
          }}>{tenant.logoEmoji}</div>
          <div>
            <div style={{ fontFamily: 'Tajawal, sans-serif', fontSize: '20px', fontWeight: 800, color: '#FAFAF8' }}>{name}</div>
            <div style={{ color: '#9A928A', fontSize: '12px', margin: '2px 0 8px' }}>{tenant.nameAr}</div>
            <span className="badge badge-gold">{role.icon} {role.label}</span>
          </div>
        </div>
        <div style={{ ...card, flex: 1, display: 'flex', justifyContent: 'space-around', alignItems: 'center', textAlign: 'center' }}>
          {[['الخصائص المفعّلة', live.length], ['مساهماتي', 12], ['طلباتي', s.requests.filter(r => r.tenantId === tenant.id && r.by === name).length]].map(([l, v]) => (
            <div key={l as string}>
              <div style={{ fontSize: '26px', fontWeight: 800, color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>{v}</div>
              <div style={{ fontSize: '11px', color: '#9A928A' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...card, marginBottom: '16px' }}>
        <h2 style={{ fontFamily: 'Tajawal, sans-serif', fontSize: '16px', color: '#FAFAF8', margin: '0 0 12px' }}>خصائص عائلتك</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(210px,1fr))', gap: '10px' }}>
          {FEATURES.map(f => {
            const fl = getFlag(s, base, f.key);
            const on = fl.allowed && fl.enabled;
            const asked = s.requests.some(r => r.tenantId === tenant.id && r.feature === f.key);
            return (
              <div key={f.key} style={{
                display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', borderRadius: '12px',
                background: on ? 'rgba(var(--nasab-gold-rgb),0.07)' : 'rgba(255,255,255,0.03)',
                border: '1px solid ' + (on ? 'rgba(var(--nasab-gold-rgb),0.3)' : 'rgba(255,255,255,0.06)'),
                opacity: on ? 1 : 0.8,
              }}>
                <span style={{ fontSize: '22px' }}>{f.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#FAFAF8' }}>{f.label}</div>
                  <div style={{ fontSize: '10px', color: '#9A928A' }}>{on ? 'مفعّلة' : fl.allowed ? 'أوقفها مدير العائلة' : 'خارج باقة العائلة'}</div>
                </div>
                {on ? (
                  <button className="btn-ghost" style={{ fontSize: '11px', padding: '4px 10px' }} onClick={() => onTabChange(TAB_OF[f.key])}>فتح</button>
                ) : fl.allowed ? (
                  <button className="btn-ghost" disabled={asked} style={{ fontSize: '11px', padding: '4px 10px', opacity: asked ? 0.5 : 1 }}
                    onClick={() => { addRequest(tenant.id, f.key, name); toast(`أُرسل طلب تفعيل «${f.label}» إلى مدير العائلة`); }}>
                    {asked ? 'تم الطلب' : 'اطلب'}
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      <div style={card}>
        <h2 style={{ fontFamily: 'Tajawal, sans-serif', fontSize: '16px', color: '#FAFAF8', margin: '0 0 12px' }}>تفضيلات التنبيهات</h2>
        {([['birthdays', 'أعياد الميلاد والمناسبات'], ['events', 'اجتماعات ومناسبات العائلة'], ['fund', 'حركة صندوق المبرّة']] as const).map(([k, l]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <span style={{ fontSize: '13px', color: '#E8E2D9' }}>{l}</span>
            <Toggle on={prefs[k]} label={l} onChange={v => { setPrefs(p => ({ ...p, [k]: v })); toast('تم حفظ تفضيلك'); }} />
          </div>
        ))}
      </div>
      {toastNode}
    </div>
  );
}
