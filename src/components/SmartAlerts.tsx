'use client';

import { useState } from 'react';
import { familyMembers } from '@/lib/data';
import { QuickDialog, useToast } from '@/components/ui/QuickDialog';

const allAlerts = [
  { id: 'a1', type: 'birthday', icon: '🎂', title: 'عيد ميلاد د. خالد عبدالله', message: 'يحتفل اليوم بعيد ميلاده الـ 81 — هل أرسلت له تهنئتك؟', time: 'اليوم 8:00 ص', priority: 'high', action: 'أرسل تهنئة', member: 'د. خالد عبدالله الأمين', memberId: 'g3a' },
  { id: 'a2', type: 'birthday', icon: '🎂', title: 'عيد ميلاد نورة الأمين', message: 'تحتفل نورة عبدالله بعيد ميلادها الـ 71', time: 'اليوم 9:00 ص', priority: 'high', action: 'أرسل تهنئة', member: 'نورة عبدالله الأمين', memberId: 'g3c' },
  { id: 'a3', type: 'achievement', icon: '🏆', title: 'تخرج إبراهيم محمد', message: 'تخرج إبراهيم بمرتبة الشرف الأولى من جامعة الملك سعود — شاركه فرحه', time: 'منذ يومين', priority: 'medium', action: 'تهانينا', member: 'إبراهيم محمد الأمين', memberId: 'g5a' },
  { id: 'a4', type: 'event', icon: '💍', title: 'حفل زفاف سلمى يوسف', message: 'حفل زفاف سلمى يوسف الأمين مساء الثلاثاء في جدة — بعد 3 أيام', time: 'منذ يوم', priority: 'medium', action: 'أضف للتقويم', member: 'سلمى يوسف الأمين', memberId: 'g5d' },
  { id: 'a5', type: 'silence', icon: '💬', title: 'انقطاع التواصل', message: 'لم تتواصل مع عمك سلطان عبدالله منذ 45 يوماً — تفقده اليوم', time: 'منذ 3 أيام', priority: 'medium', action: 'تواصل معه', member: 'سلطان عبدالله الأمين', memberId: 'g3b' },
  { id: 'a6', type: 'silence', icon: '💬', title: 'انقطاع التواصل', message: 'لم تتواصل مع ابن عمك تركي ناصر منذ 60 يوماً', time: 'منذ أسبوع', priority: 'low', action: 'تواصل معه', member: 'تركي ناصر الأمين', memberId: 'g4h' },
  { id: 'a7', type: 'fund', icon: '💰', title: 'طلب منحة جديد', message: 'سلمى يوسف الأمين قدمت طلب منحة دراسية بانتظار موافقتك', time: 'منذ ساعة', priority: 'high', action: 'راجع الطلب', member: 'سلمى يوسف الأمين', memberId: 'g5d' },
  { id: 'a8', type: 'travel', icon: '✈️', title: 'سفر عائلي', message: '3 أفراد من العائلة في إسطنبول هذا الأسبوع — هل تريد التنسيق معهم؟', time: 'اليوم', priority: 'low', action: 'تنسيق', member: 'عدة أفراد', memberId: '' },
  { id: 'a9', type: 'hajj', icon: '🕌', title: 'موسم الحج', message: 'تبقى 107 أيام على موسم الحج — هل تريد تنسيق رحلة العائلة؟', time: 'منذ يومين', priority: 'medium', action: 'التخطيط', member: 'العائلة', memberId: '' },
];

const typeColors: Record<string, string> = {
  birthday:    '#C9A84C',
  achievement: '#4CAF79',
  event:       '#6ab0e8',
  silence:     '#E67E22',
  fund:        '#e74c3c',
  travel:      '#9B8EA0',
  hajj:        '#C9A84C',
};

const priorityLabel: Record<string, string> = {
  high:   'عالية',
  medium: 'متوسطة',
  low:    'منخفضة',
};

export default function SmartAlerts() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { toast, toastNode } = useToast();
  const [filter, setFilter] = useState('all');
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [acted, setActed] = useState<string[]>([]);
  const [showAICompose, setShowAICompose] = useState<string | null>(null);
  const [aiMessage, setAiMessage] = useState('');

  const visible = allAlerts.filter(a => !dismissed.includes(a.id) && (filter === 'all' || a.type === filter));

  const handleAI = (alertId: string, type: string, member: string) => {
    setShowAICompose(alertId);
    const messages: Record<string, string> = {
      birthday: `السلام عليكم ورحمة الله وبركاته 🌹\n\nأسعد الله أوقاتك يا ${member.split(' ')[0]} وبارك في عمرك\nكل عام وأنتم بخير وصحة وعافية\nنسأل الله أن يطيل في عمرك ويبارك فيك\n\nمحبك دائماً 🤲`,
      achievement: `ماشاء الله تبارك الله يا ${member.split(' ')[0]} 🎓\n\nإنجاز رائع يسعدنا ويفخر به كل العائلة\nبارك الله فيك وجعلك ذخراً لأهلك وعائلتك\nنتمنى لك مزيداً من التوفيق والنجاح 🌟`,
      silence: `السلام عليكم ورحمة الله يا ${member.split(' ')[0]} 😊\n\nطال الشوق إليك وإلى مجلسك الكريم\nنسأل الله أن يكون حالك بخير والأهل بخير\nاشتقنا لك ونتمنى أن نلتقي قريباً ان شاء الله 🤍`,
    };
    setAiMessage(messages[type] || `السلام عليكم يا ${member.split(' ')[0]},\n\nنتمنى لك دوام الصحة والعافية.`);
  };

  return (
    <div style={{ height: 'var(--page-h)', overflowY: 'auto', padding: '24px' }}>
      <div style={{ maxWidth: '960px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Header */}
        <div className="page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div className="gold-shimmer" style={{ fontSize: '22px', fontWeight: '800', fontFamily: 'Tajawal, sans-serif' }}>🤲 تنبيهات صلة الرحم الذكية</div>
            <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '4px' }}>مدعومة بالذكاء الاصطناعي — تذكير ذكي بكل من تحب</div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-ghost" style={{ padding: '8px 14px', fontSize: '12px' }} onClick={() => setSettingsOpen(true)}>⚙️ إعدادات التنبيهات</button>
            {toastNode}
            <QuickDialog open={settingsOpen} title="إعدادات التنبيهات" description="اختر أنواع التنبيهات التي تريد استلامها."
              fields={[
                { key: 'birthdays', label: 'أعياد الميلاد', type: 'checkbox', defaultValue: true },
                { key: 'illness', label: 'مرض أو حاجة طارئة', type: 'checkbox', defaultValue: true },
                { key: 'inactive', label: 'انقطاع التواصل', type: 'checkbox', defaultValue: true },
                { key: 'whatsapp', label: 'إرسال نسخة عبر واتساب', type: 'checkbox' },
              ]}
              submitLabel="حفظ الإعدادات" onClose={() => setSettingsOpen(false)}
              onSubmit={() => { setSettingsOpen(false); toast('تم حفظ إعدادات التنبيهات'); }} />
          </div>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {[
            { label: 'تنبيهات عالية الأولوية', value: allAlerts.filter(a => a.priority === 'high').length, color: '#e74c3c', icon: '🔴' },
            { label: 'أعياد الميلاد هذا الشهر', value: 7, color: 'var(--nasab-gold)', icon: '🎂' },
            { label: 'فعاليات قادمة', value: 4, color: '#6ab0e8', icon: '📅' },
            { label: 'أفراد غير متواصل معهم', value: familyMembers.filter(m => m.isAlive && m.generation >= 3).length, color: '#E67E22', icon: '💬' },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span style={{ fontSize: '24px' }}>{s.icon}</span>
              <div>
                <div style={{ fontSize: '22px', fontWeight: '800', color: s.color, fontFamily: 'Tajawal, sans-serif' }}>{s.value}</div>
                <div style={{ fontSize: '11px', color: '#9A928A' }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'الكل', icon: '🔔' },
            { id: 'birthday', label: 'أعياد الميلاد', icon: '🎂' },
            { id: 'achievement', label: 'الإنجازات', icon: '🏆' },
            { id: 'event', label: 'الفعاليات', icon: '📅' },
            { id: 'silence', label: 'انقطاع التواصل', icon: '💬' },
            { id: 'fund', label: 'الصندوق', icon: '💰' },
          ].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: '7px 14px', borderRadius: '999px', fontSize: '12px', cursor: 'pointer', display: 'flex', gap: '5px', alignItems: 'center',
              background: filter === f.id ? 'rgba(var(--nasab-gold-rgb), 0.2)' : 'rgba(255,255,255,0.04)',
              border: filter === f.id ? '1px solid rgba(var(--nasab-gold-rgb), 0.4)' : '1px solid rgba(255,255,255,0.06)',
              color: filter === f.id ? 'var(--nasab-gold)' : '#9A928A',
            }}>
              <span>{f.icon}</span><span>{f.label}</span>
            </button>
          ))}
        </div>

        {/* Alerts List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {visible.map(alert => {
            const isActed = acted.includes(alert.id);
            return (
              <div key={alert.id} className="glass-card" style={{
                padding: '18px',
                borderRight: `3px solid ${typeColors[alert.type]}`,
                opacity: isActed ? 0.6 : 1,
                transition: 'all 0.3s ease',
              }}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  {/* Icon */}
                  <div style={{
                    width: '48px', height: '48px', flexShrink: 0,
                    background: `${typeColors[alert.type]}15`,
                    borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '22px', border: `1px solid ${typeColors[alert.type]}25`,
                  }}>{alert.icon}</div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif', marginBottom: '3px' }}>{alert.title}</div>
                        <div style={{ fontSize: '12px', color: '#E8E2D9', lineHeight: 1.5, fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>{alert.message}</div>
                      </div>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexShrink: 0, marginRight: '8px' }}>
                        <span className={`badge ${alert.priority === 'high' ? 'badge-red' : alert.priority === 'medium' ? 'badge-gold' : 'badge-blue'}`} style={{ fontSize: '10px' }}>
                          {priorityLabel[alert.priority]}
                        </span>
                        <span style={{ fontSize: '11px', color: '#9A928A' }}>{alert.time}</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '10px', flexWrap: 'wrap' }}>
                      {!isActed ? (
                        <>
                          <button
                            className="btn-primary"
                            style={{ padding: '7px 16px', fontSize: '12px' }}
                            onClick={() => {
                              if (['birthday', 'achievement', 'silence'].includes(alert.type)) {
                                handleAI(alert.id, alert.type, alert.member);
                              } else {
                                setActed(p => [...p, alert.id]);
                              }
                            }}
                          >
                            {alert.action} ←
                          </button>
                          {['birthday', 'achievement', 'silence'].includes(alert.type) && (
                            <button className="btn-ghost" style={{ padding: '7px 14px', fontSize: '12px' }}
                              onClick={() => handleAI(alert.id, alert.type, alert.member)}>
                              🤖 صياغة رسالة بالذكاء الاصطناعي
                            </button>
                          )}
                          <button
                            onClick={() => setDismissed(p => [...p, alert.id])}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9A928A', fontSize: '12px' }}
                          >تجاهل</button>
                        </>
                      ) : (
                        <span className="badge badge-green" style={{ fontSize: '12px' }}>✅ تم التصرف</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {visible.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#9A928A' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>✅</div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#E8E2D9', marginBottom: '6px' }}>كل شيء على ما يرام!</div>
              <div style={{ fontSize: '13px' }}>لا توجد تنبيهات في هذه الفئة حالياً</div>
            </div>
          )}
        </div>

        {/* AI COMPOSE MODAL */}
        {showAICompose && (
          <div className="modal-overlay" onClick={() => setShowAICompose(null)}>
            <div onClick={e => e.stopPropagation()} style={{
              width: '480px', background: '#1C1916',
              border: '1px solid rgba(var(--nasab-gold-rgb), 0.25)', borderTop: '3px solid var(--nasab-gold)',
              borderRadius: '16px', padding: '28px',
              boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>
                  🤖 رسالة مقترحة بالذكاء الاصطناعي
                </div>
                <button onClick={() => setShowAICompose(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9A928A', fontSize: '20px' }}>✕</button>
              </div>
              <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '12px' }}>
                يمكنك تعديل الرسالة قبل الإرسال
              </div>
              <textarea
                value={aiMessage}
                onChange={e => setAiMessage(e.target.value)}
                className="nasab-input"
                rows={7}
                style={{ fontSize: '13px', lineHeight: 1.8, direction: 'rtl' }}
              />
              <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => { setActed(p => [...p, showAICompose]); setShowAICompose(null); }}>
                  📤 إرسال عبر واتساب
                </button>
                <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => { navigator.clipboard?.writeText(aiMessage); }}>
                  📋 نسخ
                </button>
              </div>
            </div>
          </div>
        )}

        {/* AI Settings Section */}
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '14px', fontFamily: 'Tajawal, sans-serif' }}>⚙️ إعدادات محرك صلة الرحم الذكي</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {[
              { label: 'تنبيهات الأعياد', desc: 'قبل 3 أيام من عيد الميلاد', active: true },
              { label: 'تنبيهات الإنجازات', desc: 'فور نشرها في الديوانية', active: true },
              { label: 'تنبيه الانقطاع', desc: 'بعد 30 يوماً من آخر تواصل', active: true },
              { label: 'تنبيهات الفعاليات', desc: 'قبل 3 أيام من الموعد', active: true },
              { label: 'صياغة الرسائل بالذكاء الاصطناعي', desc: 'مقترحات رسائل شخصية', active: true },
              { label: 'تنبيهات الصندوق', desc: 'موافقات وطلبات المنح', active: true },
            ].map((setting, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '12px', background: 'rgba(255,255,255,0.03)',
                borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)',
              }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#E8E2D9' }}>{setting.label}</div>
                  <div style={{ fontSize: '11px', color: '#9A928A', marginTop: '2px' }}>{setting.desc}</div>
                </div>
                <div style={{
                  width: '40px', height: '22px',
                  background: setting.active ? 'linear-gradient(135deg, var(--nasab-gold-deep), var(--nasab-gold))' : 'rgba(255,255,255,0.1)',
                  borderRadius: '999px', position: 'relative', cursor: 'pointer',
                  border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)', flexShrink: 0,
                }}>
                  <div style={{
                    width: '16px', height: '16px', background: 'white',
                    borderRadius: '50%', position: 'absolute',
                    top: '2px', right: setting.active ? '2px' : '20px',
                    transition: 'right 0.3s ease',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
