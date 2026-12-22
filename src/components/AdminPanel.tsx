'use client';

import { useState } from 'react';
import { useTenant, familyShortName } from '@/lib/tenant-context';
import {
  useAccessState, getFlag, setEnabled, dismissRequest, FEATURES, GROUP_LABEL, allTenants, ROLE_INFO,
} from '@/lib/access';
import { familyMembers } from '@/lib/data';
import { useToast } from '@/components/ui/QuickDialog';
import Toggle from '@/components/ui/Toggle';

const card: React.CSSProperties = {
  background: 'rgba(28,25,22,0.85)', border: '1px solid rgba(var(--nasab-gold-rgb),0.15)',
  borderRadius: '14px', padding: '18px', marginBottom: '16px',
};
const h2: React.CSSProperties = { fontFamily: 'Tajawal, sans-serif', fontSize: '16px', color: '#FAFAF8', margin: '0 0 12px' };

const INITIAL_JOINS = [
  { id: 'j1', name: 'سلمان بن ناصر', note: 'ابن عم — الفرع الثاني' },
  { id: 'j2', name: 'ريم بنت فهد', note: 'حفيدة — الفرع الأول' },
  { id: 'j3', name: 'عبدالعزيز بن سعد', note: 'من فرع الرياض' },
];

export default function AdminPanel() {
  const tenant = useTenant();
  const base = allTenants.find(t => t.id === tenant.id) ?? tenant;
  const s = useAccessState();
  const { toast, toastNode } = useToast();
  const [joins, setJoins] = useState(INITIAL_JOINS);
  const reqs = s.requests.filter(r => r.tenantId === base.id);
  const label = (k: string) => FEATURES.find(f => f.key === k)?.label ?? k;
  const liveCount = FEATURES.filter(f => { const x = getFlag(s, base, f.key); return x.allowed && x.enabled; }).length;
  const toggleable = FEATURES.filter(f => getFlag(s, base, f.key).allowed);

  return (
    <div style={{ padding: '24px', maxWidth: '960px', margin: '0 auto', direction: 'rtl' }}>
      <div className="page-head" style={{ marginBottom: '20px' }}>
        <h1 style={{ fontFamily: 'Tajawal, sans-serif', fontSize: '24px', color: 'var(--nasab-gold)', margin: 0 }}>
          {ROLE_INFO.admin.icon} إدارة {tenant.nameAr}
        </h1>
        <p style={{ color: '#9A928A', fontSize: '13px', margin: '4px 0 0' }}>
          شغّل أو أوقف خصائص عائلة {familyShortName(tenant)} حسب الحاجة. الخصائص خارج الباقة يفعّلها السوبر أدمن.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '16px' }}>
        {[['الأعضاء', familyMembers.length], ['خصائص مفعّلة', `${liveCount}/${FEATURES.length}`], ['طلبات انضمام', joins.length], ['طلبات تفعيل', reqs.length]].map(([l, v]) => (
          <div key={l as string} style={{ ...card, marginBottom: 0, textAlign: 'center', padding: '14px' }}>
            <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>{v}</div>
            <div style={{ fontSize: '11px', color: '#9A928A' }}>{l}</div>
          </div>
        ))}
      </div>

      {reqs.length > 0 && (
        <div style={card}>
          <h2 style={h2}>🙋 طلبات الأعضاء لتفعيل خصائص</h2>
          {reqs.map(r => (
            <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ flex: 1, fontSize: '13px', color: '#E8E2D9' }}>{r.by} يطلب تفعيل <b>{label(r.feature)}</b></div>
              <button className="btn-primary" style={{ fontSize: '11px', padding: '5px 12px' }}
                onClick={() => { setEnabled(base.id, r.feature, true); dismissRequest(r.id); toast(`فُعّلت «${label(r.feature)}»`); }}>تفعيل</button>
              <button className="btn-ghost" style={{ fontSize: '11px', padding: '5px 12px' }}
                onClick={() => { dismissRequest(r.id); toast('تم رفض الطلب'); }}>رفض</button>
            </div>
          ))}
        </div>
      )}

      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
          <h2 style={{ ...h2, margin: 0 }}>🎛️ تشغيل وإيقاف الخصائص</h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-ghost" style={{ fontSize: '11px', padding: '5px 12px' }}
              onClick={() => { toggleable.forEach(f => setEnabled(base.id, f.key, true)); toast('فُعّلت كل الخصائص المتاحة'); }}>تفعيل الكل</button>
            <button className="btn-ghost" style={{ fontSize: '11px', padding: '5px 12px' }}
              onClick={() => { toggleable.forEach(f => setEnabled(base.id, f.key, false)); toast('أُوقفت كل الخصائص الاختيارية'); }}>إيقاف الكل</button>
          </div>
        </div>
        {(['core', 'economy', 'smart'] as const).map(g => (
          <div key={g} style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '11px', color: '#9A928A', margin: '8px 0 4px', letterSpacing: '.05em' }}>{GROUP_LABEL[g]}</div>
            {FEATURES.filter(f => f.group === g).map(f => {
              const fl = getFlag(s, base, f.key);
              return (
                <div key={f.key} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontSize: '20px' }}>{f.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '13px', color: '#FAFAF8' }}>{f.label}</div>
                    {!fl.allowed && <div style={{ fontSize: '10px', color: '#B08A6A' }}>🔒 خارج الباقة — يفعّلها السوبر أدمن</div>}
                  </div>
                  <Toggle on={fl.allowed && fl.enabled} disabled={!fl.allowed} label={f.label}
                    onChange={v => { setEnabled(base.id, f.key, v); toast(`${v ? 'فُعّلت' : 'أُوقفت'} «${f.label}»`); }} />
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div style={card}>
        <h2 style={h2}>✅ طلبات الانضمام</h2>
        {joins.length === 0 && <div style={{ color: '#9A928A', fontSize: '13px' }}>لا توجد طلبات معلّقة.</div>}
        {joins.map(j => (
          <div key={j.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', color: '#FAFAF8' }}>{j.name}</div>
              <div style={{ fontSize: '11px', color: '#9A928A' }}>{j.note}</div>
            </div>
            <button className="btn-primary" style={{ fontSize: '11px', padding: '5px 12px' }}
              onClick={() => { setJoins(x => x.filter(i => i.id !== j.id)); toast(`قُبل ${j.name}`); }}>قبول</button>
            <button className="btn-ghost" style={{ fontSize: '11px', padding: '5px 12px' }}
              onClick={() => { setJoins(x => x.filter(i => i.id !== j.id)); toast(`رُفض ${j.name}`); }}>رفض</button>
          </div>
        ))}
      </div>
      {toastNode}
    </div>
  );
}
