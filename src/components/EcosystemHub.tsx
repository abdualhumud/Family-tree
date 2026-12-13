'use client';

import { useState } from 'react';
import { useTenant } from '@/lib/tenant-context';
import { QuickDialog, useToast } from '@/components/ui/QuickDialog';

/* ─────────────────────────────────────────────────────────────────────────────
   NASAB — Enhanced Family Business & Economic Hub (EcosystemHub)
   4 Modules: Marketplace · Mentorship · Investment Board · Job Board
───────────────────────────────────────────────────────────────────────────── */

/* ── Mock Data ─────────────────────────────────────────────────────────────── */

const MARKETPLACE_ITEMS = [
  {
    id: 1, seller: 'أحمد بن سعد', sellerTitle: 'تاجر عقارات', avatar: 'أ',
    category: 'عقارات', title: 'شقة فاخرة في حي النخيل', price: 850000,
    originalPrice: 950000, discount: 10, familyOnly: true,
    description: 'شقة 4 غرف نوم بمساحة 220 متر مربع في الطابق الثامن، إطلالة على الحديقة.',
    image: '🏙️', tags: ['جديد', 'حصري للعائلة'], views: 142, offers: 3,
    verified: true, condition: 'جديد',
  },
  {
    id: 2, seller: 'نورة بنت محمد', sellerTitle: 'رائدة أعمال', avatar: 'ن',
    category: 'منتجات', title: 'عسل سدر طبيعي — منحل العائلة', price: 280,
    originalPrice: 350, discount: 20, familyOnly: true,
    description: 'عسل سدر خالص من منحلنا في الطائف، حصاد 2025. كميات محدودة.',
    image: '🍯', tags: ['منتج عائلي', 'طبيعي 100%'], views: 89, offers: 12,
    verified: true, condition: 'جديد',
  },
  {
    id: 3, seller: 'فيصل بن عبدالله', sellerTitle: 'مقاول', avatar: 'ف',
    category: 'خدمات', title: 'خدمات تشطيب وديكور داخلي', price: 15000,
    originalPrice: 22000, discount: 30, familyOnly: true,
    description: 'تشطيب كامل للمنازل بمعايير فندقية، خبرة 15 سنة، ضمان 3 سنوات.',
    image: '🏠', tags: ['خدمة', 'ضمان'], views: 203, offers: 7,
    verified: true, condition: 'خدمة',
  },
  {
    id: 4, seller: 'ريم بنت خالد', sellerTitle: 'مصممة أزياء', avatar: 'ر',
    category: 'أزياء', title: 'عباءات مصممة خصيصاً — كولكشن رمضان', price: 1200,
    originalPrice: 1800, discount: 33, familyOnly: true,
    description: 'تصاميم حصرية بأقمشة مستوردة، يمكن التعديل حسب الطلب.',
    image: '👘', tags: ['رمضان 2026', 'حصري'], views: 56, offers: 4,
    verified: false, condition: 'جديد',
  },
  {
    id: 5, seller: 'سلطان بن راشد', sellerTitle: 'محاسب قانوني', avatar: 'س',
    category: 'خدمات', title: 'استشارات مالية وضريبية للأعمال', price: 500,
    originalPrice: 750, discount: 33, familyOnly: true,
    description: 'جلسة استشارية مدتها ساعتان تشمل تحليل الوضع المالي وخطة تحسين.',
    image: '📊', tags: ['استشارة', 'أعمال'], views: 31, offers: 2,
    verified: true, condition: 'خدمة',
  },
  {
    id: 6, seller: 'هند بنت علي', sellerTitle: 'طبيبة أسنان', avatar: 'ه',
    category: 'صحة', title: 'خصم العائلة — عيادة الأسنان التخصصية', price: 200,
    originalPrice: 400, discount: 50, familyOnly: true,
    description: 'خصم 50% على جميع خدمات تبييض الأسنان والفحص السنوي لأفراد العائلة.',
    image: '🦷', tags: ['صحة', '50% خصم'], views: 178, offers: 0,
    verified: true, condition: 'خدمة',
  },
];

const MENTORS = [
  {
    id: 1, name: 'خالد بن إبراهيم', avatar: 'خ', title: 'رئيس تنفيذي — شركة الأمانة للتجزئة',
    generation: 3, expertise: ['التجارة الإلكترونية', 'سلاسل التوريد', 'التوسع الدولي'],
    sessions: 47, mentees: 12, rating: 4.9, available: true,
    bio: 'أكثر من 25 سنة في قطاع التجزئة، أسس 3 شركات ناجحة وقاد توسع إقليمي لـ 7 دول.',
    nextSlot: 'الأربعاء 4 مارس، 7:00 م',
    languages: ['العربية', 'الإنجليزية'],
    tags: ['مميز', 'مطلوب'],
  },
  {
    id: 2, name: 'ليلى بنت سعود', avatar: 'ل', title: 'مؤسسة — Nakheel Fintech',
    generation: 4, expertise: ['التكنولوجيا المالية', 'الاستثمار الجريء', 'ريادة المرأة'],
    sessions: 29, mentees: 8, rating: 4.8, available: true,
    bio: 'رائدة في مجال الفينتك، حصلت على تمويل بقيمة 12 مليون دولار لمشروعها الأول.',
    nextSlot: 'الخميس 5 مارس، 6:30 م',
    languages: ['العربية', 'الإنجليزية', 'الفرنسية'],
    tags: ['ريادة نسائية'],
  },
  {
    id: 3, name: 'عمر بن فهد', avatar: 'ع', title: 'مدير إقليمي — أرامكو السعودية',
    generation: 3, expertise: ['قطاع الطاقة', 'الاستدامة', 'القيادة المؤسسية'],
    sessions: 63, mentees: 18, rating: 5.0, available: false,
    bio: 'قائد في قطاع الطاقة لأكثر من 20 عاماً، متخصص في التحول نحو الطاقة المتجددة.',
    nextSlot: 'الأسبوع القادم',
    languages: ['العربية', 'الإنجليزية'],
    tags: ['الأكثر طلباً'],
  },
  {
    id: 4, name: 'سارة بنت حمد', avatar: 'س', title: 'مؤسسة — Waha Marketing Agency',
    generation: 4, expertise: ['التسويق الرقمي', 'العلامة التجارية', 'وسائل التواصل'],
    sessions: 21, mentees: 6, rating: 4.7, available: true,
    bio: 'أسست أولى الوكالات التسويقية في العائلة، خدمت أكثر من 50 علامة تجارية سعودية.',
    nextSlot: 'الثلاثاء 3 مارس، 5:00 م',
    languages: ['العربية'],
    tags: ['تسويق'],
  },
];

const INVESTMENT_DEALS = [
  {
    id: 1, title: 'توسعة منحل العائلة — الطائف', category: 'زراعة وغذاء',
    raiser: 'نورة بنت محمد', avatar: 'ن', target: 500000, raised: 320000,
    investors: 14, minInvestment: 10000, returnRate: '12-18% سنوياً',
    duration: '3 سنوات', status: 'مفتوح', daysLeft: 21,
    description: 'نخطط لمضاعفة طاقة الإنتاج من 5 إلى 12 طن سنوياً، وبناء خط تعبئة احترافي، والتوسع في التصدير.',
    highlights: ['منتج موجود وله سوق', 'عائد نقدي ربع سنوي', 'ضمان بأصل العائلة'],
    risk: 'منخفض', category_icon: '🍯',
  },
  {
    id: 2, title: 'منصة تعليمية للتراث السعودي', category: 'تكنولوجيا تعليمية',
    raiser: 'محمد بن عبدالرحمن', avatar: 'م', target: 1200000, raised: 780000,
    investors: 22, minInvestment: 25000, returnRate: '20-35% سنوياً',
    duration: '5 سنوات', status: 'مفتوح', daysLeft: 14,
    description: 'منصة EdTech تحافظ على اللهجات والمهارات التراثية السعودية عبر محتوى تفاعلي وألعاب تعليمية.',
    highlights: ['سوق ضخم غير مستغل', 'دعم وزارة التعليم', 'نموذج اشتراك متكرر'],
    risk: 'متوسط', category_icon: '📱',
  },
  {
    id: 3, title: 'مشروع الطاقة الشمسية — المزارع العائلية', category: 'طاقة متجددة',
    raiser: 'عمر بن فهد', avatar: 'ع', target: 2500000, raised: 1100000,
    investors: 31, minInvestment: 50000, returnRate: '10-14% سنوياً',
    duration: '7 سنوات', status: 'مفتوح', daysLeft: 30,
    description: 'تركيب محطات طاقة شمسية على مزارع العائلة في 3 مناطق، البيع للشبكة الوطنية وخفض تكاليف التشغيل.',
    highlights: ['تدفق نقدي مضمون', 'عقد 15 سنة مع أرامكو', 'حوافز حكومية'],
    risk: 'منخفض جداً', category_icon: '☀️',
  },
  {
    id: 4, title: 'سلسلة مطاعم المطبخ الحجازي', category: 'مطاعم وضيافة',
    raiser: 'هند بنت علي', avatar: 'ه', target: 800000, raised: 800000,
    investors: 18, minInvestment: 15000, returnRate: '15-22% سنوياً',
    duration: '4 سنوات', status: 'مكتمل', daysLeft: 0,
    description: 'سلسلة مطاعم تحتفي بالمطبخ الحجازي الأصيل، 3 فروع في جدة ومكة والرياض.',
    highlights: ['التمويل مكتمل', 'بدء التنفيذ فوراً', 'افتتاح أول فرع مارس 2026'],
    risk: 'متوسط', category_icon: '🍽️',
  },
];

const JOB_LISTINGS = [
  {
    id: 1, company: 'شركة الأمانة للتجزئة', companyAvatar: 'أ',
    poster: 'خالد بن إبراهيم', title: 'مدير تطوير أعمال', department: 'التطوير',
    type: 'دوام كامل', location: 'الرياض', remote: false,
    salary: '15,000 - 22,000 ريال', experience: '3-5 سنوات',
    skills: ['استراتيجية الأعمال', 'التفاوض', 'تحليل السوق'],
    description: 'نبحث عن عضو طموح من العائلة لقيادة استراتيجية التوسع في منطقة الخليج.',
    familyPriority: true, urgentHiring: true, applicants: 4, posted: 'منذ يومين',
    benefits: ['تأمين طبي للعائلة', 'أسهم الشركة', 'تدريب دولي'],
  },
  {
    id: 2, company: 'Nakheel Fintech', companyAvatar: 'ن',
    poster: 'ليلى بنت سعود', title: 'مطور Full-Stack', department: 'هندسة',
    type: 'دوام كامل', location: 'جدة', remote: true,
    salary: '20,000 - 30,000 ريال', experience: '2-4 سنوات',
    skills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript'],
    description: 'فرصة للانضمام إلى فريق تقني رائد في بناء منصة الفينتك الأسرع نمواً في السعودية.',
    familyPriority: true, urgentHiring: false, applicants: 7, posted: 'منذ 3 أيام',
    benefits: ['أسهم مؤسسين', 'عمل هجين', 'بدل منزل'],
  },
  {
    id: 3, company: 'Waha Marketing', companyAvatar: 'و',
    poster: 'سارة بنت حمد', title: 'منسق تسويق رقمي', department: 'التسويق',
    type: 'دوام جزئي', location: 'عن بُعد', remote: true,
    salary: '6,000 - 9,000 ريال', experience: 'سنة+',
    skills: ['إنستغرام', 'تيك توك', 'إنتاج محتوى', 'Canva'],
    description: 'مناسب لطلاب الجامعة أو حديثي التخرج من العائلة، فرصة تطوير وتعلم حقيقي.',
    familyPriority: true, urgentHiring: false, applicants: 11, posted: 'منذ أسبوع',
    benefits: ['ساعات مرنة', 'تدريب مدفوع', 'شهادة معتمدة'],
  },
  {
    id: 4, company: 'عيادة الأسنان التخصصية', companyAvatar: 'ع',
    poster: 'هند بنت علي', title: 'مساعد طبي / سكرتير طبي', department: 'إدارة',
    type: 'دوام كامل', location: 'جدة', remote: false,
    salary: '5,500 - 8,000 ريال', experience: 'سنة+',
    skills: ['خدمة عملاء', 'إدارة مواعيد', 'اتصالات'],
    description: 'بيئة عمل عائلية دافئة في عيادة متخصصة، مزايا مميزة لأبناء العائلة.',
    familyPriority: true, urgentHiring: true, applicants: 2, posted: 'اليوم',
    benefits: ['رعاية صحية كاملة', 'بدل مواصلات', 'أجازة سنوية 30 يوم'],
  },
];

/* ── Category helpers ──────────────────────────────────────────────────────── */
const MARKETPLACE_CATS = ['الكل', 'عقارات', 'منتجات', 'خدمات', 'أزياء', 'صحة'];
const JOB_TYPES = ['الكل', 'دوام كامل', 'دوام جزئي', 'عن بُعد'];

/* ═══════════════════════════════════════════════════════════════════════════ */
export default function EcosystemHub() {
  const tenant = useTenant();
  const [jobOpen, setJobOpen] = useState(false);
  const { toast: showToast, toastNode } = useToast();
  const [activeTab, setActiveTab] = useState<'marketplace' | 'mentorship' | 'investment' | 'jobs'>('marketplace');
  const [marketCat, setMarketCat] = useState('الكل');
  const [jobType, setJobType] = useState('الكل');
  const [selectedItem, setSelectedItem] = useState<(typeof MARKETPLACE_ITEMS)[0] | null>(null);
  const [selectedMentor, setSelectedMentor] = useState<(typeof MENTORS)[0] | null>(null);
  const [selectedDeal, setSelectedDeal] = useState<(typeof INVESTMENT_DEALS)[0] | null>(null);
  const [selectedJob, setSelectedJob] = useState<(typeof JOB_LISTINGS)[0] | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [investAmount, setInvestAmount] = useState('');
  const [applyJobId, setApplyJobId] = useState<number | null>(null);

  const allTabs = [
    { id: 'marketplace', label: 'السوق', icon: '🛍️', count: MARKETPLACE_ITEMS.length },
    { id: 'mentorship',  label: 'الإرشاد', icon: '🌟', count: MENTORS.length },
    { id: 'investment',  label: 'الاستثمار', icon: '💼', count: INVESTMENT_DEALS.filter(d => d.status === 'مفتوح').length },
    { id: 'jobs',        label: 'التوظيف', icon: '💡', count: JOB_LISTINGS.length },
  ] as const;
  // only the modules included in this family's plan
  const enabled = { marketplace: tenant.features.marketplace, mentorship: tenant.features.mentorship, investment: tenant.features.investment, jobs: tenant.features.jobboard };
  const tabs = allTabs.filter(t => enabled[t.id]);
  if (tabs.length && !tabs.some(t => t.id === activeTab)) setActiveTab(tabs[0].id);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--nasab-night)', padding: '24px', fontFamily: 'var(--font-body)' }}>

      {/* ── Page Header ── */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '6px' }}>
          <div style={{
            width: '48px', height: '48px', background: 'linear-gradient(135deg, var(--nasab-gold), #F0D060)',
            borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px',
          }}>🏛️</div>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--nasab-gold)', fontFamily: 'var(--font-display)', margin: 0 }}>
              منظومة الاقتصاد العائلي
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--nasab-pearl)', margin: 0 }}>Family Economic Ecosystem</p>
          </div>
        </div>
        {/* GDP Ticker */}
        <div style={{
          display: 'flex', gap: '20px', padding: '12px 16px',
          background: 'rgba(var(--nasab-gold-rgb), 0.08)', borderRadius: '12px',
          border: '1px solid rgba(var(--nasab-gold-rgb), 0.15)', marginTop: '14px',
          overflowX: 'auto',
        }}>
          {[
            { label: 'الناتج المحلي للعائلة', value: '12.4 م ر', change: '+8%', up: true },
            { label: 'إجمالي الاستثمارات', value: '4.6 م ر', change: '+15%', up: true },
            { label: 'وظائف داخلية', value: '23', change: '+3', up: true },
            { label: 'أعمال تعرض خصم عائلة', value: '18', change: '+2', up: true },
          ].map((stat) => (
            <div key={stat.label} style={{ whiteSpace: 'nowrap', textAlign: 'center', minWidth: '110px' }}>
              <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--nasab-gold)', fontFamily: 'var(--font-display)' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '10px', color: 'var(--nasab-pearl)', marginBottom: '2px' }}>{stat.label}</div>
              <div style={{ fontSize: '11px', color: stat.up ? '#22c55e' : '#ef4444', fontWeight: '700' }}>
                {stat.up ? '▲' : '▼'} {stat.change}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tabs ── */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', borderBottom: '1px solid rgba(var(--nasab-gold-rgb), 0.1)', paddingBottom: '0' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '10px 16px', background: 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none', cursor: 'pointer',
              borderBottom: activeTab === tab.id ? '2px solid var(--nasab-gold)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--nasab-gold)' : 'var(--nasab-pearl)',
              fontFamily: 'var(--font-display)', fontWeight: '700', fontSize: '13px',
              display: 'flex', alignItems: 'center', gap: '7px', whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}
          >
            {tab.icon} {tab.label}
            <span style={{
              background: activeTab === tab.id ? 'var(--nasab-gold)' : 'rgba(255,255,255,0.1)',
              color: activeTab === tab.id ? '#000' : 'var(--nasab-pearl)',
              borderRadius: '999px', padding: '1px 7px', fontSize: '10px', fontWeight: '800',
            }}>{tab.count}</span>
          </button>
        ))}
      </div>

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* MARKETPLACE TAB                                                    */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'marketplace' && (
        <div style={{ display: 'grid', gridTemplateColumns: selectedItem ? '1fr 380px' : '1fr', gap: '20px', transition: 'all 0.3s' }}>
          {/* Left: Listings */}
          <div>
            {/* Filters */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
              {MARKETPLACE_CATS.map(cat => (
                <button key={cat} onClick={() => setMarketCat(cat)} style={{
                  padding: '7px 16px', borderRadius: '999px', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)',
                  background: marketCat === cat ? 'var(--nasab-gold)' : 'rgba(255,255,255,0.06)',
                  color: marketCat === cat ? '#000' : 'var(--nasab-pearl)',
                  fontSize: '12px', fontWeight: '700', transition: 'all 0.2s',
                }}>{cat}</button>
              ))}
              <div style={{ marginRight: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button style={{
                  padding: '7px 16px', borderRadius: '999px', border: '1px dashed rgba(var(--nasab-gold-rgb), 0.4)',
                  background: 'none', color: 'var(--nasab-gold)', cursor: 'pointer',
                  fontSize: '12px', fontFamily: 'var(--font-body)',
                }}>+ أضف منتجك</button>
              </div>
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
              {MARKETPLACE_ITEMS.filter(i => marketCat === 'الكل' || i.category === marketCat).map(item => (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(selectedItem?.id === item.id ? null : item)}
                  style={{
                    background: 'var(--nasab-glass)', borderRadius: '16px',
                    border: selectedItem?.id === item.id
                      ? '1px solid var(--nasab-gold)'
                      : '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
                    padding: '0', overflow: 'hidden', cursor: 'pointer',
                    transition: 'all 0.2s', boxShadow: selectedItem?.id === item.id ? '0 0 24px rgba(var(--nasab-gold-rgb), 0.15)' : 'none',
                  }}
                >
                  {/* Image Banner */}
                  <div style={{
                    height: '100px', background: 'linear-gradient(135deg, rgba(var(--nasab-gold-rgb), 0.15), rgba(0,0,0,0.3))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px',
                    position: 'relative',
                  }}>
                    {item.image}
                    {item.familyOnly && (
                      <span style={{
                        position: 'absolute', top: '8px', right: '8px',
                        background: 'rgba(var(--nasab-gold-rgb), 0.9)', color: '#000',
                        padding: '2px 8px', borderRadius: '999px', fontSize: '9px', fontWeight: '800',
                      }}>حصري للعائلة 🔒</span>
                    )}
                    {item.discount > 0 && (
                      <span style={{
                        position: 'absolute', top: '8px', left: '8px',
                        background: 'rgba(34,197,94,0.9)', color: '#fff',
                        padding: '2px 8px', borderRadius: '999px', fontSize: '10px', fontWeight: '800',
                      }}>-{item.discount}%</span>
                    )}
                  </div>

                  {/* Info */}
                  <div style={{ padding: '14px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '700', color: '#fff', marginBottom: '4px', fontFamily: 'var(--font-display)' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--nasab-pearl)', marginBottom: '10px' }}>
                      {item.seller} • {item.sellerTitle}
                      {item.verified && <span style={{ color: '#60a5fa', marginRight: '4px' }}>✓</span>}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <span style={{ fontSize: '16px', fontWeight: '800', color: 'var(--nasab-gold)' }}>
                          {item.price.toLocaleString('en-US')} ر.س
                        </span>
                        {item.originalPrice > item.price && (
                          <span style={{ fontSize: '11px', color: 'var(--nasab-muted)', textDecoration: 'line-through', marginRight: '6px' }}>
                            {item.originalPrice.toLocaleString('en-US')}
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '10px', color: 'var(--nasab-pearl)' }}>
                        👁 {item.views} · 🤝 {item.offers}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Detail Panel */}
          {selectedItem && (
            <div style={{
              background: 'var(--nasab-glass)', borderRadius: '20px',
              border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)', padding: '20px',
              position: 'sticky', top: '20px', height: 'fit-content',
            }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ fontSize: '40px' }}>{selectedItem.image}</div>
                <button onClick={() => setSelectedItem(null)} style={{
                  background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%',
                  width: '32px', height: '32px', cursor: 'pointer', color: '#fff', fontSize: '16px',
                }}>×</button>
              </div>
              <h2 style={{ fontSize: '16px', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-display)', marginBottom: '4px' }}>
                {selectedItem.title}
              </h2>
              <div style={{ fontSize: '12px', color: 'var(--nasab-pearl)', marginBottom: '16px' }}>
                {selectedItem.category} • {selectedItem.condition}
              </div>
              {/* Seller */}
              <div style={{
                display: 'flex', gap: '10px', alignItems: 'center',
                background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '10px 12px', marginBottom: '16px',
              }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--nasab-gold), #F0D060)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: '800', color: '#000', fontSize: '14px',
                }}>{selectedItem.avatar}</div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: '#fff' }}>{selectedItem.seller}</div>
                  <div style={{ fontSize: '11px', color: 'var(--nasab-pearl)' }}>{selectedItem.sellerTitle}</div>
                </div>
                {selectedItem.verified && (
                  <span style={{ marginRight: 'auto', fontSize: '11px', color: '#60a5fa', fontWeight: '700' }}>✓ موثق</span>
                )}
              </div>
              {/* Description */}
              <p style={{ fontSize: '13px', color: 'var(--nasab-pearl)', lineHeight: 1.7, marginBottom: '16px' }}>
                {selectedItem.description}
              </p>
              {/* Tags */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
                {selectedItem.tags.map(tag => (
                  <span key={tag} style={{
                    background: 'rgba(var(--nasab-gold-rgb), 0.12)', color: 'var(--nasab-gold)',
                    border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)', borderRadius: '999px',
                    padding: '3px 10px', fontSize: '11px',
                  }}>{tag}</span>
                ))}
              </div>
              {/* Price & CTA */}
              <div style={{ borderTop: '1px solid rgba(var(--nasab-gold-rgb), 0.1)', paddingTop: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '14px' }}>
                  <span style={{ fontSize: '24px', fontWeight: '800', color: 'var(--nasab-gold)', fontFamily: 'var(--font-display)' }}>
                    {selectedItem.price.toLocaleString('en-US')} ر.س
                  </span>
                  {selectedItem.originalPrice > selectedItem.price && (
                    <span style={{ fontSize: '14px', color: 'var(--nasab-muted)', textDecoration: 'line-through' }}>
                      {selectedItem.originalPrice.toLocaleString('en-US')}
                    </span>
                  )}
                </div>
                <button className="btn-primary" style={{ width: '100%', marginBottom: '8px', padding: '12px' }}>
                  تواصل مع البائع
                </button>
                <button className="btn-ghost" style={{ width: '100%', padding: '10px', fontSize: '13px' }}>
                  💾 حفظ للمقارنة
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* MENTORSHIP TAB                                                     */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'mentorship' && (
        <div style={{ display: 'grid', gridTemplateColumns: selectedMentor ? '1fr 380px' : '1fr', gap: '20px' }}>
          {/* Left: Mentor Cards */}
          <div>
            {/* Banner */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(var(--nasab-gold-rgb), 0.12), rgba(0,0,0,0))',
              borderRadius: '16px', padding: '20px 24px', marginBottom: '24px',
              border: '1px solid rgba(var(--nasab-gold-rgb), 0.15)', display: 'flex', gap: '20px', alignItems: 'center',
            }}>
              <div style={{ fontSize: '40px' }}>🌟</div>
              <div>
                <h2 style={{ color: 'var(--nasab-gold)', fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: '800', margin: '0 0 4px' }}>
                  برنامج الإرشاد العائلي
                </h2>
                <p style={{ color: 'var(--nasab-pearl)', fontSize: '13px', margin: 0 }}>
                  ربط خبرات الأجيال الكبيرة بطموحات الجيل الجديد · {MENTORS.filter(m => m.available).length} موجهين متاحين الآن
                </p>
              </div>
              <button className="btn-primary" style={{ marginRight: 'auto', whiteSpace: 'nowrap', padding: '10px 20px' }}>
                أطلب إرشاداً
              </button>
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
              {MENTORS.map(mentor => (
                <div
                  key={mentor.id}
                  onClick={() => setSelectedMentor(selectedMentor?.id === mentor.id ? null : mentor)}
                  style={{
                    background: 'var(--nasab-glass)', borderRadius: '18px', padding: '20px',
                    border: selectedMentor?.id === mentor.id ? '1px solid var(--nasab-gold)' : '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
                    cursor: 'pointer', transition: 'all 0.2s',
                    boxShadow: selectedMentor?.id === mentor.id ? '0 0 24px rgba(var(--nasab-gold-rgb), 0.15)' : 'none',
                  }}
                >
                  {/* Top */}
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div style={{ position: 'relative' }}>
                      <div style={{
                        width: '52px', height: '52px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--nasab-gold), #F0D060)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: '800', fontSize: '20px', color: '#000',
                        boxShadow: mentor.available ? '0 0 14px rgba(var(--nasab-gold-rgb), 0.4)' : 'none',
                      }}>{mentor.avatar}</div>
                      <span style={{
                        position: 'absolute', bottom: '0', left: '0',
                        width: '12px', height: '12px', borderRadius: '50%',
                        background: mentor.available ? '#22c55e' : '#6b7280',
                        border: '2px solid var(--nasab-night)',
                      }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '14px', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-display)', marginBottom: '2px' }}>
                        {mentor.name}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--nasab-pearl)', lineHeight: 1.4 }}>{mentor.title}</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '16px', fontWeight: '800', color: 'var(--nasab-gold)' }}>★ {mentor.rating}</div>
                      <div style={{ fontSize: '10px', color: 'var(--nasab-muted)' }}>({mentor.sessions})</div>
                    </div>
                  </div>

                  {/* Tags */}
                  {mentor.tags.map(tag => (
                    <span key={tag} style={{
                      display: 'inline-block', marginBottom: '8px', marginLeft: '4px',
                      background: 'rgba(var(--nasab-gold-rgb), 0.1)', color: 'var(--nasab-gold)',
                      border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)', borderRadius: '999px',
                      padding: '2px 9px', fontSize: '10px', fontWeight: '700',
                    }}>{tag}</span>
                  ))}

                  {/* Expertise */}
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                    {mentor.expertise.slice(0, 2).map(exp => (
                      <span key={exp} style={{
                        background: 'rgba(255,255,255,0.06)', color: 'var(--nasab-pearl)',
                        borderRadius: '6px', padding: '3px 9px', fontSize: '10px',
                      }}>{exp}</span>
                    ))}
                    {mentor.expertise.length > 2 && (
                      <span style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--nasab-muted)', borderRadius: '6px', padding: '3px 9px', fontSize: '10px' }}>
                        +{mentor.expertise.length - 2}
                      </span>
                    )}
                  </div>

                  {/* Stats */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', color: 'var(--nasab-pearl)' }}>
                      {mentor.mentees} متدرب · {mentor.sessions} جلسة
                    </span>
                    <button
                      onClick={e => { e.stopPropagation(); setSelectedMentor(mentor); setShowBookingModal(true); }}
                      style={{
                        background: mentor.available ? 'rgba(var(--nasab-gold-rgb), 0.15)' : 'rgba(255,255,255,0.05)',
                        border: 'none', borderRadius: '8px', padding: '6px 12px',
                        color: mentor.available ? 'var(--nasab-gold)' : 'var(--nasab-muted)',
                        fontSize: '11px', fontWeight: '700', cursor: mentor.available ? 'pointer' : 'default',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      {mentor.available ? '📅 احجز جلسة' : '⏳ غير متاح'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Mentor Detail */}
          {selectedMentor && (
            <div style={{
              background: 'var(--nasab-glass)', borderRadius: '20px',
              border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)', padding: '22px',
              position: 'sticky', top: '20px', height: 'fit-content',
            }}>
              <button onClick={() => setSelectedMentor(null)} style={{
                float: 'left', background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%',
                width: '30px', height: '30px', cursor: 'pointer', color: '#fff', fontSize: '16px',
              }}>×</button>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div style={{
                  width: '72px', height: '72px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--nasab-gold), #F0D060)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: '800', fontSize: '28px', color: '#000',
                  margin: '0 auto 12px', boxShadow: '0 0 20px rgba(var(--nasab-gold-rgb), 0.3)',
                }}>{selectedMentor.avatar}</div>
                <h2 style={{ fontSize: '17px', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-display)', margin: '0 0 4px' }}>
                  {selectedMentor.name}
                </h2>
                <p style={{ fontSize: '12px', color: 'var(--nasab-pearl)', margin: '0 0 8px' }}>{selectedMentor.title}</p>
                <div style={{ fontSize: '13px', color: 'var(--nasab-gold)', fontWeight: '700' }}>
                  ★ {selectedMentor.rating} · {selectedMentor.sessions} جلسة · {selectedMentor.mentees} متدرب
                </div>
              </div>

              <p style={{ fontSize: '13px', color: 'var(--nasab-pearl)', lineHeight: 1.7, marginBottom: '16px', borderBottom: '1px solid rgba(var(--nasab-gold-rgb), 0.1)', paddingBottom: '16px' }}>
                {selectedMentor.bio}
              </p>

              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '11px', color: 'var(--nasab-muted)', marginBottom: '8px', fontWeight: '700' }}>مجالات الخبرة</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {selectedMentor.expertise.map(exp => (
                    <span key={exp} style={{
                      background: 'rgba(var(--nasab-gold-rgb), 0.1)', color: 'var(--nasab-gold)',
                      border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)', borderRadius: '8px',
                      padding: '4px 10px', fontSize: '11px',
                    }}>{exp}</span>
                  ))}
                </div>
              </div>

              <div style={{
                background: 'rgba(var(--nasab-gold-rgb), 0.06)', borderRadius: '12px', padding: '14px',
                marginBottom: '18px',
              }}>
                <div style={{ fontSize: '11px', color: 'var(--nasab-muted)', marginBottom: '6px' }}>أقرب موعد متاح</div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: '#fff' }}>📅 {selectedMentor.nextSlot}</div>
              </div>

              <button
                onClick={() => setShowBookingModal(true)}
                disabled={!selectedMentor.available}
                className="btn-primary"
                style={{ width: '100%', padding: '12px', marginBottom: '8px' }}
              >
                {selectedMentor.available ? 'احجز جلسة إرشادية' : '⏳ الموجه غير متاح حالياً'}
              </button>
              <button className="btn-ghost" style={{ width: '100%', padding: '10px', fontSize: '13px' }}>
                💬 أرسل رسالة
              </button>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* INVESTMENT BOARD TAB                                               */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'investment' && (
        <div style={{ display: 'grid', gridTemplateColumns: selectedDeal ? '1fr 400px' : '1fr', gap: '20px' }}>
          {/* Left: Deals */}
          <div>
            {/* Stats Banner */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(var(--nasab-gold-rgb), 0.1), rgba(0,0,0,0))',
              borderRadius: '16px', padding: '18px 24px', marginBottom: '24px',
              border: '1px solid rgba(var(--nasab-gold-rgb), 0.15)',
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px',
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '22px', fontWeight: '800', color: 'var(--nasab-gold)', fontFamily: 'var(--font-display)' }}>
                  {INVESTMENT_DEALS.filter(d => d.status === 'مفتوح').length}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--nasab-pearl)' }}>صفقات مفتوحة</div>
              </div>
              <div style={{ textAlign: 'center', borderRight: '1px solid rgba(var(--nasab-gold-rgb), 0.1)', borderLeft: '1px solid rgba(var(--nasab-gold-rgb), 0.1)' }}>
                <div style={{ fontSize: '22px', fontWeight: '800', color: '#22c55e', fontFamily: 'var(--font-display)' }}>
                  {(INVESTMENT_DEALS.reduce((s, d) => s + d.raised, 0) / 1000000).toFixed(1)}م
                </div>
                <div style={{ fontSize: '11px', color: 'var(--nasab-pearl)' }}>ريال تم جمعه</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '22px', fontWeight: '800', color: '#60a5fa', fontFamily: 'var(--font-display)' }}>
                  {INVESTMENT_DEALS.reduce((s, d) => s + d.investors, 0)}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--nasab-pearl)' }}>مستثمر من العائلة</div>
              </div>
            </div>

            {/* Deals List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {INVESTMENT_DEALS.map(deal => {
                const pct = Math.min(100, Math.round((deal.raised / deal.target) * 100));
                return (
                  <div
                    key={deal.id}
                    onClick={() => setSelectedDeal(selectedDeal?.id === deal.id ? null : deal)}
                    style={{
                      background: 'var(--nasab-glass)', borderRadius: '18px',
                      border: selectedDeal?.id === deal.id ? '1px solid var(--nasab-gold)' : '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
                      padding: '20px', cursor: 'pointer', transition: 'all 0.2s',
                      boxShadow: selectedDeal?.id === deal.id ? '0 0 20px rgba(var(--nasab-gold-rgb), 0.12)' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                      <div style={{ fontSize: '36px', flexShrink: 0 }}>{deal.category_icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <span style={{ fontSize: '15px', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-display)' }}>
                            {deal.title}
                          </span>
                          <span style={{
                            background: deal.status === 'مفتوح' ? 'rgba(34,197,94,0.15)' : 'rgba(var(--nasab-gold-rgb), 0.15)',
                            color: deal.status === 'مفتوح' ? '#22c55e' : 'var(--nasab-gold)',
                            border: `1px solid ${deal.status === 'مفتوح' ? 'rgba(34,197,94,0.3)' : 'rgba(var(--nasab-gold-rgb), 0.3)'}`,
                            padding: '2px 8px', borderRadius: '999px', fontSize: '10px', fontWeight: '800',
                          }}>{deal.status}</span>
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--nasab-pearl)', marginBottom: '12px' }}>
                          {deal.raiser} · {deal.category} · عائد {deal.returnRate}
                        </div>

                        {/* Progress Bar */}
                        <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '999px', height: '8px', marginBottom: '8px', overflow: 'hidden' }}>
                          <div style={{
                            width: `${pct}%`, height: '100%', borderRadius: '999px',
                            background: pct >= 100 ? '#22c55e' : 'linear-gradient(90deg, var(--nasab-gold), #F0D060)',
                            transition: 'width 0.6s ease',
                          }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '13px', color: '#fff', fontWeight: '700' }}>
                            {deal.raised.toLocaleString('en-US')} ر.س <span style={{ color: 'var(--nasab-muted)', fontWeight: '400' }}>من {deal.target.toLocaleString('en-US')}</span>
                          </span>
                          <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: 'var(--nasab-pearl)' }}>
                            <span>👥 {deal.investors} مستثمر</span>
                            {deal.daysLeft > 0 && <span>⏱ {deal.daysLeft} يوم</span>}
                          </div>
                          <span style={{ fontSize: '14px', fontWeight: '800', color: pct >= 100 ? '#22c55e' : 'var(--nasab-gold)' }}>
                            {pct}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Deal Detail */}
          {selectedDeal && (
            <div style={{
              background: 'var(--nasab-glass)', borderRadius: '20px',
              border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)', padding: '22px',
              position: 'sticky', top: '20px', height: 'fit-content',
            }}>
              <button onClick={() => setSelectedDeal(null)} style={{
                float: 'left', background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%',
                width: '30px', height: '30px', cursor: 'pointer', color: '#fff', fontSize: '16px',
              }}>×</button>

              <div style={{ fontSize: '48px', textAlign: 'center', marginBottom: '12px' }}>{selectedDeal.category_icon}</div>
              <h2 style={{ fontSize: '16px', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-display)', textAlign: 'center', marginBottom: '6px' }}>
                {selectedDeal.title}
              </h2>
              <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--nasab-pearl)', marginBottom: '20px' }}>
                {selectedDeal.raiser} · {selectedDeal.category}
              </div>

              {/* Metrics Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '18px' }}>
                {[
                  { label: 'الهدف', value: `${(selectedDeal.target / 1000).toLocaleString('en-US')}k ر.س` },
                  { label: 'الحد الأدنى', value: `${(selectedDeal.minInvestment / 1000).toFixed(0)}k ر.س` },
                  { label: 'العائد المتوقع', value: selectedDeal.returnRate },
                  { label: 'المدة', value: selectedDeal.duration },
                ].map(m => (
                  <div key={m.label} style={{
                    background: 'rgba(255,255,255,0.04)', borderRadius: '10px', padding: '10px',
                    textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '14px', fontWeight: '800', color: 'var(--nasab-gold)' }}>{m.value}</div>
                    <div style={{ fontSize: '10px', color: 'var(--nasab-muted)', marginTop: '2px' }}>{m.label}</div>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: '13px', color: 'var(--nasab-pearl)', lineHeight: 1.7, marginBottom: '16px' }}>
                {selectedDeal.description}
              </p>

              {/* Highlights */}
              <div style={{ marginBottom: '18px' }}>
                <div style={{ fontSize: '11px', color: 'var(--nasab-muted)', fontWeight: '700', marginBottom: '8px' }}>مزايا المشروع</div>
                {selectedDeal.highlights.map(h => (
                  <div key={h} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ color: '#22c55e', fontSize: '12px' }}>✓</span>
                    <span style={{ fontSize: '12px', color: 'var(--nasab-pearl)' }}>{h}</span>
                  </div>
                ))}
              </div>

              {/* Risk */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px',
                background: 'rgba(var(--nasab-gold-rgb), 0.06)', borderRadius: '10px', marginBottom: '18px',
              }}>
                <span style={{ fontSize: '12px', color: 'var(--nasab-muted)' }}>مستوى المخاطرة:</span>
                <span style={{
                  fontWeight: '800', fontSize: '13px',
                  color: selectedDeal.risk.includes('منخفض') ? '#22c55e' : '#f59e0b',
                }}>{selectedDeal.risk}</span>
              </div>

              {selectedDeal.status === 'مفتوح' ? (
                <>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', alignItems: 'center' }}>
                    <input
                      type="number"
                      value={investAmount}
                      onChange={e => setInvestAmount(e.target.value)}
                      placeholder={`الحد الأدنى ${selectedDeal.minInvestment.toLocaleString('en-US')}`}
                      className="nasab-input"
                      style={{ flex: 1 }}
                    />
                    <span style={{ color: 'var(--nasab-pearl)', fontSize: '12px', whiteSpace: 'nowrap' }}>ر.س</span>
                  </div>
                  <button onClick={() => setShowInvestModal(true)} className="btn-primary" style={{ width: '100%', padding: '12px' }}>
                    💼 استثمر الآن
                  </button>
                </>
              ) : (
                <div style={{
                  textAlign: 'center', padding: '14px', background: 'rgba(34,197,94,0.08)',
                  borderRadius: '12px', border: '1px solid rgba(34,197,94,0.2)',
                }}>
                  <div style={{ color: '#22c55e', fontSize: '14px', fontWeight: '800' }}>✅ التمويل مكتمل</div>
                  <div style={{ color: 'var(--nasab-pearl)', fontSize: '12px', marginTop: '4px' }}>يمكنك متابعة تقدم المشروع</div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* JOB BOARD TAB                                                      */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'jobs' && (
        <div style={{ display: 'grid', gridTemplateColumns: selectedJob ? '1fr 380px' : '1fr', gap: '20px' }}>
          {/* Left: Listings */}
          <div>
            {/* Header Banner */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(96,165,250,0.12), rgba(0,0,0,0))',
              borderRadius: '16px', padding: '18px 24px', marginBottom: '24px',
              border: '1px solid rgba(96,165,250,0.15)',
              display: 'flex', gap: '20px', alignItems: 'center',
            }}>
              <div style={{ fontSize: '40px' }}>💼</div>
              <div>
                <h2 style={{ color: '#60a5fa', fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: '800', margin: '0 0 4px' }}>
                  سوق العمل العائلي
                </h2>
                <p style={{ color: 'var(--nasab-pearl)', fontSize: '13px', margin: 0 }}>
                  أعطِ الأولوية لمن تعرفهم · {JOB_LISTINGS.filter(j => j.urgentHiring).length} وظائف عاجلة
                </p>
              </div>
              <button style={{
                marginRight: 'auto', padding: '10px 20px', background: 'rgba(96,165,250,0.15)',
                border: '1px solid rgba(96,165,250,0.3)', borderRadius: '10px',
                color: '#60a5fa', cursor: 'pointer', fontSize: '13px', fontWeight: '700',
                fontFamily: 'var(--font-body)', whiteSpace: 'nowrap',
              }} onClick={() => setJobOpen(true)}>+ أضف وظيفة</button>
              {toastNode}
              <QuickDialog open={jobOpen} title="إضافة وظيفة شاغرة" description="ستظهر الوظيفة لأفراد العائلة بعد اعتماد المشرف."
                fields={[
                  { key: 'title', label: 'المسمى الوظيفي', required: true },
                  { key: 'company', label: 'الجهة', required: true },
                  { key: 'city', label: 'المدينة' },
                  { key: 'urgent', label: 'توظيف عاجل', type: 'checkbox' },
                ]}
                submitLabel="نشر الوظيفة" onClose={() => setJobOpen(false)}
                onSubmit={() => { setJobOpen(false); showToast('تم إرسال الوظيفة للمراجعة'); }} />
            </div>

            {/* Type Filters */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              {JOB_TYPES.map(type => (
                <button key={type} onClick={() => setJobType(type)} style={{
                  padding: '7px 16px', borderRadius: '999px', border: 'none', cursor: 'pointer',
                  background: jobType === type ? '#60a5fa' : 'rgba(255,255,255,0.06)',
                  color: jobType === type ? '#000' : 'var(--nasab-pearl)',
                  fontSize: '12px', fontWeight: '700', fontFamily: 'var(--font-body)', transition: 'all 0.2s',
                }}>{type}</button>
              ))}
            </div>

            {/* Jobs List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {JOB_LISTINGS
                .filter(j => jobType === 'الكل' || j.type === jobType || (jobType === 'عن بُعد' && j.remote))
                .map(job => (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
                    style={{
                      background: 'var(--nasab-glass)', borderRadius: '16px',
                      border: selectedJob?.id === job.id ? '1px solid #60a5fa' : '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
                      padding: '18px', cursor: 'pointer', transition: 'all 0.2s',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                      <div style={{
                        width: '44px', height: '44px', borderRadius: '12px', flexShrink: 0,
                        background: 'linear-gradient(135deg, rgba(96,165,250,0.2), rgba(96,165,250,0.05))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '20px', fontWeight: '800', color: '#60a5fa',
                      }}>{job.companyAvatar}</div>

                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center', marginBottom: '4px' }}>
                          <span style={{ fontSize: '15px', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-display)' }}>
                            {job.title}
                          </span>
                          {job.urgentHiring && (
                            <span style={{
                              background: 'rgba(239,68,68,0.15)', color: '#ef4444',
                              border: '1px solid rgba(239,68,68,0.3)',
                              padding: '1px 7px', borderRadius: '999px', fontSize: '10px', fontWeight: '800',
                            }}>🔥 عاجل</span>
                          )}
                          {job.familyPriority && (
                            <span style={{
                              background: 'rgba(var(--nasab-gold-rgb), 0.12)', color: 'var(--nasab-gold)',
                              border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)',
                              padding: '1px 7px', borderRadius: '999px', fontSize: '10px', fontWeight: '800',
                            }}>أولوية العائلة ⭐</span>
                          )}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--nasab-pearl)', marginBottom: '10px' }}>
                          {job.company} · {job.location} · {job.type}
                          {job.remote && ' · عن بُعد 🌐'}
                        </div>

                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                          {job.skills.slice(0, 3).map(skill => (
                            <span key={skill} style={{
                              background: 'rgba(96,165,250,0.08)', color: '#60a5fa',
                              border: '1px solid rgba(96,165,250,0.15)',
                              padding: '2px 9px', borderRadius: '6px', fontSize: '10px',
                            }}>{skill}</span>
                          ))}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--nasab-gold)' }}>
                            {job.salary}
                          </span>
                          <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: 'var(--nasab-muted)' }}>
                            <span>👥 {job.applicants} متقدم</span>
                            <span>{job.posted}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Right: Job Detail */}
          {selectedJob && (
            <div style={{
              background: 'var(--nasab-glass)', borderRadius: '20px',
              border: '1px solid rgba(96,165,250,0.25)', padding: '22px',
              position: 'sticky', top: '20px', height: 'fit-content',
            }}>
              <button onClick={() => setSelectedJob(null)} style={{
                float: 'left', background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '50%',
                width: '30px', height: '30px', cursor: 'pointer', color: '#fff', fontSize: '16px',
              }}>×</button>

              <div style={{
                width: '56px', height: '56px', borderRadius: '14px', marginBottom: '14px',
                background: 'linear-gradient(135deg, rgba(96,165,250,0.2), rgba(96,165,250,0.05))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '24px', fontWeight: '800', color: '#60a5fa',
              }}>{selectedJob.companyAvatar}</div>

              <h2 style={{ fontSize: '16px', fontWeight: '800', color: '#fff', fontFamily: 'var(--font-display)', marginBottom: '4px' }}>
                {selectedJob.title}
              </h2>
              <div style={{ fontSize: '12px', color: 'var(--nasab-pearl)', marginBottom: '16px' }}>
                {selectedJob.company} · {selectedJob.department}
              </div>

              {/* Details Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
                {[
                  { label: 'الراتب', value: selectedJob.salary },
                  { label: 'نوع الدوام', value: selectedJob.type },
                  { label: 'الموقع', value: selectedJob.location },
                  { label: 'الخبرة', value: selectedJob.experience },
                ].map(d => (
                  <div key={d.label} style={{
                    background: 'rgba(255,255,255,0.04)', borderRadius: '10px', padding: '10px',
                  }}>
                    <div style={{ fontSize: '10px', color: 'var(--nasab-muted)', marginBottom: '3px' }}>{d.label}</div>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#fff' }}>{d.value}</div>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: '13px', color: 'var(--nasab-pearl)', lineHeight: 1.7, marginBottom: '16px' }}>
                {selectedJob.description}
              </p>

              {/* Skills */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '11px', color: 'var(--nasab-muted)', fontWeight: '700', marginBottom: '8px' }}>المهارات المطلوبة</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {selectedJob.skills.map(skill => (
                    <span key={skill} style={{
                      background: 'rgba(96,165,250,0.1)', color: '#60a5fa',
                      border: '1px solid rgba(96,165,250,0.2)', borderRadius: '8px',
                      padding: '4px 10px', fontSize: '11px',
                    }}>{skill}</span>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '11px', color: 'var(--nasab-muted)', fontWeight: '700', marginBottom: '8px' }}>المزايا</div>
                {selectedJob.benefits.map(b => (
                  <div key={b} style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '5px' }}>
                    <span style={{ color: 'var(--nasab-gold)', fontSize: '12px' }}>★</span>
                    <span style={{ fontSize: '12px', color: 'var(--nasab-pearl)' }}>{b}</span>
                  </div>
                ))}
              </div>

              <div style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 14px', background: 'rgba(96,165,250,0.06)',
                borderRadius: '10px', marginBottom: '16px',
              }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(96,165,250,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '800', color: '#60a5fa' }}>
                  {selectedJob.companyAvatar}
                </div>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: '#fff' }}>نشر بواسطة: {selectedJob.poster}</div>
                  <div style={{ fontSize: '10px', color: 'var(--nasab-muted)' }}>{selectedJob.posted} · {selectedJob.applicants} متقدم</div>
                </div>
              </div>

              <button
                onClick={() => setApplyJobId(selectedJob.id)}
                className="btn-primary"
                style={{ width: '100%', padding: '12px', marginBottom: '8px', background: 'linear-gradient(135deg, #3b82f6, #60a5fa)' }}
              >
                {applyJobId === selectedJob.id ? '✅ تم إرسال طلبك!' : '📤 تقدم للوظيفة الآن'}
              </button>
              <button className="btn-ghost" style={{ width: '100%', padding: '10px', fontSize: '13px' }}>
                💬 تواصل مع المسؤول
              </button>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* MODALS                                                              */}
      {/* ═══════════════════════════════════════════════════════════════════ */}

      {/* Booking Modal */}
      {showBookingModal && selectedMentor && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999,
        }} onClick={() => setShowBookingModal(false)}>
          <div style={{
            background: '#0d1117', borderRadius: '20px', padding: '28px', width: '420px', maxWidth: '90vw',
            border: '1px solid rgba(var(--nasab-gold-rgb), 0.25)', boxShadow: '0 0 60px rgba(0,0,0,0.8)',
          }} onClick={e => e.stopPropagation()}>
            <h2 style={{ color: 'var(--nasab-gold)', fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: '800', marginBottom: '8px' }}>
              احجز جلسة إرشادية
            </h2>
            <p style={{ color: 'var(--nasab-pearl)', fontSize: '13px', marginBottom: '20px' }}>
              مع {selectedMentor.name}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              <div>
                <label style={{ fontSize: '11px', color: 'var(--nasab-muted)', display: 'block', marginBottom: '6px' }}>التاريخ المقترح</label>
                <input type="date" className="nasab-input" style={{ width: '100%' }} defaultValue="2026-03-04" />
              </div>
              <div>
                <label style={{ fontSize: '11px', color: 'var(--nasab-muted)', display: 'block', marginBottom: '6px' }}>الوقت</label>
                <select className="nasab-input" style={{ width: '100%' }}>
                  <option>7:00 م</option><option>8:00 م</option><option>9:00 م</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '11px', color: 'var(--nasab-muted)', display: 'block', marginBottom: '6px' }}>موضوع الجلسة</label>
                <textarea className="nasab-input" rows={3} placeholder="صف باختصار ما تريد مناقشته..." style={{ width: '100%', resize: 'none' }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => setShowBookingModal(false)} className="btn-primary" style={{ flex: 1, padding: '12px' }}>تأكيد الحجز</button>
              <button onClick={() => setShowBookingModal(false)} className="btn-ghost" style={{ flex: 1, padding: '12px' }}>إلغاء</button>
            </div>
          </div>
        </div>
      )}

      {/* Investment Confirm Modal */}
      {showInvestModal && selectedDeal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999,
        }} onClick={() => setShowInvestModal(false)}>
          <div style={{
            background: '#0d1117', borderRadius: '20px', padding: '28px', width: '420px', maxWidth: '90vw',
            border: '1px solid rgba(var(--nasab-gold-rgb), 0.25)', boxShadow: '0 0 60px rgba(0,0,0,0.8)',
          }} onClick={e => e.stopPropagation()}>
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>{selectedDeal.category_icon}</div>
              <h2 style={{ color: 'var(--nasab-gold)', fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: '800', margin: '0 0 6px' }}>
                تأكيد الاستثمار
              </h2>
              <p style={{ color: 'var(--nasab-pearl)', fontSize: '13px', margin: 0 }}>{selectedDeal.title}</p>
            </div>

            <div style={{ background: 'rgba(var(--nasab-gold-rgb), 0.06)', borderRadius: '14px', padding: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {[
                  { label: 'مبلغ الاستثمار', value: `${Number(investAmount || selectedDeal.minInvestment).toLocaleString('en-US')} ر.س` },
                  { label: 'العائد المتوقع', value: selectedDeal.returnRate },
                  { label: 'مدة الاستثمار', value: selectedDeal.duration },
                  { label: 'مستوى المخاطرة', value: selectedDeal.risk },
                ].map(m => (
                  <div key={m.label}>
                    <div style={{ fontSize: '10px', color: 'var(--nasab-muted)', marginBottom: '3px' }}>{m.label}</div>
                    <div style={{ fontSize: '13px', fontWeight: '800', color: '#fff' }}>{m.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              fontSize: '12px', color: 'var(--nasab-muted)', marginBottom: '18px', textAlign: 'center',
              padding: '10px', background: 'rgba(239,68,68,0.05)', borderRadius: '8px',
              border: '1px solid rgba(239,68,68,0.1)',
            }}>
              ⚠️ هذا الاستثمار خاص بأعضاء العائلة فقط وخاضع للوائح الداخلية
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => { setShowInvestModal(false); }} className="btn-primary" style={{ flex: 1, padding: '12px' }}>
                ✅ تأكيد الاستثمار
              </button>
              <button onClick={() => setShowInvestModal(false)} className="btn-ghost" style={{ flex: 1, padding: '12px' }}>
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
