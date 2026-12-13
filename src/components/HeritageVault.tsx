'use client';

import { useState, useRef } from 'react';
import { useToast } from '@/components/ui/QuickDialog';

/* ── Existing heritage data ─────────────────────────────────────────────── */
const artifacts = [
  { id: 'h1', title: 'قصيدة الجد إبراهيم', type: 'document', year: '1920', desc: 'قصيدة بخط اليد تمجّد الوطن والقبيلة', icon: '📜', color: '#3D2B1F', rarity: 'نادر جداً' },
  { id: 'h2', title: 'صورة العائلة الأولى', type: 'photo', year: '1935', desc: 'أقدم صورة موجودة للعائلة في الرياض', icon: '📷', color: '#2D1F3D', rarity: 'نادر' },
  { id: 'h3', title: 'تسجيل صوتي للجد عبدالله', type: 'audio', year: '1962', desc: 'تسجيل نادر يحكي فيه عن تاريخ العائلة', icon: '🎙️', color: '#1F3D2B', rarity: 'نادر جداً' },
  { id: 'h4', title: 'وثيقة تأسيس الصندوق', type: 'document', year: '1978', desc: 'الوثيقة الأصلية لتأسيس صندوق العائلة', icon: '📋', color: '#3D3B1F', rarity: 'تاريخي' },
  { id: 'h5', title: 'خريطة أراضي العائلة', type: 'map', year: '1955', desc: 'خريطة مرسومة يدوياً لأراضي الأجداد', icon: '🗺️', color: '#1F2D3D', rarity: 'نادر' },
  { id: 'h6', title: 'مخطوطة الأنساب', type: 'manuscript', year: '1900', desc: 'مخطوطة تعود لمطلع القرن تحتوي على شجرة العائلة', icon: '📖', color: '#2B1F3D', rarity: 'نادر جداً' },
];

const rarityColors: Record<string, string> = {
  'نادر جداً': '#C9A84C',
  'نادر': '#6ab0e8',
  'تاريخي': '#4CAF79',
};

const voices = [
  { name: 'الجد عبدالله إبراهيم', duration: '12:34', year: '1962', topic: 'قصة تأسيس العائلة في الرياض', quality: 'عالية', transcribed: true },
  { name: 'الجدة فاطمة أحمد', duration: '8:17', year: '1970', topic: 'ذكريات رمضان والعادات العائلية', quality: 'متوسطة', transcribed: false },
  { name: 'الحاج خالد عبدالله', duration: '24:05', year: '1985', topic: 'حكايات الأجداد وسير السلف', quality: 'عالية', transcribed: true },
];

/* ── Tag / Face Recognition data ────────────────────────────────────────── */
const taggedPhotos = [
  { id: 'p1', label: 'الجد مع العائلة — 1955', faces: ['إبراهيم العامين', 'نورة العامين', 'خالد (طفل)'], confidence: 96, linked: true },
  { id: 'p2', label: 'حفل الزواج الأول — 1963', faces: ['عبدالله أحمد', 'الجدة فاطمة'], confidence: 88, linked: true },
  { id: 'p3', label: 'صورة المدرسة — 1978', faces: ['محمد العامين', 'سعد العامين', 'شخص غير محدد'], confidence: 72, linked: false },
  { id: 'p4', label: 'عيد الأضحى — 1992', faces: ['منصور العامين', 'لطيفة العامين', 'الأطفال'], confidence: 91, linked: true },
];

/* ── Museum rooms ────────────────────────────────────────────────────────── */
const museumRooms = [
  { id: 'r1', title: 'قاعة المؤسسين', era: '1900 — 1940', items: 12, thumbnail: '🏛️', gradient: 'linear-gradient(135deg, #3D2B1F, var(--nasab-gold-deep))', desc: 'بدايات العائلة في نجد — الأجداد الأوائل والوثائق التأسيسية' },
  { id: 'r2', title: 'جناح الخمسينات', era: '1940 — 1960', items: 8, thumbnail: '🏠', gradient: 'linear-gradient(135deg, #1F2D3D, #2D5F8B)', desc: 'حقبة البناء — توثيق انتقال العائلة وتأسيس الأعمال الأولى' },
  { id: 'r3', title: 'عصر النهضة', era: '1960 — 1980', items: 21, thumbnail: '📈', gradient: 'linear-gradient(135deg, #1F3D2B, #4CAF79)44', desc: 'ازدهار الأعمال والتوسع في المملكة وخارجها' },
  { id: 'r4', title: 'غرفة الذاكرة الحية', era: '1980 — الآن', items: 47, thumbnail: '🌟', gradient: 'linear-gradient(135deg, #2B1F3D, rgba(var(--nasab-gold-rgb), 0.27))', desc: 'الذكريات الحديثة — الأفراح والمناسبات والإنجازات' },
];

/* ── Legacy / Digital Will data ─────────────────────────────────────────── */
const legacyMembers = [
  { name: 'الجد إبراهيم العامين', status: 'مستقر في رحمة الله', date: '2018', items: 34, heirs: ['محمد', 'خالد', 'سارة'], unlocked: true, vaultIcon: '🔓' },
  { name: 'الحاج عبدالله الأمين', status: 'مستقر في رحمة الله', date: '2021', items: 18, heirs: ['سعد', 'نورا'], unlocked: false, vaultIcon: '🔒' },
];

type VaultTab = 'capture' | 'vault' | 'restore' | 'tag' | 'museum' | 'legacy';

export default function HeritageVault() {
  const { toast, toastNode } = useToast();
  const [activeTab, setActiveTab] = useState<VaultTab>('vault');

  /* Capture state */
  const [recording, setRecording] = useState(false);
  const [recordSec, setRecordSec] = useState(0);
  const [captureStep, setCaptureStep] = useState<'idle' | 'scanning' | 'done'>('idle');
  const recTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  /* Restore state */
  const [restoreStep, setRestoreStep] = useState<'idle' | 'processing' | 'done'>('idle');
  const [restoreProgress, setRestoreProgress] = useState(0);

  /* Tag state */
  const [selectedPhoto, setSelectedPhoto] = useState<typeof taggedPhotos[0] | null>(null);

  /* Museum state */
  const [tourRoom, setTourRoom] = useState<typeof museumRooms[0] | null>(null);
  const [vrMode, setVrMode] = useState(false);

  /* Legacy state */
  const [pendingUnlock, setPendingUnlock] = useState<typeof legacyMembers[0] | null>(null);
  const [unlockStep, setUnlockStep] = useState<'verify' | 'otp' | 'done'>('verify');
  const [otp, setOtp] = useState('');

  /* Vault detail */
  const [selected, setSelected] = useState<typeof artifacts[0] | null>(null);

  /* ── Helpers ── */
  const startRecord = () => {
    setRecording(true);
    setRecordSec(0);
    recTimer.current = setInterval(() => setRecordSec(s => s + 1), 1000);
  };
  const stopRecord = () => {
    setRecording(false);
    if (recTimer.current) clearInterval(recTimer.current);
  };
  const fmtSec = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const startRestore = () => {
    setRestoreStep('processing');
    setRestoreProgress(0);
    const iv = setInterval(() => {
      setRestoreProgress(p => {
        if (p >= 100) { clearInterval(iv); setRestoreStep('done'); return 100; }
        return p + 4;
      });
    }, 120);
  };

  const tabs: { id: VaultTab; icon: string; label: string }[] = [
    { id: 'capture', icon: '📸', label: 'التقاط' },
    { id: 'vault',   icon: '🏛️', label: 'الخزانة' },
    { id: 'restore', icon: '✨', label: 'ترميم' },
    { id: 'tag',     icon: '🏷️', label: 'تعرّف' },
    { id: 'museum',  icon: '🖼️', label: 'المتحف' },
    { id: 'legacy',  icon: '📜', label: 'الإرث' },
  ];

  const gold = 'var(--nasab-gold)';
  const glassCard: React.CSSProperties = {
    background: 'rgba(28,25,22,0.85)',
    border: '1px solid rgba(var(--nasab-gold-rgb), 0.15)',
    borderRadius: '14px',
    backdropFilter: 'blur(12px)',
  };

  /* ═══════════════════════════════════════════════════════════ RENDER ═══ */
  return (
    <div style={{ height: 'var(--page-h)', overflowY: 'auto', padding: '24px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Header */}
        <div className="page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div className="gold-shimmer" style={{ fontSize: '22px', fontWeight: '800', fontFamily: 'Tajawal, sans-serif' }}>
              📜 خزانة التراث العائلي
            </div>
            <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '4px' }}>
              رحلة التوثيق الكاملة — من الالتقاط إلى الإرث الرقمي
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              {[{ v: artifacts.length, l: 'أثر محفوظ' }, { v: voices.length, l: 'تسجيل صوتي' }, { v: 4, l: 'صورة مُوسومة' }].map(({ v, l }, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: '800', color: gold }}>{v}</div>
                  <div style={{ fontSize: '10px', color: '#9A928A' }}>{l}</div>
                </div>
              ))}
            </div>
            <button className="btn-primary" onClick={() => setActiveTab('capture')}>+ رفع أثر</button>
          </div>
        </div>

        {/* ── Tab bar ── */}
        <div style={{ display: 'flex', background: 'rgba(28,25,22,0.85)', borderRadius: '12px', border: '1px solid rgba(var(--nasab-gold-rgb), 0.12)', overflow: 'hidden' }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              padding: '11px 4px',
              background: activeTab === t.id ? 'rgba(var(--nasab-gold-rgb), 0.15)' : 'transparent',
              borderBottom: activeTab === t.id ? `2px solid ${gold}` : '2px solid transparent',
              borderTop: 'none', borderLeft: 'none', borderRight: 'none', cursor: 'pointer',
              color: activeTab === t.id ? gold : '#9A928A',
              fontSize: '12px', fontWeight: activeTab === t.id ? '700' : '500',
              fontFamily: 'IBM Plex Sans Arabic, sans-serif', transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            }}>
              <span style={{ fontSize: '14px' }}>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>

        {/* ══════════════════════════════════════════ TAB: CAPTURE ══════ */}
        {activeTab === 'capture' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              {/* Photo/Doc Scanner */}
              <div style={{ ...glassCard, flex: 1, padding: '24px' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: gold, marginBottom: '8px', fontFamily: 'Tajawal, sans-serif' }}>
                  📷 مسح الصور والوثائق
                </div>
                <div style={{ fontSize: '12px', color: '#9A928A', marginBottom: '20px', lineHeight: 1.6 }}>
                  مسح ضوئي عالي الجودة للصور القديمة والوثائق التاريخية والمخطوطات
                </div>

                {captureStep === 'idle' && (
                  <>
                    <div
                      onClick={() => { setCaptureStep('scanning'); setTimeout(() => setCaptureStep('done'), 2800); }}
                      style={{
                        height: '180px', border: `2px dashed rgba(var(--nasab-gold-rgb), 0.4)`, borderRadius: '12px',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                        gap: '12px', cursor: 'pointer', background: 'rgba(var(--nasab-gold-rgb), 0.03)',
                        transition: 'all 0.2s',
                      }}
                    >
                      <div style={{ fontSize: '44px' }}>🖼️</div>
                      <div style={{ fontSize: '13px', color: gold }}>اسحب صورة أو وثيقة هنا</div>
                      <div style={{ fontSize: '11px', color: '#3A3530' }}>JPG, PNG, PDF, TIFF — حتى 50 ميجا</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                      {['📷 التقاط بالكاميرا', '📁 اختيار من الملفات', '☁️ من جوجل درايف'].map((btn, i) => (
                        <button key={i} className="btn-ghost" style={{ flex: 1, justifyContent: 'center', fontSize: '11px', padding: '8px 4px' }}>{btn}</button>
                      ))}
                    </div>
                  </>
                )}

                {captureStep === 'scanning' && (
                  <div style={{ height: '180px', border: '2px solid rgba(var(--nasab-gold-rgb), 0.4)', borderRadius: '12px', background: 'rgba(var(--nasab-gold-rgb), 0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, transparent, ${gold}, transparent)`, animation: 'scan-line 1.4s ease-in-out infinite' }} />
                    <div style={{ fontSize: '32px' }}>🔍</div>
                    <div style={{ fontSize: '13px', color: gold }}>جارٍ المسح والتحليل...</div>
                    <div style={{ width: '160px', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: gold, width: '65%', borderRadius: '2px', animation: 'pulse-width 1.4s ease-in-out infinite' }} />
                    </div>
                  </div>
                )}

                {captureStep === 'done' && (
                  <div style={{ height: '180px', border: '2px solid rgba(76,175,121,0.5)', borderRadius: '12px', background: 'rgba(76,175,121,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <div style={{ fontSize: '40px' }}>✅</div>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: '#4CAF79' }}>تمّ المسح بنجاح!</div>
                    <div style={{ fontSize: '12px', color: '#9A928A' }}>الأثر الجديد جاهز للحفظ في الخزانة</div>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                      <button className="btn-primary" style={{ padding: '7px 18px', fontSize: '12px' }}>💾 حفظ في الخزانة</button>
                      <button className="btn-ghost" style={{ padding: '7px 12px', fontSize: '12px' }} onClick={() => setCaptureStep('idle')}>مسح آخر</button>
                    </div>
                  </div>
                )}
              </div>

              {/* Oral History Recorder */}
              <div style={{ ...glassCard, flex: 1, padding: '24px' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: gold, marginBottom: '8px', fontFamily: 'Tajawal, sans-serif' }}>
                  🎙️ مسجّل التاريخ الشفهي
                </div>
                <div style={{ fontSize: '12px', color: '#9A928A', marginBottom: '20px', lineHeight: 1.6 }}>
                  سجّل قصص كبار العائلة — الذكاء الاصطناعي يحوّلها إلى نصوص موثّقة تلقائياً
                </div>

                <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '20px', textAlign: 'center', marginBottom: '16px' }}>
                  {/* Animated waveform */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px', height: '48px', marginBottom: '12px' }}>
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div key={i} style={{
                        width: '3px', borderRadius: '2px',
                        background: recording ? gold : 'rgba(var(--nasab-gold-rgb), 0.25)',
                        height: recording ? `${8 + Math.abs(Math.sin(i * 1.7)) * 36}px` : '6px',
                        transition: 'height 0.15s',
                      }} />
                    ))}
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: '800', color: recording ? gold : '#3A3530', fontFamily: 'monospace', marginBottom: '12px' }}>
                    {fmtSec(recordSec)}
                  </div>
                  <button
                    onClick={recording ? stopRecord : startRecord}
                    style={{
                      width: '64px', height: '64px', borderRadius: '50%',
                      background: recording ? 'rgba(239,68,68,0.9)' : `linear-gradient(135deg, var(--nasab-gold-deep), ${gold})`,
                      border: 'none', cursor: 'pointer', fontSize: '24px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto',
                      boxShadow: recording ? '0 0 20px rgba(239,68,68,0.5)' : `0 0 20px rgba(var(--nasab-gold-rgb), 0.31)`,
                    }}
                  >
                    {recording ? '⏹' : '🎙️'}
                  </button>
                  {recording && (
                    <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444', animation: 'live-dot 1s infinite' }} />
                      <span style={{ fontSize: '11px', color: '#ef4444', fontWeight: '700' }}>يسجّل الآن</span>
                    </div>
                  )}
                </div>

                {/* AI Transcription badge */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['🤖 نسخ فوري', '🗣️ تمييز الصوت', '📝 تدقيق لغوي', '🔗 ربط بالشجرة'].map((f, i) => (
                    <span key={i} className="badge badge-gold" style={{ fontSize: '10px', padding: '4px 10px' }}>{f}</span>
                  ))}
                </div>

                {recordSec > 3 && !recording && (
                  <div style={{ marginTop: '12px', background: 'rgba(76,175,121,0.08)', border: '1px solid rgba(76,175,121,0.2)', borderRadius: '8px', padding: '12px' }}>
                    <div style={{ fontSize: '11px', fontWeight: '700', color: '#4CAF79', marginBottom: '6px' }}>✅ جارٍ النسخ التلقائي...</div>
                    <div style={{ fontSize: '11px', color: '#E8E2D9', lineHeight: 1.6, fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>
                      &ldquo;كان جدي رحمه الله يحكي لنا عن الرحلة الطويلة من الديار القديمة...&rdquo;
                    </div>
                    <button className="btn-primary" style={{ marginTop: '8px', padding: '6px 16px', fontSize: '11px' }}>
                      💾 حفظ وتوثيق
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Recent captures */}
            <div style={glassCard}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(var(--nasab-gold-rgb), 0.1)', fontSize: '13px', fontWeight: '700', color: gold, fontFamily: 'Tajawal, sans-serif' }}>
                🕒 آخر ما تمّ التقاطه
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(var(--nasab-gold-rgb), 0.08)' }}>
                {[
                  { icon: '📜', label: 'وثيقة مسح — اليوم', type: 'document' },
                  { icon: '🎙️', label: 'تسجيل — 2 ساعات', type: 'audio' },
                  { icon: '📷', label: 'صورة — أمس', type: 'photo' },
                  { icon: '📋', label: 'شهادة — 3 أيام', type: 'document' },
                ].map((item, i) => (
                  <div key={i} style={{ padding: '16px', background: 'rgba(28,25,22,0.85)', display: 'flex', gap: '10px', alignItems: 'center', cursor: 'pointer' }}>
                    <div style={{ fontSize: '24px' }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: '12px', color: '#E8E2D9' }}>{item.label}</div>
                      <div style={{ fontSize: '10px', color: '#4CAF79', marginTop: '2px' }}>✓ محفوظ</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════ TAB: VAULT ════════ */}
        {activeTab === 'vault' && (
          <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 340px' : '1fr', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', alignContent: 'start' }}>
              {artifacts.map(item => (
                <div key={item.id} className="glass-card" style={{ padding: '20px', cursor: 'pointer', outline: selected?.id === item.id ? `2px solid ${gold}` : '2px solid transparent', transition: 'outline 0.2s' }}
                  onClick={() => setSelected(selected?.id === item.id ? null : item)}>
                  <div style={{ height: '120px', background: `linear-gradient(135deg, ${item.color}, ${item.color}60)`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '44px', marginBottom: '14px', position: 'relative' }}>
                    {item.icon}
                    <div style={{ position: 'absolute', top: '8px', right: '8px' }}>
                      <span className="badge" style={{ background: `${rarityColors[item.rarity]}20`, color: rarityColors[item.rarity], border: `1px solid ${rarityColors[item.rarity]}30`, fontSize: '9px' }}>{item.rarity}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#FAFAF8', marginBottom: '4px', fontFamily: 'Tajawal, sans-serif' }}>{item.title}</div>
                  <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '8px' }}>📅 {item.year}</div>
                  <div style={{ fontSize: '12px', color: '#E8E2D9', lineHeight: 1.5, fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>{item.desc}</div>
                  <div style={{ marginTop: '12px', display: 'flex', gap: '6px' }}>
                    <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center', padding: '6px', fontSize: '11px' }}>عرض</button>
                    <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center', padding: '6px', fontSize: '11px' }}>⬇ تنزيل</button>
                  </div>
                </div>
              ))}
            </div>

            {selected && (
              <div style={{ ...glassCard, padding: '24px', alignSelf: 'start', position: 'sticky', top: 0 }}>
                <div style={{ height: '160px', background: `linear-gradient(135deg, ${selected.color}, ${selected.color}80)`, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '64px', marginBottom: '16px' }}>
                  {selected.icon}
                </div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif', marginBottom: '8px' }}>{selected.title}</div>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                  <span className="badge badge-gold">{selected.year}</span>
                  <span className="badge" style={{ background: `${rarityColors[selected.rarity]}15`, color: rarityColors[selected.rarity], border: `1px solid ${rarityColors[selected.rarity]}25` }}>{selected.rarity}</span>
                  <span className="badge badge-green">{selected.type}</span>
                </div>
                <div style={{ fontSize: '13px', color: '#E8E2D9', lineHeight: 1.7, fontFamily: 'IBM Plex Sans Arabic, sans-serif', marginBottom: '16px' }}>{selected.desc}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button className="btn-primary" style={{ justifyContent: 'center', fontSize: '13px' }}>🖼️ عرض كامل</button>
                  <button className="btn-ghost" style={{ justifyContent: 'center', fontSize: '13px' }} onClick={() => setActiveTab('restore')}>✨ ترميم بالذكاء الاصطناعي</button>
                  <button className="btn-ghost" style={{ justifyContent: 'center', fontSize: '13px' }} onClick={() => setActiveTab('tag')}>🏷️ توسيم الوجوه</button>
                  <button style={{ background: 'none', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', cursor: 'pointer', padding: '8px', color: '#9A928A', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                    onClick={() => setSelected(null)}>✕ إغلاق</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════ TAB: RESTORE ══════ */}
        {activeTab === 'restore' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* AI Restore panel */}
            <div style={{ ...glassCard, padding: '28px' }}>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                <div style={{ fontSize: '48px', marginBottom: '10px' }}>✨</div>
                <div style={{ fontSize: '18px', fontWeight: '800', color: gold, fontFamily: 'Tajawal, sans-serif', marginBottom: '6px' }}>
                  ترميم بالذكاء الاصطناعي
                </div>
                <div style={{ fontSize: '13px', color: '#9A928A', maxWidth: '520px', margin: '0 auto', lineHeight: 1.6 }}>
                  تلوين الصور القديمة، إزالة الخدوش، رفع الدقة ×4، واستعادة الوجوه الضبابية — في ثوانٍ
                </div>
              </div>

              {/* Feature badges */}
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '24px' }}>
                {['🖼️ إزالة الخدوش', '🎨 تلوين تلقائي', '⬆️ رفع الدقة ×4', '😊 استعادة الوجوه', '🔊 تنقية الصوت'].map((f, i) => (
                  <span key={i} className="badge badge-gold" style={{ fontSize: '12px', padding: '6px 14px' }}>{f}</span>
                ))}
              </div>

              {/* Before / After */}
              <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', alignItems: 'center', marginBottom: '24px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '8px', fontWeight: '600' }}>قبل الترميم</div>
                  <div style={{ width: '180px', height: '180px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '2px dashed rgba(var(--nasab-gold-rgb), 0.3)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}
                    onClick={() => restoreStep === 'idle' && startRestore()}>
                    <div style={{ fontSize: '36px', filter: restoreStep !== 'idle' ? 'grayscale(1) blur(1px)' : 'none' }}>🖼️</div>
                    <div style={{ fontSize: '12px', color: restoreStep === 'idle' ? gold : '#3A3530' }}>
                      {restoreStep === 'idle' ? 'انقر لبدء الترميم' : 'صورة أصلية'}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ fontSize: '28px', color: gold }}>→</div>
                  {restoreStep === 'processing' && (
                    <div style={{ width: '80px', display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' }}>
                      <div style={{ fontSize: '11px', color: gold }}>{restoreProgress}%</div>
                      <div style={{ width: '80px', height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${restoreProgress}%`, background: `linear-gradient(90deg, var(--nasab-gold-deep), ${gold})`, transition: 'width 0.15s' }} />
                      </div>
                      <div style={{ fontSize: '10px', color: '#9A928A' }}>يعالج...</div>
                    </div>
                  )}
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '8px', fontWeight: '600' }}>بعد الترميم</div>
                  <div style={{ width: '180px', height: '180px', background: restoreStep === 'done' ? 'rgba(var(--nasab-gold-rgb), 0.08)' : 'rgba(255,255,255,0.02)', borderRadius: '12px', border: `2px solid ${restoreStep === 'done' ? 'rgba(var(--nasab-gold-rgb), 0.5)' : 'rgba(255,255,255,0.06)'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.4s' }}>
                    {restoreStep === 'done' ? (
                      <>
                        <div style={{ fontSize: '36px' }}>🌟</div>
                        <div style={{ fontSize: '12px', color: gold, fontWeight: '700' }}>ترميم مكتمل ✓</div>
                        <div style={{ fontSize: '10px', color: '#9A928A' }}>ألوان حية — دقة عالية</div>
                      </>
                    ) : (
                      <>
                        <div style={{ fontSize: '28px', color: '#3A3530' }}>🌟</div>
                        <div style={{ fontSize: '11px', color: '#3A3530' }}>ستظهر النتيجة هنا</div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'center', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                {restoreStep === 'idle' && (
                  <button className="btn-primary" style={{ padding: '12px 32px', fontSize: '14px' }} onClick={startRestore}>
                    ✨ ابدأ الترميم
                  </button>
                )}
                {restoreStep === 'done' && (
                  <>
                    <button className="btn-primary" style={{ padding: '10px 24px', fontSize: '13px' }}>💾 حفظ في الخزانة</button>
                    <button className="btn-ghost" style={{ padding: '10px 18px', fontSize: '13px' }} onClick={() => { setRestoreStep('idle'); setRestoreProgress(0); }}>جرّب مرة أخرى</button>
                  </>
                )}
              </div>
            </div>

            {/* Voice enhancement */}
            <div style={{ ...glassCard, padding: '20px' }}>
              <div style={{ fontSize: '14px', fontWeight: '700', color: gold, marginBottom: '4px', fontFamily: 'Tajawal, sans-serif' }}>
                🔊 تحسين التسجيلات الصوتية
              </div>
              <div style={{ fontSize: '12px', color: '#9A928A', marginBottom: '16px' }}>إزالة تشويش التسجيلات القديمة لأصوات الأجداد بالذكاء الاصطناعي</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {voices.map((v, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ fontSize: '20px' }}>🎙️</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '13px', fontWeight: '600', color: '#E8E2D9', fontFamily: 'Tajawal, sans-serif' }}>{v.name}</div>
                      <div style={{ fontSize: '11px', color: '#9A928A' }}>⏱ {v.duration} · {v.year}</div>
                    </div>
                    <span className={`badge ${v.quality === 'عالية' ? 'badge-green' : 'badge-gold'}`} style={{ fontSize: '10px' }}>
                      {v.quality === 'عالية' ? '✓ جودة عالية' : '⚠ تحتاج تحسين'}
                    </span>
                    {v.quality !== 'عالية' && (
                      <button className="btn-primary" style={{ padding: '6px 14px', fontSize: '11px' }}>🔊 تحسين</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════ TAB: TAG ══════════ */}
        {activeTab === 'tag' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Header info */}
            <div style={{ ...glassCard, padding: '20px', display: 'flex', gap: '24px', alignItems: 'center' }}>
              <div style={{ fontSize: '36px' }}>🏷️</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '16px', fontWeight: '800', color: gold, fontFamily: 'Tajawal, sans-serif', marginBottom: '4px' }}>
                  التعرّف التلقائي على الوجوه
                </div>
                <div style={{ fontSize: '12px', color: '#9A928A', lineHeight: 1.6 }}>
                  يقوم الذكاء الاصطناعي بمطابقة الوجوه في صور التراث مع ملفات أفراد العائلة في شجرة النسب — ويربطها تلقائياً
                </div>
              </div>
              <div style={{ display: 'flex', gap: '20px' }}>
                {[{ v: '183', l: 'وجه مُشخَّص' }, { v: '47', l: 'صورة مُوسومة' }, { v: '92%', l: 'دقة التعرّف' }].map(({ v, l }, i) => (
                  <div key={i} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '20px', fontWeight: '800', color: gold }}>{v}</div>
                    <div style={{ fontSize: '10px', color: '#9A928A' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo grid */}
            <div style={{ display: 'grid', gridTemplateColumns: selectedPhoto ? '1fr 320px' : 'repeat(2, 1fr)', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px', alignContent: 'start' }}>
                {taggedPhotos.map(photo => (
                  <div key={photo.id} style={{ ...glassCard, cursor: 'pointer', overflow: 'hidden', outline: selectedPhoto?.id === photo.id ? `2px solid ${gold}` : '2px solid transparent', transition: 'outline 0.2s' }}
                    onClick={() => setSelectedPhoto(selectedPhoto?.id === photo.id ? null : photo)}>
                    <div style={{ height: '140px', background: `linear-gradient(135deg, #2D1F3D, #1F2D3D)`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                      <div style={{ fontSize: '48px' }}>📷</div>
                      {/* Fake face detection boxes */}
                      {photo.faces.slice(0, 2).map((_, fi) => (
                        <div key={fi} style={{
                          position: 'absolute',
                          top: `${25 + fi * 30}%`, left: `${20 + fi * 30}%`,
                          width: '32px', height: '32px',
                          border: `2px solid ${photo.confidence > 85 ? '#4CAF79' : gold}`,
                          borderRadius: '4px',
                        }} />
                      ))}
                      <div style={{ position: 'absolute', bottom: '8px', right: '8px' }}>
                        <span className="badge" style={{ background: `${photo.confidence > 85 ? '#4CAF79' : gold}15`, color: photo.confidence > 85 ? '#4CAF79' : gold, border: `1px solid currentColor`, fontSize: '10px' }}>
                          {photo.confidence}%
                        </span>
                      </div>
                    </div>
                    <div style={{ padding: '12px' }}>
                      <div style={{ fontSize: '12px', fontWeight: '600', color: '#E8E2D9', marginBottom: '6px', fontFamily: 'Tajawal, sans-serif' }}>{photo.label}</div>
                      <div style={{ fontSize: '11px', color: '#9A928A' }}>{photo.faces.length} وجوه · {photo.linked ? '🔗 مرتبط' : '⚠ غير مرتبط'}</div>
                    </div>
                  </div>
                ))}
              </div>

              {selectedPhoto && (
                <div style={{ ...glassCard, padding: '20px', alignSelf: 'start', position: 'sticky', top: 0 }}>
                  <div style={{ height: '140px', background: 'linear-gradient(135deg, #2D1F3D, #1F2D3D)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '52px', marginBottom: '14px' }}>
                    📷
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#FAFAF8', marginBottom: '12px', fontFamily: 'Tajawal, sans-serif' }}>{selectedPhoto.label}</div>
                  <div style={{ fontSize: '12px', color: '#9A928A', marginBottom: '12px' }}>الوجوه المُشخَّصة:</div>
                  {selectedPhoto.faces.map((face, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', marginBottom: '6px' }}>
                      <div style={{ width: '28px', height: '28px', background: 'rgba(var(--nasab-gold-rgb), 0.15)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px' }}>😊</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '12px', color: face.includes('غير') ? '#9A928A' : '#E8E2D9', fontFamily: 'Tajawal, sans-serif' }}>{face}</div>
                      </div>
                      {!face.includes('غير') ? (
                        <span className="badge badge-green" style={{ fontSize: '9px' }}>✓ مرتبط</span>
                      ) : (
                        <button className="btn-ghost" style={{ padding: '3px 8px', fontSize: '10px' }}>ربط</button>
                      )}
                    </div>
                  ))}
                  <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <button className="btn-primary" style={{ justifyContent: 'center', fontSize: '12px' }}>🔗 ربط الكل بالشجرة</button>
                    <button className="btn-ghost" style={{ justifyContent: 'center', fontSize: '12px' }} onClick={() => setSelectedPhoto(null)}>✕ إغلاق</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════ TAB: MUSEUM ═══════ */}
        {activeTab === 'museum' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* VR Header */}
            <div style={{ ...glassCard, padding: '24px', textAlign: 'center', background: 'rgba(28,25,22,0.9)', backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(var(--nasab-gold-rgb), 0.08) 0%, transparent 60%)' }}>
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>🏛️</div>
              <div style={{ fontSize: '20px', fontWeight: '800', color: gold, fontFamily: 'Tajawal, sans-serif', marginBottom: '6px' }}>المتحف الرقمي للعائلة</div>
              <div style={{ fontSize: '13px', color: '#9A928A', maxWidth: '540px', margin: '0 auto 16px', lineHeight: 1.6 }}>
                جوّل عبر تاريخ عائلتك في تجربة غامرة ثلاثية الأبعاد — تدعم نظارات الواقع الافتراضي VR و AR
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                {['🥽 VR جاهز', '📱 AR للجوال', '🖥️ ثلاثي الأبعاد', '👨‍👩‍👧 جولة جماعية'].map((f, i) => (
                  <span key={i} className="badge badge-gold" style={{ fontSize: '11px', padding: '5px 12px' }}>{f}</span>
                ))}
              </div>
            </div>

            {/* Room cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              {museumRooms.map(room => (
                <div key={room.id} style={{ ...glassCard, overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s' }}
                  onClick={() => { setTourRoom(room); setVrMode(false); }}>
                  <div style={{ height: '120px', background: room.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '52px', position: 'relative' }}>
                    {room.thumbnail}
                    <div style={{ position: 'absolute', bottom: '8px', right: '10px', display: 'flex', gap: '6px' }}>
                      <span className="badge badge-gold" style={{ fontSize: '10px' }}>{room.items} أثر</span>
                      <span className="badge badge-green" style={{ fontSize: '10px' }}>VR ✓</span>
                    </div>
                  </div>
                  <div style={{ padding: '16px' }}>
                    <div style={{ fontSize: '15px', fontWeight: '800', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif', marginBottom: '4px' }}>{room.title}</div>
                    <div style={{ fontSize: '11px', color: gold, marginBottom: '6px' }}>📅 {room.era}</div>
                    <div style={{ fontSize: '12px', color: '#9A928A', lineHeight: 1.6, fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>{room.desc}</div>
                    <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                      <button className="btn-primary" onClick={() => { setTourRoom(room); setVrMode(true); }} style={{ flex: 1, justifyContent: 'center', fontSize: '11px', padding: '8px' }}>🥽 دخول VR</button>
                      <button className="btn-ghost" onClick={() => { setTourRoom(room); setVrMode(false); }} style={{ padding: '8px 12px', fontSize: '11px' }}>🖼️ عرض</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* VR experience modal */}
            {tourRoom && (
              <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                onClick={() => setTourRoom(null)}>
                <div style={{ background: '#0D0C0A', border: '1px solid rgba(var(--nasab-gold-rgb), 0.25)', borderRadius: '20px', width: 'min(680px, 92vw)', maxHeight: '90vh', overflowY: 'auto', padding: '32px', textAlign: 'center', position: 'relative' }}
                  onClick={e => e.stopPropagation()}>
                  {/* VR viewport */}
                  <div style={{ height: vrMode ? '320px' : '220px', background: `radial-gradient(ellipse at 50% 40%, rgba(var(--nasab-gold-rgb), 0.12) 0%, rgba(0,0,0,0.9) 70%), ${tourRoom.gradient}`, borderRadius: '14px', marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                    {/* Fake 3D floor grid */}
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%', background: 'repeating-linear-gradient(0deg, rgba(var(--nasab-gold-rgb), 0.04) 0px, rgba(var(--nasab-gold-rgb), 0.04) 1px, transparent 1px, transparent 30px), repeating-linear-gradient(90deg, rgba(var(--nasab-gold-rgb), 0.04) 0px, rgba(var(--nasab-gold-rgb), 0.04) 1px, transparent 1px, transparent 40px)', transform: 'perspective(400px) rotateX(45deg)', transformOrigin: 'bottom' }} />
                    <div style={{ fontSize: '64px', position: 'relative', zIndex: 1 }}>{tourRoom.thumbnail}</div>
                    <div style={{ fontSize: '18px', fontWeight: '800', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif', marginTop: '8px', position: 'relative', zIndex: 1 }}>{tourRoom.title}</div>
                    <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
                      <span style={{ background: 'rgba(0,0,0,0.6)', color: '#4CAF79', fontSize: '11px', padding: '4px 10px', borderRadius: '999px', border: '1px solid rgba(76,175,121,0.3)' }}>{vrMode ? '🥽 وضع VR' : '🖼️ عرض عادي'}</span>
                    </div>
                    <div style={{ position: 'absolute', top: '12px', right: '12px', display: 'flex', gap: '6px' }}>
                      <button style={{ background: 'rgba(0,0,0,0.6)', border: 'none', color: gold, fontSize: '11px', padding: '4px 10px', borderRadius: '999px', cursor: 'pointer' }}>👤 +3</button>
                      <button style={{ background: 'rgba(0,0,0,0.6)', border: 'none', color: '#FAFAF8', fontSize: '11px', padding: '4px 10px', borderRadius: '999px', cursor: 'pointer' }}>🔊</button>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', justifyContent: 'center' }}>
                    {['◀ السابقة', '⏸ إيقاف', '▶ التالية', '🔭 تكبير', '🗺️ خريطة'].map((ctrl, i) => (
                      <button key={i} style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#E8E2D9', fontSize: '12px', cursor: 'pointer' }}>{ctrl}</button>
                    ))}
                  </div>
                  <div style={{ fontSize: '12px', color: '#9A928A', marginBottom: '16px' }}>{tourRoom.desc}</div>
                  <button onClick={() => setTourRoom(null)} className="btn-ghost" style={{ padding: '8px 24px', fontSize: '13px' }}>✕ إغلاق الجولة</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════ TAB: LEGACY ═══════ */}
        {activeTab === 'legacy' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Explainer */}
            <div style={{ ...glassCard, padding: '24px', borderTop: '2px solid rgba(var(--nasab-gold-rgb), 0.5)' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ fontSize: '40px' }}>📜</div>
                <div>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: gold, fontFamily: 'Tajawal, sans-serif', marginBottom: '6px' }}>
                    الوصية الرقمية — الإرث التراثي
                  </div>
                  <div style={{ fontSize: '13px', color: '#9A928A', lineHeight: 1.7, maxWidth: '600px', fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>
                    حين ينتقل أحد أفراد العائلة إلى رحمة الله، تُفتح خزانته التراثية الخاصة أمام الورثة المُحدَّدين — بعد التحقق من الهوية عبر نافذ وقرار مجلس العائلة
                  </div>
                </div>
              </div>
            </div>

            {/* Deceased members */}
            <div style={{ fontSize: '14px', fontWeight: '700', color: gold, fontFamily: 'Tajawal, sans-serif' }}>خزانات المنتقلين إلى رحمة الله</div>
            {legacyMembers.map((member, i) => (
              <div key={i} style={{ ...glassCard, padding: '20px' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ width: '52px', height: '52px', background: 'rgba(var(--nasab-gold-rgb), 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', border: '2px solid rgba(var(--nasab-gold-rgb), 0.2)', flexShrink: 0 }}>
                    {member.vaultIcon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '6px' }}>
                      <div style={{ fontSize: '15px', fontWeight: '800', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif' }}>{member.name}</div>
                      <span className="badge" style={{ fontSize: '10px', background: 'rgba(107,100,96,0.2)', color: '#9A928A' }}>
                        ◌ {member.status}
                      </span>
                      <span className="badge badge-gold" style={{ fontSize: '10px' }}>📅 {member.date}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#9A928A', marginBottom: '8px' }}>
                      {member.items} أثر محفوظ · الورثة: {member.heirs.join('، ')}
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {member.heirs.map((h, j) => (
                        <span key={j} style={{ padding: '3px 10px', background: 'rgba(var(--nasab-gold-rgb), 0.08)', color: gold, border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)', borderRadius: '999px', fontSize: '11px' }}>{h}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    {member.unlocked ? (
                      <div style={{ textAlign: 'center' }}>
                        <span className="badge badge-green" style={{ fontSize: '11px', padding: '5px 12px' }}>🔓 مفتوح للورثة</span>
                        <div style={{ marginTop: '8px' }}>
                          <button className="btn-primary" style={{ padding: '7px 16px', fontSize: '12px' }} onClick={() => toast(`تم فتح خزانة ${member.name ?? 'المورّث'} للورثة المعيَّنين`)}>📂 دخول الخزانة</button>
                          {toastNode}
                        </div>
                      </div>
                    ) : (
                      <div style={{ textAlign: 'center' }}>
                        <span className="badge" style={{ fontSize: '11px', padding: '5px 12px', background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)' }}>🔒 يتطلب تحققاً</span>
                        <div style={{ marginTop: '8px' }}>
                          <button className="btn-ghost" style={{ padding: '7px 16px', fontSize: '12px' }} onClick={() => { setPendingUnlock(member); setUnlockStep('verify'); }}>طلب فتح الخزانة</button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Digital Will creator */}
            <div style={{ ...glassCard, padding: '20px', borderTop: '2px solid rgba(var(--nasab-gold-rgb), 0.3)' }}>
              <div style={{ fontSize: '14px', fontWeight: '700', color: gold, marginBottom: '4px', fontFamily: 'Tajawal, sans-serif' }}>
                📝 إنشاء وصيتي الرقمية
              </div>
              <div style={{ fontSize: '12px', color: '#9A928A', marginBottom: '16px', lineHeight: 1.6 }}>
                حدّد من يرث خزانتك الرقمية من بعدك — محفوظة بشكل مشفّر وآمن على بلوكتشين النسب
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="btn-primary" style={{ padding: '10px 24px', fontSize: '13px' }}>📜 ابدأ إعداد الوصية</button>
                <button className="btn-ghost" style={{ padding: '10px 18px', fontSize: '13px' }}>👥 إدارة الورثة</button>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════ MODAL: Unlock Legacy ══ */}
        {pendingUnlock && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={() => setPendingUnlock(null)}>
            <div style={{ background: '#0D0C0A', border: '1px solid rgba(var(--nasab-gold-rgb), 0.3)', borderRadius: '20px', width: '400px', padding: '28px' }}
              onClick={e => e.stopPropagation()}>

              {/* Steps */}
              <div style={{ display: 'flex', gap: '0', marginBottom: '24px' }}>
                {(['verify', 'otp', 'done'] as const).map((s, i) => {
                  const labels = ['تحقق', 'رمز OTP', 'تأكيد'];
                  const idx = ['verify', 'otp', 'done'].indexOf(unlockStep);
                  const isDone = i < idx;
                  const isActive = s === unlockStep;
                  return (
                    <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: isDone ? '#4CAF79' : isActive ? gold : 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: isDone || isActive ? '#000' : '#9A928A', fontWeight: '700', transition: 'all 0.3s' }}>
                        {isDone ? '✓' : i + 1}
                      </div>
                      <div style={{ fontSize: '10px', color: isActive ? gold : '#9A928A' }}>{labels[i]}</div>
                    </div>
                  );
                })}
              </div>

              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>{unlockStep === 'done' ? '🔓' : '🔒'}</div>
                <div style={{ fontSize: '15px', fontWeight: '700', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif', marginBottom: '4px' }}>
                  {unlockStep === 'verify' && 'التحقق من هويتك'}
                  {unlockStep === 'otp' && 'أدخل رمز نافذ'}
                  {unlockStep === 'done' && 'تمّ فتح الخزانة!'}
                </div>
                <div style={{ fontSize: '12px', color: '#9A928A' }}>
                  {unlockStep === 'verify' && `فتح خزانة: ${pendingUnlock.name}`}
                  {unlockStep === 'otp' && 'أُرسل رمز التحقق إلى تطبيق نافذ'}
                  {unlockStep === 'done' && `تهانينا! الخزانة متاحة الآن للورثة`}
                </div>
              </div>

              {unlockStep === 'verify' && (
                <>
                  <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: '10px', padding: '12px', marginBottom: '16px' }}>
                    <div style={{ fontSize: '11px', color: '#ef8888', lineHeight: 1.6 }}>
                      ⚠ هذا الإجراء يتطلب موافقة مجلس العائلة ورئيس الأسرة، إضافةً للتحقق من هوية وارث معتمد عبر نافذ
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <button className="btn-primary" style={{ justifyContent: 'center' }} onClick={() => setUnlockStep('otp')}>
                      📲 فتح تطبيق نافذ للتحقق
                    </button>
                    <button className="btn-ghost" style={{ justifyContent: 'center' }} onClick={() => setPendingUnlock(null)}>إلغاء</button>
                  </div>
                </>
              )}

              {unlockStep === 'otp' && (
                <>
                  <input
                    type="text" maxLength={6} placeholder="• • • • • •"
                    value={otp} onChange={e => setOtp(e.target.value)}
                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: `1px solid ${otp.length === 6 ? gold : 'rgba(255,255,255,0.1)'}`, borderRadius: '10px', padding: '14px', color: '#FAFAF8', fontSize: '22px', textAlign: 'center', letterSpacing: '12px', fontFamily: 'monospace', outline: 'none', marginBottom: '16px', boxSizing: 'border-box' }}
                  />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <button className="btn-primary" style={{ justifyContent: 'center', opacity: otp.length === 6 ? 1 : 0.5 }}
                      onClick={() => otp.length === 6 && setUnlockStep('done')}>
                      ✓ تأكيد الرمز
                    </button>
                    <button className="btn-ghost" style={{ justifyContent: 'center' }} onClick={() => setUnlockStep('verify')}>→ رجوع</button>
                  </div>
                </>
              )}

              {unlockStep === 'done' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ background: 'rgba(76,175,121,0.08)', border: '1px solid rgba(76,175,121,0.2)', borderRadius: '10px', padding: '12px', marginBottom: '8px', textAlign: 'center' }}>
                    <div style={{ fontSize: '13px', color: '#4CAF79', lineHeight: 1.7 }}>
                      تمّ إخطار الورثة المُعيَّنين عبر تطبيق النسب. جميع الآثار متاحة الآن للعرض والتنزيل.
                    </div>
                  </div>
                  <button className="btn-primary" style={{ justifyContent: 'center' }} onClick={() => { setPendingUnlock(null); }}>
                    📂 دخول الخزانة
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
