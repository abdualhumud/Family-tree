'use client';

import { useState } from 'react';
import { notifications } from '@/lib/data';

interface TopBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabTitles: Record<string, { ar: string; en: string; icon: string }> = {
  home:      { ar: 'لوحة التحكم',         en: 'Family Dashboard',    icon: '🏠' },
  tree:      { ar: 'شجرة العائلة التفاعلية', en: 'Dynamic Family Tree',  icon: '🌳' },
  diwaniya:  { ar: 'الديوانية الرقمية',     en: 'Digital Al-Diwaniya',  icon: '🏛️' },
  mabarrah:  { ar: 'صندوق المبرّة',         en: 'Mabarrah Fund',        icon: '💰' },
  directory: { ar: 'دليل الأعمال العائلية',  en: 'Business Directory',   icon: '💼' },
  heritage:  { ar: 'خزانة التراث',          en: 'Heritage Vault',        icon: '📜' },
  alerts:    { ar: 'تنبيهات صلة الرحم',     en: 'Smart Silat al-Rahim', icon: '🔔' },
};

export default function TopBar({ activeTab, onTabChange }: TopBarProps) {
  const [showNotifs, setShowNotifs] = useState(false);
  const [search, setSearch] = useState('');

  const tab = tabTitles[activeTab] || tabTitles.home;
  const unread = notifications.filter(n => n.priority === 'high').length;

  return (
    <header style={{
      height: '64px',
      background: 'rgba(28,25,22,0.90)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(201,168,76,0.12)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: '16px',
      position: 'sticky',
      top: 0,
      zIndex: 99,
      flexShrink: 0,
    }}>

      {/* Page Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
        <span style={{ fontSize: '20px' }}>{tab.icon}</span>
        <div>
          <div style={{ fontSize: '15px', fontWeight: '700', color: '#FAFAF8', fontFamily: 'Tajawal, sans-serif', lineHeight: 1.1 }}>{tab.ar}</div>
          <div style={{ fontSize: '10px', color: '#6B6460', letterSpacing: '0.05em' }}>{tab.en}</div>
        </div>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', width: '260px' }}>
        <input
          className="nasab-input"
          placeholder="🔍  ابحث في المنصة..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '8px 14px', fontSize: '13px', height: '38px' }}
        />
      </div>

      {/* Quick Nav Tabs */}
      <div style={{ display: 'flex', gap: '4px' }}>
        {[
          { id: 'home', icon: '🏠' },
          { id: 'tree', icon: '🌳' },
          { id: 'diwaniya', icon: '🏛️' },
          { id: 'mabarrah', icon: '💰' },
        ].map(item => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            style={{
              width: '36px', height: '36px',
              background: activeTab === item.id ? 'rgba(201,168,76,0.2)' : 'transparent',
              border: activeTab === item.id ? '1px solid rgba(201,168,76,0.4)' : '1px solid transparent',
              borderRadius: '8px', cursor: 'pointer', fontSize: '16px',
              transition: 'all 0.2s ease',
            }}
          >{item.icon}</button>
        ))}
      </div>

      {/* Notifications */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setShowNotifs(!showNotifs)}
          style={{
            width: '40px', height: '40px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(201,168,76,0.15)',
            borderRadius: '10px', cursor: 'pointer', fontSize: '18px',
            transition: 'all 0.2s ease', position: 'relative',
          }}
        >🔔
          {unread > 0 && (
            <div style={{
              position: 'absolute', top: '-3px', right: '-3px',
              width: '17px', height: '17px',
              background: '#e74c3c', borderRadius: '50%',
              fontSize: '9px', fontWeight: '700', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid #0D0B09',
            }}>{unread}</div>
          )}
        </button>

        {showNotifs && (
          <div style={{
            position: 'absolute',
            top: '48px', left: '0',
            width: '340px',
            background: '#1C1916',
            border: '1px solid rgba(201,168,76,0.2)',
            borderRadius: '14px',
            boxShadow: '0 16px 48px rgba(0,0,0,0.5)',
            zIndex: 200, overflow: 'hidden',
          }}>
            <div style={{ padding: '16px 18px', borderBottom: '1px solid rgba(201,168,76,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: '700', color: '#C9A84C' }}>التنبيهات</span>
              <span className="badge badge-red">{unread} جديد</span>
            </div>
            {notifications.map(n => (
              <div key={n.id} style={{
                padding: '14px 18px',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                display: 'flex', gap: '10px', alignItems: 'flex-start',
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = 'rgba(201,168,76,0.06)'}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
              >
                <span style={{ fontSize: '18px' }}>
                  {n.type === 'birthday' ? '🎂' : n.type === 'achievement' ? '🏆' : n.type === 'event' ? '📅' : n.type === 'fund' ? '💰' : '💬'}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', color: '#E8E2D9', lineHeight: 1.4, fontFamily: 'IBM Plex Sans Arabic, sans-serif' }}>{n.message}</div>
                  <div style={{ fontSize: '10px', color: '#6B6460', marginTop: '4px' }}>{n.time}</div>
                </div>
                {n.priority === 'high' && <div style={{ width: '7px', height: '7px', background: '#e74c3c', borderRadius: '50%', marginTop: '4px', flexShrink: 0 }} />}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Date */}
      <div style={{ textAlign: 'center', minWidth: '80px' }}>
        <div style={{ fontSize: '11px', color: '#6B6460' }}>السبت</div>
        <div style={{ fontSize: '12px', fontWeight: '600', color: '#C9A84C' }}>٢٨ فبراير ٢٠٢٦</div>
      </div>
    </header>
  );
}
