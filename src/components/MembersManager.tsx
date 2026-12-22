'use client';

import { useState } from 'react';
import { useTenant } from '@/lib/tenant-context';
import {
  useAccessState, setMemberRole, setMemberStatus, addInvite, removeInvite,
  MEMBER_ROLE_LABEL, type MemberRole, type MemberStatus,
} from '@/lib/access';
import { familyMembers } from '@/lib/data';
import { QuickDialog, useToast } from '@/components/ui/QuickDialog';

const card: React.CSSProperties = {
  background: 'rgba(28,25,22,0.85)', border: '1px solid rgba(var(--nasab-gold-rgb),0.15)',
  borderRadius: '14px', padding: '18px', marginBottom: '16px',
};
const th: React.CSSProperties = { padding: '10px 12px', fontSize: '12px', color: '#9A928A', fontWeight: 600, textAlign: 'right', whiteSpace: 'nowrap', borderBottom: '1px solid rgba(255,255,255,0.08)' };
const td: React.CSSProperties = { padding: '9px 12px', fontSize: '13px', color: '#E8E2D9', borderBottom: '1px solid rgba(255,255,255,0.05)', whiteSpace: 'nowrap' };

type Filter = 'all' | MemberStatus | MemberRole;
const FILTERS: [Filter, string][] = [['all', 'الكل'], ['active', 'نشط'], ['suspended', 'موقوف'], ['admin', 'مديرون'], ['chronicler', 'مؤرّخون']];

export default function MembersManager() {
  const tenant = useTenant();
  const s = useAccessState();
  const { toast, toastNode } = useToast();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [inviteOpen, setInviteOpen] = useState(false);

  const over = s.members[tenant.id] ?? {};
  const living = familyMembers.filter(m => m.isAlive);
  const rows = living.map(m => ({
    ...m,
    mRole: over[m.id]?.role ?? (m.id === living[0]?.id ? 'admin' : 'member') as MemberRole,
    status: over[m.id]?.status ?? 'active' as MemberStatus,
  }));
  const shown = rows.filter(r =>
    (!q || r.name.includes(q) || (r.city ?? '').includes(q)) &&
    (filter === 'all' || r.status === filter || r.mRole === filter));
  const invites = s.invites.filter(i => i.tenantId === tenant.id);

  const exportCsv = () => {
    const csv = '\uFEFF' + ['الاسم,المدينة,المهنة,الدور,الحالة', ...shown.map(r =>
      [r.name, r.city ?? '', r.profession ?? '', MEMBER_ROLE_LABEL[r.mRole], r.status === 'active' ? 'نشط' : 'موقوف'].join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = 'members.csv'; a.click(); URL.revokeObjectURL(url);
    toast('تم تنزيل قائمة الأعضاء');
  };

  const adminCount = rows.filter(r => r.mRole === 'admin' && r.status === 'active').length;

  return (
    <div style={{ padding: '24px', maxWidth: '1100px', margin: '0 auto', direction: 'rtl' }}>
      <div className="page-head" style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontFamily: 'Tajawal, sans-serif', fontSize: '24px', color: 'var(--nasab-gold)', margin: 0 }}>👥 إدارة الأعضاء</h1>
          <p style={{ color: '#9A928A', fontSize: '13px', margin: '4px 0 0' }}>أعضاء {tenant.nameAr}: الأدوار والإيقاف والدعوات.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button className="btn-ghost" style={{ fontSize: '12px', padding: '8px 14px' }} onClick={exportCsv}>📄 تصدير</button>
          <button className="btn-primary" style={{ fontSize: '12px', padding: '8px 14px' }} onClick={() => setInviteOpen(true)}>＋ دعوة عضو</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '16px' }}>
        {[['الأعضاء', rows.length], ['نشطون', rows.filter(r => r.status === 'active').length], ['موقوفون', rows.filter(r => r.status === 'suspended').length], ['دعوات معلّقة', invites.length]].map(([l, v]) => (
          <div key={l as string} style={{ ...card, marginBottom: 0, textAlign: 'center', padding: '14px' }}>
            <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>{v}</div>
            <div style={{ fontSize: '11px', color: '#9A928A' }}>{l}</div>
          </div>
        ))}
      </div>

      {invites.length > 0 && (
        <div style={card}>
          <h2 style={{ fontFamily: 'Tajawal, sans-serif', fontSize: '15px', color: '#FAFAF8', margin: '0 0 8px' }}>✉️ دعوات بانتظار القبول</h2>
          {invites.map(i => (
            <div key={i.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ flex: 1, fontSize: '13px', color: '#E8E2D9' }}>{i.name} <span style={{ color: '#9A928A', direction: 'ltr', unicodeBidi: 'embed' }}>· {i.phone}</span></div>
              <button className="btn-ghost" style={{ fontSize: '11px', padding: '4px 10px' }} onClick={() => { removeInvite(i.id); toast('أُلغيت الدعوة'); }}>إلغاء</button>
            </div>
          ))}
        </div>
      )}

      <div style={card}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px', alignItems: 'center' }}>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="🔍 ابحث بالاسم أو المدينة" aria-label="بحث في الأعضاء" style={{
            flex: 1, minWidth: '180px', padding: '9px 12px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)', color: '#FAFAF8', fontSize: '13px', fontFamily: 'inherit',
          }} />
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {FILTERS.map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} aria-pressed={filter === k} style={{
                padding: '6px 12px', borderRadius: '999px', fontSize: '11px', cursor: 'pointer', fontFamily: 'inherit',
                border: `1px solid ${filter === k ? 'var(--nasab-gold)' : 'rgba(255,255,255,0.1)'}`,
                background: filter === k ? 'rgba(var(--nasab-gold-rgb),0.15)' : 'transparent',
                color: filter === k ? 'var(--nasab-gold)' : '#9A928A',
              }}>{l}</button>
            ))}
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '620px' }}>
            <thead><tr>{['الاسم', 'المدينة', 'المهنة', 'الدور', 'الحالة'].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
            <tbody>
              {shown.map(r => (
                <tr key={r.id} style={{ opacity: r.status === 'suspended' ? 0.55 : 1 }}>
                  <td style={td}>{r.name}</td>
                  <td style={td}>{r.city ?? '—'}</td>
                  <td style={td}>{r.profession ?? '—'}</td>
                  <td style={td}>
                    <select value={r.mRole} aria-label={`دور ${r.name}`} onChange={e => {
                      const v = e.target.value as MemberRole;
                      if (r.mRole === 'admin' && v !== 'admin' && adminCount <= 1) { toast('لا يمكن إزالة آخر مدير للعائلة'); return; }
                      setMemberRole(tenant.id, r.id, v); toast(`صار ${r.name.split(' ')[0]} «${MEMBER_ROLE_LABEL[v]}»`);
                    }} style={{ background: 'rgba(255,255,255,0.06)', color: '#FAFAF8', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', padding: '4px 8px', fontFamily: 'inherit', fontSize: '12px' }}>
                      {(Object.keys(MEMBER_ROLE_LABEL) as MemberRole[]).map(k => <option key={k} value={k} style={{ color: '#000' }}>{MEMBER_ROLE_LABEL[k]}</option>)}
                    </select>
                  </td>
                  <td style={td}>
                    <button className="btn-ghost" style={{ fontSize: '11px', padding: '4px 10px' }} onClick={() => {
                      if (r.status === 'active' && r.mRole === 'admin' && adminCount <= 1) { toast('لا يمكن إيقاف آخر مدير للعائلة'); return; }
                      const next: MemberStatus = r.status === 'active' ? 'suspended' : 'active';
                      setMemberStatus(tenant.id, r.id, next); toast(next === 'active' ? `أُعيد تفعيل ${r.name.split(' ')[0]}` : `أُوقف ${r.name.split(' ')[0]}`);
                    }}>{r.status === 'active' ? '● نشط — إيقاف' : '○ موقوف — تفعيل'}</button>
                  </td>
                </tr>
              ))}
              {shown.length === 0 && <tr><td colSpan={5} style={{ ...td, textAlign: 'center', color: '#9A928A' }}>لا نتائج مطابقة.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <QuickDialog open={inviteOpen} title="دعوة عضو جديد" description="تصل الدعوة برسالة نصية (عرض تجريبي، لا تُرسل رسالة فعلية)."
        fields={[{ key: 'name', label: 'الاسم الكامل', required: true }, { key: 'phone', label: 'رقم الجوال (05xxxxxxxx)', required: true }]}
        submitLabel="إرسال الدعوة" onClose={() => setInviteOpen(false)}
        onSubmit={v => {
          const phone = String(v.phone).trim();
          if (!/^05\d{8}$/.test(phone)) return 'رقم الجوال غير صحيح: يجب أن يبدأ بـ 05 ويتكون من 10 أرقام';
          addInvite(tenant.id, String(v.name).trim(), phone); setInviteOpen(false); toast(`أُرسلت دعوة إلى ${String(v.name).trim()}`);
        }} />
      {toastNode}
    </div>
  );
}
