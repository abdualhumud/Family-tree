'use client';

import { useState } from 'react';
import { transactions as baseTransactions, familyStats, Transaction } from '@/lib/data';
import { QuickDialog, useToast } from '@/components/ui/QuickDialog';
import { useTenant } from '@/lib/tenant-context';

type MabarrahTab = 'overview' | 'transactions' | 'scholarships' | 'charity' | 'investment';

const typeIcon: Record<string, string> = {
  income: '⬆️',
  expense: '⬇️',
  charity: '🤲',
  scholarship: '🎓',
};
const typeColor: Record<string, string> = {
  income: '#4CAF79',
  expense: '#e74c3c',
  charity: '#C9A84C',
  scholarship: '#6ab0e8',
};
const typeLabel: Record<string, string> = {
  income: 'دخل',
  expense: 'مصروف',
  charity: 'صدقة',
  scholarship: 'منحة',
};

const scholarships = [
  { id: 's1', name: 'إبراهيم محمد الأمين', degree: 'بكالوريوس طب', university: 'جامعة الملك سعود', amount: 8000, status: 'active', gpa: '4.7/5', semester: 'الفصل السادس' },
  { id: 's2', name: 'سلمى يوسف الأمين', degree: 'بكالوريوس تصميم', university: 'جامعة الملك عبدالعزيز', amount: 6000, status: 'pending', gpa: '4.2/5', semester: 'طلب جديد' },
  { id: 's3', name: 'عمر يوسف الأمين', degree: 'بكالوريوس هندسة', university: 'جامعة الملك فهد', amount: 7500, status: 'active', gpa: '4.5/5', semester: 'الفصل الثالث' },
  { id: 's4', name: 'أنس عبدالرحمن', degree: 'ثانوية عامة متميز', university: 'مدرسة الرسالة', amount: 3000, status: 'active', gpa: '98٪', semester: 'الفصل الثاني' },
];

const charityProjects = [
  { id: 'c1', name: 'جمعية الأيتام الرياض', category: 'إيواء', raised: 28000, goal: 50000, donors: 34, status: 'active' },
  { id: 'c2', name: 'حفر بئر مياه في اليمن', category: 'مياه', raised: 15000, goal: 15000, donors: 22, status: 'completed' },
  { id: 'c3', name: 'كفالة أسر محتاجة رمضان', category: 'إعاشة', raised: 45000, goal: 60000, donors: 67, status: 'active' },
  { id: 'c4', name: 'منحة طلاب غزة', category: 'تعليم', raised: 22000, goal: 40000, donors: 41, status: 'active' },
];

const investmentItems = [
  { name: 'محفظة الأسهم السعودية', value: 320000, change: 8.4, type: 'equity' },
  { name: 'صناديق الاستثمار العقاري', value: 180000, change: 5.2, type: 'realestate' },
  { name: 'الصكوك الإسلامية', value: 125000, change: 3.8, type: 'sukuk' },
  { name: 'صندوق النمو الحلال', value: 95000, change: 11.2, type: 'fund' },
];

const totalInvestment = investmentItems.reduce((s, i) => s + i.value, 0);

export default function Mabarrah() {
  const tenant = useTenant();
  const [activeTab, setActiveTab] = useState<MabarrahTab>('overview');
  const [txFilter, setTxFilter] = useState<string>('all');
  const [showApproveModal, setShowApproveModal] = useState<Transaction | null>(null);
  const [approvedIds, setApprovedIds] = useState<string[]>([]);
  const [extraTx, setExtraTx] = useState<Transaction[]>([]);
  const [txOpen, setTxOpen] = useState(false);
  const { toast, toastNode } = useToast();
  const transactions = [...extraTx, ...baseTransactions];

  const downloadReport = () => {
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = [['التاريخ', 'الوصف', 'التصنيف', 'النوع', 'المبلغ', 'الحالة'],
      ...transactions.map(t => [t.date, t.description, t.category, t.type, t.amount, (t.approved || approvedIds.includes(t.id)) ? 'معتمدة' : 'بانتظار الاعتماد'])];
    const csv = '\uFEFF' + rows.map(r => r.map(esc).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'mabarrah-report.csv'; a.click();
    URL.revokeObjectURL(url);
    toast('تم تنزيل التقرير الشهري');
  };

  const totalIncome = transactions.filter(t => t.type === 'income' && t.approved).reduce((s, t) => s + t.amount, 0);
  const totalExpense = Math.abs(transactions.filter(t => t.type !== 'income' && t.approved).reduce((s, t) => s + t.amount, 0));

  const filteredTx = txFilter === 'all'
    ? transactions
    : transactions.filter(t => t.type === txFilter);

  const tabs: { id: MabarrahTab; icon: string; label: string }[] = [
    { id: 'overview',     icon: '📊', label: 'نظرة عامة' },
    { id: 'transactions', icon: '📋', label: 'المعاملات' },
    { id: 'scholarships', icon: '🎓', label: 'المنح الدراسية' },
    { id: 'charity',      icon: '🤲', label: 'الصدقات والزكاة' },
    { id: 'investment',   icon: '📈', label: 'الاستثمارات' },
  ];

  return (
    <div style={{ height: 'var(--page-h)', overflowY: 'auto', background: 'rgba(13,11,9,0.5)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: '22px', fontWeight: '800', fontFamily: 'Tajawal, sans-serif' }}>
              <span className="gold-shimmer">💰 صندوق المبرّة العائلي</span>
            </div>
            <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '4px' }}>
              منظومة مالية شفافة وآمنة ل{tenant.nameAr} • مُدقق ومُوثّق
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-ghost" onClick={downloadReport} style={{ padding: '8px 16px', fontSize: '12px' }}>📄 تقرير شهري</button>
            <button className="btn-primary" onClick={() => setTxOpen(true)} style={{ padding: '8px 16px', fontSize: '12px' }}>+ معاملة جديدة</button>
            {toastNode}
            <QuickDialog open={txOpen} title="معاملة جديدة" description="تُسجَّل المعاملة بانتظار اعتماد أمين الصندوق."
              fields={[
                { key: 'description', label: 'الوصف', required: true },
                { key: 'amount', label: 'المبلغ (ر.س)', type: 'number', required: true },
                { key: 'type', label: 'النوع', type: 'select', options: ['income', 'expense', 'charity', 'scholarship'], defaultValue: 'income' },
              ]}
              submitLabel="تسجيل" onClose={() => setTxOpen(false)}
              onSubmit={v => {
                const type = v.type as Transaction['type'];
                const amt = Math.abs(Number(v.amount)) || 0;
                setExtraTx(prev => [{ id: `new-${Date.now()}`, description: String(v.description), amount: type === 'income' ? amt : -amt, type,
                  date: new Date().toLocaleDateString('ar-SA-u-ca-gregory-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }),
                  member: 'أنت', approved: false, category: 'جديدة' }, ...prev]);
                setTxOpen(false); toast('تم تسجيل المعاملة بانتظار الاعتماد');
              }} />
          </div>
        </div>

        {/* Sub Tabs */}
        <div style={{
          display: 'flex', gap: '0',
          background: 'rgba(28,25,22,0.85)',
          borderRadius: '12px',
          border: '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
          overflow: 'hidden',
          flexShrink: 0,
        }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              padding: '12px 8px',
              background: activeTab === tab.id ? 'rgba(var(--nasab-gold-rgb), 0.15)' : 'transparent',
              borderBottom: activeTab === tab.id ? '2px solid var(--nasab-gold)' : '2px solid transparent',
              borderTop: 'none', borderLeft: 'none', borderRight: 'none', cursor: 'pointer',
              color: activeTab === tab.id ? 'var(--nasab-gold)' : '#9A928A',
              fontSize: '12px', fontWeight: activeTab === tab.id ? '700' : '500',
              fontFamily: 'IBM Plex Sans Arabic, sans-serif',
              transition: 'all 0.2s ease', whiteSpace: 'nowrap',
            }}>
              <span style={{ fontSize: '15px' }}>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

            {/* Balance Hero */}
            <div className="glass-card arabesque-bg" style={{ padding: '32px', textAlign: 'center' }}>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: '12px', color: '#9A928A', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>الرصيد الإجمالي للصندوق</div>
                <div style={{ fontSize: '48px', fontWeight: '900', fontFamily: 'Tajawal, sans-serif', lineHeight: 1, marginBottom: '8px' }}>
                  <span className="gold-shimmer">{familyStats.fundBalance.toLocaleString('en-US')}</span>
                  <span style={{ fontSize: '18px', color: '#9A928A', marginRight: '8px' }}> ريال سعودي</span>
                </div>
                <div style={{ fontSize: '13px', color: '#4CAF79', marginBottom: '24px' }}>
                  ↑ نما الصندوق 12٪ مقارنةً بالعام الماضي
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                  {[
                    { label: 'إجمالي الدخل الشهري', value: `${familyStats.monthlyIncome.toLocaleString('en-US')} ر.س`, color: '#4CAF79', icon: '⬆️' },
                    { label: 'إجمالي المصروفات', value: `${totalExpense.toLocaleString('en-US')} ر.س`, color: '#e74c3c', icon: '⬇️' },
                    { label: 'إجمالي التبرعات', value: `${familyStats.totalDonations.toLocaleString('en-US')} ر.س`, color: 'var(--nasab-gold)', icon: '🤲' },
                    { label: 'منح دراسية ممنوحة', value: `${familyStats.scholarships} منحة`, color: '#6ab0e8', icon: '🎓' },
                  ].map((s, i) => (
                    <div key={i} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '16px', border: `1px solid ${s.color}20` }}>
                      <div style={{ fontSize: '20px', marginBottom: '6px' }}>{s.icon}</div>
                      <div style={{ fontSize: '16px', fontWeight: '800', color: s.color, fontFamily: 'Tajawal, sans-serif' }}>{s.value}</div>
                      <div style={{ fontSize: '11px', color: '#9A928A', marginTop: '3px' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

              {/* Monthly Breakdown Bar Chart */}
              <div className="glass-card" style={{ padding: '20px' }}>
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '16px', fontFamily: 'Tajawal, sans-serif' }}>📊 توزيع المصروفات الشهرية</div>
                {[
                  { label: 'منح دراسية', amount: 14000, pct: 41, color: '#6ab0e8' },
                  { label: 'الصدقات والزكاة', amount: 8500, pct: 25, color: 'var(--nasab-gold)' },
                  { label: 'الدعم الطارئ', amount: 7000, pct: 20, color: '#E67E22' },
                  { label: 'مصاريف إدارية', amount: 3500, pct: 10, color: '#9B8EA0' },
                  { label: 'صيانة وتطوير', amount: 1500, pct: 4, color: '#4CAF79' },
                ].map((item, i) => (
                  <div key={i} style={{ marginBottom: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                      <span style={{ fontSize: '12px', color: '#E8E2D9' }}>{item.label}</span>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: item.color }}>{item.amount.toLocaleString('en-US')} ر.س</span>
                    </div>
                    <div className="progress-track">
                      <div style={{ background: item.color, borderRadius: '999px', height: '100%', width: `${item.pct}%`, transition: 'width 1s cubic-bezier(0.34,1.56,0.64,1)' }} />
                    </div>
                    <div style={{ fontSize: '10px', color: '#9A928A', marginTop: '2px', textAlign: 'left' }}>{item.pct}٪</div>
                  </div>
                ))}
              </div>

              {/* Fund Health */}
              <div className="glass-card" style={{ padding: '20px' }}>
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '16px', fontFamily: 'Tajawal, sans-serif' }}>📈 صحة الصندوق</div>

                {/* Circular Progress */}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
                  <div style={{ position: 'relative', width: '140px', height: '140px' }}>
                    <svg viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)' }}>
                      <circle cx="70" cy="70" r="56" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
                      <circle cx="70" cy="70" r="56" fill="none"
                        stroke="url(#goldGrad)" strokeWidth="12"
                        strokeDasharray="351.9" strokeDashoffset={351.9 * (1 - 0.73)}
                        strokeLinecap="round" />
                      <defs>
                        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="var(--nasab-gold-deep)" />
                          <stop offset="100%" stopColor="var(--nasab-gold-light)" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div style={{
                      position: 'absolute', inset: 0,
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <div style={{ fontSize: '28px', fontWeight: '900', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>73٪</div>
                      <div style={{ fontSize: '10px', color: '#9A928A' }}>من الهدف السنوي</div>
                    </div>
                  </div>
                </div>

                {[
                  { label: 'هدف الصندوق السنوي', value: '1,160,000 ر.س', icon: '🎯' },
                  { label: 'نسبة مساهمة الأعضاء', value: '87٪', icon: '👥' },
                  { label: 'عدد المشتركين النشطين', value: '342 عضو', icon: '✅' },
                  { label: 'متوسط الاشتراك الشهري', value: '156 ر.س', icon: '💳' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <span style={{ fontSize: '12px', color: '#E8E2D9', display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <span>{item.icon}</span>{item.label}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--nasab-gold)' }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Zakat Calculator */}
            <div className="glass-card" style={{ padding: '20px', borderTop: '2px solid rgba(var(--nasab-gold-rgb), 0.5)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>🌙 حاسبة الزكاة</div>
                  <div style={{ fontSize: '11px', color: '#9A928A', marginTop: '2px' }}>محسوبة على أموال الصندوق الخاضعة للزكاة</div>
                </div>
                <span className="badge badge-green">حلال ✓ مطابق للشريعة</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
                {[
                  { label: 'الأموال الخاضعة', value: '630,000 ر.س', sub: 'بعد استثناء الديون' },
                  { label: 'نصاب الزكاة', value: '21,297 ر.س', sub: '85 جرام ذهب' },
                  { label: 'هل بلغ النصاب؟', value: '✅ نعم', sub: 'الحول بلغ 3 أشهر' },
                  { label: 'الزكاة المستحقة', value: '15,750 ر.س', sub: 'ربع العشر 2.5٪' },
                ].map((z, i) => (
                  <div key={i} style={{
                    background: 'rgba(var(--nasab-gold-rgb), 0.06)',
                    border: '1px solid rgba(var(--nasab-gold-rgb), 0.15)',
                    borderRadius: '12px', padding: '14px', textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '16px', fontWeight: '800', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif', marginBottom: '4px' }}>{z.value}</div>
                    <div style={{ fontSize: '11px', color: '#E8E2D9', marginBottom: '2px' }}>{z.label}</div>
                    <div style={{ fontSize: '10px', color: '#9A928A' }}>{z.sub}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '14px', display: 'flex', gap: '10px' }}>
                <button className="btn-primary" style={{ padding: '8px 18px', fontSize: '12px' }}>🤲 صرف الزكاة الآن</button>
                <button className="btn-ghost" style={{ padding: '8px 16px', fontSize: '12px' }}>📋 تقرير الزكاة</button>
              </div>
            </div>
          </div>
        )}

        {/* ── TRANSACTIONS ── */}
        {activeTab === 'transactions' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', color: '#9A928A' }}>تصفية:</span>
              {[
                { id: 'all', label: 'الكل' },
                { id: 'income', label: '⬆️ دخل' },
                { id: 'expense', label: '⬇️ مصروف' },
                { id: 'charity', label: '🤲 صدقة' },
                { id: 'scholarship', label: '🎓 منحة' },
              ].map(f => (
                <button key={f.id} onClick={() => setTxFilter(f.id)} style={{
                  padding: '6px 12px', borderRadius: '999px', fontSize: '12px', cursor: 'pointer',
                  background: txFilter === f.id ? 'rgba(var(--nasab-gold-rgb), 0.2)' : 'rgba(255,255,255,0.04)',
                  border: txFilter === f.id ? '1px solid rgba(var(--nasab-gold-rgb), 0.4)' : '1px solid rgba(255,255,255,0.06)',
                  color: txFilter === f.id ? 'var(--nasab-gold)' : '#9A928A',
                }}>{f.label}</button>
              ))}
              <input className="nasab-input" placeholder="🔍 بحث..." style={{ maxWidth: '200px', height: '36px', fontSize: '12px', marginRight: 'auto' }} />
              <button className="btn-ghost" style={{ padding: '7px 14px', fontSize: '12px' }}>📥 تصدير Excel</button>
            </div>

            {/* Transaction Table */}
            <div className="glass-card" style={{ overflow: 'hidden', padding: 0 }}>
              {/* Table Header */}
              <div style={{
                display: 'grid', gridTemplateColumns: '40px 1fr 120px 120px 100px 100px',
                padding: '12px 20px',
                borderBottom: '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
                background: 'rgba(var(--nasab-gold-rgb), 0.05)',
              }}>
                {['#', 'الوصف', 'الفئة', 'المبلغ', 'التاريخ', 'الحالة'].map((h, i) => (
                  <div key={i} style={{ fontSize: '11px', fontWeight: '700', color: '#9A928A', textAlign: i >= 2 ? 'center' : 'right' }}>{h}</div>
                ))}
              </div>

              {filteredTx.map((tx, idx) => {
                const isApproved = tx.approved || approvedIds.includes(tx.id);
                return (
                  <div key={tx.id} style={{
                    display: 'grid', gridTemplateColumns: '40px 1fr 120px 120px 100px 100px',
                    padding: '14px 20px',
                    borderBottom: '1px solid rgba(255,255,255,0.03)',
                    alignItems: 'center',
                    transition: 'background 0.2s',
                  }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = 'rgba(var(--nasab-gold-rgb), 0.04)'}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
                  >
                    <div style={{ fontSize: '12px', color: '#9A928A' }}>{idx + 1}</div>
                    <div>
                      <div style={{ fontSize: '13px', color: '#E8E2D9', marginBottom: '2px', fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>{tx.description}</div>
                      <div style={{ fontSize: '11px', color: '#9A928A' }}>{tx.member}</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <span className="badge" style={{
                        background: `${typeColor[tx.type]}15`,
                        color: typeColor[tx.type],
                        border: `1px solid ${typeColor[tx.type]}30`,
                        fontSize: '10px',
                      }}>{typeIcon[tx.type]} {typeLabel[tx.type]}</span>
                    </div>
                    <div style={{
                      textAlign: 'center',
                      fontSize: '14px', fontWeight: '700', fontFamily: 'Tajawal, sans-serif',
                      color: tx.amount > 0 ? '#4CAF79' : '#e74c3c',
                    }}>
                      {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('en-US')}
                    </div>
                    <div style={{ textAlign: 'center', fontSize: '11px', color: '#9A928A' }}>{tx.date}</div>
                    <div style={{ textAlign: 'center' }}>
                      {isApproved ? (
                        <span className="badge badge-green" style={{ fontSize: '10px' }}>✓ مُعتمد</span>
                      ) : (
                        <button
                          onClick={() => setShowApproveModal(tx)}
                          style={{
                            background: 'rgba(var(--nasab-gold-rgb), 0.15)', border: '1px solid rgba(var(--nasab-gold-rgb), 0.3)',
                            borderRadius: '6px', padding: '4px 10px', cursor: 'pointer',
                            fontSize: '11px', color: 'var(--nasab-gold)',
                          }}>موافقة</button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              {[
                { label: 'صافي الدخل', value: `+${totalIncome.toLocaleString('en-US')} ر.س`, color: '#4CAF79' },
                { label: 'إجمالي المصروفات', value: `-${totalExpense.toLocaleString('en-US')} ر.س`, color: '#e74c3c' },
                { label: 'الفائض', value: `${(totalIncome - totalExpense).toLocaleString('en-US')} ر.س`, color: 'var(--nasab-gold)' },
              ].map((s, i) => (
                <div key={i} className="stat-card" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '4px' }}>{s.label}</div>
                  <div style={{ fontSize: '20px', fontWeight: '800', color: s.color, fontFamily: 'Tajawal, sans-serif' }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── SCHOLARSHIPS ── */}
        {activeTab === 'scholarships' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>🎓 برنامج المنح الدراسية</div>
                <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '2px' }}>دعم أبناء العائلة في مسيرتهم التعليمية</div>
              </div>
              <button className="btn-primary">+ طلب منحة جديدة</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '8px' }}>
              {[
                { label: 'منح نشطة', value: scholarships.filter(s => s.status === 'active').length, color: '#4CAF79', icon: '✅' },
                { label: 'قيد المراجعة', value: scholarships.filter(s => s.status === 'pending').length, color: 'var(--nasab-gold)', icon: '⏳' },
                { label: 'إجمالي الصرف الشهري', value: `${scholarships.filter(s => s.status === 'active').reduce((a, s) => a + s.amount, 0).toLocaleString('en-US')} ر.س`, color: '#6ab0e8', icon: '💳' },
              ].map((s, i) => (
                <div key={i} className="stat-card" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '24px' }}>{s.icon}</span>
                  <div>
                    <div style={{ fontSize: '18px', fontWeight: '800', color: s.color, fontFamily: 'Tajawal, sans-serif' }}>{s.value}</div>
                    <div style={{ fontSize: '11px', color: '#9A928A' }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {scholarships.map(s => (
              <div key={s.id} className="glass-card" style={{ padding: '18px' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '48px', height: '48px', flexShrink: 0,
                    background: s.status === 'active' ? 'rgba(76,175,121,0.15)' : 'rgba(var(--nasab-gold-rgb), 0.1)',
                    borderRadius: '12px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '22px', border: `1px solid ${s.status === 'active' ? 'rgba(76,175,121,0.3)' : 'rgba(var(--nasab-gold-rgb), 0.2)'}`,
                  }}>🎓</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif' }}>{s.name}</div>
                        <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '2px' }}>{s.degree} • {s.university}</div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span className={`badge ${s.status === 'active' ? 'badge-green' : 'badge-gold'}`}>
                          {s.status === 'active' ? '✅ نشط' : '⏳ قيد المراجعة'}
                        </span>
                        <div style={{ fontSize: '16px', fontWeight: '800', color: '#4CAF79', fontFamily: 'Tajawal, sans-serif' }}>
                          {s.amount.toLocaleString('en-US')} <span style={{ fontSize: '11px', color: '#9A928A' }}>ر.س/شهر</span>
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '8px', padding: '8px 12px', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <div style={{ fontSize: '10px', color: '#9A928A' }}>المرحلة الدراسية</div>
                        <div style={{ fontSize: '12px', fontWeight: '700', color: '#E8E2D9', marginTop: '2px' }}>{s.semester}</div>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '8px', padding: '8px 12px', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <div style={{ fontSize: '10px', color: '#9A928A' }}>المعدل التراكمي</div>
                        <div style={{ fontSize: '12px', fontWeight: '700', color: '#4CAF79', marginTop: '2px' }}>{s.gpa}</div>
                      </div>
                      {s.status === 'pending' && (
                        <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '12px', marginRight: 'auto' }}>
                          ✓ الموافقة على المنحة
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── CHARITY ── */}
        {activeTab === 'charity' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>🤲 مشاريع الصدقات والزكاة</div>
                <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '2px' }}>نشر الخير وصلة الرحم بالمحتاجين</div>
              </div>
              <button className="btn-primary">+ إنشاء مشروع خيري</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              {charityProjects.map(project => {
                const pct = Math.round((project.raised / project.goal) * 100);
                return (
                  <div key={project.id} className="glass-card" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: '#FAFAF8', marginBottom: '4px', fontFamily: 'Tajawal, sans-serif' }}>{project.name}</div>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <span className="badge badge-gold" style={{ fontSize: '10px' }}>{project.category}</span>
                          <span className={`badge ${project.status === 'completed' ? 'badge-green' : 'badge-blue'}`} style={{ fontSize: '10px' }}>
                            {project.status === 'completed' ? '✅ مكتمل' : '🔄 جارٍ'}
                          </span>
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '22px', fontWeight: '800', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>{pct}٪</div>
                        <div style={{ fontSize: '10px', color: '#9A928A' }}>مكتمل</div>
                      </div>
                    </div>

                    <div className="progress-track" style={{ marginBottom: '10px' }}>
                      <div style={{
                        background: project.status === 'completed' ? '#4CAF79' : 'linear-gradient(90deg, var(--nasab-gold-deep), var(--nasab-gold), var(--nasab-gold-light))',
                        borderRadius: '999px', height: '100%', width: `${Math.min(pct, 100)}%`,
                        transition: 'width 1s ease',
                      }} />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
                      <div>
                        <div style={{ fontSize: '11px', color: '#9A928A' }}>تم جمع</div>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: '#4CAF79' }}>{project.raised.toLocaleString('en-US')} ر.س</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '11px', color: '#9A928A' }}>المانحون</div>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: '#6ab0e8' }}>{project.donors} عضو</div>
                      </div>
                      <div style={{ textAlign: 'left' }}>
                        <div style={{ fontSize: '11px', color: '#9A928A' }}>الهدف</div>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: '#E8E2D9' }}>{project.goal.toLocaleString('en-US')} ر.س</div>
                      </div>
                    </div>

                    {project.status !== 'completed' && (
                      <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '9px' }}>
                        🤲 ساهم الآن
                      </button>
                    )}
                    {project.status === 'completed' && (
                      <div style={{ textAlign: 'center', padding: '9px', color: '#4CAF79', fontSize: '13px', fontWeight: '700' }}>
                        ✅ تم الوصول للهدف • جزاكم الله خيراً
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── INVESTMENT ── */}
        {activeTab === 'investment' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>📈 المحفظة الاستثمارية العائلية</div>
                <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '2px' }}>استثمارات متوافقة مع أحكام الشريعة الإسلامية</div>
              </div>
              <span className="badge badge-green">حلال ✓</span>
            </div>

            {/* Portfolio Hero */}
            <div className="glass-card arabesque-bg" style={{ padding: '24px', textAlign: 'center' }}>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '6px', letterSpacing: '0.1em' }}>إجمالي قيمة المحفظة</div>
                <div className="gold-shimmer" style={{ fontSize: '40px', fontWeight: '900', fontFamily: 'Tajawal, sans-serif', marginBottom: '4px' }}>
                  {totalInvestment.toLocaleString('en-US')} ر.س
                </div>
                <div style={{ fontSize: '13px', color: '#4CAF79', marginBottom: '20px' }}>↑ +7.2٪ عائد سنوي مرجح</div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  {investmentItems.map((inv, i) => (
                    <div key={i} style={{
                      flex: 1, background: 'rgba(255,255,255,0.04)',
                      borderRadius: '12px', padding: '14px',
                      border: '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
                    }}>
                      <div style={{ fontSize: '16px', marginBottom: '6px' }}>
                        {inv.type === 'equity' ? '📊' : inv.type === 'realestate' ? '🏢' : inv.type === 'sukuk' ? '📜' : '🏦'}
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: '800', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif', marginBottom: '3px' }}>
                        {(inv.value / 1000).toFixed(0)}K
                      </div>
                      <div style={{ fontSize: '10px', color: '#9A928A', marginBottom: '4px' }}>{inv.name}</div>
                      <div style={{ fontSize: '12px', fontWeight: '700', color: '#4CAF79' }}>↑ +{inv.change}٪</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Investment Table */}
            <div className="glass-card" style={{ overflow: 'hidden', padding: 0 }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(var(--nasab-gold-rgb), 0.1)' }}>
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>تفاصيل الاستثمارات</div>
              </div>
              {investmentItems.map((inv, i) => {
                const pct = Math.round((inv.value / totalInvestment) * 100);
                return (
                  <div key={i} style={{
                    padding: '16px 20px',
                    borderBottom: '1px solid rgba(255,255,255,0.03)',
                    display: 'flex', gap: '16px', alignItems: 'center',
                    transition: 'background 0.2s',
                  }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = 'rgba(var(--nasab-gold-rgb), 0.04)'}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
                  >
                    <div style={{ fontSize: '24px', width: '36px', textAlign: 'center', flexShrink: 0 }}>
                      {inv.type === 'equity' ? '📊' : inv.type === 'realestate' ? '🏢' : inv.type === 'sukuk' ? '📜' : '🏦'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '13px', fontWeight: '700', color: '#FAFAF8', marginBottom: '6px', fontFamily: 'Tajawal, sans-serif' }}>{inv.name}</div>
                      <div className="progress-track">
                        <div style={{ background: 'linear-gradient(90deg, var(--nasab-gold-deep), var(--nasab-gold))', borderRadius: '999px', height: '100%', width: `${pct}%` }} />
                      </div>
                    </div>
                    <div style={{ textAlign: 'center', minWidth: '80px' }}>
                      <div style={{ fontSize: '15px', fontWeight: '800', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif' }}>
                        {inv.value.toLocaleString('en-US')}
                      </div>
                      <div style={{ fontSize: '10px', color: '#9A928A' }}>ريال سعودي</div>
                    </div>
                    <div style={{ textAlign: 'center', minWidth: '60px' }}>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: '#4CAF79' }}>+{inv.change}٪</div>
                      <div style={{ fontSize: '10px', color: '#9A928A' }}>عائد سنوي</div>
                    </div>
                    <div style={{ minWidth: '40px', textAlign: 'center' }}>
                      <span className="badge badge-gold" style={{ fontSize: '10px' }}>{pct}٪</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* APPROVE MODAL */}
      {showApproveModal && (
        <div className="modal-overlay" onClick={() => setShowApproveModal(null)}>
          <div onClick={e => e.stopPropagation()} style={{
            width: '420px',
            background: '#1C1916',
            border: '1px solid rgba(var(--nasab-gold-rgb), 0.25)',
            borderTop: '3px solid var(--nasab-gold)',
            borderRadius: '16px',
            padding: '28px',
            boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
          }}>
            <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '6px', fontFamily: 'Tajawal, sans-serif' }}>
              تأكيد الموافقة
            </div>
            <div style={{ fontSize: '13px', color: '#9A928A', marginBottom: '20px' }}>
              هل تريد الموافقة على هذه المعاملة؟
            </div>
            <div style={{ background: 'rgba(var(--nasab-gold-rgb), 0.06)', borderRadius: '10px', padding: '14px', marginBottom: '20px', border: '1px solid rgba(var(--nasab-gold-rgb), 0.12)' }}>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#FAFAF8', marginBottom: '6px' }}>{showApproveModal.description}</div>
              <div style={{ fontSize: '20px', fontWeight: '800', color: showApproveModal.amount > 0 ? '#4CAF79' : '#e74c3c', fontFamily: 'Tajawal, sans-serif' }}>
                {showApproveModal.amount > 0 ? '+' : ''}{showApproveModal.amount.toLocaleString('en-US')} ر.س
              </div>
              <div style={{ fontSize: '11px', color: '#9A928A', marginTop: '4px' }}>{showApproveModal.date}</div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => { setApprovedIds(p => [...p, showApproveModal.id]); setShowApproveModal(null); }}>
                ✓ موافقة
              </button>
              <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setShowApproveModal(null)}>
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
