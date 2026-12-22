'use client';

import { useAccessState, getFlag, setAllowed, resetTenantFlags, FEATURES, allTenants, ROLE_INFO } from '@/lib/access';
import { tierLabels } from '@/lib/tenants';
import { useToast } from '@/components/ui/QuickDialog';
import Toggle from '@/components/ui/Toggle';

const card: React.CSSProperties = {
  background: 'rgba(28,25,22,0.85)', border: '1px solid rgba(var(--nasab-gold-rgb),0.15)',
  borderRadius: '14px', padding: '18px', marginBottom: '16px',
};
const th: React.CSSProperties = { padding: '10px 12px', fontSize: '12px', color: '#9A928A', fontWeight: 600, textAlign: 'center', whiteSpace: 'nowrap', borderBottom: '1px solid rgba(255,255,255,0.08)' };
const td: React.CSSProperties = { padding: '9px 12px', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' };

export default function SuperAdmin() {
  const s = useAccessState();
  const { toast, toastNode } = useToast();
  const liveOf = (t: typeof allTenants[number]) => FEATURES.filter(f => { const x = getFlag(s, t, f.key); return x.allowed && x.enabled; }).length;
  const totalLive = allTenants.reduce((n, t) => n + liveOf(t), 0);

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto', direction: 'rtl' }}>
      <div className="page-head" style={{ marginBottom: '20px' }}>
        <h1 style={{ fontFamily: 'Tajawal, sans-serif', fontSize: '24px', color: 'var(--nasab-gold)', margin: 0 }}>
          {ROLE_INFO.super.icon} لوحة السوبر أدمن
        </h1>
        <p style={{ color: '#9A928A', fontSize: '13px', margin: '4px 0 0' }}>
          تحكّم بما تتيحه كل باقة لكل عائلة. ما تغلقه هنا لا يستطيع مدير العائلة تشغيله.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '16px' }}>
        {[['العائلات', allTenants.length], ['الخصائص المتاحة', FEATURES.length], ['تشغيلات فعّالة', totalLive], ['طلبات تفعيل', s.requests.length]].map(([l, v]) => (
          <div key={l as string} style={{ ...card, marginBottom: 0, textAlign: 'center', padding: '14px' }}>
            <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>{v}</div>
            <div style={{ fontSize: '11px', color: '#9A928A' }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={card}>
        <h2 style={{ fontFamily: 'Tajawal, sans-serif', fontSize: '16px', color: '#FAFAF8', margin: '0 0 4px' }}>🧩 مصفوفة الخصائص لكل عائلة</h2>
        <p style={{ fontSize: '11px', color: '#9A928A', margin: '0 0 12px' }}>المفتاح = هل الخاصية ضمن باقة العائلة. النقطة الخضراء = المدير مشغّلها حالياً.</p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '560px' }}>
            <thead>
              <tr>
                <th style={{ ...th, textAlign: 'right' }}>الخاصية</th>
                {allTenants.map(t => (
                  <th key={t.id} style={th}>
                    <div style={{ color: t.theme.primary, fontWeight: 800 }}>{t.logoEmoji} {t.nameAr.replace(/^عائلة\s+/, '')}</div>
                    <div style={{ fontSize: '10px' }}>{tierLabels[t.tier]?.ar ?? t.tier}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FEATURES.map(f => (
                <tr key={f.key}>
                  <td style={{ ...td, textAlign: 'right', fontSize: '13px', color: '#FAFAF8', whiteSpace: 'nowrap' }}>{f.icon} {f.label}</td>
                  {allTenants.map(t => {
                    const fl = getFlag(s, t, f.key);
                    return (
                      <td key={t.id} style={td}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          <Toggle on={fl.allowed} label={`${f.label} — ${t.nameAr}`}
                            onChange={v => { setAllowed(t.id, f.key, v); toast(`${v ? 'أُتيحت' : 'أُغلقت'} «${f.label}» لـ${t.nameAr}`); }} />
                          <span title={fl.enabled ? 'المدير مشغّلها' : 'المدير موقفها'} style={{
                            width: '8px', height: '8px', borderRadius: '50%',
                            background: fl.allowed && fl.enabled ? '#4CAF7A' : 'rgba(255,255,255,0.2)',
                          }} />
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr>
                <td style={{ ...td, textAlign: 'right', fontSize: '12px', color: '#9A928A' }}>إجراءات</td>
                {allTenants.map(t => (
                  <td key={t.id} style={td}>
                    <button className="btn-ghost" style={{ fontSize: '11px', padding: '4px 10px' }}
                      onClick={() => { resetTenantFlags(t.id); toast(`أُعيدت إعدادات ${t.nameAr} لباقتها الأصلية`); }}>إعادة ضبط</button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {toastNode}
    </div>
  );
}
