'use client';

import { familyStats, familyNews, notifications, liveEvents, familyMembers } from '@/lib/data';
import { useTenant } from '@/lib/tenant-context';

interface HomeDashboardProps {
  onTabChange: (tab: string) => void;
}

const typeColors: Record<string, string> = {
  announcement: '#C9A84C',
  achievement:  '#4CAF79',
  event:        '#6ab0e8',
  memorial:     '#9B8EA0',
  live:         '#e74c3c',
};

const typeLabels: Record<string, string> = {
  announcement: '📣 إعلان',
  achievement:  '🏆 إنجاز',
  event:        '📅 فعالية',
  memorial:     '🕯️ وفاة',
  live:         '🔴 مباشر',
};

export default function HomeDashboard({ onTabChange }: HomeDashboardProps) {
  const tenant = useTenant();
  const recentAchievers = familyMembers.filter(m => m.achievements && m.achievements.length > 0).slice(0, 4);

  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1400px', margin: '0 auto' }}>

      {/* ── HERO STATS ROW ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {[
          { icon: '👥', label: 'أفراد العائلة', value: familyStats.totalMembers.toLocaleString('en-US'), sub: `في ${familyStats.cities} مدينة`, color: 'var(--nasab-gold)' },
          { icon: '🌳', label: 'الأجيال', value: familyStats.generations.toString(), sub: 'جيل موثق في الشجرة', color: '#4CAF79' },
          { icon: '💼', label: 'المشاريع التجارية', value: familyStats.businesses.toString(), sub: 'شركة وسجل تجاري', color: '#6ab0e8' },
          { icon: '💰', label: 'رصيد صندوق المبرّة', value: `${(familyStats.fundBalance / 1000).toFixed(0)}K ر.س`, sub: 'الرصيد الحالي للصندوق', color: '#E67E22' },
        ].map((stat, i) => (
          <div key={i} className="stat-card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>{stat.icon}</div>
            <div style={{ fontSize: '26px', fontWeight: '800', color: stat.color, fontFamily: 'Tajawal, sans-serif', lineHeight: 1 }}>{stat.value}</div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#E8E2D9', marginTop: '6px' }}>{stat.label}</div>
            <div style={{ fontSize: '11px', color: '#9A928A', marginTop: '3px' }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* ── MAIN CONTENT GRID ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '20px' }}>

        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* MINI TREE PREVIEW */}
          <div className="glass-card arabesque-bg" style={{ padding: '24px', cursor: 'pointer' }} onClick={() => onTabChange('tree')}>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>🌳 شجرة العائلة التفاعلية</div>
                  <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '2px' }}>{tenant.nameAr} — 5 أجيال موثقة</div>
                </div>
                <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '12px' }} onClick={() => onTabChange('tree')}>
                  استكشف الشجرة ←
                </button>
              </div>

              {/* Mini Tree Visualization */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                {/* Gen 1 */}
                <div style={{ display: 'flex', gap: '0', flexDirection: 'column', alignItems: 'center' }}>
                  <TreeNodeMini name="إبراهيم الأمين" gen={1} isRoot alive={false} />
                </div>
                <div style={{ width: '1px', height: '16px', background: 'rgba(var(--nasab-gold-rgb), 0.4)' }} />
                {/* Gen 2 */}
                <div style={{ display: 'flex', gap: '32px', alignItems: 'center', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', width: '80%', height: '1px', background: 'rgba(var(--nasab-gold-rgb), 0.3)' }} />
                  <TreeNodeMini name="عبدالله" gen={2} alive={false} />
                  <TreeNodeMini name="محمد" gen={2} alive={false} />
                  <TreeNodeMini name="سعد" gen={2} alive={false} />
                </div>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  {['خالد', 'سلطان', 'نورة', 'أحمد', 'فيصل', 'ناصر', 'عمر'].map(n => (
                    <TreeNodeMini key={n} name={n} gen={3} alive />
                  ))}
                </div>
                <div style={{ fontSize: '11px', color: '#9A928A', marginTop: '4px' }}>... +{familyStats.totalMembers - 20} فرد آخر في الجيلين الرابع والخامس</div>
              </div>

              {/* Quick Stats Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px' }}>
                {[
                  { label: 'الجيل الأول', value: '1880', icon: '🕰️' },
                  { label: 'نسبة التسجيل', value: '87٪', icon: '✅' },
                  { label: 'دول التواجد', value: familyStats.countries.toString(), icon: '🌍' },
                ].map((item, i) => (
                  <div key={i} style={{ background: 'rgba(var(--nasab-gold-rgb), 0.06)', borderRadius: '10px', padding: '12px', textAlign: 'center' }}>
                    <div style={{ fontSize: '16px' }}>{item.icon}</div>
                    <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--nasab-gold)' }}>{item.value}</div>
                    <div style={{ fontSize: '11px', color: '#9A928A' }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* NEWS FEED */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>📰 آخر أخبار العائلة</div>
              <button className="btn-ghost" style={{ padding: '6px 14px', fontSize: '12px' }} onClick={() => onTabChange('diwaniya')}>عرض الكل</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {familyNews.slice(0, 4).map((news) => (
                <div key={news.id} style={{
                  padding: '14px',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: '12px',
                  border: `1px solid ${news.pinned ? 'rgba(var(--nasab-gold-rgb), 0.3)' : 'rgba(255,255,255,0.05)'}`,
                  borderRight: `3px solid ${typeColors[news.type]}`,
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.06)'}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.03)'}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <div style={{
                        width: '32px', height: '32px',
                        background: `linear-gradient(135deg, ${typeColors[news.type]}30, ${typeColors[news.type]}15)`,
                        borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '14px', border: `1px solid ${typeColors[news.type]}30`,
                        flexShrink: 0,
                      }}>
                        {news.author.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: '600', color: '#E8E2D9' }}>{news.author}</div>
                        <div style={{ fontSize: '10px', color: '#9A928A' }}>{news.authorRole}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      {news.pinned && <span className="badge badge-gold" style={{ fontSize: '10px' }}>📌 مثبت</span>}
                      {news.type === 'live' && (
                        <span className="live-indicator">
                          <span className="live-dot" />LIVE
                        </span>
                      )}
                      {news.type !== 'live' && <span className="badge" style={{ background: `${typeColors[news.type]}15`, color: typeColors[news.type], border: `1px solid ${typeColors[news.type]}30`, fontSize: '10px' }}>{typeLabels[news.type]}</span>}
                    </div>
                  </div>

                  <p style={{ fontSize: '13px', color: '#E8E2D9', lineHeight: 1.6, fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>
                    {news.content.length > 140 ? news.content.slice(0, 140) + '...' : news.content}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      {[
                        { icon: '❤️', count: news.reactions.heart },
                        { icon: '👏', count: news.reactions.clap },
                        { icon: '🤲', count: news.reactions.prayer },
                      ].map((r, i) => (
                        <button key={i} style={{
                          background: 'none', border: 'none', cursor: 'pointer',
                          display: 'flex', gap: '4px', alignItems: 'center',
                          fontSize: '12px', color: '#9A928A',
                        }}>
                          <span>{r.icon}</span> <span>{r.count}</span>
                        </button>
                      ))}
                    </div>
                    <span style={{ fontSize: '11px', color: '#9A928A' }}>{news.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* LIVE EVENT */}
          {liveEvents.filter(e => e.isLive).map(event => (
            <div key={event.id} className="glass-card" style={{ padding: '16px', cursor: 'pointer' }} onClick={() => onTabChange('diwaniya')}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span className="live-indicator"><span className="live-dot" />مباشر الآن</span>
                <span style={{ fontSize: '11px', color: '#9A928A' }}>👁️ {event.viewers}</span>
              </div>
              <div style={{
                height: '100px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #1A3A5C, #2D4A3E)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '32px', marginBottom: '10px',
                border: '1px solid rgba(231,76,60,0.3)',
                position: 'relative', overflow: 'hidden',
              }}>
                🎙️
                <div style={{
                  position: 'absolute', bottom: '6px', left: '8px',
                  background: 'rgba(0,0,0,0.7)', borderRadius: '6px',
                  padding: '2px 8px', fontSize: '10px', color: '#fff',
                }}>
                  {event.startTime}
                </div>
              </div>
              <div style={{ fontSize: '13px', fontWeight: '600', color: '#E8E2D9', marginBottom: '4px', fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>{event.title}</div>
              <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '12px' }}>{event.host}</div>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '9px' }}>
                انضم للبث ▶
              </button>
            </div>
          ))}

          {/* BIRTHDAYS TODAY */}
          <div className="glass-card" style={{ padding: '16px' }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '12px', fontFamily: 'Tajawal, sans-serif' }}>🎂 أعياد ميلاد اليوم</div>
            {[
              { name: 'د. خالد عبدالله', age: 81, city: 'الرياض' },
              { name: 'نورة الأمين', age: 71, city: 'الرياض' },
            ].map((b, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <div style={{
                  width: '36px', height: '36px',
                  background: 'linear-gradient(135deg, rgba(var(--nasab-gold-rgb), 0.3), rgba(var(--nasab-gold-rgb), 0.1))',
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '16px', border: '1px solid rgba(var(--nasab-gold-rgb), 0.3)', flexShrink: 0,
                }}>🎂</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#E8E2D9' }}>{b.name}</div>
                  <div style={{ fontSize: '11px', color: '#9A928A' }}>{b.age} عاماً • {b.city}</div>
                </div>
                <button style={{
                  background: 'rgba(var(--nasab-gold-rgb), 0.15)', border: '1px solid rgba(var(--nasab-gold-rgb), 0.3)',
                  borderRadius: '8px', padding: '5px 10px', cursor: 'pointer',
                  fontSize: '11px', color: 'var(--nasab-gold)',
                }}>تهنئة</button>
              </div>
            ))}
          </div>

          {/* FUND SNAPSHOT */}
          <div className="glass-card" style={{ padding: '16px', cursor: 'pointer' }} onClick={() => onTabChange('mabarrah')}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '12px', fontFamily: 'Tajawal, sans-serif' }}>💰 صندوق المبرّة</div>
            <div style={{ textAlign: 'center', marginBottom: '14px' }}>
              <div style={{ fontSize: '10px', color: '#9A928A', marginBottom: '4px' }}>الرصيد الحالي</div>
              <div style={{ fontSize: '22px', fontWeight: '800', color: '#4CAF79' }}>
                {familyStats.fundBalance.toLocaleString('en-US')} <span style={{ fontSize: '12px', color: '#9A928A' }}>ر.س</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
              <div style={{ flex: 1, background: 'rgba(76,175,121,0.1)', borderRadius: '8px', padding: '10px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#9A928A' }}>الدخل الشهري</div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: '#4CAF79' }}>{familyStats.monthlyIncome.toLocaleString('en-US')}</div>
              </div>
              <div style={{ flex: 1, background: 'rgba(231,76,60,0.08)', borderRadius: '8px', padding: '10px', textAlign: 'center' }}>
                <div style={{ fontSize: '11px', color: '#9A928A' }}>المصروفات</div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: '#e74c3c' }}>34,500</div>
              </div>
            </div>
            <div style={{ marginBottom: '6px', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '11px', color: '#9A928A' }}>هدف الصندوق السنوي</span>
              <span style={{ fontSize: '11px', color: 'var(--nasab-gold)' }}>73٪</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: '73%' }} />
            </div>
            <div style={{ fontSize: '10px', color: '#9A928A', marginTop: '6px', textAlign: 'center' }}>12 طلب منحة • 3 بانتظار الموافقة</div>
          </div>

          {/* SILAT AL-RAHIM ALERTS */}
          <div className="glass-card" style={{ padding: '16px' }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '12px', fontFamily: 'Tajawal, sans-serif' }}>🤲 صلة الرحم</div>
            {notifications.slice(0, 3).map((n, i) => (
              <div key={i} style={{
                padding: '9px 0',
                borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                display: 'flex', gap: '8px', alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: '16px', flexShrink: 0, marginTop: '1px' }}>
                  {n.type === 'birthday' ? '🎂' : n.type === 'achievement' ? '🏆' : n.type === 'event' ? '📅' : n.type === 'fund' ? '💰' : '💬'}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', color: '#E8E2D9', lineHeight: 1.4, fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>{n.message}</div>
                  <div style={{ fontSize: '10px', color: '#9A928A', marginTop: '3px' }}>{n.time}</div>
                </div>
                {n.priority === 'high' && <div style={{ width: '7px', height: '7px', background: '#e74c3c', borderRadius: '50%', marginTop: '4px', flexShrink: 0 }} />}
              </div>
            ))}
            <button className="btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: '10px', padding: '8px', fontSize: '12px' }}>
              عرض جميع التنبيهات
            </button>
          </div>

          {/* ACHIEVERS */}
          <div className="glass-card" style={{ padding: '16px' }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '12px', fontFamily: 'Tajawal, sans-serif' }}>🏆 المتميزون من العائلة</div>
            {recentAchievers.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '8px 0', borderBottom: i < recentAchievers.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                <div style={{
                  width: '32px', height: '32px',
                  background: `linear-gradient(135deg, hsl(${i * 60},50%,30%), hsl(${i * 60},60%,20%))`,
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '13px', fontWeight: '700', color: '#FAFAF8', flexShrink: 0,
                }}>{m.name.charAt(0)}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: '#E8E2D9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.name}</div>
                  <div style={{ fontSize: '10px', color: '#9A928A' }}>{m.achievements?.[0]}</div>
                </div>
                <span style={{ fontSize: '14px' }}>⭐</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TreeNodeMini({ name, gen, isRoot = false, alive }: { name: string; gen: number; isRoot?: boolean; alive: boolean }) {
  const size = isRoot ? 44 : gen === 2 ? 36 : 28;
  const fontSize = isRoot ? 12 : gen === 2 ? 11 : 10;
  return (
    <div style={{
      width: `${size}px`, height: `${size}px`,
      background: alive
        ? `linear-gradient(135deg, rgba(var(--nasab-gold-rgb), 0.3), rgba(var(--nasab-gold-rgb), 0.1))`
        : `rgba(100,100,100,0.2)`,
      borderRadius: '50%',
      border: alive ? '2px solid rgba(var(--nasab-gold-rgb), 0.5)' : '2px solid rgba(100,100,100,0.3)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: `${fontSize}px`, color: alive ? 'var(--nasab-gold-light)' : '#9A928A',
      fontWeight: '600', cursor: 'pointer',
      boxShadow: alive ? '0 0 8px rgba(var(--nasab-gold-rgb), 0.3)' : 'none',
      transition: 'all 0.2s ease',
      flexShrink: 0,
    }}
      title={name}
    >
      {name.charAt(0)}
    </div>
  );
}
