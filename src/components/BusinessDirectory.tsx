'use client';

import { useState } from 'react';
import { businesses, familyStats } from '@/lib/data';
import { QuickDialog, useToast } from '@/components/ui/QuickDialog';
import { useTenant } from '@/lib/tenant-context';

const sectors = ['الكل', 'رعاية صحية', 'تقنية مالية', 'عقارات وإنشاء', 'خدمات قانونية', 'تجارة دولية'];

export default function BusinessDirectory() {
  const tenant = useTenant();
  const [addOpen, setAddOpen] = useState(false);
  const { toast, toastNode } = useToast();
  const [search, setSearch] = useState('');
  const [sector, setSector] = useState('الكل');
  const [selected, setSelected] = useState<typeof businesses[0] | null>(null);

  const filtered = businesses.filter(b =>
    (sector === 'الكل' || b.sector === sector) &&
    (b.name.includes(search) || b.owner.includes(search) || b.sector.includes(search))
  );

  return (
    <div className="resp-stack" style={{ display: 'flex', height: 'var(--page-h)', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div className="gold-shimmer" style={{ fontSize: '22px', fontWeight: '800', fontFamily: 'Tajawal, sans-serif' }}>
                💼 دليل الأعمال العائلية
              </div>
              <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '4px' }}>
                اكتشف وتواصل مع مشاريع {tenant.nameAr} في المملكة
              </div>
            </div>
            <button className="btn-primary" onClick={() => setAddOpen(true)}>+ أضف مشروعك</button>
            {toastNode}
            <QuickDialog open={addOpen} title="إضافة مشروع جديد" description="سيُراجع مجلس العائلة طلبك قبل الظهور في الدليل."
              fields={[
                { key: 'name', label: 'اسم المشروع', required: true },
                { key: 'sector', label: 'القطاع', type: 'select', options: sectors.slice(1), defaultValue: sectors[1] },
                { key: 'desc', label: 'نبذة عن المشروع', type: 'textarea' },
                { key: 'phone', label: 'رقم التواصل' },
              ]}
              submitLabel="إرسال للمراجعة" onClose={() => setAddOpen(false)}
              onSubmit={() => { setAddOpen(false); toast('تم استلام مشروعك وسيظهر بعد اعتماد مجلس العائلة'); }} />
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
            {[
              { icon: '🏢', label: 'إجمالي المشاريع', value: familyStats.businesses },
              { icon: '✅', label: 'مشاريع موثقة', value: businesses.filter(b => b.verified).length },
              { icon: '👥', label: 'إجمالي الموظفين', value: businesses.reduce((s, b) => s + (b.employees || 0), 0) },
              { icon: '🏙️', label: 'المدن', value: [...new Set(businesses.map(b => b.city))].length },
            ].map((s, i) => (
              <div key={i} className="stat-card" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '24px' }}>{s.icon}</span>
                <div>
                  <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>{s.value}</div>
                  <div style={{ fontSize: '11px', color: '#9A928A' }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              className="nasab-input"
              placeholder="🔍  ابحث عن شركة أو مالك..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ maxWidth: '280px', height: '38px', fontSize: '13px' }}
            />
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {sectors.map(s => (
                <button key={s} onClick={() => setSector(s)} style={{
                  padding: '7px 14px', borderRadius: '999px', fontSize: '12px', cursor: 'pointer',
                  background: sector === s ? 'rgba(var(--nasab-gold-rgb), 0.2)' : 'rgba(255,255,255,0.04)',
                  border: sector === s ? '1px solid rgba(var(--nasab-gold-rgb), 0.4)' : '1px solid rgba(255,255,255,0.06)',
                  color: sector === s ? 'var(--nasab-gold)' : '#9A928A',
                }}>{s}</button>
              ))}
            </div>
          </div>

          {/* Business Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {filtered.map(biz => (
              <div key={biz.id} className="glass-card" style={{ padding: '20px', cursor: 'pointer' }}
                onClick={() => setSelected(biz)}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', marginBottom: '14px' }}>
                  <div style={{
                    width: '56px', height: '56px', flexShrink: 0,
                    background: 'rgba(var(--nasab-gold-rgb), 0.1)',
                    borderRadius: '14px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '26px', border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)',
                  }}>{biz.logo}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif' }}>{biz.name}</div>
                        <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '2px' }}>{biz.owner}</div>
                      </div>
                      {biz.verified && (
                        <span className="badge badge-blue" style={{ fontSize: '10px' }}>✓ موثق</span>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: '6px', marginTop: '8px', flexWrap: 'wrap' }}>
                      <span className="badge badge-gold" style={{ fontSize: '10px' }}>{biz.sector}</span>
                      <span style={{ fontSize: '11px', color: '#9A928A', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        📍 {biz.city}
                      </span>
                      <span style={{ fontSize: '11px', color: '#9A928A', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        🗓️ تأسست {biz.founded}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="gold-divider" />

                <p style={{ fontSize: '12px', color: '#E8E2D9', lineHeight: 1.6, fontFamily: 'IBM Plex Sans Arabic, sans-serif', marginBottom: '14px' }}>
                  {biz.description}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    {biz.employees && (
                      <span style={{ fontSize: '11px', color: '#9A928A' }}>👥 {biz.employees} موظف</span>
                    )}
                    <span style={{ fontSize: '11px', color: '#9A928A' }}>
                      الجيل {['الأول','الثاني','الثالث','الرابع','الخامس'][biz.generation - 1]}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn-ghost" style={{ padding: '5px 12px', fontSize: '11px' }}>تواصل</button>
                    <button className="btn-primary" style={{ padding: '5px 12px', fontSize: '11px' }}>تفاصيل</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Family GDP Banner */}
          <div className="glass-card arabesque-bg" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: '13px', color: '#9A928A', marginBottom: '8px' }}>مؤشر القوة الاقتصادية للعائلة</div>
              <div className="gold-shimmer" style={{ fontSize: '36px', fontWeight: '900', fontFamily: 'Tajawal, sans-serif', marginBottom: '8px' }}>
                +700 مليون ريال
              </div>
              <div style={{ fontSize: '12px', color: '#9A928A', marginBottom: '16px' }}>
                التقدير الإجمالي لقيمة مشاريع العائلة عبر جميع القطاعات
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {[
                  { sector: 'الرعاية الصحية', pct: 28, color: '#4CAF79' },
                  { sector: 'العقارات', pct: 35, color: 'var(--nasab-gold)' },
                  { sector: 'التقنية', pct: 15, color: '#6ab0e8' },
                  { sector: 'القانونية', pct: 8, color: '#E67E22' },
                  { sector: 'التجارة', pct: 14, color: '#9B8EA0' },
                ].map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <div style={{ width: '10px', height: '10px', background: s.color, borderRadius: '50%' }} />
                    <span style={{ fontSize: '12px', color: '#E8E2D9' }}>{s.sector}</span>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: s.color }}>{s.pct}٪</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Business Detail Panel */}
      {selected && (
        <div style={{
          width: '300px', flexShrink: 0,
          background: 'rgba(28,25,22,0.97)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(var(--nasab-gold-rgb), 0.15)',
          display: 'flex', flexDirection: 'column',
          overflowY: 'auto',
        }}>
          <div style={{
            padding: '20px',
            background: 'linear-gradient(135deg, rgba(var(--nasab-gold-rgb), 0.1), rgba(var(--nasab-gold-rgb), 0.02))',
            borderBottom: '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
            position: 'relative',
          }}>
            <button onClick={() => setSelected(null)} style={{
              position: 'absolute', top: '12px', left: '12px',
              background: 'rgba(255,255,255,0.08)', border: 'none',
              borderRadius: '6px', padding: '4px 8px', cursor: 'pointer',
              color: '#9A928A', fontSize: '16px',
            }}>✕</button>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '64px', height: '64px',
                background: 'rgba(var(--nasab-gold-rgb), 0.12)',
                borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '30px', border: '2px solid rgba(var(--nasab-gold-rgb), 0.3)',
                margin: '0 auto 12px',
              }}>{selected.logo}</div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif' }}>{selected.name}</div>
              <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '4px' }}>{selected.owner}</div>
              <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '10px' }}>
                <span className="badge badge-gold" style={{ fontSize: '10px' }}>{selected.sector}</span>
                {selected.verified && <span className="badge badge-blue" style={{ fontSize: '10px' }}>✓ موثق</span>}
              </div>
            </div>
          </div>

          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { label: 'المدينة', value: selected.city, icon: '📍' },
              { label: 'سنة التأسيس', value: selected.founded, icon: '🗓️' },
              { label: 'عدد الموظفين', value: selected.employees || 'غير محدد', icon: '👥' },
              { label: 'الجيل', value: ['الأول','الثاني','الثالث','الرابع','الخامس'][selected.generation - 1], icon: '🌳' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span style={{ fontSize: '16px' }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize: '10px', color: '#9A928A' }}>{item.label}</div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#E8E2D9' }}>{String(item.value)}</div>
                </div>
              </div>
            ))}

            <div className="gold-divider" />
            <div>
              <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--nasab-gold)', marginBottom: '8px' }}>نبذة عن المشروع</div>
              <p style={{ fontSize: '12px', color: '#E8E2D9', lineHeight: 1.6, fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>{selected.description}</p>
            </div>
            <div className="gold-divider" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button className="btn-primary" style={{ justifyContent: 'center' }}>📞 تواصل مع المالك</button>
              <button className="btn-ghost" style={{ justifyContent: 'center' }}>🤝 طلب شراكة</button>
              <button className="btn-ghost" style={{ justifyContent: 'center', fontSize: '12px' }}>💼 نشر وظيفة</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
