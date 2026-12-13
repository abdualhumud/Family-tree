'use client';

import { useState, useEffect } from 'react';
import { QuickDialog, useToast } from '@/components/ui/QuickDialog';

/* ─────────────────────────────────────────────────────────────────────────────
   FAMILY HARAJ — Private Family Auction Platform
   Categories: Assets · Collectibles · Charity Auctions
   + Success Flow: Bid → Confirm → Contract → Payment → Logistics → Done
───────────────────────────────────────────────────────────────────────────── */

function useCountdown(endTime: number) {
  const [rem, setRem] = useState(() => endTime - Date.now());
  useEffect(() => { const t = setInterval(() => setRem(endTime - Date.now()), 1000); return () => clearInterval(t); }, [endTime]);
  const s = Math.max(0, Math.floor(rem / 1000));
  const m = Math.floor(s / 60);
  const h = Math.floor(m / 60);
  const d = Math.floor(h / 24);
  return { d, h: h % 24, m: m % 60, s: s % 60 };
}

const NOW = Date.now();

const AUCTIONS = [
  {
    id: 1, category: 'assets',      emoji: '🏛️', tag: '🏠 عقار',
    title: 'فيلا عائلية في حي النخيل — الرياض',
    description: 'فيلا دوبلكس 800 متر مربع، 7 غرف، مسبح خاص. الجيل الثالث يعرضها حصرياً لأبناء العائلة قبل الطرح العام.',
    startingBid: 3200000, currentBid: 4150000, minIncrement: 50000,
    endTime: NOW + 3*24*60*60*1000 + 7*60*60*1000,
    bids: [{ b:'خ.إ', a:4150000, t:'منذ 12 د' },{ b:'م.ع', a:4100000, t:'منذ 45 د' },{ b:'أ.ف', a:3800000, t:'منذ 2 س' }],
    seller:'محمد بن عبدالرحمن', sellerAvatar:'م', verified:true, hot:true, catColor:'#60a5fa',
  },
  {
    id: 2, category: 'assets',      emoji: '🚗', tag: '🚗 مركبات',
    title: 'مرسيدس S580 موديل 2023 — 22,000 كم',
    description: 'لون أسود، جميع الإضافات، محفوظة داخل العائلة. الأوراق سليمة وجاهزة للنقل.',
    startingBid: 380000, currentBid: 420000, minIncrement: 5000,
    endTime: NOW + 1*24*60*60*1000 + 4*60*60*1000,
    bids: [{ b:'ع.ف', a:420000, t:'منذ 3 د' },{ b:'ن.خ', a:410000, t:'منذ 1 س' }],
    seller:'فيصل بن راشد', sellerAvatar:'ف', verified:true, hot:true, catColor:'#60a5fa',
  },
  {
    id: 3, category: 'collectibles', emoji: '🗡️', tag: '🏺 تراث',
    title: 'خنجر جد الأسرة — عثماني أصيل 1820م',
    description: 'فضة مطلية بالذهب، موروث عن الجد الأكبر، حالة ممتازة، مع شهادة أثرية معتمدة.',
    startingBid: 45000, currentBid: 87000, minIncrement: 2000,
    endTime: NOW + 5*24*60*60*1000,
    bids: [{ b:'ع.م', a:87000, t:'منذ 20 د' },{ b:'ح.س', a:80000, t:'منذ 2 س' },{ b:'م.خ', a:65000, t:'أمس' }],
    seller:'نورة بنت إبراهيم', sellerAvatar:'ن', verified:true, hot:false, catColor:'#a78bfa',
  },
  {
    id: 4, category: 'collectibles', emoji: '📜', tag: '📚 مخطوطات',
    title: 'مخطوطة قرآنية بخط الجد الأكبر — 1350هـ',
    description: 'نسخة القرآن الكريم كتبها الجد بيده بخط النسخ البديع، مزخرفة بالذهب والأزرق، محفوظة في علبة عاجية.',
    startingBid: 120000, currentBid: 195000, minIncrement: 5000,
    endTime: NOW + 8*24*60*60*1000,
    bids: [{ b:'س.ع', a:195000, t:'منذ 1 س' },{ b:'خ.م', a:185000, t:'منذ 3 س' }],
    seller:'عبدالله بن ناصر', sellerAvatar:'ع', verified:true, hot:true, catColor:'#a78bfa',
  },
  {
    id: 5, category: 'charity',      emoji: '🕌', tag: '🤲 خيري',
    title: 'مزاد خيري: رحلة عمرة للأسر المحتاجة',
    description: '100% من المزايدة تذهب لصندوق المبرّة لتمويل رحلة عمرة لـ 30 عضواً من العائلة.',
    startingBid: 50000, currentBid: 73000, minIncrement: 1000,
    endTime: NOW + 2*24*60*60*1000,
    bids: [{ b:'ل.س', a:73000, t:'منذ 30 د' },{ b:'م.ه', a:68000, t:'منذ 2 س' },{ b:'ع.ر', a:60000, t:'منذ 4 س' }],
    seller:'لجنة المبرّة', sellerAvatar:'ل', verified:true, hot:true, catColor:'#22c55e',
  },
  {
    id: 6, category: 'charity',      emoji: '🎨', tag: '🎨 إبداع',
    title: 'مزاد: تصميم شعار العائلة الجديد',
    description: 'المصممة سارة بنت حمد تتبرع بوقتها. المبلغ يذهب 100% لبرنامج المنح الدراسية.',
    startingBid: 5000, currentBid: 12500, minIncrement: 500,
    endTime: NOW + 10*24*60*60*1000,
    bids: [{ b:'ف.أ', a:12500, t:'منذ 45 د' },{ b:'ن.م', a:11000, t:'منذ 3 س' }],
    seller:'سارة بنت حمد', sellerAvatar:'س', verified:true, hot:false, catColor:'#22c55e',
  },
];

type Auction = typeof AUCTIONS[0];
type FlowStep = 'bid'|'confirm'|'contract'|'payment'|'logistics'|'done';

const CAT_TABS = [
  { id:'all',          label:'كل المزادات', icon:'🏷️', count: AUCTIONS.length },
  { id:'assets',       label:'الأصول',      icon:'🏛️', count: AUCTIONS.filter(a=>a.category==='assets').length },
  { id:'collectibles', label:'التراثيات',   icon:'🗡️', count: AUCTIONS.filter(a=>a.category==='collectibles').length },
  { id:'charity',      label:'الخيري',      icon:'🤲', count: AUCTIONS.filter(a=>a.category==='charity').length },
] as const;

const FLOW_STEPS: { id:FlowStep; label:string; icon:string }[] = [
  { id:'bid',       label:'المزايدة',   icon:'🔨' },
  { id:'confirm',   label:'التأكيد',    icon:'✅' },
  { id:'contract',  label:'العقد',      icon:'📋' },
  { id:'payment',   label:'الدفع',      icon:'💳' },
  { id:'logistics', label:'التسليم',   icon:'🚚' },
  { id:'done',      label:'مكتمل',      icon:'🎉' },
];

function Countdown({ endTime, urgent }: { endTime:number; urgent?:boolean }) {
  const t = useCountdown(endTime);
  const c = urgent ? '#ef4444' : '#C9A84C';
  return (
    <div style={{ display:'flex', gap:'3px', alignItems:'center' }}>
      {t.d>0 && <><span style={{ fontSize:'13px', fontWeight:'800', color:c, fontFamily:'monospace' }}>{t.d}د</span><span style={{ color:'var(--nasab-muted)',fontSize:'11px' }}>:</span></>}
      <span style={{ fontSize:'13px', fontWeight:'800', color:c, fontFamily:'monospace' }}>{String(t.h).padStart(2,'0')}</span>
      <span style={{ color:'var(--nasab-muted)',fontSize:'11px' }}>:</span>
      <span style={{ fontSize:'13px', fontWeight:'800', color:c, fontFamily:'monospace' }}>{String(t.m).padStart(2,'0')}</span>
      <span style={{ color:'var(--nasab-muted)',fontSize:'11px' }}>:</span>
      <span style={{ fontSize:'13px', fontWeight:'800', color:c, fontFamily:'monospace' }}>{String(t.s).padStart(2,'0')}</span>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════ */
export default function FamilyHaraj() {
  const [auctionOpen, setAuctionOpen] = useState(false);
  const { toast, toastNode } = useToast();
  const [activeCat,   setActiveCat]   = useState<'all'|'assets'|'collectibles'|'charity'>('all');
  const [showFlow,    setShowFlow]    = useState(false);
  const [selAuction,  setSelAuction]  = useState<Auction | null>(null);
  const [flowStep,    setFlowStep]    = useState<FlowStep>('bid');
  const [bidAmount,   setBidAmount]   = useState('');
  const [expanded,    setExpanded]    = useState<number | null>(null);

  const filtered = AUCTIONS.filter(a => activeCat==='all' || a.category===activeCat);
  const isUrgent = (endTime:number) => (endTime - NOW) < 24*60*60*1000;
  const stepIdx  = FLOW_STEPS.findIndex(s => s.id===flowStep);

  const openFlow = (a: Auction) => { setSelAuction(a); setFlowStep('bid'); setBidAmount(''); setShowFlow(true); };

  return (
    <div style={{ minHeight:'100vh', background:'var(--nasab-night)', fontFamily:'var(--font-body)' }}>

      {/* ── Header ── */}
      <div style={{ padding:'24px 28px 0' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'16px', marginBottom:'20px' }}>
          <div style={{ width:'52px', height:'52px', borderRadius:'14px', background:'linear-gradient(135deg,var(--nasab-gold-deep),var(--nasab-gold))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'26px', boxShadow:'0 0 20px rgba(var(--nasab-gold-rgb), .3)', flexShrink:0 }}>🔨</div>
          <div>
            <h1 style={{ fontSize:'22px', fontWeight:'900', color:'var(--nasab-gold)', fontFamily:'var(--font-display)', margin:0 }}>الحراج العائلي</h1>
            <p style={{ fontSize:'12px', color:'var(--nasab-pearl)', margin:0 }}>مزادات حصرية لأبناء العائلة · Family Haraj</p>
          </div>
          <div style={{ marginRight:'auto', display:'flex', gap:'20px' }}>
            {[{v:String(AUCTIONS.length),l:'مزاد نشط',c:'#22c55e'},{v:'47',l:'إجمالي المزايدات',c:'var(--nasab-gold)'},{v:'5.9م',l:'قيمة المزادات ر.س',c:'#60a5fa'}].map(s=>(
              <div key={s.l} style={{ textAlign:'center' }}>
                <div style={{ fontSize:'18px', fontWeight:'800', color:s.c, fontFamily:'var(--font-display)' }}>{s.v}</div>
                <div style={{ fontSize:'10px', color:'var(--nasab-pearl)' }}>{s.l}</div>
              </div>
            ))}
          </div>
          <button className="btn-primary" style={{ padding:'10px 18px', fontSize:'12px', whiteSpace:'nowrap' }} onClick={() => setAuctionOpen(true)}>+ أضف مزاداً</button>
          {toastNode}
          <QuickDialog open={auctionOpen} title="إضافة مزاد جديد" description="تُراجع إدارة الحراج المزاد قبل إطلاقه للعائلة."
            fields={[
              { key: 'title', label: 'اسم القطعة', required: true },
              { key: 'price', label: 'سعر الافتتاح (ر.س)', type: 'number', required: true },
              { key: 'days', label: 'مدة المزاد', type: 'select', options: ['يوم واحد', '3 أيام', '7 أيام'], defaultValue: '3 أيام' },
              { key: 'desc', label: 'الوصف', type: 'textarea' },
            ]}
            submitLabel="إرسال للاعتماد" onClose={() => setAuctionOpen(false)}
            onSubmit={() => { setAuctionOpen(false); toast('تم إرسال المزاد للاعتماد'); }} />
        </div>

        {/* Category Tabs */}
        <div style={{ display:'flex', gap:'8px', borderBottom:'1px solid rgba(var(--nasab-gold-rgb), .1)', paddingBottom:'0' }}>
          {CAT_TABS.map(tab=>(
            <button key={tab.id} onClick={()=>setActiveCat(tab.id)} style={{ padding:'10px 18px', background:'none', borderTop:'none', borderLeft:'none', borderRight:'none', cursor:'pointer', borderBottom: activeCat===tab.id?'2px solid var(--nasab-gold)':'2px solid transparent', color: activeCat===tab.id?'var(--nasab-gold)':'var(--nasab-pearl)', fontSize:'13px', fontWeight:'700', fontFamily:'var(--font-display)', display:'flex', gap:'6px', alignItems:'center', whiteSpace:'nowrap', transition:'all .2s' }}>
              {tab.icon} {tab.label}
              <span style={{ background: activeCat===tab.id?'rgba(var(--nasab-gold-rgb), .2)':'rgba(255,255,255,.05)', color: activeCat===tab.id?'var(--nasab-gold)':'var(--nasab-muted)', borderRadius:'999px', padding:'1px 7px', fontSize:'10px' }}>{tab.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Auctions Grid ── */}
      <div style={{ padding:'24px 28px', display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))', gap:'20px' }}>
        {filtered.map(auction => {
          const urgent = isUrgent(auction.endTime);
          return (
            <div key={auction.id} style={{ background:'var(--nasab-glass)', borderRadius:'20px', border:`1px solid ${urgent?'rgba(239,68,68,.3)':'rgba(var(--nasab-gold-rgb), .12)'}`, overflow:'hidden', boxShadow: auction.hot?`0 4px 24px ${auction.catColor}18`:'none' }}>
              {/* Banner */}
              <div style={{ height:'90px', background:`linear-gradient(135deg,${auction.catColor}18,rgba(0,0,0,.4))`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'44px', position:'relative' }}>
                {auction.emoji}
                <div style={{ position:'absolute', top:'8px', right:'10px', display:'flex', gap:'5px' }}>
                  {auction.hot && <span style={{ background:'rgba(239,68,68,.85)', color:'#fff', padding:'2px 8px', borderRadius:'999px', fontSize:'9px', fontWeight:'800' }}>🔥 ساخن</span>}
                  <span style={{ background:`${auction.catColor}cc`, color:'#000', padding:'2px 8px', borderRadius:'999px', fontSize:'9px', fontWeight:'800' }}>{auction.tag}</span>
                </div>
                {urgent && <div style={{ position:'absolute', bottom:'8px', left:'10px' }}><span style={{ background:'rgba(239,68,68,.9)', color:'#fff', padding:'2px 8px', borderRadius:'999px', fontSize:'9px', fontWeight:'800' }}>⚡ ينتهي قريباً</span></div>}
              </div>

              {/* Body */}
              <div style={{ padding:'16px' }}>
                <h3 style={{ fontSize:'14px', fontWeight:'800', color:'#fff', fontFamily:'var(--font-display)', margin:'0 0 4px', lineHeight:1.3 }}>{auction.title}</h3>
                <div style={{ fontSize:'11px', color:'var(--nasab-pearl)', marginBottom:'12px' }}>البائع: {auction.seller}{auction.verified&&<span style={{ color:'#60a5fa', marginRight:'4px' }}>✓</span>}</div>

                {/* Bid + Timer */}
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'12px' }}>
                  <div>
                    <div style={{ fontSize:'10px', color:'var(--nasab-muted)', marginBottom:'2px' }}>أعلى عرض</div>
                    <div style={{ fontSize:'20px', fontWeight:'900', color:'var(--nasab-gold)', fontFamily:'var(--font-display)' }}>{auction.currentBid.toLocaleString('en-US')}</div>
                    <div style={{ fontSize:'10px', color:'var(--nasab-muted)' }}>ريال سعودي</div>
                  </div>
                  <div style={{ textAlign:'center' }}>
                    <div style={{ fontSize:'10px', color:'var(--nasab-muted)', marginBottom:'3px' }}>{urgent?'⚡ ينتهي خلال':'⏱ الوقت المتبقي'}</div>
                    <Countdown endTime={auction.endTime} urgent={urgent} />
                    <div style={{ fontSize:'10px', color:'var(--nasab-muted)', marginTop:'2px' }}>{auction.bids.length} مزايدة</div>
                  </div>
                </div>

                {/* Bid History */}
                {expanded===auction.id && (
                  <div style={{ marginBottom:'12px', background:'rgba(255,255,255,.03)', borderRadius:'10px', overflow:'hidden' }}>
                    {auction.bids.slice(0,3).map((bid,i)=>(
                      <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'7px 12px', borderBottom:i<2?'1px solid rgba(255,255,255,.04)':'none' }}>
                        <div style={{ display:'flex', gap:'8px', alignItems:'center' }}>
                          <div style={{ width:'22px', height:'22px', borderRadius:'50%', background:i===0?'rgba(var(--nasab-gold-rgb), .2)':'rgba(255,255,255,.06)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'9px', fontWeight:'800', color:i===0?'var(--nasab-gold)':'var(--nasab-pearl)' }}>{bid.b}</div>
                          <span style={{ fontSize:'11px', color:'var(--nasab-pearl)' }}>{i===0&&'👑 '}{bid.t}</span>
                        </div>
                        <span style={{ fontSize:'12px', fontWeight:'700', color:i===0?'var(--nasab-gold)':'var(--nasab-pearl)' }}>{bid.a.toLocaleString('en-US')} ر.س</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div style={{ display:'flex', gap:'8px' }}>
                  <button onClick={()=>openFlow(auction)} className="btn-primary" style={{ flex:1, padding:'10px', fontSize:'13px' }}>🔨 زايد الآن</button>
                  <button onClick={()=>setExpanded(expanded===auction.id?null:auction.id)} className="btn-ghost" style={{ padding:'10px 12px', fontSize:'12px' }}>{expanded===auction.id?'▲':'📊'}</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ════════════════════════════════════════════════════════════════════ */}
      {/* SUCCESS FLOW MODAL                                                  */}
      {/* ════════════════════════════════════════════════════════════════════ */}
      {showFlow && selAuction && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.85)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:999, padding:'20px' }}>
          <div style={{ background:'#0D0B09', borderRadius:'24px', width:'560px', maxWidth:'100%', border:'1px solid rgba(var(--nasab-gold-rgb), .25)', boxShadow:'0 0 80px rgba(0,0,0,.9)', overflow:'hidden' }}>

            {/* Progress Bar */}
            <div style={{ background:'linear-gradient(135deg,rgba(var(--nasab-gold-rgb), .1),transparent)', padding:'20px 24px', borderBottom:'1px solid rgba(var(--nasab-gold-rgb), .1)' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px' }}>
                <h2 style={{ color:'var(--nasab-gold)', fontFamily:'var(--font-display)', fontSize:'17px', fontWeight:'800', margin:0 }}>رحلة نجاح المزاد 🏆</h2>
                <button onClick={()=>setShowFlow(false)} style={{ background:'rgba(255,255,255,.06)', border:'none', borderRadius:'8px', width:'30px', height:'30px', cursor:'pointer', color:'#fff', fontSize:'16px' }}>×</button>
              </div>
              <div style={{ display:'flex', alignItems:'center' }}>
                {FLOW_STEPS.map((step,i)=>(
                  <div key={step.id} style={{ flex:1, display:'flex', alignItems:'center' }}>
                    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'4px', flex:'none' }}>
                      <div style={{ width:'32px', height:'32px', borderRadius:'50%', background:i<stepIdx?'#22c55e':i===stepIdx?'var(--nasab-gold)':'rgba(255,255,255,.08)', border:i===stepIdx?'2px solid rgba(var(--nasab-gold-rgb), .5)':'none', display:'flex', alignItems:'center', justifyContent:'center', fontSize:i<stepIdx?'14px':'16px', boxShadow:i===stepIdx?'0 0 14px rgba(var(--nasab-gold-rgb), .4)':'none', transition:'all .3s' }}>{i<stepIdx?'✓':step.icon}</div>
                      <span style={{ fontSize:'9px', color:i===stepIdx?'var(--nasab-gold)':'var(--nasab-muted)', textAlign:'center', whiteSpace:'nowrap' }}>{step.label}</span>
                    </div>
                    {i<FLOW_STEPS.length-1 && <div style={{ flex:1, height:'2px', margin:'0 2px 12px', background:i<stepIdx?'#22c55e':'rgba(255,255,255,.08)', transition:'background .4s' }}/>}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Content */}
            <div style={{ padding:'24px' }}>
              {/* Auction Summary strip */}
              <div style={{ display:'flex', gap:'12px', alignItems:'center', background:'rgba(var(--nasab-gold-rgb), .06)', borderRadius:'12px', padding:'12px 14px', marginBottom:'20px' }}>
                <span style={{ fontSize:'28px' }}>{selAuction.emoji}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:'13px', fontWeight:'700', color:'#fff' }}>{selAuction.title}</div>
                  <div style={{ fontSize:'11px', color:'var(--nasab-pearl)' }}>أعلى عرض حالي: {selAuction.currentBid.toLocaleString('en-US')} ر.س</div>
                </div>
              </div>

              {/* BID */}
              {flowStep==='bid' && (
                <div>
                  <h3 style={{ color:'#fff', fontSize:'16px', marginBottom:'16px', fontFamily:'var(--font-display)' }}>قدّم مزايدتك</h3>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px', marginBottom:'14px' }}>
                    {[1,3,5,10].map(mult => {
                      const amt = selAuction.currentBid + selAuction.minIncrement*mult;
                      return (
                        <button key={mult} onClick={()=>setBidAmount(String(amt))} style={{ padding:'10px', borderRadius:'10px', border:`1px solid ${bidAmount===String(amt)?'var(--nasab-gold)':'rgba(255,255,255,.08)'}`, background:bidAmount===String(amt)?'rgba(var(--nasab-gold-rgb), .15)':'rgba(255,255,255,.04)', color:bidAmount===String(amt)?'var(--nasab-gold)':'var(--nasab-pearl)', fontSize:'13px', fontWeight:'700', cursor:'pointer', fontFamily:'var(--font-body)' }}>
                          {amt.toLocaleString('en-US')} ر.س
                        </button>
                      );
                    })}
                  </div>
                  <div style={{ display:'flex', gap:'10px', marginBottom:'14px' }}>
                    <input value={bidAmount} onChange={e=>setBidAmount(e.target.value)} placeholder="أو أدخل مبلغاً مخصصاً" className="nasab-input" style={{ flex:1 }} />
                    <span style={{ color:'var(--nasab-pearl)', alignSelf:'center', fontSize:'13px', whiteSpace:'nowrap' }}>ر.س</span>
                  </div>
                  <button onClick={()=>setFlowStep('confirm')} disabled={!bidAmount||Number(bidAmount)<=selAuction.currentBid} className="btn-primary" style={{ width:'100%', padding:'13px' }}>
                    🔨 تأكيد المزايدة بـ {bidAmount?Number(bidAmount).toLocaleString('en-US'):'—'} ر.س
                  </button>
                </div>
              )}

              {/* CONFIRM */}
              {flowStep==='confirm' && (
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontSize:'48px', marginBottom:'12px' }}>✅</div>
                  <h3 style={{ color:'#fff', fontSize:'17px', fontFamily:'var(--font-display)', marginBottom:'8px' }}>تم استلام مزايدتك!</h3>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'20px', lineHeight:1.6 }}>مزايدتك بـ {Number(bidAmount).toLocaleString('en-US')} ر.س قيد مراجعة البائع {selAuction.seller}</p>
                  <div style={{ background:'rgba(34,197,94,.06)', borderRadius:'12px', padding:'14px', border:'1px solid rgba(34,197,94,.15)', marginBottom:'20px', textAlign:'right' }}>
                    {['سيتلقى البائع إشعاراً فورياً','مهلة الرد: 24 ساعة','إذا قبل، تنتقل لمرحلة التعاقد'].map(t=>(
                      <div key={t} style={{ display:'flex', gap:'8px', alignItems:'center', marginBottom:'4px' }}>
                        <span style={{ color:'#22c55e', fontSize:'11px' }}>✓</span>
                        <span style={{ fontSize:'12px', color:'var(--nasab-pearl)' }}>{t}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={()=>setFlowStep('contract')} className="btn-primary" style={{ width:'100%', padding:'12px' }}>← تابع رحلة النجاح</button>
                </div>
              )}

              {/* CONTRACT */}
              {flowStep==='contract' && (
                <div>
                  <h3 style={{ color:'#fff', fontSize:'16px', fontFamily:'var(--font-display)', marginBottom:'16px' }}>📋 العقد الإلكتروني</h3>
                  <div style={{ background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.08)', borderRadius:'12px', padding:'16px', marginBottom:'14px', fontFamily:'monospace', fontSize:'12px', color:'var(--nasab-pearl)', lineHeight:1.8 }}>
                    <div style={{ color:'var(--nasab-gold)', fontWeight:'700', marginBottom:'8px', fontFamily:'var(--font-display)' }}>عقد بيع — منصة الحراج العائلي</div>
                    البائع: {selAuction.seller} · المشتري: عضو العائلة أ.م<br/>
                    المبيع: {selAuction.title}<br/>
                    المبلغ: {Number(bidAmount||selAuction.currentBid).toLocaleString('en-US')} ر.س<br/>
                    التاريخ: {new Date().toLocaleDateString('ar-SA-u-ca-gregory-nu-latn')}<br/>
                    <span style={{ color:'rgba(255,255,255,.25)' }}>تخضع هذه الصفقة للوائح المنصة الداخلية...</span>
                  </div>
                  <button onClick={()=>setFlowStep('payment')} className="btn-primary" style={{ width:'100%', padding:'12px' }}>✍️ وقّع بالبصمة الرقمية</button>
                </div>
              )}

              {/* PAYMENT */}
              {flowStep==='payment' && (
                <div>
                  <h3 style={{ color:'#fff', fontSize:'16px', fontFamily:'var(--font-display)', marginBottom:'16px' }}>💳 الدفع عبر محفظة العائلة</h3>
                  <div style={{ background:'rgba(var(--nasab-gold-rgb), .06)', borderRadius:'14px', padding:'16px', marginBottom:'14px', border:'1px solid rgba(var(--nasab-gold-rgb), .15)' }}>
                    {[{l:'رصيد محفظتك',v:'680,000 ر.س',c:'#22c55e'},{l:'مبلغ الصفقة',v:`${Number(bidAmount||selAuction.currentBid).toLocaleString('en-US')} ر.س`,c:'#fff'},{l:'الرصيد بعدها',v:`${(680000-Number(bidAmount||selAuction.currentBid)).toLocaleString('en-US')} ر.س`,c:'var(--nasab-gold)'}].map((r,i)=>(
                      <div key={r.l} style={{ display:'flex', justifyContent:'space-between', paddingBottom: i<2?'10px':'0', borderBottom:i<2?'1px solid rgba(255,255,255,.06)':'none', marginBottom:i<2?'10px':'0' }}>
                        <span style={{ fontSize:'13px', color:'var(--nasab-pearl)' }}>{r.l}:</span>
                        <span style={{ fontSize:'14px', fontWeight:'800', color:r.c }}>{r.v}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display:'flex', gap:'8px', marginBottom:'12px' }}>
                    {[{l:'محفظة نسب',i:'💰',d:'رصيدك الحالي',active:true},{l:'تحويل بنكي',i:'🏦',d:'1-2 يوم عمل',active:false}].map(m=>(
                      <button key={m.l} style={{ flex:1, padding:'10px', borderRadius:'10px', border:`1px solid ${m.active?'var(--nasab-gold)':'rgba(255,255,255,.08)'}`, background:m.active?'rgba(var(--nasab-gold-rgb), .12)':'rgba(255,255,255,.04)', cursor:'pointer', fontFamily:'var(--font-body)' }}>
                        <div style={{ fontSize:'18px', marginBottom:'4px' }}>{m.i}</div>
                        <div style={{ fontSize:'12px', fontWeight:'700', color:m.active?'var(--nasab-gold)':'var(--nasab-pearl)' }}>{m.l}</div>
                        <div style={{ fontSize:'10px', color:'var(--nasab-muted)' }}>{m.d}</div>
                      </button>
                    ))}
                  </div>
                  <button onClick={()=>setFlowStep('logistics')} className="btn-primary" style={{ width:'100%', padding:'12px' }}>💳 أتمّ الدفع الآن</button>
                </div>
              )}

              {/* LOGISTICS */}
              {flowStep==='logistics' && (
                <div>
                  <h3 style={{ color:'#fff', fontSize:'16px', fontFamily:'var(--font-display)', marginBottom:'16px' }}>🚚 جدولة الاستلام والتوصيل</h3>
                  <div style={{ display:'flex', flexDirection:'column', gap:'10px', marginBottom:'16px' }}>
                    <div>
                      <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>تاريخ الاستلام المقترح</label>
                      <input type="date" className="nasab-input" style={{ width:'100%' }} defaultValue="2026-03-10" />
                    </div>
                    <div>
                      <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>طريقة الاستلام</label>
                      <select className="nasab-input" style={{ width:'100%' }}>
                        <option>استلام شخصي</option><option>توصيل للمنزل</option><option>شركة شحن معتمدة</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize:'11px', color:'var(--nasab-muted)', display:'block', marginBottom:'6px' }}>ملاحظات</label>
                      <textarea className="nasab-input" rows={2} style={{ width:'100%', resize:'none' }} placeholder="أي ملاحظات للبائع..." />
                    </div>
                  </div>
                  <button onClick={()=>setFlowStep('done')} className="btn-primary" style={{ width:'100%', padding:'12px' }}>🚚 تأكيد الجدول</button>
                </div>
              )}

              {/* DONE */}
              {flowStep==='done' && (
                <div style={{ textAlign:'center', padding:'10px 0' }}>
                  <div style={{ fontSize:'60px', marginBottom:'16px' }}>🎉</div>
                  <h2 style={{ color:'var(--nasab-gold)', fontFamily:'var(--font-display)', fontSize:'22px', fontWeight:'900', marginBottom:'8px' }}>تهانينا! اكتملت الصفقة</h2>
                  <p style={{ color:'var(--nasab-pearl)', fontSize:'13px', marginBottom:'20px', lineHeight:1.7 }}>تم إتمام جميع مراحل الصفقة بنجاح. ستتلقى إشعاراً عند تأكيد موعد التسليم.</p>
                  <div style={{ display:'flex', gap:'8px', justifyContent:'center', flexWrap:'wrap', marginBottom:'20px' }}>
                    {['📋 عقد موقّع','💳 دفع مؤكد','🚚 مجدوَل'].map(t=>(
                      <span key={t} style={{ background:'rgba(34,197,94,.12)', color:'#22c55e', border:'1px solid rgba(34,197,94,.2)', borderRadius:'999px', padding:'4px 12px', fontSize:'12px', fontWeight:'700' }}>{t}</span>
                    ))}
                  </div>
                  <button onClick={()=>{ setShowFlow(false); setBidAmount(''); }} className="btn-primary" style={{ padding:'12px 32px' }}>العودة للحراج</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
