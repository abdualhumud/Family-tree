'use client';

import { useState } from 'react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: 'home',      icon: '🏠', label: 'الرئيسية',      sublabel: 'Dashboard' },
  { id: 'tree',      icon: '🌳', label: 'شجرة العائلة',  sublabel: 'Family Tree' },
  { id: 'diwaniya',  icon: '🏛️', label: 'الديوانية',     sublabel: 'Al-Diwaniya' },
  { id: 'mabarrah',  icon: '💰', label: 'المبرّة',        sublabel: 'Mabarrah Fund' },
  { id: 'directory', icon: '🗂️', label: 'دليل الأعمال',  sublabel: 'Business Dir.' },
  { id: 'ecosystem', icon: '🏛️', label: 'الاقتصاد',      sublabel: 'Ecosystem Hub' },
  { id: 'heritage',  icon: '📜', label: 'التراث',         sublabel: 'Heritage Vault' },
  { id: 'alerts',    icon: '🔔', label: 'صلة الرحم',     sublabel: 'Smart Alerts' },
  { id: 'ai',        icon: '🤖', label: 'NASAB AI',       sublabel: 'Family Intelligence' },
  { id: 'haraj',     icon: '🏺', label: 'الحراج',         sublabel: 'Family Auctions' },
  { id: 'flows',     icon: '🔄', label: 'المسارات',       sublabel: 'User Journeys' },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      style={{
        width: collapsed ? '72px' : '220px',
        minHeight: '100vh',
        background: 'rgba(28,25,22,0.95)',
        backdropFilter: 'blur(20px)',
        borderLeft: '1px solid rgba(201,168,76,0.12)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        height: '100vh',
        zIndex: 100,
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {/* LOGO */}
      <div style={{
        padding: collapsed ? '24px 0' : '24px 20px',
        borderBottom: '1px solid rgba(201,168,76,0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        justifyContent: collapsed ? 'center' : 'flex-start',
      }}>
        <div style={{
          width: '36px', height: '36px',
          background: 'linear-gradient(135deg, #8B6914, #C9A84C)',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '18px', flexShrink: 0,
          boxShadow: '0 4px 12px rgba(201,168,76,0.3)',
        }}>🌴</div>
        {!collapsed && (
          <div>
            <div style={{ fontSize: '18px', fontWeight: '800', color: '#C9A84C', fontFamily: 'Tajawal, sans-serif', lineHeight: 1 }}>نسب</div>
            <div style={{ fontSize: '10px', color: '#6B6460', letterSpacing: '0.1em', marginTop: '2px' }}>NASAB PLATFORM</div>
          </div>
        )}
      </div>

      {/* NAV ITEMS */}
      <nav style={{ flex: 1, padding: '16px 0' }}>
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: collapsed ? '14px 0' : '13px 20px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                background: isActive
                  ? 'linear-gradient(90deg, rgba(201,168,76,0.15) 0%, transparent 100%)'
                  : 'transparent',
                borderRight: isActive ? '3px solid #C9A84C' : '3px solid transparent',
                borderTop: 'none', borderBottom: 'none', borderLeft: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'rgba(201,168,76,0.06)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                }
              }}
            >
              <span style={{ fontSize: '18px', flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && (
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontSize: '13px',
                    fontWeight: isActive ? '700' : '500',
                    color: isActive ? '#C9A84C' : '#FAFAF8',
                    fontFamily: 'IBM Plex Sans Arabic, sans-serif',
                    lineHeight: 1.2,
                  }}>{item.label}</div>
                  <div style={{ fontSize: '10px', color: '#6B6460', marginTop: '1px' }}>{item.sublabel}</div>
                </div>
              )}
              {isActive && (
                <div style={{
                  position: 'absolute',
                  right: 0, top: 0, bottom: 0,
                  width: '3px',
                  background: 'linear-gradient(180deg, #8B6914, #C9A84C)',
                  borderRadius: '2px 0 0 2px',
                }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* COLLAPSE TOGGLE */}
      <div style={{ padding: '16px', borderTop: '1px solid rgba(201,168,76,0.1)' }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            width: '100%', padding: '10px',
            background: 'rgba(201,168,76,0.08)',
            border: '1px solid rgba(201,168,76,0.2)',
            borderRadius: '8px', cursor: 'pointer',
            color: '#C9A84C', fontSize: '16px',
            transition: 'all 0.2s ease',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          {collapsed ? '◀' : '▶'}
        </button>
      </div>

      {/* USER PROFILE */}
      {!collapsed && (
        <div style={{
          padding: '16px 20px',
          borderTop: '1px solid rgba(201,168,76,0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'linear-gradient(135deg, #2D4A3E, #4CAF79)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '14px', flexShrink: 0,
            border: '2px solid rgba(201,168,76,0.3)',
          }}>خ</div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: '600', color: '#FAFAF8' }}>خالد الأمين</div>
            <div style={{ fontSize: '10px', color: '#4CAF79' }}>● متصل الآن</div>
          </div>
        </div>
      )}
    </aside>
  );
}
