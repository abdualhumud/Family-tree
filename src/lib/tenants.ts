// ══════════════════════════════════════════════════════════════════
//  NASAB — MULTI-TENANT WHITE-LABEL ENGINE
//  Each "tenant" = one prominent Saudi family with full brand isolation
// ══════════════════════════════════════════════════════════════════

export interface TenantTheme {
  primary:        string;   // Main accent color
  primaryDark:    string;   // Darker shade of primary
  primaryLight:   string;   // Lighter shade
  primaryGlow:    string;   // Glow / rgba version
  secondary:      string;   // Secondary accent
  bg:             string;   // App background
  surface:        string;   // Card/panel surface
  surfaceHover:   string;   // Hover state
  border:         string;   // Default border
  borderHover:    string;   // Hover border
  text:           string;   // Primary text
  textMuted:      string;   // Muted/secondary text
  success:        string;
  error:          string;
  fontDisplay:    string;   // Heading font
  fontBody:       string;   // Body font
  gradientHero:   string;   // Hero section gradient
  patternOpacity: string;   // Arabesque overlay opacity
}

export interface Tenant {
  id:             string;
  slug:           string;           // URL slug: al-tuwaijri.nasab.sa
  nameAr:         string;           // عائلة التويجري
  nameEn:         string;           // Al-Tuwaijri Family
  taglineAr:      string;           // شعار العائلة
  taglineEn:      string;
  logoEmoji:      string;           // Fallback logo emoji
  logoText:       string;           // Logo text initials
  foundedYear:    number;
  region:         string;
  totalMembers:   number;
  tier:           'sultan' | 'nakheel' | 'waha' | 'naseem'; // Subscription tier
  theme:          TenantTheme;
  features: {
    tree:         boolean;
    diwaniya:     boolean;
    mabarrah:     boolean;
    business:     boolean;
    heritage:     boolean;
    alerts:       boolean;
    marketplace:  boolean;
    mentorship:   boolean;
    investment:   boolean;
    jobboard:     boolean;
  };
  customDomain?:  string;
  anthem?:        string;           // Family motto / anthem text
}

// ── TENANT REGISTRY ──────────────────────────────────────────────

export const tenants: Tenant[] = [
  // ── 1. AL-TUWAIJRI (التويجري) — SULTAN TIER ─────────────────
  {
    id:          'al-tuwaijri',
    slug:        'al-tuwaijri',
    nameAr:      'عائلة التويجري',
    nameEn:      'Al-Tuwaijri Family',
    taglineAr:   'أصالة الماضي، رقيّ الحاضر، مجد المستقبل',
    taglineEn:   'Heritage of Past, Excellence of Present, Glory of Future',
    logoEmoji:   '🌙',
    logoText:    'ت',
    foundedYear: 1780,
    region:      'الرياض',
    totalMembers: 4820,
    tier:        'sultan',
    anthem:      'إن التويجري في المجد طود راسخ • وصروح مجد خالد لا يُداس',
    theme: {
      primary:        '#1B6CA8',      // Royal Blue
      primaryDark:    '#0D4A7A',
      primaryLight:   '#A8D4F5',
      primaryGlow:    'rgba(27,108,168,0.35)',
      secondary:      '#C9A84C',      // Gold
      bg:             '#060C14',
      surface:        'rgba(27,108,168,0.08)',
      surfaceHover:   'rgba(27,108,168,0.14)',
      border:         'rgba(27,108,168,0.20)',
      borderHover:    'rgba(27,108,168,0.50)',
      text:           '#EEF4FA',
      textMuted:      '#5A7A9A',
      success:        '#2ECC71',
      error:          '#E74C3C',
      fontDisplay:    "'Tajawal', sans-serif",
      fontBody:       "'IBM Plex Sans Arabic', sans-serif",
      gradientHero:   'linear-gradient(135deg, #060C14 0%, #0D2A4A 50%, #1B6CA8 100%)',
      patternOpacity: '0.06',
    },
    features: {
      tree: true, diwaniya: true, mabarrah: true,
      business: true, heritage: true, alerts: true,
      marketplace: true, mentorship: true, investment: true, jobboard: true,
    },
    customDomain: 'al-tuwaijri.nasab.sa',
  },

  // ── 2. AL-AMEEN (الأمين) — NAKHEEL TIER (DEMO / DEFAULT) ────
  {
    id:          'al-ameen',
    slug:        'al-ameen',
    nameAr:      'عائلة الأمين',
    nameEn:      'Al-Ameen Family',
    taglineAr:   'عراقة الأصول · رؤية المستقبل',
    taglineEn:   'Ancient Roots · Future Vision',
    logoEmoji:   '🌴',
    logoText:    'أ',
    foundedYear: 1880,
    region:      'الرياض',
    totalMembers: 2471,
    tier:        'nakheel',
    anthem:      'الأمانة والشرف تاجنا، والأصل والكرم طريقنا',
    theme: {
      primary:        '#C9A84C',      // Antique Gold (NASAB Default)
      primaryDark:    '#8B6914',
      primaryLight:   '#E8D5A3',
      primaryGlow:    'rgba(201,168,76,0.35)',
      secondary:      '#4CAF79',      // Oasis Green
      bg:             '#0D0B09',
      surface:        'rgba(201,168,76,0.06)',
      surfaceHover:   'rgba(201,168,76,0.12)',
      border:         'rgba(201,168,76,0.18)',
      borderHover:    'rgba(201,168,76,0.50)',
      text:           '#FAFAF8',
      textMuted:      '#6B6460',
      success:        '#4CAF79',
      error:          '#E74C3C',
      fontDisplay:    "'Tajawal', sans-serif",
      fontBody:       "'IBM Plex Sans Arabic', sans-serif",
      gradientHero:   'linear-gradient(135deg, #0D0B09 0%, #1C1510 50%, #2E2518 100%)',
      patternOpacity: '0.07',
    },
    features: {
      tree: true, diwaniya: true, mabarrah: true,
      business: true, heritage: true, alerts: true,
      marketplace: true, mentorship: true, investment: true, jobboard: true,
    },
    customDomain: 'al-ameen.nasab.sa',
  },

  // ── 3. AL-RAYES (الريّس) — NAKHEEL TIER ─────────────────────
  {
    id:          'al-rayes',
    slug:        'al-rayes',
    nameAr:      'عائلة الريّس',
    nameEn:      'Al-Rayes Family',
    taglineAr:   'في خدمة الوطن والأسرة منذ قرون',
    taglineEn:   'Serving Nation & Family for Centuries',
    logoEmoji:   '⚓',
    logoText:    'ر',
    foundedYear: 1820,
    region:      'جدة',
    totalMembers: 3150,
    tier:        'nakheel',
    anthem:      'الريّس في البحر والبر، قادة ورجال',
    theme: {
      primary:        '#2D6A4F',      // Deep Oasis Emerald
      primaryDark:    '#1A3D2E',
      primaryLight:   '#95D5B2',
      primaryGlow:    'rgba(45,106,79,0.35)',
      secondary:      '#C9A84C',      // Gold
      bg:             '#050E08',
      surface:        'rgba(45,106,79,0.08)',
      surfaceHover:   'rgba(45,106,79,0.14)',
      border:         'rgba(45,106,79,0.20)',
      borderHover:    'rgba(45,106,79,0.50)',
      text:           '#F0FAF4',
      textMuted:      '#4A7A5E',
      success:        '#52B788',
      error:          '#E74C3C',
      fontDisplay:    "'Tajawal', sans-serif",
      fontBody:       "'IBM Plex Sans Arabic', sans-serif",
      gradientHero:   'linear-gradient(135deg, #050E08 0%, #0A2015 50%, #2D6A4F 100%)',
      patternOpacity: '0.06',
    },
    features: {
      tree: true, diwaniya: true, mabarrah: true,
      business: true, heritage: true, alerts: true,
      marketplace: true, mentorship: false, investment: true, jobboard: true,
    },
    customDomain: 'al-rayes.nasab.sa',
  },

  // ── 4. AL-OTHMAN (العثمان) — WAHA TIER ──────────────────────
  {
    id:          'al-othman',
    slug:        'al-othman',
    nameAr:      'عائلة العثمان',
    nameEn:      'Al-Othman Family',
    taglineAr:   'جذور ضاربة في أعماق التاريخ',
    taglineEn:   'Roots Deep in the Depths of History',
    logoEmoji:   '🏰',
    logoText:    'ع',
    foundedYear: 1750,
    region:      'بريدة',
    totalMembers: 5680,
    tier:        'waha',
    anthem:      'العثمان بنوا المجد حجراً فحجراً',
    theme: {
      primary:        '#8B1A1A',      // Pomegranate Ruby
      primaryDark:    '#5A0E0E',
      primaryLight:   '#E8A0A0',
      primaryGlow:    'rgba(139,26,26,0.35)',
      secondary:      '#C9A84C',      // Gold
      bg:             '#100707',
      surface:        'rgba(139,26,26,0.08)',
      surfaceHover:   'rgba(139,26,26,0.14)',
      border:         'rgba(139,26,26,0.20)',
      borderHover:    'rgba(139,26,26,0.50)',
      text:           '#FAF0F0',
      textMuted:      '#7A4A4A',
      success:        '#4CAF79',
      error:          '#FF6B6B',
      fontDisplay:    "'Tajawal', sans-serif",
      fontBody:       "'IBM Plex Sans Arabic', sans-serif",
      gradientHero:   'linear-gradient(135deg, #100707 0%, #200D0D 50%, #8B1A1A 100%)',
      patternOpacity: '0.05',
    },
    features: {
      tree: true, diwaniya: true, mabarrah: true,
      business: true, heritage: true, alerts: true,
      marketplace: false, mentorship: false, investment: false, jobboard: true,
    },
    customDomain: 'al-othman.nasab.sa',
  },
];

// ── ACTIVE TENANT GETTER ─────────────────────────────────────────
export function getTenant(id: string): Tenant {
  return tenants.find(t => t.id === id) ?? tenants[1]; // default: al-ameen
}

// ── CSS VAR INJECTOR (called at app level) ────────────────────────
export function injectTenantCSS(theme: TenantTheme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--t-primary',       theme.primary);
  root.style.setProperty('--t-primary-dark',  theme.primaryDark);
  root.style.setProperty('--t-primary-light', theme.primaryLight);
  root.style.setProperty('--t-primary-glow',  theme.primaryGlow);
  root.style.setProperty('--t-secondary',     theme.secondary);
  root.style.setProperty('--t-bg',            theme.bg);
  root.style.setProperty('--t-surface',       theme.surface);
  root.style.setProperty('--t-surface-hover', theme.surfaceHover);
  root.style.setProperty('--t-border',        theme.border);
  root.style.setProperty('--t-border-hover',  theme.borderHover);
  root.style.setProperty('--t-text',          theme.text);
  root.style.setProperty('--t-text-muted',    theme.textMuted);
  root.style.setProperty('--t-success',       theme.success);
  root.style.setProperty('--t-error',         theme.error);
  root.style.setProperty('--t-gradient-hero', theme.gradientHero);
  root.style.setProperty('--t-pattern-opacity', theme.patternOpacity);
  root.style.setProperty('--t-font-display',  theme.fontDisplay);
  root.style.setProperty('--t-font-body',     theme.fontBody);
}

// ── TIER LABELS ──────────────────────────────────────────────────
export const tierLabels = {
  sultan:  { ar: 'السلطان', color: '#C9A84C', icon: '👑' },
  nakheel: { ar: 'النخيل',  color: '#4CAF79', icon: '🌴' },
  waha:    { ar: 'الواحة',  color: '#6ab0e8', icon: '💎' },
  naseem:  { ar: 'النسيم',  color: '#9B8EA0', icon: '🌿' },
};
