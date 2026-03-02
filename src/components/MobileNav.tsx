'use client';

interface MobileNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  primaryColor: string;
  primaryGlow: string;
}

const navItems = [
  { id: 'home',      icon: '🏠', label: 'الرئيسية' },
  { id: 'tree',      icon: '🌳', label: 'الشجرة' },
  { id: 'ai',        icon: '🤖', label: 'AI' },
  { id: 'haraj',     icon: '🏺', label: 'الحراج' },
  { id: 'ecosystem', icon: '💼', label: 'الأعمال' },
  { id: 'heritage',  icon: '📜', label: 'التراث' },
  { id: 'diwaniya',  icon: '🏛️', label: 'الديوانية' },
];

export default function MobileNav({ activeTab, onTabChange, primaryColor, primaryGlow }: MobileNavProps) {
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0, left: 0, right: 0,
      height: '72px',
      background: 'rgba(13,11,9,0.97)',
      backdropFilter: 'blur(24px)',
      borderTop: `1px solid ${primaryColor}25`,
      display: 'flex',
      alignItems: 'center',
      zIndex: 1000,
      paddingBottom: 'env(safe-area-inset-bottom)',
      boxShadow: `0 -8px 32px rgba(0,0,0,0.4), 0 -1px 0 ${primaryColor}20`,
    }}>
      {navItems.map(item => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              padding: '8px 4px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
            }}
          >
            {/* Active indicator dot */}
            {isActive && (
              <div style={{
                position: 'absolute',
                top: '4px',
                width: '4px', height: '4px',
                background: primaryColor,
                borderRadius: '50%',
                boxShadow: `0 0 8px ${primaryGlow}`,
              }} />
            )}

            {/* Icon */}
            <div style={{
              fontSize: isActive ? '22px' : '20px',
              transform: isActive ? 'translateY(-2px) scale(1.15)' : 'scale(1)',
              transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
              filter: isActive ? `drop-shadow(0 0 6px ${primaryColor})` : 'none',
              lineHeight: 1,
            }}>
              {item.icon}
            </div>

            {/* Label */}
            <span style={{
              fontSize: '10px',
              fontWeight: isActive ? '700' : '400',
              color: isActive ? primaryColor : '#6B6460',
              fontFamily: "'IBM Plex Sans Arabic', sans-serif",
              transition: 'color 0.2s ease',
              lineHeight: 1,
            }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
