'use client';

import { useState } from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
   USER FLOWS — No Dead-End Journey Designs
   Flow 1: New Member Onboarding (WhatsApp → Nafath → Tree → AI Tour)
   Flow 2: Event Lifecycle     (Announce → RSVP → Live → Album)
   Flow 3: Business Deal       (Find → Quote → Pay → Review)
───────────────────────────────────────────────────────────────────────────── */

/* ── Types ───────────────────────────────────────────────────────────────── */
type OnboardStep = 'invite'|'verify'|'profile'|'tree'|'tour'|'done';
type EventStep   = 'announce'|'rsvp'|'live'|'album';
type DealStep    = 'browse'|'quote'|'pay'|'review'|'done';

/* ── Mock Data ────────────────────────────────────────────────────────────── */
const FAMILY_SERVICES = [
  { id:1, name:'أحمد بن سعد',    role:'مقاول — تشطيب وديكور',    rating:4.9, jobs:34, avatar:'أ', badge:'⭐ الأعلى تقييماً', price:'من 8,000 ر.س' },
  { id:2, name:'هند بنت علي',    role:'طبيبة أسنان — تخصصية',     rating:4.8, jobs:127,avatar:'ه', badge:'🔥 الأكثر طلباً',    price:'من 200 ر.س' },
  { id:3, name:'سلطان بن راشد',  role:'محاسب قانوني معتمد',        rating:5.0, jobs:61, avatar:'س', badge:'✓ موثق',           price:'500 ر.س/جلسة' },
  { id:4, name:'سارة بنت حمد',   role:'مصممة تسويق رقمي',          rating:4.7, jobs:89, avatar:'ص', badge:'🎨 إبداعية',        price:'من 1,500 ر.س' },
];

const EVENTS_DATA = [
  { id:1, title:'حفل زفاف أحمد وفاطمة', date:'15 مارس 2026', location:'قاعة الأمير — الرياض', emoji:'💍', rsvp:142, capacity:200, attending:87 },
  { id:2, title:'اجتماع مجلس العائلة',   date:'22 مارس 2026', location:'قاعة الأمين',           emoji:'👥', rsvp:67,  capacity:100, attending:54 },
];

/* ════════════════════════════════════════════════════════════════════════════ */
/* ── Stepper renderer ── */
const Stepper = ({ steps, current }: { steps:{id:string;label:string;icon:string}[]; current:string }) => {
  const idx = steps.findIndex(s=>s.id===current);
  return (
    <div style={{ display:'flex', alignItems:'center', padding:'16px 0', marginBottom:'20px' }}>
      {steps.map((step,i)=>(
        <div key={step.id} style={{ flex:1, display:'flex', alignItems:'center' }}>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'4px' }}>
            <div style={{ width:'34px', height:'34px', borderRadius:'50%', background:i<idx?'#22c55e':i===idx?'var(--nasab-gold)':'rgba(255,255,255,.08)', border:i===idx?'2px solid rgba(var(--nasab-gold-rgb), .4)':'none', display:'flex', alignItems:'center', justifyContent:'center', fontSize:i<idx?'14px':'16px', boxShadow:i===idx?'0 0 14px rgba(var(--nasab-gold-rgb), .4)':'none', transition:'all .3s', flexShrink:0 }}>{i<idx?'✓':step.icon}</div>
            <span style={{ fontSize:'9px', color:i===idx?'var(--nasab-gold)':i<idx?'#22c55e':'var(--nasab-muted)', whiteSpace:'nowrap', textAlign:'center' }}>{step.label}</span>
          </div>
          {i<steps.length-1 && <div style={{ flex:1, height:'2px', margin:'0 4px 14px', background:i<idx?'#22c55e':'rgba(255,255,255,.08)', transition:'background .4s' }}/>}
        </div>
      ))}
    </div>
  );
};


export default function UserFlows() {
  const [activeFlow, setActiveFlow] = useState<'onboard'|'event'|'deal'>('onboard');

  /* Onboarding states */
  const [onboardStep, setOnboardStep]   = useState<OnboardStep>('invite');
  const [phone,       setPhone]         = useState('');
  const [otp,         setOtp]           = useState('');
  const [fullName,    setFullName]       = useState('');
  const [nafathDone,  setNafathDone]     = useState(false);
  const [verifyError, setVerifyError]    = useState('');

  /* Event states */
  const [eventStep,   setEventStep]     = useState<EventStep>('announce');
  const [selEvent,    setSelEvent]      = useState(EVENTS_DATA[0]);
  const [dietary,     setDietary]       = useState('');
  const [rsvpDone,    setRsvpDone]      = useState(false);

  /* Deal states */
  const [dealStep,    setDealStep]      = useState<DealStep>('browse');
  const [selService,  setSelService]    = useState<typeof FAMILY_SERVICES[0] | null>(null);
  const [quoteDesc,   setQuoteDesc]     = useState('');
  const [rating,      setRating]        = useState(0);
  const [reviewText,  setReviewText]    = useState('');

  const FLOW_TABS = [
    { id:'onboard', icon:'👤', label:'تأهيل عضو جديد',   sub:'WhatsApp → Nafath → الشجرة' },
    { id:'event',   icon:'🎊', label:'دورة حياة الفعالية',sub:'الإعلان → الحضور → الألبوم'  },
    { id:'deal',    icon:'🤝', label:'صفقة أعمال عائلية', sub:'البحث → العرض → الدفع → التقييم'},
  ] as const;

  return (
    <div style={{ minHeight:'100vh', background:'var(--nasab-night)', fontFamily:'var(--font-body)' }}>

      {/* Header */}
      <div style={{ padding:'24px 28px 0', borderBottom:'1px solid rgba(var(--nasab-gold-rgb), .1)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'20px' }}>
          <div style={{ width:'52px', height:'52px', borderRadius:'14px', background:'linear-gradient(135deg,#1a3a2a,#4CAF79)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'26px', boxShadow:'0 0 20px rgba(76,175,121,.3)', flexShrink:0 }}>🗺️</div>
          <div>
            <h1 style={{ fontSize:'22px', fontWeight:'900', color:'#4CAF79', fontFamily:'var(--font-display)', margin:0 }}>رحلات بلا طريق مسدود</h1>
            <p style={{ fontSize:'12px', color:'var(--nasab-pearl)', margin:0 }}>No Dead-End User Flows · تجارب متكاملة وسلسة</p>
          </div>
        </div>
        <div style={{ display:'flex', gap:'4px' }}>
          {FLOW_TABS.map(t=>(
            <button key={t.id} onClick={()=>setActiveFlow(t.id)} style={{ flex:1, padding:'12px 10px', background:'none', borderTop:'none', borderLeft:'none', borderRight:'none', cursor:'pointer', borderBottom:activeFlow===t.id?'2px solid #4CAF79':'2px solid transparent', transition:'all .2s', textAlign:'center' }}>
              <div style={{ fontSize:'20px', marginBottom:'3px' }}>{t.icon}</div>
              <div style={{ fontSize:'12px', fontWeight:'700', color:activeFlow===t.id?'#4CAF79':'var(--nasab-pearl)', fontFamily:'var(--font-display)' }}>{t.label}</div>
              <div style={{ fontSize:'10px', color:'var(--nasab-muted)' }}>{t.sub}</div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding:'24px 28px' }}>

        {/* ══════════════════════════════════════════════════════════════════
            FLOW 1 — NEW MEMBER ONBOARDING
        ══════════════════════════════════════════════════════════════════ */}
        {activeFlow==='onboard' && (
          <div style={{ maxWidth:'520px', margin:'0 auto' }}>
            <Stepper current={onboardStep} steps={[
              {id:'invite', icon:'📲', label:'الدعوة'},
              {id:'verify', icon:'🔐', label:'التحقق'},
              {id:'profile',icon:'👤', label:'الملف'},
              {id:'tree',   icon:'🌳', label:'الشجرة'},
              {id:'tour',   icon:'🤖', label:'الجولة'},
              {id:'done',   icon:'🎉', label:'مكتمل'},
            ]} />

            <div style={{ background:'var(--nasab-glass)', borderRadius:'20px', border:'1px solid rgba(76,175,121,.2)', padding:'28px' }}>

              {/* INVITE */}
              {onboardStep==='invite' && (
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontSize:'52px', marginBottom:'16px' }}>📲</div>
                  <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:'800', marginBottom:'8px' }}>دعوة عضو جديد عبر واتساب</h2>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'24px', lineHeight:1.6 }}>أرسل رابط الانضمام المشفّر لأي عضو من العائلة عبر واتساب. الرابط صالح لمدة 48 ساعة.</p>
                  <div style={{ background:'rgba(37,211,102,.08)', border:'1px solid rgba(37,211,102,.2)', borderRadius:'14px', padding:'16px', marginBottom:'20px' }}>
                    <div style={{ fontSize:'11px', color:'var(--nasab-muted)', marginBottom:'8px' }}>رسالة الدعوة</div>
                    <div style={{ fontSize:'13px', color:'#fff', lineHeight:1.7 }}>
                      السلام عليكم 🌴<br/>
                      أدعوك للانضمام لمنصة نسب — المنصة الرسمية لعائلتنا الكريمة.<br/>
                      <span style={{ color:'#22c55e', fontFamily:'monospace', fontSize:'12px' }}>nasab.sa/join/AMN-7F42K</span>
                    </div>
                  </div>
                  <div style={{ display:'flex', gap:'10px' }}>
                    <button onClick={()=>setOnboardStep('verify')} style={{ flex:1, padding:'12px', borderRadius:'12px', background:'#25D366', border:'none', cursor:'pointer', color:'#fff', fontSize:'13px', fontWeight:'700', fontFamily:'var(--font-body)' }}>📲 إرسال عبر واتساب</button>
                    <button onClick={()=>setOnboardStep('verify')} className="btn-ghost" style={{ flex:1, padding:'12px', fontSize:'13px' }}>📋 نسخ الرابط</button>
                  </div>
                </div>
              )}

              {/* VERIFY — Nafath */}
              {onboardStep==='verify' && (
                <div>
                  <div style={{ textAlign:'center', marginBottom:'20px' }}>
                    <div style={{ fontSize:'48px', marginBottom:'10px' }}>🔐</div>
                    <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:'800', marginBottom:'6px' }}>التحقق من الهوية</h2>
                    <p style={{ color:'var(--nasab-pearl)', fontSize:'13px' }}>تكامل مع نفاذ — هوية حكومية موثّقة</p>
                  </div>
                  <div style={{ background:'rgba(0,122,255,.08)', border:'1px solid rgba(0,122,255,.2)', borderRadius:'14px', padding:'16px', marginBottom:'16px' }}>
                    <div style={{ display:'flex', gap:'10px', alignItems:'center' }}>
                      <span style={{ fontSize:'28px' }}>🇸🇦</span>
                      <div>
                        <div style={{ fontSize:'13px', fontWeight:'700', color:'#fff' }}>نظام نفاذ الحكومي</div>
                        <div style={{ fontSize:'11px', color:'var(--nasab-pearl)' }}>التحقق بالهوية الوطنية · آمن 100%</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', gap:'10px', marginBottom:'16px' }}>
                    <div>
                      <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>رقم الجوال</label>
                      <input value={phone} onChange={e=>{ setPhone(e.target.value.replace(/\D/g,'').slice(0,10)); setVerifyError(''); }} inputMode="numeric" placeholder="05xxxxxxxx" className="nasab-input" style={{ width:'100%', direction:'ltr' }} />
                    </div>
                    {nafathDone && (
                      <div>
                        <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>رمز التحقق OTP</label>
                        <input value={otp} onChange={e=>{ setOtp(e.target.value.replace(/\D/g,'').slice(0,6)); setVerifyError(''); }} inputMode="numeric" placeholder="6 أرقام" className="nasab-input" style={{ width:'100%', letterSpacing:'8px', direction:'ltr', fontSize:'18px', textAlign:'center' }} maxLength={6} />
                      </div>
                    )}
                  </div>
                  {verifyError && <div role="alert" style={{ fontSize:'12px', color:'#E57373', marginBottom:'10px' }}>{verifyError}</div>}
                  {!nafathDone ? (
                    <button onClick={()=>{ if(/^05\d{8}$/.test(phone)) { setNafathDone(true); setVerifyError(''); } else setVerifyError('أدخل رقم جوال سعودي صحيح يبدأ بـ 05 (10 أرقام)'); }} className="btn-primary" style={{ width:'100%', padding:'12px' }}>
                      🔐 التحقق عبر نفاذ
                    </button>
                  ) : (
                    <button onClick={()=>{ if(otp.length===6) { setOnboardStep('profile'); setVerifyError(''); } else setVerifyError('رمز التحقق مكوّن من 6 أرقام'); }} className="btn-primary" style={{ width:'100%', padding:'12px' }}>
                      ✅ تأكيد الرمز
                    </button>
                  )}
                </div>
              )}

              {/* PROFILE */}
              {onboardStep==='profile' && (
                <div>
                  <div style={{ textAlign:'center', marginBottom:'20px' }}>
                    <div style={{ fontSize:'48px', marginBottom:'10px' }}>👤</div>
                    <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:'800' }}>بيانات الملف الشخصي</h2>
                    <p style={{ color:'var(--nasab-pearl)', fontSize:'13px' }}>مُعبّأة تلقائياً من نفاذ — راجع وأكمل</p>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', gap:'10px', marginBottom:'16px' }}>
                    {[
                      { l:'الاسم الكامل', v:'محمد بن أحمد الأمين', locked:true },
                      { l:'رقم الهوية',   v:'xxxxxxxxxxxx',          locked:true },
                      { l:'تاريخ الميلاد',v:'1 يناير 1990',          locked:true },
                    ].map(f=>(
                      <div key={f.l}>
                        <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>{f.l} {f.locked&&'🔒'}</label>
                        <input value={f.v} readOnly={f.locked} className="nasab-input" style={{ width:'100%', opacity:f.locked?.7:1 }} />
                      </div>
                    ))}
                    <div>
                      <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>الاسم المفضّل داخل العائلة</label>
                      <input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="أبو محمد، أو لقب العائلة..." className="nasab-input" style={{ width:'100%' }} />
                    </div>
                  </div>
                  <button onClick={()=>setOnboardStep('tree')} className="btn-primary" style={{ width:'100%', padding:'12px' }}>التالي: التموضع في الشجرة ←</button>
                </div>
              )}

              {/* TREE PLACEMENT */}
              {onboardStep==='tree' && (
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontSize:'48px', marginBottom:'10px' }}>🌳</div>
                  <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:'800', marginBottom:'8px' }}>التموضع في شجرة العائلة</h2>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'20px', lineHeight:1.6 }}>نسب AI حلّل بياناتك ووضعك في الجيل الخامس، فرع آل راشد. راجع وأكمل.</p>
                  {/* Mini tree preview */}
                  <div style={{ background:'rgba(var(--nasab-gold-rgb), .06)', borderRadius:'16px', padding:'20px', marginBottom:'20px', border:'1px solid rgba(var(--nasab-gold-rgb), .15)' }}>
                    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'10px' }}>
                      {[
                        { n:'ناصر بن عبدالله', g:'الجيل الأول — الجد الأكبر', dim:false },
                        { n:'محمد بن ناصر',    g:'الجيل الثاني',              dim:false },
                        { n:'راشد بن محمد',   g:'الجيل الثالث',              dim:false },
                        { n:'أحمد بن راشد',   g:'الجيل الرابع — والدك',       dim:false },
                        { n:'محمد بن أحمد ✨', g:'الجيل الخامس — أنت',        dim:false },
                      ].map((node,i)=>(
                        <div key={i} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'4px', width:'100%' }}>
                          {i>0 && <div style={{ width:'2px', height:'12px', background:'rgba(var(--nasab-gold-rgb), .3)' }}/>}
                          <div style={{ padding:'8px 20px', background:i===4?'rgba(var(--nasab-gold-rgb), .2)':'rgba(255,255,255,.04)', border:`1px solid ${i===4?'rgba(var(--nasab-gold-rgb), .5)':'rgba(255,255,255,.08)'}`, borderRadius:'10px', textAlign:'center' }}>
                            <div style={{ fontSize:'12px', fontWeight:'700', color:i===4?'var(--nasab-gold)':'#fff' }}>{node.n}</div>
                            <div style={{ fontSize:'10px', color:'var(--nasab-muted)' }}>{node.g}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ display:'flex', gap:'10px' }}>
                    <button onClick={()=>setOnboardStep('tour')} className="btn-primary" style={{ flex:1, padding:'12px' }}>✅ تأكيد الموقع في الشجرة</button>
                    <button className="btn-ghost" style={{ flex:1, padding:'12px', fontSize:'13px' }}>✏️ تعديل</button>
                  </div>
                </div>
              )}

              {/* AI TOUR */}
              {onboardStep==='tour' && (
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontSize:'48px', marginBottom:'12px' }}>🤖</div>
                  <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:'800', marginBottom:'8px' }}>جولة نسب AI الإرشادية</h2>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'20px', lineHeight:1.6 }}>مرحباً محمد! أنا نسب AI، دليلك الشخصي في المنصة. إليك نظرة سريعة:</p>
                  <div style={{ display:'flex', flexDirection:'column', gap:'8px', marginBottom:'20px', textAlign:'right' }}>
                    {[
                      { i:'🌳', t:'شجرة النسب التفاعلية', d:'استكشف 6 أجيال وأكثر من 2000 عضو' },
                      { i:'🏛️', t:'الديوانية الرقمية', d:'تواصل وتفاعل مع العائلة في الوقت الفعلي' },
                      { i:'💰', t:'صندوق المبرّة', d:'المساهمة في الزكاة والمنح والمشاريع' },
                      { i:'🔨', t:'الحراج العائلي', d:'اكتشف المزادات الحصرية' },
                    ].map(item=>(
                      <div key={item.i} style={{ display:'flex', gap:'12px', alignItems:'center', background:'rgba(255,255,255,.04)', borderRadius:'12px', padding:'12px 14px', border:'1px solid rgba(255,255,255,.06)' }}>
                        <span style={{ fontSize:'22px', flexShrink:0 }}>{item.i}</span>
                        <div>
                          <div style={{ fontSize:'13px', fontWeight:'700', color:'#fff' }}>{item.t}</div>
                          <div style={{ fontSize:'11px', color:'var(--nasab-pearl)' }}>{item.d}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={()=>setOnboardStep('done')} className="btn-primary" style={{ width:'100%', padding:'12px' }}>🚀 ابدأ رحلتك مع العائلة!</button>
                </div>
              )}

              {/* DONE */}
              {onboardStep==='done' && (
                <div style={{ textAlign:'center', padding:'10px 0' }}>
                  <div style={{ fontSize:'60px', marginBottom:'14px' }}>🎉</div>
                  <h2 style={{ color:'var(--nasab-gold)', fontFamily:'var(--font-display)', fontSize:'22px', fontWeight:'900', marginBottom:'8px' }}>أهلاً وسهلاً في العائلة!</h2>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'20px', lineHeight:1.7 }}>تم تفعيل حسابك بنجاح. أنت الآن العضو رقم 2,472 في منصة نسب.</p>
                  <div style={{ display:'flex', gap:'8px', justifyContent:'center', flexWrap:'wrap', marginBottom:'22px' }}>
                    {['👤 حساب مفعّل','🌳 موضوع في الشجرة','🤖 نسب AI متاح'].map(t=>(
                      <span key={t} style={{ background:'rgba(76,175,121,.12)', color:'#4CAF79', border:'1px solid rgba(76,175,121,.2)', borderRadius:'999px', padding:'4px 12px', fontSize:'12px', fontWeight:'700' }}>{t}</span>
                    ))}
                  </div>
                  <button onClick={()=>setOnboardStep('invite')} className="btn-primary" style={{ padding:'12px 28px' }}>دعوة عضو آخر</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════
            FLOW 2 — EVENT LIFECYCLE
        ══════════════════════════════════════════════════════════════════ */}
        {activeFlow==='event' && (
          <div style={{ display:'grid', gridTemplateColumns:'280px 1fr', gap:'20px' }}>
            {/* Events List */}
            <div>
              <h3 style={{ color:'var(--nasab-pearl)', fontSize:'12px', fontWeight:'700', marginBottom:'12px' }}>الفعاليات القادمة</h3>
              <div style={{ display:'flex', flexDirection:'column', gap:'10px', marginBottom:'16px' }}>
                {EVENTS_DATA.map(ev=>(
                  <button key={ev.id} onClick={()=>{ setSelEvent(ev); setEventStep('announce'); setRsvpDone(false); }} style={{ background: selEvent.id===ev.id?'rgba(var(--nasab-gold-rgb), .12)':'rgba(255,255,255,.04)', border:`1px solid ${selEvent.id===ev.id?'rgba(var(--nasab-gold-rgb), .3)':'rgba(255,255,255,.08)'}`, borderRadius:'14px', padding:'14px', cursor:'pointer', textAlign:'right' }}>
                    <div style={{ fontSize:'24px', marginBottom:'6px' }}>{ev.emoji}</div>
                    <div style={{ fontSize:'13px', fontWeight:'700', color:'#fff', fontFamily:'var(--font-display)', marginBottom:'2px' }}>{ev.title}</div>
                    <div style={{ fontSize:'11px', color:'var(--nasab-pearl)' }}>{ev.date}</div>
                    <div style={{ fontSize:'10px', color:'var(--nasab-muted)', marginTop:'4px' }}>{ev.rsvp} / {ev.capacity} حجز</div>
                  </button>
                ))}
              </div>
              {/* Tab selector */}
              <div style={{ display:'flex', flexDirection:'column', gap:'4px' }}>
                {([['announce','📢','الإعلان'],['rsvp','✅','الحضور'],['live','📍','مباشر'],['album','📸','الألبوم']] as [EventStep,string,string][]).map(([s,i,l])=>(
                  <button key={s} onClick={()=>setEventStep(s)} style={{ padding:'10px 14px', background:eventStep===s?'rgba(var(--nasab-gold-rgb), .1)':'none', border:`1px solid ${eventStep===s?'rgba(var(--nasab-gold-rgb), .25)':'rgba(255,255,255,.06)'}`, borderRadius:'10px', cursor:'pointer', display:'flex', gap:'10px', alignItems:'center', color:eventStep===s?'var(--nasab-gold)':'var(--nasab-pearl)', fontFamily:'var(--font-body)', fontSize:'13px', fontWeight:eventStep===s?'700':'400' }}>
                    <span style={{ fontSize:'18px' }}>{i}</span>{l}
                  </button>
                ))}
              </div>
            </div>

            {/* Step Content */}
            <div style={{ background:'var(--nasab-glass)', borderRadius:'20px', border:'1px solid rgba(var(--nasab-gold-rgb), .15)', padding:'24px' }}>
              <Stepper current={eventStep} steps={[{id:'announce',icon:'📢',label:'الإعلان'},{id:'rsvp',icon:'✅',label:'الحضور'},{id:'live',icon:'📍',label:'مباشر'},{id:'album',icon:'📸',label:'الألبوم'}]} />

              {/* ANNOUNCE */}
              {eventStep==='announce' && (
                <div>
                  <div style={{ display:'flex', gap:'14px', alignItems:'flex-start', marginBottom:'20px' }}>
                    <span style={{ fontSize:'42px' }}>{selEvent.emoji}</span>
                    <div>
                      <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'20px', fontWeight:'800', margin:'0 0 4px' }}>{selEvent.title}</h2>
                      <div style={{ fontSize:'13px', color:'var(--nasab-pearl)' }}>📅 {selEvent.date} · 📍 {selEvent.location}</div>
                      <div style={{ display:'flex', gap:'8px', marginTop:'10px' }}>
                        <span style={{ background:'rgba(34,197,94,.12)', color:'#22c55e', border:'1px solid rgba(34,197,94,.2)', borderRadius:'999px', padding:'3px 10px', fontSize:'11px', fontWeight:'700' }}>✅ {selEvent.rsvp} حجز</span>
                        <span style={{ background:'rgba(var(--nasab-gold-rgb), .12)', color:'var(--nasab-gold)', border:'1px solid rgba(var(--nasab-gold-rgb), .2)', borderRadius:'999px', padding:'3px 10px', fontSize:'11px', fontWeight:'700' }}>🪑 {selEvent.capacity} مقعد</span>
                      </div>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div style={{ background:'rgba(255,255,255,.06)', borderRadius:'999px', height:'8px', marginBottom:'8px', overflow:'hidden' }}>
                    <div style={{ width:`${Math.round(selEvent.rsvp/selEvent.capacity*100)}%`, height:'100%', background:'linear-gradient(90deg,var(--nasab-gold),#F0D060)', borderRadius:'999px' }}/>
                  </div>
                  <div style={{ fontSize:'11px', color:'var(--nasab-muted)', marginBottom:'20px' }}>{Math.round(selEvent.rsvp/selEvent.capacity*100)}% من الطاقة الاستيعابية</div>
                  <div style={{ display:'flex', gap:'10px' }}>
                    <button onClick={()=>setEventStep('rsvp')} className="btn-primary" style={{ flex:1, padding:'12px' }}>✅ سجّل حضورك الآن</button>
                    <button className="btn-ghost" style={{ flex:1, padding:'12px', fontSize:'13px' }}>📤 شارك الفعالية</button>
                  </div>
                </div>
              )}

              {/* RSVP */}
              {eventStep==='rsvp' && (
                <div>
                  <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'19px', fontWeight:'800', marginBottom:'6px' }}>✅ تأكيد الحضور — {selEvent.title}</h2>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'20px' }}>{selEvent.date} · {selEvent.location}</p>
                  {!rsvpDone ? (
                    <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
                      <div>
                        <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>عدد الحضور (أنت + المرافقون)</label>
                        <select className="nasab-input" style={{ width:'100%' }}>
                          {[1,2,3,4,5].map(n=><option key={n}>{n} {n===1?'شخص':'أشخاص'}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>التفضيلات الغذائية</label>
                        <select value={dietary} onChange={e=>setDietary(e.target.value)} className="nasab-input" style={{ width:'100%' }}>
                          <option value="">بدون تفضيل خاص</option>
                          <option>حلال فقط</option>
                          <option>نباتي</option>
                          <option>حساسية من المكسرات</option>
                          <option>حساسية من الألبان</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>ملاحظات إضافية</label>
                        <textarea className="nasab-input" rows={2} style={{ width:'100%', resize:'none' }} placeholder="أي متطلبات خاصة..." />
                      </div>
                      <button onClick={()=>setRsvpDone(true)} className="btn-primary" style={{ width:'100%', padding:'12px' }}>✅ تأكيد الحضور</button>
                    </div>
                  ) : (
                    <div style={{ textAlign:'center' }}>
                      <div style={{ fontSize:'48px', marginBottom:'12px' }}>🎟️</div>
                      <h3 style={{ color:'#22c55e', fontFamily:'var(--font-display)', fontSize:'18px', marginBottom:'8px' }}>تم تأكيد حضورك!</h3>
                      <div style={{ background:'rgba(34,197,94,.06)', borderRadius:'12px', padding:'14px', marginBottom:'16px', border:'1px solid rgba(34,197,94,.15)' }}>
                        <div style={{ fontSize:'12px', color:'#22c55e', fontWeight:'700', marginBottom:'6px' }}>ستتلقى يوم الفعالية:</div>
                        {['📍 مشاركة الموقع في الوقت الفعلي','🎫 باركود الدخول','⏰ تذكير قبل ساعة','📸 رابط الألبوم بعد الانتهاء'].map(t=>(
                          <div key={t} style={{ display:'flex', gap:'8px', alignItems:'center', marginBottom:'4px' }}>
                            <span style={{ fontSize:'11px', color:'#22c55e' }}>✓</span>
                            <span style={{ fontSize:'12px', color:'var(--nasab-pearl)' }}>{t}</span>
                          </div>
                        ))}
                      </div>
                      <button onClick={()=>setEventStep('live')} className="btn-ghost" style={{ padding:'10px 20px', fontSize:'13px' }}>← معاينة يوم الفعالية</button>
                    </div>
                  )}
                </div>
              )}

              {/* LIVE */}
              {eventStep==='live' && (
                <div>
                  <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'20px' }}>
                    <span className="live-indicator" style={{ fontSize:'11px' }}><span className="live-dot"/>LIVE</span>
                    <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'19px', fontWeight:'800', margin:0 }}>{selEvent.title}</h2>
                  </div>
                  {/* Live Map placeholder */}
                  <div style={{ height:'180px', background:'linear-gradient(135deg,rgba(96,165,250,.1),rgba(0,0,0,.3))', borderRadius:'16px', marginBottom:'16px', display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid rgba(96,165,250,.2)', position:'relative' }}>
                    <div style={{ textAlign:'center' }}>
                      <div style={{ fontSize:'36px', marginBottom:'8px' }}>📍</div>
                      <div style={{ fontSize:'13px', color:'var(--nasab-pearl)' }}>خريطة الموقع الحي</div>
                      <div style={{ fontSize:'11px', color:'var(--nasab-muted)', marginTop:'2px' }}>{selEvent.location}</div>
                    </div>
                    <div style={{ position:'absolute', top:'10px', left:'10px', display:'flex', gap:'6px' }}>
                      {['خ','م','ن','ع'].map(a=><div key={a} style={{ width:'28px', height:'28px', borderRadius:'50%', background:'rgba(var(--nasab-gold-rgb), .8)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'11px', fontWeight:'800', color:'#000', border:'2px solid white' }}>{a}</div>)}
                    </div>
                  </div>
                  {/* Stats */}
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'10px', marginBottom:'16px' }}>
                    {[{v:String(selEvent.attending),l:'وصلوا',c:'#22c55e'},{v:String(selEvent.rsvp-selEvent.attending),l:'في الطريق',c:'#f59e0b'},{v:'12',l:'يتأخرون',c:'#ef4444'}].map(s=>(
                      <div key={s.l} style={{ background:'rgba(255,255,255,.04)', borderRadius:'12px', padding:'12px', textAlign:'center', border:'1px solid rgba(255,255,255,.06)' }}>
                        <div style={{ fontSize:'20px', fontWeight:'900', color:s.c, fontFamily:'var(--font-display)' }}>{s.v}</div>
                        <div style={{ fontSize:'11px', color:'var(--nasab-muted)' }}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                  <button onClick={()=>setEventStep('album')} className="btn-primary" style={{ width:'100%', padding:'12px' }}>📸 ألبوم ما بعد الفعالية ←</button>
                </div>
              )}

              {/* ALBUM */}
              {eventStep==='album' && (
                <div>
                  <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'19px', fontWeight:'800', marginBottom:'6px' }}>📸 ألبوم {selEvent.title}</h2>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'20px' }}>رتّبه نسب AI تلقائياً من صور الحضور · 247 صورة</p>
                  {/* Photo grid */}
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'8px', marginBottom:'16px' }}>
                    {['🤵💍','👨‍👩‍👧‍👦','🥗','🎊','🕌','🤝','🌹','🍰','🎭'].map((e,i)=>(
                      <div key={i} style={{ aspectRatio:'1', background:`linear-gradient(135deg,rgba(201,168,76,${.05+i*.01}),rgba(0,0,0,.5))`, borderRadius:'10px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'28px', cursor:'pointer', border:'1px solid rgba(255,255,255,.06)' }}>{e}</div>
                    ))}
                  </div>
                  <div style={{ background:'rgba(var(--nasab-gold-rgb), .06)', borderRadius:'12px', padding:'14px', border:'1px solid rgba(var(--nasab-gold-rgb), .15)', marginBottom:'16px' }}>
                    <div style={{ fontSize:'12px', fontWeight:'700', color:'var(--nasab-gold)', marginBottom:'6px' }}>🤖 نسب AI رتّب الألبوم:</div>
                    {['تعرّف على 89 وجهاً من شجرة العائلة','أنشأ فولدرات: عائلة، أزواج، أطفال، مأكل','جودة HD لكل الصور','آلية المشاركة في 3 نقرات'].map(t=>(
                      <div key={t} style={{ display:'flex', gap:'6px', alignItems:'center', marginBottom:'3px' }}>
                        <span style={{ color:'var(--nasab-gold)', fontSize:'10px' }}>★</span>
                        <span style={{ fontSize:'12px', color:'var(--nasab-pearl)' }}>{t}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display:'flex', gap:'8px' }}>
                    <button className="btn-primary" style={{ flex:1, padding:'10px', fontSize:'13px' }}>📤 شارك مع العائلة</button>
                    <button className="btn-ghost"   style={{ flex:1, padding:'10px', fontSize:'13px' }}>💾 تنزيل</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════
            FLOW 3 — BUSINESS DEAL
        ══════════════════════════════════════════════════════════════════ */}
        {activeFlow==='deal' && (
          <div style={{ maxWidth:'640px', margin:'0 auto' }}>
            <Stepper current={dealStep} steps={[
              {id:'browse', icon:'🔍', label:'البحث'},
              {id:'quote',  icon:'📝', label:'العرض'},
              {id:'pay',    icon:'💳', label:'الدفع'},
              {id:'review', icon:'⭐', label:'التقييم'},
              {id:'done',   icon:'🎉', label:'مكتمل'},
            ]} />

            <div style={{ background:'var(--nasab-glass)', borderRadius:'20px', border:'1px solid rgba(var(--nasab-gold-rgb), .15)', padding:'24px' }}>

              {/* BROWSE */}
              {dealStep==='browse' && (
                <div>
                  <h2 style={{ color:'#fff', fontFamily:'var(--font-display)', fontSize:'19px', fontWeight:'800', marginBottom:'6px' }}>🔍 خدمات أعضاء العائلة</h2>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'18px' }}>أعطِ الأولوية لمن تعرفهم — جميعهم موثّقون ومقيّمون</p>
                  <input placeholder="ابحث: تصميم، محاسبة، صيانة..." className="nasab-input" style={{ width:'100%', marginBottom:'16px' }} />
                  <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
                    {FAMILY_SERVICES.map(svc=>(
                      <div key={svc.id} style={{ display:'flex', gap:'14px', alignItems:'center', background:'rgba(255,255,255,.04)', borderRadius:'14px', padding:'14px 16px', border:'1px solid rgba(255,255,255,.07)', cursor:'pointer', transition:'all .2s' }} onClick={()=>{ setSelService(svc); setDealStep('quote'); }}>
                        <div style={{ width:'44px', height:'44px', borderRadius:'50%', background:'linear-gradient(135deg,rgba(var(--nasab-gold-rgb), .3),rgba(var(--nasab-gold-rgb), .1))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px', fontWeight:'800', color:'var(--nasab-gold)', flexShrink:0 }}>{svc.avatar}</div>
                        <div style={{ flex:1 }}>
                          <div style={{ fontSize:'14px', fontWeight:'700', color:'#fff', fontFamily:'var(--font-display)' }}>{svc.name}</div>
                          <div style={{ fontSize:'11px', color:'var(--nasab-pearl)' }}>{svc.role}</div>
                          <div style={{ fontSize:'11px', color:'var(--nasab-muted)', marginTop:'2px' }}>⭐ {svc.rating} · {svc.jobs} مشروع مكتمل</div>
                        </div>
                        <div style={{ textAlign:'center' }}>
                          <span style={{ background:'rgba(var(--nasab-gold-rgb), .12)', color:'var(--nasab-gold)', border:'1px solid rgba(var(--nasab-gold-rgb), .2)', borderRadius:'999px', padding:'2px 8px', fontSize:'9px', fontWeight:'800', display:'block', marginBottom:'4px' }}>{svc.badge}</span>
                          <span style={{ fontSize:'12px', color:'#fff', fontWeight:'700' }}>{svc.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* QUOTE */}
              {dealStep==='quote' && selService && (
                <div>
                  <div style={{ display:'flex', gap:'12px', alignItems:'center', background:'rgba(var(--nasab-gold-rgb), .06)', borderRadius:'12px', padding:'12px 14px', marginBottom:'20px' }}>
                    <div style={{ width:'40px', height:'40px', borderRadius:'50%', background:'linear-gradient(135deg,rgba(var(--nasab-gold-rgb), .3),rgba(var(--nasab-gold-rgb), .1))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'18px', fontWeight:'800', color:'var(--nasab-gold)' }}>{selService.avatar}</div>
                    <div>
                      <div style={{ fontSize:'13px', fontWeight:'700', color:'#fff' }}>{selService.name}</div>
                      <div style={{ fontSize:'11px', color:'var(--nasab-pearl)' }}>{selService.role}</div>
                    </div>
                  </div>
                  <h3 style={{ color:'#fff', fontSize:'16px', fontFamily:'var(--font-display)', marginBottom:'16px' }}>📝 طلب عرض سعر</h3>
                  <div style={{ display:'flex', flexDirection:'column', gap:'10px', marginBottom:'16px' }}>
                    <div>
                      <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>وصف المشروع</label>
                      <textarea value={quoteDesc} onChange={e=>setQuoteDesc(e.target.value)} className="nasab-input" rows={4} style={{ width:'100%', resize:'none' }} placeholder="اشرح ما تحتاجه بالتفصيل..." />
                    </div>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
                      <div>
                        <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>الميزانية التقريبية</label>
                        <select className="nasab-input" style={{ width:'100%' }}>
                          <option>أقل من 5,000 ر.س</option><option>5,000 — 20,000 ر.س</option><option>أكثر من 20,000 ر.س</option>
                        </select>
                      </div>
                      <div>
                        <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>المدة المتوقعة</label>
                        <select className="nasab-input" style={{ width:'100%' }}>
                          <option>أقل من أسبوع</option><option>أسبوع — شهر</option><option>أكثر من شهر</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <button onClick={()=>setDealStep('pay')} disabled={!quoteDesc} className="btn-primary" style={{ width:'100%', padding:'12px' }}>📨 إرسال طلب العرض</button>
                </div>
              )}

              {/* PAY */}
              {dealStep==='pay' && selService && (
                <div>
                  <h3 style={{ color:'#fff', fontSize:'16px', fontFamily:'var(--font-display)', marginBottom:'16px' }}>💳 دفع عبر المحفظة العائلية</h3>
                  <div style={{ background:'rgba(34,197,94,.06)', borderRadius:'14px', padding:'16px', border:'1px solid rgba(34,197,94,.15)', marginBottom:'16px' }}>
                    <div style={{ fontSize:'12px', fontWeight:'700', color:'#22c55e', marginBottom:'8px' }}>✅ قبل {selService.name} عرضك!</div>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px' }}>
                      <span style={{ fontSize:'13px', color:'var(--nasab-pearl)' }}>قيمة الخدمة:</span>
                      <span style={{ fontSize:'14px', fontWeight:'800', color:'#fff' }}>12,500 ر.س</span>
                    </div>
                    <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px' }}>
                      <span style={{ fontSize:'13px', color:'var(--nasab-pearl)' }}>خصم العائلة:</span>
                      <span style={{ fontSize:'14px', fontWeight:'800', color:'#22c55e' }}>- 1,250 ر.س</span>
                    </div>
                    <div style={{ borderTop:'1px solid rgba(34,197,94,.15)', paddingTop:'8px', display:'flex', justifyContent:'space-between' }}>
                      <span style={{ fontSize:'13px', fontWeight:'700', color:'#fff' }}>الإجمالي:</span>
                      <span style={{ fontSize:'16px', fontWeight:'900', color:'var(--nasab-gold)' }}>11,250 ر.س</span>
                    </div>
                  </div>
                  <div style={{ background:'rgba(var(--nasab-gold-rgb), .06)', borderRadius:'12px', padding:'14px', marginBottom:'16px', border:'1px solid rgba(var(--nasab-gold-rgb), .15)' }}>
                    <div style={{ display:'flex', justifyContent:'space-between' }}>
                      <span style={{ fontSize:'13px', color:'var(--nasab-pearl)' }}>رصيد المحفظة:</span>
                      <span style={{ fontSize:'14px', fontWeight:'800', color:'#22c55e' }}>680,000 ر.س</span>
                    </div>
                  </div>
                  <button onClick={()=>setDealStep('review')} className="btn-primary" style={{ width:'100%', padding:'12px' }}>💳 أكمل الدفع من المحفظة العائلية</button>
                </div>
              )}

              {/* REVIEW */}
              {dealStep==='review' && selService && (
                <div>
                  <h3 style={{ color:'#fff', fontSize:'16px', fontFamily:'var(--font-display)', marginBottom:'6px' }}>⭐ قيّم تجربتك</h3>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'20px' }}>مع {selService.name} · تقييماتك تساعد العائلة في الاختيار</p>
                  {/* Stars */}
                  <div style={{ display:'flex', gap:'10px', justifyContent:'center', marginBottom:'20px' }}>
                    {[1,2,3,4,5].map(star=>(
                      <button key={star} onClick={()=>setRating(star)} style={{ fontSize:'32px', background:'none', border:'none', cursor:'pointer', opacity: star<=rating?1:.3, transition:'all .2s', transform: star<=rating?'scale(1.15)':'scale(1)' }}>⭐</button>
                    ))}
                  </div>
                  <div style={{ marginBottom:'16px' }}>
                    <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>تعليقك</label>
                    <textarea value={reviewText} onChange={e=>setReviewText(e.target.value)} className="nasab-input" rows={3} style={{ width:'100%', resize:'none' }} placeholder="شارك تجربتك مع أفراد العائلة..." />
                  </div>
                  <button onClick={()=>setDealStep('done')} disabled={rating===0} className="btn-primary" style={{ width:'100%', padding:'12px' }}>⭐ نشر التقييم</button>
                </div>
              )}

              {/* DONE */}
              {dealStep==='done' && (
                <div style={{ textAlign:'center', padding:'10px 0' }}>
                  <div style={{ fontSize:'60px', marginBottom:'14px' }}>🤝</div>
                  <h2 style={{ color:'var(--nasab-gold)', fontFamily:'var(--font-display)', fontSize:'22px', fontWeight:'900', marginBottom:'8px' }}>صفقة ناجحة!</h2>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'20px', lineHeight:1.7 }}>تم إتمام الصفقة بنجاح وتقييمها. شكراً لدعمك لأعمال العائلة!</p>
                  <div style={{ display:'flex', gap:'8px', justifyContent:'center', flexWrap:'wrap', marginBottom:'22px' }}>
                    {['💳 دفع مؤكد','⭐ تقييم منشور','🤝 علاقة مثلّثة'].map(t=>(
                      <span key={t} style={{ background:'rgba(var(--nasab-gold-rgb), .12)', color:'var(--nasab-gold)', border:'1px solid rgba(var(--nasab-gold-rgb), .2)', borderRadius:'999px', padding:'4px 12px', fontSize:'12px', fontWeight:'700' }}>{t}</span>
                    ))}
                  </div>
                  <button onClick={()=>{ setDealStep('browse'); setSelService(null); setQuoteDesc(''); setRating(0); setReviewText(''); }} className="btn-primary" style={{ padding:'12px 28px' }}>استعرض خدمات أخرى</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
