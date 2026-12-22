'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';

/* ── Desktop Components ─── */
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';

/* ── Mobile Components ──── */
import MobileHeader from '@/components/MobileHeader';
import MobileNav from '@/components/MobileNav';
import TenantSwitcher from '@/components/TenantSwitcher';

/* ── Page Components ────── */
import HomeDashboard from '@/components/HomeDashboard';
import MobileHome from '@/components/MobileHome';
import FamilyTree from '@/components/FamilyTree';
import Diwaniya from '@/components/Diwaniya';
import Mabarrah from '@/components/Mabarrah';
import BusinessDirectory from '@/components/BusinessDirectory';
import HeritageVault from '@/components/HeritageVault';
import SmartAlerts from '@/components/SmartAlerts';
import EcosystemHub from '@/components/EcosystemHub';
import NasabAI from '@/components/NasabAI';
import FamilyHaraj from '@/components/FamilyHaraj';
import UserFlows from '@/components/UserFlows';
import MemberProfile from '@/components/MemberProfile';
import AdminPanel from '@/components/AdminPanel';
import SuperAdmin from '@/components/SuperAdmin';
import MembersManager from '@/components/MembersManager';

/* ── Tenant System ──────── */
import { TenantContext, isTabEnabled } from '@/lib/tenant-context';
import { useAccessState, applyFlags, setRole, ROLE_INFO, type Role } from '@/lib/access';
import { getTenant, injectTenantCSS, tenants as TENANTS, type Tenant } from '@/lib/tenants';

/* ─────────────────────────────────────────────────────────────────────────────
   PAGE LABELS (RTL Arabic)
───────────────────────────────────────────────────────────────────────────── */
const PAGE_TITLES: Record<string, string> = {
  home:      'الرئيسية',
  tree:      'شجرة النسب',
  diwaniya:  'الديوانية',
  mabarrah:  'المبرّة',
  directory: 'أعمال العائلة',
  ecosystem: 'منظومة الاقتصاد',
  heritage:  'خزينة التراث',
  alerts:    'التنبيهات',
  ai:        'NASAB AI',
  haraj:     'حراج العائلة',
  flows:     'مسارات المستخدم',
  profile:   'صفحتي',
  admin:     'إدارة العائلة',
  members:   'إدارة الأعضاء',
  super:     'السوبر أدمن',
};

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN SHELL
───────────────────────────────────────────────────────────────────────────── */
function NasabShell({ currentTenant, setCurrentTenant }: { currentTenant: Tenant; setCurrentTenant: (t: Tenant) => void }) {
  const [tabState,       setActiveTabRaw]    = useState('home');
  const { role } = useAccessState();
  // a page the current role or plan cannot see falls back to the dashboard
  const blocked = (tab: string) =>
    ((tab === 'admin' || tab === 'members') && role === 'member') || (tab === 'super' && role !== 'super') || !isTabEnabled(currentTenant, tab);
  const activeTab = blocked(tabState) ? 'home' : tabState;
  const [drawerOpen,      setDrawerOpen]       = useState(false);
  const [isMobile,        setIsMobile]         = useState(false);
  const [showDemoBar,     setShowDemoBar]       = useState(true);

  const mainScrollRef = useRef<HTMLDivElement>(null);

  /* ── Navigate: switch tab and always start at the top of the new page ── */
  const setActiveTab = useCallback((tab: string) => {
    setActiveTabRaw(tab);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 });
    mainScrollRef.current?.scrollTo({ top: 0 });
  }, []);

  /* ── Detect viewport ── */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* ── Inject tenant CSS on change ── */
  useEffect(() => {
    injectTenantCSS(currentTenant.theme);
  }, [currentTenant]);

  /* ── Document title follows page + family ── */
  useEffect(() => {
    document.title = `${PAGE_TITLES[activeTab] ?? ''} · ${currentTenant.nameAr} · نسب`;
  }, [activeTab, currentTenant]);

  /* ── Switch tenant ── */
  const handleTenantSwitch = useCallback((tenantId: string) => {
    const tenant = getTenant(tenantId);
    setCurrentTenant(tenant);
    // a page this family's plan does not include falls back to the dashboard
    setActiveTabRaw(prev => (isTabEnabled(tenant, prev) ? prev : 'home'));
    setDrawerOpen(false);
  }, [setCurrentTenant]);

  const p = currentTenant.theme;

  /* ── Page content ── */
  const renderPage = () => {
    if (activeTab === 'home')      return isMobile
      ? <MobileHome tenant={currentTenant} onTabChange={setActiveTab} />
      : <HomeDashboard onTabChange={setActiveTab} />;
    if (activeTab === 'tree')      return <FamilyTree />;
    if (activeTab === 'diwaniya')  return <Diwaniya />;
    if (activeTab === 'mabarrah')  return <Mabarrah />;
    if (activeTab === 'directory') return <BusinessDirectory />;
    if (activeTab === 'ecosystem') return <EcosystemHub />;
    if (activeTab === 'heritage')  return <HeritageVault />;
    if (activeTab === 'alerts')    return <SmartAlerts />;
    if (activeTab === 'ai')        return <NasabAI />;
    if (activeTab === 'haraj')     return <FamilyHaraj />;
    if (activeTab === 'flows')     return <UserFlows />;
    if (activeTab === 'profile')   return <MemberProfile onTabChange={setActiveTab} />;
    if (activeTab === 'admin')     return <AdminPanel />;
    if (activeTab === 'members')   return <MembersManager />;
    if (activeTab === 'super')     return <SuperAdmin />;
    return null;
  };

  /* ════════════════════════════════════════════════════════════════════════
     DEMO SWITCHER BAR — always visible at top for white-label showcase
  ════════════════════════════════════════════════════════════════════════ */
  const renderDemoBar = () => {
    if (!showDemoBar) return null;
    return (
      <div style={{
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: isMobile ? '6px 12px' : '8px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        zIndex: 1000,
        position: 'relative',
        flexWrap: isMobile ? 'nowrap' : 'wrap',
        overflowX: isMobile ? 'auto' : 'visible',
        height: isMobile ? '44px' : undefined,
        flexShrink: 0,
      }}>
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace', whiteSpace: 'nowrap' }}>
          🏷 WHITE-LABEL DEMO
        </span>

        {/* Tenant switcher chips */}
        <div style={{ display: 'flex', gap: '6px', flex: 1, flexWrap: isMobile ? 'nowrap' : 'wrap' }}>
          {TENANTS.map(tenant => (
            <button
              key={tenant.id}
              onClick={() => handleTenantSwitch(tenant.id)}
              style={{
                padding: '4px 14px',
                borderRadius: '999px',
                border: `1px solid ${currentTenant.id === tenant.id ? tenant.theme.primary : 'rgba(255,255,255,0.1)'}`,
                background: currentTenant.id === tenant.id
                  ? `${tenant.theme.primary}20`
                  : 'rgba(255,255,255,0.04)',
                color: currentTenant.id === tenant.id ? tenant.theme.primary : 'rgba(255,255,255,0.45)',
                fontSize: '11px',
                fontWeight: currentTenant.id === tenant.id ? '800' : '500',
                cursor: 'pointer',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
                fontFamily: "'Tajawal', sans-serif",
              }}
            >
              {currentTenant.id === tenant.id && '● '}{tenant.nameAr}
            </button>
          ))}
        </div>

        {/* Role switcher (demo) */}
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap' }}>الدور:</span>
          {(Object.keys(ROLE_INFO) as Role[]).map(r => (
            <button key={r} onClick={() => setRole(r)} aria-pressed={role === r} style={{
              padding: '4px 12px', borderRadius: '999px', fontSize: '11px', cursor: 'pointer', whiteSpace: 'nowrap',
              fontFamily: "'Tajawal', sans-serif", fontWeight: role === r ? 800 : 500,
              border: `1px solid ${role === r ? '#fff' : 'rgba(255,255,255,0.1)'}`,
              background: role === r ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.04)',
              color: role === r ? '#fff' : 'rgba(255,255,255,0.45)',
            }}>{ROLE_INFO[r].icon} {ROLE_INFO[r].label}</button>
          ))}
        </div>

        {/* Current tenant badge */}
        <div style={{ display: isMobile ? 'none' : 'flex', alignItems: 'center', gap: '6px', marginRight: 'auto' }}>
          <div style={{
            width: '8px', height: '8px', borderRadius: '50%',
            background: p.primary, boxShadow: `0 0 6px ${p.primary}80`,
          }} />
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace' }}>
            {p.primary} · {currentTenant.tier}
          </span>
        </div>

        <button
          onClick={() => setShowDemoBar(false)}
          style={{
            background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)',
            cursor: 'pointer', fontSize: '16px', lineHeight: 1, padding: '0 4px',
          }}
        >×</button>
      </div>
    );
  };

  /* ════════════════════════════════════════════════════════════════════════
     MOBILE LAYOUT
  ════════════════════════════════════════════════════════════════════════ */
  if (isMobile) {
    return (
      <div style={{
        minHeight: '100vh',
        background: p.bg,
        direction: 'rtl',
        fontFamily: p.fontBody,
        position: 'relative',
        overflowX: 'clip',
      }}>
        {renderDemoBar()}

        {/* Mobile Header */}
        <MobileHeader
          tenant={currentTenant}
          activeTab={activeTab}
          onMenuOpen={() => setDrawerOpen(true)}
          onNotifOpen={() => setActiveTab('alerts')}
        />

        {/* Tenant Switcher Drawer */}
        {drawerOpen && (
          <TenantSwitcher
            currentTenant={currentTenant}
            onSelect={handleTenantSwitch}
            onClose={() => setDrawerOpen(false)}
          />
        )}

        {/* Scrollable Content */}
        <div style={{
          paddingBottom: '80px',
          minHeight: 'calc(100vh - 104px)',
        }}>
          {renderPage()}
        </div>

        {/* Mobile Bottom Nav */}
        <MobileNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          primaryColor={p.primary}
          primaryGlow={p.primaryGlow}
        />
      </div>
    );
  }

  /* ════════════════════════════════════════════════════════════════════════
     DESKTOP LAYOUT
  ════════════════════════════════════════════════════════════════════════ */
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      overflow: 'hidden',
      background: p.bg,
      fontFamily: p.fontBody,
      direction: 'rtl',
      // pages size themselves to the space left under demo bar (43) + top bar (64) + tenant strip (41)
      ['--page-h' as string]: `calc(100vh - ${showDemoBar ? 43 : 0}px - 105px)`,
    }}>
      {/* Demo Bar */}
      {renderDemoBar()}

      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main Content Area */}
        <div ref={mainScrollRef} style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflowY: 'auto', overflowX: 'hidden' }}>
          {/* Top Bar */}
          <TopBar activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Tenant Info Strip */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '8px 24px',
            background: `${p.primary}08`,
            borderBottom: `1px solid ${p.primary}15`,
          }}>
            <div style={{
              width: '24px', height: '24px', borderRadius: '6px',
              background: `${p.primary}25`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px',
            }}>
              {currentTenant.logoEmoji}
            </div>
            <span style={{ fontSize: '12px', fontWeight: '700', color: p.primary, fontFamily: p.fontDisplay }}>
              {currentTenant.nameAr}
            </span>
            <span style={{
              background: `${p.primary}15`, color: p.primary,
              border: `1px solid ${p.primary}25`,
              borderRadius: '999px', padding: '1px 8px', fontSize: '10px', fontWeight: '800',
            }}>
              {currentTenant.tier}
            </span>
            {currentTenant.anthem && (
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', fontStyle: 'italic', marginRight: '8px' }}>
                &ldquo;{currentTenant.anthem}&rdquo;
              </span>
            )}

            {/* Quick tenant switcher on desktop */}
            <div style={{ marginRight: 'auto', display: 'flex', gap: '6px' }}>
              {TENANTS.map(t => (
                <button
                  key={t.id}
                  onClick={() => handleTenantSwitch(t.id)}
                  title={t.nameAr}
                  style={{
                    width: '24px', height: '24px', borderRadius: '50%', border: 'none', cursor: 'pointer',
                    background: t.id === currentTenant.id ? t.theme.primary : `${t.theme.primary}30`,
                    boxShadow: t.id === currentTenant.id ? `0 0 8px ${t.theme.primary}60` : 'none',
                    transition: 'all 0.2s',
                    fontSize: '10px', fontWeight: '800',
                    color: t.id === currentTenant.id ? '#000' : t.theme.primary,
                  }}
                >
                  {t.nameAr.charAt(0)}
                </button>
              ))}
            </div>
          </div>

          {/* Page Content */}
          <main style={{ flex: 1, position: 'relative' }}>
            {renderPage()}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function NasabPlatform() {
  const [baseTenant, setTenant] = useState<Tenant>(() => getTenant('al-ameen'));
  const access = useAccessState();
  // members see the family's features after super-admin plan limits and admin switches
  const tenant = useMemo(() => applyFlags(baseTenant, access), [baseTenant, access]);
  return (
    <TenantContext.Provider value={tenant}>
      <NasabShell currentTenant={tenant} setCurrentTenant={setTenant} />
    </TenantContext.Provider>
  );
}
