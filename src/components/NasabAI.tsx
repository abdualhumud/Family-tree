'use client';

import { useState, useRef, useEffect } from 'react';
import { QuickDialog, useToast } from '@/components/ui/QuickDialog';

/* ─────────────────────────────────────────────────────────────────────────────
   NASAB AI — Family Intelligence Engine
   4 Modules: Oracle · Pulse · Biographer · Al-Sabah Digest
───────────────────────────────────────────────────────────────────────────── */

const ORACLE_RESPONSES: Record<string, string> = {
  default:  'بناءً على شجرة العائلة، تحليل العلاقة بينكما يكشف عن صلة من الدرجة الرابعة عبر الجد المشترك "ناصر بن عبدالله" (الجيل الثالث، توفي 1962م). أنت ابن أخ جده من ناحية الأب. بمعنى آخر، جدّك وجدّه أبناء عم. في اصطلاح العائلة السعودي يُقال له "ابن عمك الثالث".',
  birth:    'وُلد عبدالله بن محمد في الرياض عام 1388هـ (1968م) في حي الملز. كان أكبر أبناء والده السبعة. تشير سجلات الأسرة إلى أن والده احتفل بمولده بذبح ثلاثة رؤوس من الإبل.',
  business: 'تمتلك العائلة حالياً 23 كياناً تجارياً بإجمالي أصول مقدّرة بـ 340 مليون ريال. أبرز القطاعات: العقارات (47%)، التجزئة (28%)، الخدمات (18%)، التقنية (7%). نسبة النمو خلال 5 سنوات: +34%.',
  members:  'يبلغ عدد الأعضاء المسجلين 2,471 موزعين على 6 أجيال. أكبرهم الجد محمد بن ناصر (92 عاماً) وأصغرهم الطفل ياسر بن فهد (مولود 2025م). 34 عضواً يقيمون خارج المملكة.',
};

const PULSE_MEMBERS = [
  { name: 'فيصل بن خالد',    relation: 'ابن عمك',        lastContact: 1095, risk: 'critical', avatar: 'ف', interactions: 2,  trend: 'down'   },
  { name: 'نورة بنت سعد',    relation: 'ابنة عمتك',      lastContact: 180,  risk: 'warning',  avatar: 'ن', interactions: 8,  trend: 'stable' },
  { name: 'محمد بن علي',     relation: 'أخوك',           lastContact: 7,    risk: 'healthy',  avatar: 'م', interactions: 47, trend: 'up'     },
  { name: 'هند بنت راشد',    relation: 'ابنة خالتك',     lastContact: 365,  risk: 'warning',  avatar: 'ه', interactions: 5,  trend: 'down'   },
  { name: 'عمر بن فهد',      relation: 'ابن عمك الثاني', lastContact: 14,   risk: 'healthy',  avatar: 'ع', interactions: 31, trend: 'up'     },
  { name: 'سلمى بنت إبراهيم',relation: 'ابنة خالك',      lastContact: 730,  risk: 'critical', avatar: 'س', interactions: 1,  trend: 'down'   },
];

const BIOGRAPHIES = [
  {
    id: 1, subject: 'الجد ناصر بن عبدالله', type: 'biography', year: '1910 — 1985',
    preview: 'وُلد ناصر بن عبدالله في رحاب نجد، حين كانت النجوم دليل المسافرين والتمر زاد الأيام...',
    full: 'وُلد ناصر بن عبدالله في رحاب نجد، حين كانت النجوم دليل المسافرين والتمر زاد الأيام. نشأ في بيت يعلو فيه صوت القرآن مع كل فجر. لم يكن يعرف ترف المدارس الحديثة، بل تعلّم في كُتّاب القرية حيث حفظ القرآن كاملاً في الثانية عشرة. كانت يداه قاسيتين من العمل، لكن قلبه أليناً حين يتعلق الأمر بأبنائه. يقول عنه أبناؤه: "لم يدخل بيتنا فقير وخرج فارغاً".',
    readTime: '5 دقائق',
  },
  {
    id: 2, subject: 'قصة نوم: شجرة الأجداد', type: 'bedtime', year: 'للأطفال',
    preview: 'في زمن بعيد، كان في أرض الجزيرة شجرة نخل عملاقة تسمى "شجرة الأجداد"...',
    full: 'في زمن بعيد، كان في أرض الجزيرة شجرة نخل عملاقة تسمى "شجرة الأجداد". كانت جذورها تمتد عميقاً في الأرض مثل حب الجدة لأحفادها. ذات يوم، جاء طفل صغير اسمه "نوف" وسأل الشجرة: لماذا أنتِ كبيرة جداً؟ فأجابت: لأن كل يوم يزرع فيه أحد أبناء عائلتك محبة، تكبر أنا معها. استمع نوف واحتضن الشجرة، وشعر بدفء عائلته يسري في قلبه.',
    readTime: '3 دقائق',
  },
];

const DIGEST_SECTIONS = [
  {
    id: 1, title: 'أبرز الأخبار', icon: '📰', color: 'var(--nasab-gold)',
    items: [
      { text: 'تخرّج 7 أعضاء هذا الأسبوع من جامعات مرموقة داخل وخارج المملكة', time: 'الأحد' },
      { text: 'افتُتح أول فرع لمطعم "الحجازي الأصيل" في الرياض بحضور 200 عضو', time: 'الثلاثاء' },
      { text: 'أعلنت الأمانة للتجزئة عن توسعة بـ 15 مليون ريال في 3 مناطق', time: 'الأربعاء' },
    ],
  },
  {
    id: 2, title: 'الأعمال الجديدة', icon: '💼', color: '#4CAF79',
    items: [
      { text: 'أطلقت ليلى بنت سعود منصة Nakheel Fintech وحصلت على تمويل أولي', time: 'هذا الشهر' },
      { text: 'فتح خالد بن إبراهيم مستودعاً لوجستياً جديداً في الدمام', time: 'الأسبوع الماضي' },
    ],
  },
  {
    id: 3, title: 'المناسبات القادمة', icon: '🎊', color: '#6ab0e8',
    items: [
      { text: 'حفل زفاف أحمد بن سعد وفاطمة بنت عمر — 15 مارس 2026، الرياض', time: 'بعد 13 يوم' },
      { text: 'اجتماع مجلس العائلة السنوي — 22 مارس 2026، قاعة الأمين', time: 'بعد 20 يوم' },
      { text: 'يوم التراث العائلي — 1 أبريل 2026، المزرعة الشرقية', time: 'بعد 30 يوم' },
    ],
  },
  {
    id: 4, title: 'صلة الرحم هذا الأسبوع', icon: '🤲', color: '#e8a06a',
    items: [
      { text: 'أجرت 234 مكالمة/زيارة بين الأعضاء (+12% مقارنة بالأسبوع الماضي)', time: 'إحصائية' },
      { text: 'أُرسلت 89 رسالة تهنئة وتعازٍ عبر المنصة', time: 'إحصائية' },
    ],
  },
];

interface Message { id: number; role: 'user' | 'ai'; text: string; time: string; }

const QUICK_QUERIES = [
  'كيف أرتبط بخالد من فرع الفهاد؟',
  'متى وُلد عبدالله بن محمد؟',
  'ما حجم أعمال العائلة؟',
  'كم عدد الأعضاء في الخارج؟',
];

/* ════════════════════════════════════════════════════════════════════════════ */
export default function NasabAI() {
  const [schedOpen, setSchedOpen] = useState(false);
  const { toast, toastNode } = useToast();
  const [activeTab,   setActiveTab]   = useState<'oracle'|'pulse'|'biographer'|'digest'>('oracle');
  const [messages,    setMessages]    = useState<Message[]>([{ id: 0, role: 'ai', time: 'الآن', text: 'أهلاً في نسب AI — الذاكرة الحية لعائلتك. يمكنني الإجابة على أي سؤال، تحليل العلاقات، وكتابة قصص التراث. كيف أساعدك؟' }]);
  const [inputText,   setInputText]   = useState('');
  const [isTyping,    setIsTyping]    = useState(false);
  const [selectedBio, setSelectedBio] = useState<typeof BIOGRAPHIES[0] | null>(null);
  const [digestExp,   setDigestExp]   = useState<number | null>(1);
  const [genBio,      setGenBio]      = useState(false);
  const [pulseFilter, setPulseFilter] = useState<'all'|'critical'|'warning'|'healthy'>('all');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages(p => [...p, { id: Date.now(), role: 'user', text, time: 'الآن' }]);
    setInputText('');
    setIsTyping(true);
    setTimeout(() => {
      const k = text.includes('وُلد') || text.includes('ولادة') ? 'birth'
              : text.includes('أعمال') || text.includes('تجار') ? 'business'
              : text.includes('عدد')   || text.includes('الخارج') ? 'members' : 'default';
      setMessages(p => [...p, { id: Date.now()+1, role: 'ai', time: 'الآن', text: ORACLE_RESPONSES[k] }]);
      setIsTyping(false);
    }, 1800);
  };

  const RC: Record<string,string> = { critical:'#ef4444', warning:'#f59e0b', healthy:'#22c55e' };
  const RL: Record<string,string> = { critical:'خطر', warning:'تحذير', healthy:'بخير' };

  const TABS = [
    { id:'oracle',     icon:'🔮', label:'الأوراكل', sub:'اسأل عن العائلة' },
    { id:'pulse',      icon:'💓', label:'النبضة',   sub:'صحة العلاقات'    },
    { id:'biographer', icon:'📖', label:'السيرة',   sub:'قصص التراث'      },
    { id:'digest',     icon:'🌅', label:'الصباح',   sub:'النشرة الأسبوعية'},
  ] as const;

  return (
    <div style={{ minHeight:'100vh', background:'var(--nasab-night)', display:'flex', flexDirection:'column', fontFamily:'var(--font-body)' }}>

      {/* Header */}
      <div style={{ padding:'24px 28px 0', borderBottom:'1px solid rgba(var(--nasab-gold-rgb), .1)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'20px' }}>
          <div style={{ width:'52px', height:'52px', borderRadius:'50%', background:'linear-gradient(135deg,var(--nasab-gold-deep),var(--nasab-gold))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'24px', boxShadow:'0 0 24px rgba(var(--nasab-gold-rgb), .4)', flexShrink:0 }}>🤖</div>
          <div>
            <h1 style={{ margin:0, fontSize:'22px', fontWeight:'900', fontFamily:'var(--font-display)', color:'var(--nasab-gold)' }}>نسب AI</h1>
            <p style={{ margin:0, fontSize:'12px', color:'var(--nasab-pearl)' }}>الذاكرة الحية للعائلة · Family Intelligence Engine</p>
          </div>
          <div style={{ marginRight:'auto', display:'flex', gap:'16px' }}>
            {[{v:'2,471',l:'عضو مرصود',c:'var(--nasab-gold)'},{v:'98.4%',l:'دقة الاستعلام',c:'#22c55e'},{v:'1,847',l:'سجل تاريخي',c:'#60a5fa'}].map(s=>(
              <div key={s.l} style={{ textAlign:'center' }}>
                <div style={{ fontSize:'17px', fontWeight:'800', color:s.c, fontFamily:'var(--font-display)' }}>{s.v}</div>
                <div style={{ fontSize:'10px', color:'var(--nasab-pearl)' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display:'flex', gap:'4px' }}>
          {TABS.map(t => (
            <button key={t.id} onClick={()=>setActiveTab(t.id)} style={{ flex:1, padding:'10px 8px', background:'none', borderTop:'none', borderLeft:'none', borderRight:'none', cursor:'pointer', borderBottom: activeTab===t.id?'2px solid var(--nasab-gold)':'2px solid transparent', transition:'all .2s' }}>
              <div style={{ fontSize:'18px', marginBottom:'2px' }}>{t.icon}</div>
              <div style={{ fontSize:'12px', fontWeight:'700', color:activeTab===t.id?'var(--nasab-gold)':'var(--nasab-pearl)', fontFamily:'var(--font-display)' }}>{t.label}</div>
              <div style={{ fontSize:'10px', color:'var(--nasab-muted)' }}>{t.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* ── ORACLE ── */}
      {activeTab==='oracle' && (
        <div style={{ flex:1, display:'flex', flexDirection:'column', minHeight:0 }}>
          <div style={{ flex:1, overflowY:'auto', padding:'20px 28px', display:'flex', flexDirection:'column', gap:'16px' }}>
            {messages.map(msg => (
              <div key={msg.id} style={{ display:'flex', gap:'12px', flexDirection:msg.role==='user'?'row-reverse':'row', alignItems:'flex-start' }}>
                <div style={{ width:'36px', height:'36px', borderRadius:'50%', flexShrink:0, background:msg.role==='ai'?'linear-gradient(135deg,var(--nasab-gold-deep),var(--nasab-gold))':'rgba(255,255,255,.1)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'15px', fontWeight:'800', color:msg.role==='ai'?'#000':'var(--nasab-pearl)' }}>
                  {msg.role==='ai'?'🤖':'أ'}
                </div>
                <div style={{ maxWidth:'70%', background:msg.role==='ai'?'rgba(var(--nasab-gold-rgb), .08)':'rgba(255,255,255,.06)', border:`1px solid ${msg.role==='ai'?'rgba(var(--nasab-gold-rgb), .2)':'rgba(255,255,255,.1)'}`, borderRadius:msg.role==='ai'?'4px 18px 18px 18px':'18px 4px 18px 18px', padding:'12px 16px' }}>
                  <p style={{ margin:0, fontSize:'14px', color:'#fff', lineHeight:1.7 }}>{msg.text}</p>
                  <div style={{ fontSize:'10px', color:'var(--nasab-muted)', marginTop:'6px', textAlign:msg.role==='user'?'left':'right' }}>{msg.time}</div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ display:'flex', gap:'12px', alignItems:'flex-start' }}>
                <div style={{ width:'36px', height:'36px', borderRadius:'50%', background:'linear-gradient(135deg,var(--nasab-gold-deep),var(--nasab-gold))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'15px' }}>🤖</div>
                <div style={{ background:'rgba(var(--nasab-gold-rgb), .08)', border:'1px solid rgba(var(--nasab-gold-rgb), .2)', borderRadius:'4px 18px 18px 18px', padding:'14px 18px', display:'flex', gap:'5px', alignItems:'center' }}>
                  {[.3,.6,1].map((o,i)=><div key={i} style={{ width:'7px', height:'7px', borderRadius:'50%', background:'var(--nasab-gold)', opacity:o }} />)}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div style={{ padding:'0 28px 10px', display:'flex', gap:'8px', overflowX:'auto', scrollbarWidth:'none' }}>
            {QUICK_QUERIES.map((q,i)=>(
              <button key={i} onClick={()=>sendMessage(q)} style={{ padding:'6px 14px', borderRadius:'999px', border:'1px solid rgba(var(--nasab-gold-rgb), .2)', background:'rgba(var(--nasab-gold-rgb), .06)', color:'var(--nasab-pearl)', fontSize:'11px', cursor:'pointer', whiteSpace:'nowrap', fontFamily:'var(--font-body)' }}>{q}</button>
            ))}
          </div>
          <div style={{ padding:'10px 28px 20px', borderTop:'1px solid rgba(var(--nasab-gold-rgb), .1)', display:'flex', gap:'12px' }}>
            <input value={inputText} onChange={e=>setInputText(e.target.value)} onKeyDown={e=>e.key==='Enter'&&sendMessage(inputText)} placeholder="اسأل عن العائلة بالعربية..." className="nasab-input" style={{ flex:1 }} />
            <button onClick={()=>sendMessage(inputText)} disabled={!inputText.trim()||isTyping} style={{ width:'44px', height:'44px', borderRadius:'12px', background:inputText.trim()?'linear-gradient(135deg,var(--nasab-gold-deep),var(--nasab-gold))':'rgba(255,255,255,.06)', border:'none', cursor:'pointer', fontSize:'18px', color:inputText.trim()?'#000':'var(--nasab-muted)' }}>→</button>
          </div>
        </div>
      )}

      {/* ── PULSE ── */}
      {activeTab==='pulse' && (
        <div style={{ flex:1, overflowY:'auto', padding:'24px 28px' }}>
          <div style={{ background:'linear-gradient(135deg,rgba(var(--nasab-gold-rgb), .1),transparent)', borderRadius:'20px', padding:'24px', marginBottom:'24px', border:'1px solid rgba(var(--nasab-gold-rgb), .15)', display:'grid', gridTemplateColumns:'auto 1fr', gap:'24px', alignItems:'center' }}>
            <div style={{ position:'relative', width:'110px', height:'110px' }}>
              <svg viewBox="0 0 110 110" style={{ transform:'rotate(-90deg)', width:'110px', height:'110px' }}>
                <circle cx="55" cy="55" r="48" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="8"/>
                <circle cx="55" cy="55" r="48" fill="none" stroke="url(#pg)" strokeWidth="8" strokeDasharray={`${2*Math.PI*48*.74} ${2*Math.PI*48}`} strokeLinecap="round"/>
                <defs><linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#f59e0b"/><stop offset="100%" stopColor="#22c55e"/></linearGradient></defs>
              </svg>
              <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
                <span style={{ fontSize:'26px', fontWeight:'900', color:'#fff', fontFamily:'var(--font-display)' }}>74</span>
                <span style={{ fontSize:'10px', color:'var(--nasab-pearl)' }}>/ 100</span>
              </div>
            </div>
            <div>
              <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'19px', fontWeight:'800', margin:'0 0 6px' }}>صحة صلة الرحم — جيدة 💛</h2>
              <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', margin:'0 0 14px', lineHeight:1.6 }}>2 علاقة تحتاج اهتماماً فورياً · 4 علاقات بخير · انخفاض 8% هذا الشهر</p>
              <div style={{ display:'flex', gap:'10px' }}>
                {[{l:'حرجة',c:2,col:'#ef4444'},{l:'تحذير',c:2,col:'#f59e0b'},{l:'بخير',c:2,col:'#22c55e'}].map(s=>(
                  <div key={s.l} style={{ padding:'6px 12px', borderRadius:'8px', background:`${s.col}15`, border:`1px solid ${s.col}30`, display:'flex', gap:'6px', alignItems:'center' }}>
                    <span style={{ width:'8px', height:'8px', borderRadius:'50%', background:s.col, display:'block' }}/>
                    <span style={{ fontSize:'12px', color:'#fff', fontWeight:'700' }}>{s.c}</span>
                    <span style={{ fontSize:'11px', color:'var(--nasab-pearl)' }}>{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ display:'flex', gap:'8px', marginBottom:'16px' }}>
            {(['all','critical','warning','healthy'] as const).map(f=>(
              <button key={f} onClick={()=>setPulseFilter(f)} style={{ padding:'6px 14px', borderRadius:'999px', border:'none', cursor:'pointer', background:pulseFilter===f?(f==='all'?'var(--nasab-gold)':f==='critical'?'#ef4444':f==='warning'?'#f59e0b':'#22c55e'):'rgba(255,255,255,.06)', color:pulseFilter===f?(f==='all'?'#000':'#fff'):'var(--nasab-pearl)', fontSize:'12px', fontWeight:'700', fontFamily:'var(--font-body)' }}>
                {f==='all'?'الكل':f==='critical'?'🔴 حرجة':f==='warning'?'🟡 تحذير':'🟢 بخير'}
              </button>
            ))}
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
            {PULSE_MEMBERS.filter(m=>pulseFilter==='all'||m.risk===pulseFilter).map(member=>(
              <div key={member.name} style={{ background:'var(--nasab-glass)', borderRadius:'16px', padding:'16px 20px', borderTop:`1px solid ${RC[member.risk]}20`, borderBottom:`1px solid ${RC[member.risk]}20`, borderLeft:`1px solid ${RC[member.risk]}20`, display:'flex', gap:'14px', alignItems:'center', borderRight:`3px solid ${RC[member.risk]}` }}>
                <div style={{ width:'44px', height:'44px', borderRadius:'50%', flexShrink:0, background:`${RC[member.risk]}20`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'18px', fontWeight:'800', color:RC[member.risk], border:`2px solid ${RC[member.risk]}40` }}>{member.avatar}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:'14px', fontWeight:'700', color:'#fff', fontFamily:'var(--font-display)' }}>{member.name}</div>
                  <div style={{ fontSize:'11px', color:'var(--nasab-pearl)' }}>{member.relation} · آخر تواصل: منذ {member.lastContact} يوم</div>
                </div>
                <div style={{ textAlign:'center', width:'50px' }}>
                  <div style={{ fontSize:'18px', fontWeight:'900', color:RC[member.risk], fontFamily:'var(--font-display)' }}>{member.interactions}</div>
                  <div style={{ fontSize:'10px', color:'var(--nasab-muted)' }}>تفاعل</div>
                </div>
                <div style={{ fontSize:'20px' }}>{member.trend==='up'?'📈':member.trend==='down'?'📉':'➡️'}</div>
                <span style={{ background:`${RC[member.risk]}15`, color:RC[member.risk], border:`1px solid ${RC[member.risk]}30`, borderRadius:'999px', padding:'4px 10px', fontSize:'11px', fontWeight:'800' }}>{RL[member.risk]}</span>
                {member.risk!=='healthy' && <button style={{ background:'rgba(var(--nasab-gold-rgb), .1)', border:'1px solid rgba(var(--nasab-gold-rgb), .2)', borderRadius:'8px', padding:'6px 12px', color:'var(--nasab-gold)', fontSize:'11px', fontWeight:'700', cursor:'pointer', fontFamily:'var(--font-body)', whiteSpace:'nowrap' }}>📨 تواصل</button>}
              </div>
            ))}
          </div>
          <div style={{ marginTop:'20px', padding:'16px 20px', background:'rgba(var(--nasab-gold-rgb), .06)', borderRadius:'14px', border:'1px dashed rgba(var(--nasab-gold-rgb), .25)', display:'flex', gap:'12px', alignItems:'flex-start' }}>
            <span style={{ fontSize:'24px' }}>🤖</span>
            <div>
              <div style={{ fontSize:'12px', fontWeight:'700', color:'var(--nasab-gold)', marginBottom:'4px' }}>اقتراح نسب AI</div>
              <p style={{ fontSize:'13px', color:'var(--nasab-pearl)', margin:'0 0 10px', lineHeight:1.6 }}>لم تتواصل مع <strong style={{ color:'#fff' }}>فيصل بن خالد</strong> منذ 3 سنوات. الذكرى السنوية لوفاة جدهم المشترك الأسبوع القادم — فرصة مثالية للتواصل.</p>
              <button className="btn-primary" style={{ padding:'8px 16px', fontSize:'12px' }}>✍️ اكتب لي رسالة</button>
            </div>
          </div>
        </div>
      )}

      {/* ── BIOGRAPHER ── */}
      {activeTab==='biographer' && (
        <div style={{ flex:1, overflowY:'auto', padding:'24px 28px' }}>
          <div style={{ background:'linear-gradient(135deg,rgba(var(--nasab-gold-rgb), .1),transparent)', borderRadius:'20px', padding:'22px 24px', marginBottom:'24px', border:'1px solid rgba(var(--nasab-gold-rgb), .2)' }}>
            <h2 style={{ color:'var(--nasab-gold)', fontFamily:'var(--font-display)', fontSize:'18px', fontWeight:'800', margin:'0 0 6px' }}>📖 توليد سيرة ذاتية بالذكاء الاصطناعي</h2>
            <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', margin:'0 0 16px' }}>اختر عضواً من الشجرة ونوع القصة، وسيكتب نسب AI سيرة حية من البيانات والذكريات.</p>
            <div style={{ display:'flex', gap:'10px', flexWrap:'wrap' }}>
              <select className="nasab-input" style={{ flex:1, minWidth:'160px' }}>
                <option>الجد ناصر بن عبدالله</option><option>محمد بن عبدالرحمن</option><option>خالد بن إبراهيم</option>
              </select>
              <select className="nasab-input" style={{ flex:1, minWidth:'140px' }}>
                <option>سيرة ذاتية للكبار</option><option>قصة نوم للأطفال</option><option>ملخص للجيل الجديد</option>
              </select>
              <button className="btn-primary" onClick={()=>{setGenBio(true);setTimeout(()=>setGenBio(false),2500);}} style={{ padding:'10px 20px', whiteSpace:'nowrap' }}>
                {genBio?'⏳ يكتب...':'✨ ولّد السيرة'}
              </button>
            </div>
            {genBio && <div style={{ marginTop:'12px', display:'flex', gap:'8px', alignItems:'center' }}>{[0,1,2,3].map(i=><div key={i} style={{ height:'4px', flex:1, borderRadius:'2px', background:`rgba(201,168,76,${.2+i*.2})` }}/>)}<span style={{ fontSize:'11px', color:'var(--nasab-pearl)', whiteSpace:'nowrap' }}>يكتب نسب AI...</span></div>}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'16px' }}>
            {BIOGRAPHIES.map(bio=>(
              <div key={bio.id} style={{ background:'var(--nasab-glass)', borderRadius:'18px', border:'1px solid rgba(var(--nasab-gold-rgb), .12)', overflow:'hidden', cursor:'pointer' }} onClick={()=>setSelectedBio(selectedBio?.id===bio.id?null:bio)}>
                <div style={{ padding:'16px 18px', borderBottom:'1px solid rgba(var(--nasab-gold-rgb), .08)', background:bio.type==='bedtime'?'linear-gradient(135deg,rgba(107,79,187,.15),transparent)':'linear-gradient(135deg,rgba(var(--nasab-gold-rgb), .1),transparent)' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                    <div>
                      <span style={{ background:bio.type==='bedtime'?'rgba(107,79,187,.2)':'rgba(var(--nasab-gold-rgb), .15)', color:bio.type==='bedtime'?'#a78bfa':'var(--nasab-gold)', borderRadius:'999px', padding:'2px 10px', fontSize:'10px', fontWeight:'700', display:'inline-block', marginBottom:'8px' }}>{bio.type==='bedtime'?'🌙 قصة أطفال':'📜 سيرة ذاتية'}</span>
                      <h3 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'15px', fontWeight:'800', margin:0 }}>{bio.subject}</h3>
                      <div style={{ fontSize:'11px', color:'var(--nasab-pearl)', marginTop:'2px' }}>{bio.year}</div>
                    </div>
                    <span style={{ fontSize:'28px' }}>{bio.type==='bedtime'?'🌙':'👴'}</span>
                  </div>
                </div>
                <div style={{ padding:'14px 18px' }}>
                  <p style={{ fontSize:'13px', color:'var(--nasab-pearl)', margin:'0 0 12px', lineHeight:1.7, fontStyle:'italic' }}>&ldquo;{bio.preview}&rdquo;</p>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <span style={{ fontSize:'11px', color:'var(--nasab-muted)' }}>⏱ {bio.readTime}</span>
                    <button style={{ background:'rgba(var(--nasab-gold-rgb), .1)', border:'none', borderRadius:'8px', padding:'5px 12px', color:'var(--nasab-gold)', fontSize:'11px', fontWeight:'700', cursor:'pointer', fontFamily:'var(--font-body)' }}>{selectedBio?.id===bio.id?'▲ أخفِ':'▼ اقرأ كاملاً'}</button>
                  </div>
                  {selectedBio?.id===bio.id && (
                    <div style={{ marginTop:'14px', borderTop:'1px solid rgba(var(--nasab-gold-rgb), .08)', paddingTop:'14px' }}>
                      <p style={{ fontSize:'14px', color:'#fff', lineHeight:1.9, margin:'0 0 14px' }}>{bio.full}</p>
                      <div style={{ display:'flex', gap:'8px' }}>
                        <button className="btn-primary" style={{ flex:1, padding:'8px', fontSize:'12px' }}>📤 مشاركة</button>
                        <button className="btn-ghost"   style={{ flex:1, padding:'8px', fontSize:'12px' }}>🖨️ طباعة</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── DIGEST ── */}
      {activeTab==='digest' && (
        <div style={{ flex:1, overflowY:'auto', padding:'24px 28px' }}>
          <div style={{ background:'linear-gradient(135deg,rgba(var(--nasab-gold-rgb), .12),transparent)', borderRadius:'20px', padding:'24px', marginBottom:'24px', border:'1px solid rgba(var(--nasab-gold-rgb), .2)', textAlign:'center' }}>
            <div style={{ fontSize:'36px', marginBottom:'8px' }}>🌅</div>
            <h2 style={{ color:'var(--nasab-gold)', fontFamily:'var(--font-display)', fontSize:'22px', fontWeight:'900', margin:'0 0 4px' }}>نشرة الصباح العائلية</h2>
            <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', margin:'0 0 14px' }}>الأسبوع الأول من مارس 2026 · توليد تلقائي بالذكاء الاصطناعي</p>
            <div style={{ display:'flex', gap:'8px', justifyContent:'center', flexWrap:'wrap' }}>
              {[{t:'📬 أُرسلت لـ 2,471 عضو',c:'#22c55e'},{t:'📊 معدل الفتح: 78%',c:'#60a5fa'},{t:'⏱ قراءة 4 دقائق',c:'var(--nasab-gold)'}].map(b=>(
                <span key={b.t} style={{ background:`${b.c}15`, color:b.c, border:`1px solid ${b.c}25`, borderRadius:'999px', padding:'3px 12px', fontSize:'11px', fontWeight:'700' }}>{b.t}</span>
              ))}
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
            {DIGEST_SECTIONS.map(sec=>(
              <div key={sec.id} style={{ background:'var(--nasab-glass)', borderRadius:'16px', border:'1px solid rgba(var(--nasab-gold-rgb), .1)', overflow:'hidden' }}>
                <button onClick={()=>setDigestExp(digestExp===sec.id?null:sec.id)} style={{ width:'100%', padding:'16px 18px', background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:'12px' }}>
                  <span style={{ fontSize:'22px' }}>{sec.icon}</span>
                  <span style={{ fontSize:'15px', fontWeight:'800', color:'#fff', fontFamily:'var(--font-display)', flex:1, textAlign:'right' }}>{sec.title}</span>
                  <span style={{ background:`${sec.color}15`, color:sec.color, borderRadius:'999px', padding:'2px 8px', fontSize:'10px', fontWeight:'800', border:`1px solid ${sec.color}25` }}>{sec.items.length}</span>
                  <span style={{ color:'var(--nasab-pearl)', fontSize:'14px' }}>{digestExp===sec.id?'▲':'▼'}</span>
                </button>
                {digestExp===sec.id && (
                  <div style={{ borderTop:'1px solid rgba(var(--nasab-gold-rgb), .08)' }}>
                    {sec.items.map((item,idx)=>(
                      <div key={idx} style={{ padding:'12px 18px', display:'flex', gap:'12px', alignItems:'flex-start', borderBottom:idx<sec.items.length-1?'1px solid rgba(255,255,255,.04)':'none' }}>
                        <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:sec.color, marginTop:'7px', flexShrink:0 }}/>
                        <p style={{ flex:1, fontSize:'13px', color:'var(--nasab-pearl)', margin:0, lineHeight:1.6 }}>{item.text}</p>
                        <span style={{ fontSize:'10px', color:'var(--nasab-muted)', whiteSpace:'nowrap' }}>{item.time}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div style={{ marginTop:'20px', padding:'18px 20px', background:'rgba(255,255,255,.03)', borderRadius:'14px', border:'1px solid rgba(255,255,255,.06)', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px' }}>
            <div>
              <div style={{ fontSize:'13px', fontWeight:'700', color:'#fff' }}>جدولة النشرة التالية</div>
              <div style={{ fontSize:'11px', color:'var(--nasab-pearl)', marginTop:'2px' }}>كل إثنين الساعة 7:00 صباحاً · تلقائي بالذكاء الاصطناعي</div>
            </div>
            <div style={{ display:'flex', gap:'8px' }}>
              <button className="btn-primary" style={{ padding:'8px 16px', fontSize:'12px' }} onClick={() => setSchedOpen(true)}>⚙️ ضبط الجدول</button>
              {toastNode}
              <QuickDialog open={schedOpen} title="جدولة نشرة الصباح"
                fields={[
                  { key: 'day', label: 'يوم الإرسال', type: 'select', options: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], defaultValue: 'الإثنين' },
                  { key: 'time', label: 'الساعة', type: 'select', options: ['06:00', '07:00', '08:00', '09:00'], defaultValue: '07:00' },
                ]}
                submitLabel="حفظ الجدول" onClose={() => setSchedOpen(false)}
                onSubmit={v => { setSchedOpen(false); toast(`تم ضبط النشرة: ${v.day} الساعة ${v.time}`); }} />
              <button className="btn-ghost"   style={{ padding:'8px 16px', fontSize:'12px' }}>📤 إرسال الآن</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
