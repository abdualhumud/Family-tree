'use client';

import { Tenant } from '@/lib/tenants';
import { familyStats, familyNews, notifications, liveEvents, familyMembers } from '@/lib/data';

interface MobileHomeProps {
  tenant: Tenant;
  onTabChange: (tab: string) => void;
}

const typeColors: Record<string, string> = {
  announcement: '#C9A84C', achievement: '#4CAF79',
  event: '#6ab0e8', memorial: '#9B8EA0', live: '#e74c3c',
};
const typeIcons: Record<string, string> = {
  announcement: '📣', achievement: '🏆',
  event: '📅', memorial: '🕯️', live: '🔴',
};

export default function MobileHome({ tenant, onTabChange }: MobileHomeProps) {
  const p = tenant.theme;
  const todayBirthday = familyMembers.find(m => m.isAlive && m.birthYear && (2026 - m.birthYear) % 5 === 0);
  const liveNow = liveEvents.find(e => e.isLive);

  return (
    <div style={{ overflowY: 'auto', paddingBottom: '88px', background: p.bg }}>

      {/* ── HERO BANNER ── */}
      <div style={{
        margin: '12px',
        borderRadius: '20px',
        background: p.gradientHero,
        border: `1px solid ${p.border}`,
        padding: '20px 18px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Arabesque pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60' viewBox='0 0 60 60'%3E%3Cpolygon points='30,4 36,14 48,14 39,22 42,34 30,26 18,34 21,22 12,14 24,14' fill='none' stroke='%23${p.primary.replace('#','')}' stroke-width='0.4' opacity='${p.patternOpacity}'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div>
              <div style={{ fontSize: '11px', color: p.textMuted, marginBottom: '3px' }}>مرحباً، خالد الأمين 👋</div>
              <div style={{ fontSize: '20px', fontWeight: '900', color: p.text, fontFamily: p.fontDisplay, lineHeight: 1.1 }}>
                {tenant.nameAr}
              </div>
              <div style={{ fontSize: '11px', color: p.primary, marginTop: '3px', fontStyle: 'italic' }}>
                {tenant.taglineAr}
              </div>
            </div>
            <div style={{
              width: '48px', height: '48px',
              background: `linear-gradient(135deg, ${p.primaryDark}, ${p.primary})`,
              borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '24px', boxShadow: `0 6px 16px ${p.primaryGlow}`,
              flexShrink: 0,
            }}>{tenant.logoEmoji}</div>
          </div>

          {/* Quick Stats Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {[
              { icon: '👥', value: tenant.totalMembers.toLocaleString('en-US'), label: 'فرد' },
              { icon: '🌳', value: '5', label: 'أجيال' },
              { icon: '💼', value: familyStats.businesses.toString(), label: 'مشروع' },
            ].map((s, i) => (
              <div key={i} style={{
                background: `rgba(255,255,255,0.06)`,
                borderRadius: '12px', padding: '10px 8px', textAlign: 'center',
                border: `1px solid ${p.border}`,
                backdropFilter: 'blur(8px)',
              }}>
                <div style={{ fontSize: '16px', marginBottom: '2px' }}>{s.icon}</div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: p.primary, fontFamily: p.fontDisplay, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontSize: '10px', color: p.textMuted, marginTop: '1px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── LIVE BADGE ── */}
      {liveNow && (
        <div style={{ padding: '0 12px', marginBottom: '12px' }}>
          <button onClick={() => onTabChange('diwaniya')} style={{
            width: '100%',
            background: 'rgba(231,76,60,0.1)',
            border: '1px solid rgba(231,76,60,0.3)',
            borderRadius: '14px', padding: '12px 16px',
            display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}>
            <div style={{
              width: '44px', height: '44px', flexShrink: 0,
              background: 'linear-gradient(135deg, #8B1A1A, #E74C3C)',
              borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px',
            }}>🎙️</div>
            <div style={{ flex: 1, textAlign: 'right' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '3px' }}>
                <span className="live-indicator" style={{ fontSize: '10px' }}><span className="live-dot" />مباشر الآن</span>
                <span style={{ fontSize: '10px', color: '#9A928A' }}>👁️ {liveNow.viewers}</span>
              </div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#FAFAF8', fontFamily: p.fontDisplay }}>{liveNow.title}</div>
              <div style={{ fontSize: '11px', color: '#9A928A' }}>{liveNow.host}</div>
            </div>
            <div style={{ fontSize: '20px', color: p.primary }}>◀</div>
          </button>
        </div>
      )}

      {/* ── TODAY'S HIGHLIGHT ── */}
      {todayBirthday && (
        <div style={{ padding: '0 12px', marginBottom: '12px' }}>
          <div style={{
            background: `linear-gradient(135deg, ${p.primary}15, ${p.primary}05)`,
            border: `1px solid ${p.primary}30`,
            borderRadius: '14px', padding: '14px 16px',
            display: 'flex', gap: '12px', alignItems: 'center',
          }}>
            <div style={{ fontSize: '32px' }}>🎂</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '11px', color: p.textMuted, marginBottom: '2px' }}>عيد ميلاد اليوم</div>
              <div style={{ fontSize: '14px', fontWeight: '700', color: p.text, fontFamily: p.fontDisplay }}>{todayBirthday.name}</div>
              <div style={{ fontSize: '11px', color: p.textMuted }}>
                {todayBirthday.birthYear && 2026 - todayBirthday.birthYear} عاماً • {todayBirthday.city}
              </div>
            </div>
            <button style={{
              background: `linear-gradient(135deg, ${p.primaryDark}, ${p.primary})`,
              border: 'none', borderRadius: '10px', padding: '8px 14px',
              color: '#fff', fontSize: '12px', fontWeight: '700', cursor: 'pointer',
              fontFamily: p.fontBody, flexShrink: 0,
            }}>تهنئة 🎉</button>
          </div>
        </div>
      )}

      {/* ── QUICK ACTIONS ── */}
      <div style={{ padding: '0 12px', marginBottom: '16px' }}>
        <div style={{ fontSize: '13px', fontWeight: '700', color: p.primary, marginBottom: '10px', fontFamily: p.fontDisplay }}>
          ⚡ وصول سريع
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {[
            { icon: '🌳', label: 'الشجرة',     tab: 'tree',      color: '#2D6A4F' },
            { icon: '💰', label: 'المبرّة',     tab: 'mabarrah',  color: '#E67E22' },
            { icon: '💼', label: 'الأعمال',     tab: 'ecosystem', color: '#1A3A5C' },
            { icon: '📜', label: 'التراث',      tab: 'heritage',  color: 'var(--nasab-gold-deep)' },
          ].map((a, i) => (
            <button key={i} onClick={() => onTabChange(a.tab)} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
              padding: '14px 8px',
              background: `${a.color}15`,
              border: `1px solid ${a.color}30`,
              borderRadius: '14px', cursor: 'pointer',
              transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.05)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
            >
              <div style={{ fontSize: '22px' }}>{a.icon}</div>
              <div style={{ fontSize: '11px', fontWeight: '600', color: p.text, fontFamily: p.fontBody }}>{a.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* ── SILAT AL-RAHIM ALERTS ── */}
      {notifications.filter(n => n.priority === 'high').length > 0 && (
        <div style={{ padding: '0 12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ fontSize: '13px', fontWeight: '700', color: p.primary, fontFamily: p.fontDisplay }}>🤲 صلة الرحم</div>
            <button onClick={() => onTabChange('alerts')} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: '12px', color: p.textMuted,
            }}>عرض الكل ◀</button>
          </div>
          <div style={{
            background: `rgba(231,76,60,0.08)`,
            border: '1px solid rgba(231,76,60,0.2)',
            borderRadius: '14px', padding: '14px 16px',
          }}>
            {notifications.filter(n => n.priority === 'high').slice(0, 2).map((n, i) => (
              <div key={i} style={{
                display: 'flex', gap: '10px', alignItems: 'flex-start',
                padding: `${i > 0 ? '10px 0 0' : '0'}`,
                borderTop: i > 0 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              }}>
                <span style={{ fontSize: '18px', marginTop: '1px' }}>
                  {n.type === 'birthday' ? '🎂' : n.type === 'fund' ? '💰' : '🔔'}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', color: p.text, lineHeight: 1.4, fontFamily: p.fontBody }}>{n.message}</div>
                  <div style={{ fontSize: '10px', color: p.textMuted, marginTop: '2px' }}>{n.time}</div>
                </div>
                <div style={{ width: '7px', height: '7px', background: '#e74c3c', borderRadius: '50%', marginTop: '4px', flexShrink: 0 }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── FUND SNAPSHOT ── */}
      <div style={{ padding: '0 12px', marginBottom: '16px' }}>
        <button onClick={() => onTabChange('mabarrah')} style={{
          width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'right',
        }}>
          <div style={{
            background: p.surface, border: `1px solid ${p.border}`,
            borderTop: `2px solid ${p.primary}`,
            borderRadius: '14px', padding: '16px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div style={{ fontSize: '13px', fontWeight: '700', color: p.primary, fontFamily: p.fontDisplay }}>
                💰 صندوق المبرّة
              </div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: p.success, fontFamily: p.fontDisplay }}>
                {(familyStats.fundBalance / 1000).toFixed(0)}K <span style={{ fontSize: '10px', color: p.textMuted }}>ر.س</span>
              </div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '999px', height: '6px', overflow: 'hidden', marginBottom: '8px' }}>
              <div style={{
                background: `linear-gradient(90deg, ${p.primaryDark}, ${p.primary})`,
                borderRadius: '999px', height: '100%', width: '73%',
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '10px', color: p.textMuted }}>73٪ من الهدف السنوي</span>
              <span style={{ fontSize: '10px', color: '#e74c3c' }}>3 طلبات بانتظار الموافقة</span>
            </div>
          </div>
        </button>
      </div>

      {/* ── NEWS FEED (Mobile Cards) ── */}
      <div style={{ padding: '0 12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <div style={{ fontSize: '13px', fontWeight: '700', color: p.primary, fontFamily: p.fontDisplay }}>
            📰 آخر الأخبار
          </div>
          <button onClick={() => onTabChange('diwaniya')} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '12px', color: p.textMuted,
          }}>الكل ◀</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {familyNews.slice(0, 4).map(news => (
            <div key={news.id} style={{
              background: p.surface,
              border: `1px solid ${p.border}`,
              borderRight: `3px solid ${typeColors[news.type]}`,
              borderRadius: '14px', padding: '14px',
              transition: 'all 0.2s ease',
            }}>
              {/* Author */}
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{
                  width: '36px', height: '36px', flexShrink: 0,
                  background: `${typeColors[news.type]}20`,
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '14px', fontWeight: '700', color: p.text,
                  border: `1px solid ${typeColors[news.type]}30`,
                }}>{news.author.charAt(0)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: p.text, fontFamily: p.fontDisplay }}>{news.author}</div>
                  <div style={{ fontSize: '10px', color: p.textMuted }}>{news.authorRole} • {news.time}</div>
                </div>
                {news.type === 'live' ? (
                  <span className="live-indicator" style={{ fontSize: '9px' }}><span className="live-dot" />LIVE</span>
                ) : (
                  <span style={{
                    background: `${typeColors[news.type]}15`, color: typeColors[news.type],
                    border: `1px solid ${typeColors[news.type]}25`,
                    padding: '2px 7px', borderRadius: '999px', fontSize: '10px', fontWeight: '700',
                  }}>{typeIcons[news.type]}</span>
                )}
              </div>

              {/* Content */}
              <p style={{
                fontSize: '13px', color: p.text, lineHeight: 1.6,
                fontFamily: p.fontBody, marginBottom: '10px',
              }}>
                {news.content.slice(0, 120)}{news.content.length > 120 ? '...' : ''}
              </p>

              {/* Reactions */}
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                {[
                  { icon: '❤️', count: news.reactions.heart },
                  { icon: '👏', count: news.reactions.clap },
                  { icon: '🤲', count: news.reactions.prayer },
                ].map((r, i) => (
                  <button key={i} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    display: 'flex', gap: '4px', alignItems: 'center',
                    fontSize: '12px', color: p.textMuted,
                  }}>{r.icon} {r.count}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom padding for nav bar */}
      <div style={{ height: '16px' }} />
    </div>
  );
}
