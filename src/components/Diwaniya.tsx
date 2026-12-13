'use client';

import { QuickDialog, useToast } from '@/components/ui/QuickDialog';
import { useState } from 'react';
import { familyNews, galleryItems, liveEvents, FamilyNews, GalleryItem } from '@/lib/data';

type DiwaniyaTab = 'feed' | 'gallery' | 'live' | 'forum';

const typeColors: Record<string, string> = {
  announcement: '#C9A84C',
  achievement: '#4CAF79',
  event: '#6ab0e8',
  memorial: '#9B8EA0',
  live: '#e74c3c',
};
const typeLabels: Record<string, string> = {
  announcement: '📣 إعلان',
  achievement: '🏆 إنجاز',
  event: '📅 فعالية',
  memorial: '🕯️ وفاة',
  live: '🔴 مباشر',
};

const forumThreads = [
  { id: 'f1', category: 'التراث', title: 'قصص الجدّ إبراهيم — ما سمعتموه من آبائكم', replies: 34, views: 289, author: 'خالد الأمين', time: 'منذ يومين', pinned: true },
  { id: 'f2', category: 'الأعمال', title: 'فرصة شراكة في مشروع عقاري بجدة — من يهتم؟', replies: 12, views: 98, author: 'يوسف الأمين', time: 'منذ 3 أيام', pinned: false },
  { id: 'f3', category: 'الشباب', title: 'نادي القراءة الشهري — كتاب الشهر: "ماذا يريد العرب؟"', replies: 19, views: 134, author: 'محمد خالد', time: 'منذ 5 أيام', pinned: false },
  { id: 'f4', category: 'المجلس', title: 'مقترح: إنشاء أكاديمية تعليمية لأبناء العائلة', replies: 41, views: 412, author: 'سلطان الأمين', time: 'منذ أسبوع', pinned: true },
  { id: 'f5', category: 'التراث', title: 'هل لدى أحد صور قديمة من الخمسينيات؟', replies: 8, views: 67, author: 'نورة الأمين', time: 'منذ أسبوعين', pinned: false },
];

const categoryColors: Record<string, string> = {
  'التراث': '#C9A84C',
  'الأعمال': '#6ab0e8',
  'الشباب': '#4CAF79',
  'المجلس': '#E67E22',
};

export default function Diwaniya() {
  const [activeTab, setActiveTab] = useState<DiwaniyaTab>('feed');
  const [newPost, setNewPost] = useState('');
  const [selectedPost, setSelectedPost] = useState<FamilyNews | null>(null);
  const [threads, setThreads] = useState(forumThreads);
  const [forumCat, setForumCat] = useState('الكل');
  const [topicOpen, setTopicOpen] = useState(false);
  const [showAllOnline, setShowAllOnline] = useState(false);
  const { toast, toastNode } = useToast();
  const [feedFilter, setFeedFilter] = useState<'all' | FamilyNews['type']>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [reactions, setReactions] = useState<Record<string, Record<string, number>>>({});

  const handleReaction = (postId: string, type: 'heart' | 'clap' | 'prayer') => {
    setReactions(prev => ({
      ...prev,
      [postId]: { ...prev[postId], [type]: (prev[postId]?.[type] || 0) + 1 },
    }));
  };

  const tabs: { id: DiwaniyaTab; icon: string; label: string; count?: number }[] = [
    { id: 'feed', icon: '📰', label: 'الأخبار', count: familyNews.length },
    { id: 'gallery', icon: '📸', label: 'المعرض', count: galleryItems.length },
    { id: 'live', icon: '📡', label: 'البث المباشر', count: liveEvents.filter(e => e.isLive).length },
    { id: 'forum', icon: '💬', label: 'المنتدى', count: forumThreads.length },
  ];

  return (
    <div className="resp-stack" style={{ display: 'flex', height: 'var(--page-h)', overflow: 'hidden' }}>

      {/* MAIN AREA */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* SUB-TABS */}
        <div style={{
          display: 'flex', gap: '0',
          background: 'rgba(28,25,22,0.9)',
          borderBottom: '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
          padding: '0 24px',
          flexShrink: 0,
        }}>
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              padding: '14px 18px',
              background: 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none', cursor: 'pointer',
              borderBottom: activeTab === tab.id ? '2px solid var(--nasab-gold)' : '2px solid transparent',
              color: activeTab === tab.id ? 'var(--nasab-gold)' : '#9A928A',
              fontSize: '13px', fontWeight: activeTab === tab.id ? '700' : '500',
              fontFamily: 'IBM Plex Sans Arabic, sans-serif',
              transition: 'all 0.2s ease',
            }}>
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span style={{
                  background: activeTab === tab.id ? 'rgba(var(--nasab-gold-rgb), 0.2)' : 'rgba(255,255,255,0.06)',
                  color: activeTab === tab.id ? 'var(--nasab-gold)' : '#9A928A',
                  padding: '1px 7px', borderRadius: '999px', fontSize: '10px', fontWeight: '700',
                }}>{tab.count}</span>
              )}
            </button>
          ))}
        </div>

        {/* CONTENT AREA */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>

          {/* ── NEWS FEED ── */}
          {activeTab === 'feed' && (
            <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>

              {/* Compose Box */}
              <div className="glass-card" style={{ padding: '18px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '40px', height: '40px', flexShrink: 0,
                    background: 'linear-gradient(135deg, rgba(var(--nasab-gold-rgb), 0.3), rgba(var(--nasab-gold-rgb), 0.1))',
                    borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '16px', fontWeight: '700', border: '2px solid rgba(var(--nasab-gold-rgb), 0.3)',
                  }}>خ</div>
                  <div style={{ flex: 1 }}>
                    <textarea
                      className="nasab-input"
                      placeholder="شاركوا أخبار العائلة... ماذا يدور في بالك؟"
                      value={newPost}
                      onChange={e => setNewPost(e.target.value)}
                      rows={3}
                      style={{ resize: 'none', fontSize: '13px', lineHeight: 1.6 }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {['📷 صورة', '🎥 فيديو', '📅 فعالية', '📎 ملف'].map((a, i) => (
                          <button key={i} style={{
                            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '8px', padding: '5px 10px', cursor: 'pointer',
                            color: '#9A928A', fontSize: '11px',
                          }}>{a}</button>
                        ))}
                      </div>
                      <button className="btn-primary" style={{ padding: '8px 18px', fontSize: '13px' }}>
                        نشر ←
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Filter Row */}
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: '#9A928A' }}>تصفية:</span>
                {([
                  ['all', 'الكل'], ['announcement', '📣 إعلانات'], ['achievement', '🏆 إنجازات'],
                  ['event', '📅 فعاليات'], ['memorial', '🕯️ تعازي'],
                ] as const).map(([key, label]) => {
                  const on = feedFilter === key;
                  return (
                    <button key={key} onClick={() => setFeedFilter(key)} style={{
                      padding: '5px 12px', borderRadius: '999px', fontSize: '12px', cursor: 'pointer',
                      background: on ? 'rgba(var(--nasab-gold-rgb), 0.2)' : 'rgba(255,255,255,0.04)',
                      border: on ? '1px solid rgba(var(--nasab-gold-rgb), 0.4)' : '1px solid rgba(255,255,255,0.06)',
                      color: on ? 'var(--nasab-gold)' : '#9A928A',
                    }}>{label}</button>
                  );
                })}
              </div>

              {/* Posts */}
              {familyNews.filter(n => feedFilter === 'all' || n.type === feedFilter).map(news => (
                <div key={news.id} className="glass-card" style={{ padding: '20px', cursor: 'pointer' }}
                  onClick={() => setSelectedPost(news)}>

                  {/* Pinned Banner */}
                  {news.pinned && (
                    <div style={{
                      display: 'flex', gap: '6px', alignItems: 'center',
                      fontSize: '11px', color: 'var(--nasab-gold)', marginBottom: '12px',
                      padding: '6px 10px', background: 'rgba(var(--nasab-gold-rgb), 0.08)',
                      borderRadius: '8px', border: '1px solid rgba(var(--nasab-gold-rgb), 0.15)',
                    }}>
                      📌 <span>منشور مثبت من المجلس</span>
                    </div>
                  )}

                  {/* Author Row */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <div style={{
                        width: '44px', height: '44px', flexShrink: 0,
                        background: `linear-gradient(135deg, ${typeColors[news.type]}40, ${typeColors[news.type]}15)`,
                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '18px', fontWeight: '700', color: '#FAFAF8',
                        border: `2px solid ${typeColors[news.type]}40`,
                      }}>{news.author.charAt(0)}</div>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif' }}>{news.author}</div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '2px' }}>
                          <span style={{ fontSize: '11px', color: '#9A928A' }}>{news.authorRole}</span>
                          <span style={{ color: '#3A3530', fontSize: '10px' }}>•</span>
                          <span style={{ fontSize: '11px', color: '#9A928A' }}>{news.time}</span>
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      {news.type === 'live' ? (
                        <span className="live-indicator"><span className="live-dot" />LIVE</span>
                      ) : (
                        <span className="badge" style={{
                          background: `${typeColors[news.type]}15`,
                          color: typeColors[news.type],
                          border: `1px solid ${typeColors[news.type]}30`,
                        }}>{typeLabels[news.type]}</span>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <p style={{
                    fontSize: '14px', color: '#E8E2D9', lineHeight: 1.75,
                    fontFamily: 'IBM Plex Sans Arabic, sans-serif', marginBottom: '16px',
                  }}>{news.content}</p>

                  {/* Separator */}
                  <div className="gold-divider" />

                  {/* Reactions */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {[
                        { icon: '❤️', type: 'heart' as const, label: 'أحببت', base: news.reactions.heart },
                        { icon: '👏', type: 'clap' as const, label: 'أحسنت', base: news.reactions.clap },
                        { icon: '🤲', type: 'prayer' as const, label: 'دعاء', base: news.reactions.prayer },
                      ].map(r => (
                        <button key={r.type}
                          onClick={e => { e.stopPropagation(); handleReaction(news.id, r.type); }}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '6px',
                            padding: '6px 12px', borderRadius: '8px',
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.06)',
                            cursor: 'pointer', fontSize: '13px', color: '#E8E2D9',
                            transition: 'all 0.2s ease',
                          }}
                          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = 'rgba(var(--nasab-gold-rgb), 0.1)'}
                          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.04)'}
                        >
                          {r.icon}
                          <span style={{ fontSize: '12px', color: '#9A928A' }}>
                            {r.base + (reactions[news.id]?.[r.type] || 0)}
                          </span>
                        </button>
                      ))}
                    </div>
                    <button style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: '#9A928A', fontSize: '12px', display: 'flex', gap: '6px', alignItems: 'center',
                    }}>💬 <span>تعليق</span></button>
                  </div>
                </div>
              ))}

              {familyNews.filter(n => feedFilter === 'all' || n.type === feedFilter).length === 0 && (
                <div className="glass-card" style={{ padding: '32px', textAlign: 'center', color: '#9A928A', fontSize: '13px' }}>
                  لا توجد منشورات في هذا التصنيف بعد
                </div>
              )}

              {/* Post detail modal */}
              {selectedPost && (
                <div role="dialog" aria-modal="true" onClick={() => setSelectedPost(null)}
                  style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
                  <div className="glass-card" onClick={e => e.stopPropagation()}
                    style={{ width: 'min(560px, 100%)', maxHeight: '88vh', overflowY: 'auto', padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif' }}>{selectedPost.author}</div>
                        <div style={{ fontSize: '11px', color: '#9A928A' }}>{selectedPost.authorRole} • {selectedPost.time}</div>
                      </div>
                      <span className="badge" style={{ background: `${typeColors[selectedPost.type]}15`, color: typeColors[selectedPost.type], border: `1px solid ${typeColors[selectedPost.type]}30` }}>
                        {typeLabels[selectedPost.type]}
                      </span>
                    </div>
                    <p style={{ fontSize: '14px', color: '#E8E2D9', lineHeight: 1.9, fontFamily: 'IBM Plex Sans Arabic, sans-serif', marginBottom: '16px' }}>{selectedPost.content}</p>
                    <div style={{ display: 'flex', gap: '14px', fontSize: '13px', color: '#E8E2D9', marginBottom: '18px' }}>
                      <span>❤️ {selectedPost.reactions.heart + (reactions[selectedPost.id]?.heart || 0)}</span>
                      <span>👏 {selectedPost.reactions.clap + (reactions[selectedPost.id]?.clap || 0)}</span>
                      <span>🤲 {selectedPost.reactions.prayer + (reactions[selectedPost.id]?.prayer || 0)}</span>
                    </div>
                    <button className="btn-ghost" onClick={() => setSelectedPost(null)} style={{ padding: '8px 24px', fontSize: '13px' }}>✕ إغلاق</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── GALLERY ── */}
          {activeTab === 'gallery' && (
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                  <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>📸 ألبوم الذكريات العائلية</div>
                  <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '2px' }}>مئات الذكريات في مكان واحد</div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['كل السنوات', '2024', '2023', '2022'].map((y, i) => (
                    <button key={i} style={{
                      padding: '7px 14px', borderRadius: '8px', fontSize: '12px', cursor: 'pointer',
                      background: i === 0 ? 'rgba(var(--nasab-gold-rgb), 0.2)' : 'rgba(255,255,255,0.04)',
                      border: i === 0 ? '1px solid rgba(var(--nasab-gold-rgb), 0.4)' : '1px solid rgba(255,255,255,0.06)',
                      color: i === 0 ? 'var(--nasab-gold)' : '#9A928A',
                    }}>{y}</button>
                  ))}
                  <button className="btn-primary" style={{ padding: '7px 14px', fontSize: '12px' }}>
                    + رفع صورة
                  </button>
                </div>
              </div>

              {/* Masonry Grid */}
              <div style={{ columns: '3', gap: '16px' }}>
                {galleryItems.map((item, idx) => (
                  <div key={item.id}
                    onClick={() => setSelectedPhoto(item)}
                    style={{
                      breakInside: 'avoid', marginBottom: '16px',
                      borderRadius: '14px', overflow: 'hidden',
                      cursor: 'pointer', position: 'relative',
                      border: '1px solid rgba(var(--nasab-gold-rgb), 0.12)',
                      transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.02)';
                      (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 40px rgba(0,0,0,0.4)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)';
                      (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                    }}
                  >
                    {/* Image placeholder */}
                    <div style={{
                      height: idx % 3 === 0 ? '220px' : idx % 3 === 1 ? '160px' : '190px',
                      background: `linear-gradient(135deg, ${item.color}, ${item.color}80)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '48px', position: 'relative',
                    }}>
                      {item.type === 'video' ? '🎬' : '🖼️'}
                      {item.type === 'video' && (
                        <div style={{
                          position: 'absolute', inset: 0,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          background: 'rgba(0,0,0,0.3)',
                        }}>
                          <div style={{
                            width: '44px', height: '44px',
                            background: 'rgba(var(--nasab-gold-rgb), 0.9)',
                            borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '16px', paddingRight: '2px',
                          }}>▶</div>
                        </div>
                      )}
                      <div style={{
                        position: 'absolute', top: '8px', right: '8px',
                        background: 'rgba(0,0,0,0.5)', borderRadius: '6px',
                        padding: '3px 8px', fontSize: '11px', color: 'white',
                      }}>{item.year}</div>
                    </div>
                    <div style={{ padding: '12px', background: 'rgba(28,25,22,0.95)' }}>
                      <div style={{ fontSize: '13px', fontWeight: '600', color: '#E8E2D9', marginBottom: '4px' }}>{item.title}</div>
                      <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '8px' }}>{item.description}</div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {item.tags.map(t => (
                            <span key={t} className="badge badge-gold" style={{ fontSize: '10px', padding: '2px 7px' }}>#{t}</span>
                          ))}
                        </div>
                        <span style={{ fontSize: '11px', color: '#9A928A' }}>❤️ {item.likes}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── LIVE STREAMING ── */}
          {activeTab === 'live' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>📡 المجلس المباشر</div>
                  <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '2px' }}>بث مباشر وأحداث العائلة</div>
                </div>
                <button className="btn-primary">+ بدء بث جديد</button>
              </div>

              {/* Active Live */}
              {liveEvents.filter(e => e.isLive).map(event => (
                <div key={event.id} className="glass-card" style={{ padding: '24px', borderTop: '2px solid #e74c3c' }}>
                  <div style={{ display: 'flex', gap: '20px' }}>
                    <div style={{
                      flex: 1, minHeight: '280px',
                      background: 'linear-gradient(135deg, #0D1B2A, #1A2D40)',
                      borderRadius: '12px', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      position: 'relative', overflow: 'hidden',
                      border: '1px solid rgba(231,76,60,0.3)',
                    }}>
                      <div style={{ textAlign: 'center', zIndex: 1 }}>
                        <div style={{ fontSize: '56px', marginBottom: '12px' }}>🎙️</div>
                        <div style={{ fontSize: '14px', color: '#E8E2D9', fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>
                          {event.title}
                        </div>
                      </div>
                      {/* Animated rings */}
                      {[80, 120, 160].map((r, i) => (
                        <div key={i} style={{
                          position: 'absolute',
                          width: `${r}px`, height: `${r}px`,
                          border: `1px solid rgba(231,76,60,${0.3 - i * 0.08})`,
                          borderRadius: '50%',
                          animation: `pulse-gold ${1.5 + i * 0.4}s ease-in-out infinite`,
                        }} />
                      ))}
                    </div>

                    <div style={{ width: '220px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span className="live-indicator"><span className="live-dot" />مباشر</span>
                        <span style={{ fontSize: '12px', color: '#9A928A' }}>👁️ {event.viewers} مشاهد</span>
                      </div>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: '#FAFAF8', marginBottom: '4px', fontFamily: 'Tajawal, sans-serif' }}>{event.title}</div>
                        <div style={{ fontSize: '12px', color: '#9A928A' }}>{event.host}</div>
                      </div>
                      <div className="gold-divider" />
                      <button className="btn-primary" style={{ justifyContent: 'center' }}>▶ انضم الآن</button>
                      <button className="btn-ghost" style={{ justifyContent: 'center', fontSize: '12px' }}>🔔 تذكيرني</button>

                      <div style={{ marginTop: 'auto' }}>
                        <div style={{ fontSize: '12px', color: '#9A928A', marginBottom: '8px' }}>التعليقات المباشرة</div>
                        {[
                          { name: 'سلطان', msg: '🤲 بارك الله فيكم' },
                          { name: 'نورة', msg: '❤️ رائع جداً' },
                          { name: 'أحمد', msg: 'ما شاء الله جميل' },
                        ].map((c, i) => (
                          <div key={i} style={{ fontSize: '12px', color: '#E8E2D9', marginBottom: '4px', fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>
                            <span style={{ color: 'var(--nasab-gold)', fontWeight: '700' }}>{c.name}:</span> {c.msg}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Upcoming Events */}
              <div>
                <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '14px', fontFamily: 'Tajawal, sans-serif' }}>📅 الفعاليات القادمة</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px' }}>
                  {[
                    { icon: '🎓', title: 'ندوة: التخطيط المالي للأسرة', date: '5 مارس 2026', host: 'سارة خالد الأمين', registered: 87 },
                    { icon: '🏛️', title: 'اجتماع مجلس العائلة الربعي', date: '7 مارس 2026', host: 'د. خالد عبدالله', registered: 143 },
                    { icon: '📖', title: 'جلسة القراءة والتراث', date: '12 مارس 2026', host: 'عبدالرحمن فيصل', registered: 56 },
                    { icon: '💼', title: 'منتدى ريادة الأعمال العائلية', date: '19 مارس 2026', host: 'عبدالعزيز سلطان', registered: 112 },
                  ].map((ev, i) => (
                    <div key={i} className="glass-card" style={{ padding: '16px' }}>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                        <div style={{
                          width: '44px', height: '44px', flexShrink: 0,
                          background: 'rgba(var(--nasab-gold-rgb), 0.12)',
                          borderRadius: '12px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '20px', border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)',
                        }}>{ev.icon}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '13px', fontWeight: '700', color: '#FAFAF8', marginBottom: '4px', fontFamily: 'Tajawal, sans-serif' }}>{ev.title}</div>
                          <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '6px' }}>📅 {ev.date} • {ev.host}</div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '11px', color: '#4CAF79' }}>👥 {ev.registered} مسجّل</span>
                            <button className="btn-ghost" style={{ padding: '5px 12px', fontSize: '11px' }}>تسجيل</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── FORUM ── */}
          {activeTab === 'forum' && (
            <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--nasab-gold)', fontFamily: 'Tajawal, sans-serif' }}>💬 منتدى العائلة</div>
                  <div style={{ fontSize: '12px', color: '#9A928A', marginTop: '2px' }}>نقاشات خاصة ومثمرة بين أفراد الأسرة</div>
                </div>
                <button className="btn-primary" onClick={() => setTopicOpen(true)}>+ موضوع جديد</button>
                {toastNode}
                <QuickDialog open={topicOpen} title="موضوع جديد في المنتدى"
                  fields={[
                    { key: 'title', label: 'عنوان الموضوع', required: true },
                    { key: 'category', label: 'التصنيف', type: 'select', options: Object.keys(categoryColors), defaultValue: 'التراث' },
                  ]}
                  submitLabel="نشر الموضوع" onClose={() => setTopicOpen(false)}
                  onSubmit={v => {
                    setThreads(prev => [{ id: `n${Date.now()}`, category: String(v.category), title: String(v.title), replies: 0, views: 0, author: 'خالد الأمين', time: 'الآن', pinned: false }, ...prev]);
                    setForumCat('الكل'); setTopicOpen(false); toast('تم نشر الموضوع');
                  }} />
              </div>

              {/* Category Pills */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['الكل', 'التراث', 'الأعمال', 'الشباب', 'المجلس'].map((cat, i) => (
                  <button key={cat} onClick={() => setForumCat(cat)} aria-pressed={forumCat === cat} style={{
                    padding: '6px 14px', borderRadius: '999px', fontSize: '12px', cursor: 'pointer',
                    background: forumCat === cat ? `${(categoryColors[cat] || 'var(--nasab-gold)')}30` : `${Object.values(categoryColors)[i - 1] || '#888'}15`,
                    border: forumCat === cat ? `1px solid ${categoryColors[cat] || 'var(--nasab-gold)'}` : `1px solid ${Object.values(categoryColors)[i - 1] || '#888'}30`,
                    color: i === 0 ? 'var(--nasab-gold)' : Object.values(categoryColors)[i - 1] || '#888',
                  }}>{cat}</button>
                ))}
              </div>

              {threads.filter(t => forumCat === 'الكل' || t.category === forumCat).map(thread => (
                <div key={thread.id} className="glass-card" style={{ padding: '18px', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(var(--nasab-gold-rgb), 0.4)'}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(var(--nasab-gold-rgb), 0.18)'}
                >
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{
                      width: '44px', height: '44px', flexShrink: 0,
                      background: `${categoryColors[thread.category] || '#888'}20`,
                      borderRadius: '12px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '20px', border: `1px solid ${categoryColors[thread.category] || '#888'}30`,
                    }}>
                      {thread.category === 'التراث' ? '📜' : thread.category === 'الأعمال' ? '💼' : thread.category === 'الشباب' ? '⚡' : '🏛️'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                        {thread.pinned && <span className="badge badge-gold" style={{ fontSize: '10px' }}>📌 مثبت</span>}
                        <span className="badge" style={{
                          background: `${categoryColors[thread.category] || '#888'}15`,
                          color: categoryColors[thread.category] || '#888',
                          border: `1px solid ${categoryColors[thread.category] || '#888'}30`,
                          fontSize: '10px',
                        }}>{thread.category}</span>
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: '#FAFAF8', marginBottom: '6px', fontFamily: 'Tajawal, sans-serif', lineHeight: 1.4 }}>{thread.title}</div>
                      <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                        <span style={{ fontSize: '11px', color: '#9A928A' }}>بقلم {thread.author}</span>
                        <span style={{ fontSize: '11px', color: '#9A928A' }}>• {thread.time}</span>
                        <span style={{ fontSize: '11px', color: '#4CAF79' }}>💬 {thread.replies} رد</span>
                        <span style={{ fontSize: '11px', color: '#9A928A' }}>👁️ {thread.views}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: '20px', color: '#3A3530' }}>◀</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DIWANIYA SIDEBAR */}
      <div style={{
        width: '260px', flexShrink: 0,
        background: 'rgba(22,19,16,0.95)',
        borderRight: '1px solid rgba(var(--nasab-gold-rgb), 0.1)',
        padding: '20px 16px',
        overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '18px',
      }}>
        {/* Online Members */}
        <div>
          <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '12px', fontFamily: 'Tajawal, sans-serif' }}>
            🟢 متصلون الآن (18)
          </div>
          {[...['خالد الأمين', 'محمد خالد', 'سارة الأمين', 'يوسف أحمد', 'ريم ناصر', 'عبدالعزيز', 'تركي ناصر'],
            ...(showAllOnline ? ['نورة الأمين', 'فيصل محمد', 'لطيفة سلطان', 'أحمد محمد', 'منى أحمد', 'عبدالله إبراهيم', 'هند علي', 'سلطان راشد', 'ريما فيصل', 'ماجد ناصر', 'دانة خالد'] : [])].map((name, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: '30px', height: '30px',
                  background: `hsl(${i * 47}, 40%, 25%)`,
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '12px', fontWeight: '700', color: '#FAFAF8',
                }}>{name.charAt(0)}</div>
                <div style={{
                  position: 'absolute', bottom: '0', right: '0',
                  width: '8px', height: '8px', background: '#4CAF79',
                  borderRadius: '50%', border: '2px solid #161310',
                }} />
              </div>
              <span style={{ fontSize: '12px', color: '#E8E2D9' }}>{name}</span>
            </div>
          ))}
          <button className="btn-ghost" onClick={() => setShowAllOnline(v => !v)} style={{ width: '100%', justifyContent: 'center', marginTop: '10px', padding: '7px', fontSize: '11px' }}>
            {showAllOnline ? 'عرض أقل' : 'عرض الكل (18)'}
          </button>
        </div>

        <div className="gold-divider" />

        {/* Quick Stats */}
        <div>
          <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '12px', fontFamily: 'Tajawal, sans-serif' }}>📊 إحصائيات الديوانية</div>
          {[
            { label: 'منشورات هذا الشهر', value: '47', icon: '📰' },
            { label: 'صور مرفوعة', value: '123', icon: '📸' },
            { label: 'ساعات بث مباشر', value: '38', icon: '📡' },
            { label: 'مواضيع نشطة', value: '19', icon: '💬' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span style={{ fontSize: '14px' }}>{s.icon}</span>
                <span style={{ fontSize: '12px', color: '#E8E2D9' }}>{s.label}</span>
              </div>
              <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--nasab-gold)' }}>{s.value}</span>
            </div>
          ))}
        </div>

        <div className="gold-divider" />

        {/* Photo lightbox mini */}
        {selectedPhoto && (
          <div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--nasab-gold)', marginBottom: '10px' }}>معاينة سريعة</div>
            <div style={{
              borderRadius: '10px', overflow: 'hidden',
              border: '1px solid rgba(var(--nasab-gold-rgb), 0.2)',
            }}>
              <div style={{
                height: '120px', background: `linear-gradient(135deg, ${selectedPhoto.color}, ${selectedPhoto.color}80)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px',
              }}>{selectedPhoto.type === 'video' ? '🎬' : '🖼️'}</div>
              <div style={{ padding: '10px', background: 'rgba(28,25,22,0.95)' }}>
                <div style={{ fontSize: '12px', fontWeight: '600', color: '#E8E2D9', marginBottom: '3px' }}>{selectedPhoto.title}</div>
                <div style={{ fontSize: '11px', color: '#9A928A', marginBottom: '6px' }}>{selectedPhoto.year} • {selectedPhoto.uploader}</div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center', padding: '5px', fontSize: '11px' }}>❤️ {selectedPhoto.likes}</button>
                  <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center', padding: '5px', fontSize: '11px' }}>⬇ تنزيل</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
