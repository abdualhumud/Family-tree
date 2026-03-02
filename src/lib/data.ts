// ── NASAB MOCK DATA LAYER ──

export interface FamilyMember {
  id: string;
  name: string;
  nameEn?: string;
  birthYear?: number;
  deathYear?: number;
  city?: string;
  profession?: string;
  phone?: string;
  avatar?: string;
  parentId?: string;
  spouseId?: string;
  generation: number;
  isAlive: boolean;
  gender: 'male' | 'female';
  achievements?: string[];
  bio?: string;
  children?: string[];
}

export interface FamilyNews {
  id: string;
  author: string;
  authorRole: string;
  content: string;
  time: string;
  type: 'announcement' | 'achievement' | 'event' | 'memorial' | 'live';
  reactions: { heart: number; clap: number; prayer: number };
  media?: string;
  pinned?: boolean;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense' | 'charity' | 'scholarship';
  date: string;
  member?: string;
  approved: boolean;
  category: string;
}

export interface BusinessListing {
  id: string;
  name: string;
  owner: string;
  sector: string;
  city: string;
  founded: number;
  logo: string;
  description: string;
  verified: boolean;
  generation: number;
  employees?: number;
  contact?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  year: string;
  type: 'photo' | 'video';
  description: string;
  tags: string[];
  uploader: string;
  likes: number;
  color: string;
}

export interface LiveEvent {
  id: string;
  title: string;
  host: string;
  viewers: number;
  isLive: boolean;
  startTime: string;
  duration?: string;
  thumbnail?: string;
}

// ── FAMILY TREE DATA ──
export const familyMembers: FamilyMember[] = [
  {
    id: 'root',
    name: 'إبراهيم محمد الأمين',
    nameEn: 'Ibrahim Mohammed Al-Amin',
    birthYear: 1880,
    deathYear: 1952,
    city: 'الرياض',
    profession: 'تاجر',
    generation: 1,
    isAlive: false,
    gender: 'male',
    bio: 'مؤسس العائلة ورجل أعمال بارز في مطلع القرن العشرين',
    children: ['g2a', 'g2b', 'g2c'],
  },
  {
    id: 'g2a',
    name: 'عبدالله إبراهيم الأمين',
    birthYear: 1910,
    deathYear: 1985,
    city: 'الرياض',
    profession: 'مسؤول حكومي',
    parentId: 'root',
    generation: 2,
    isAlive: false,
    gender: 'male',
    children: ['g3a', 'g3b', 'g3c'],
  },
  {
    id: 'g2b',
    name: 'محمد إبراهيم الأمين',
    birthYear: 1915,
    deathYear: 1990,
    city: 'جدة',
    profession: 'رجل أعمال',
    parentId: 'root',
    generation: 2,
    isAlive: false,
    gender: 'male',
    children: ['g3d', 'g3e'],
  },
  {
    id: 'g2c',
    name: 'سعد إبراهيم الأمين',
    birthYear: 1920,
    deathYear: 1995,
    city: 'الدمام',
    profession: 'مهندس',
    parentId: 'root',
    generation: 2,
    isAlive: false,
    gender: 'male',
    children: ['g3f', 'g3g'],
  },
  // Generation 3
  {
    id: 'g3a',
    name: 'خالد عبدالله الأمين',
    birthYear: 1945,
    city: 'الرياض',
    profession: 'طبيب متخصص',
    parentId: 'g2a',
    generation: 3,
    isAlive: true,
    gender: 'male',
    achievements: ['دكتوراه في الطب', 'وسام الملك عبدالعزيز'],
    children: ['g4a', 'g4b'],
  },
  {
    id: 'g3b',
    name: 'سلطان عبدالله الأمين',
    birthYear: 1950,
    city: 'الرياض',
    profession: 'رجل أعمال',
    parentId: 'g2a',
    generation: 3,
    isAlive: true,
    gender: 'male',
    children: ['g4c', 'g4d'],
  },
  {
    id: 'g3c',
    name: 'نورة عبدالله الأمين',
    birthYear: 1955,
    city: 'الرياض',
    profession: 'مربية',
    parentId: 'g2a',
    generation: 3,
    isAlive: true,
    gender: 'female',
    children: [],
  },
  {
    id: 'g3d',
    name: 'أحمد محمد الأمين',
    birthYear: 1948,
    city: 'جدة',
    profession: 'مهندس معماري',
    parentId: 'g2b',
    generation: 3,
    isAlive: true,
    gender: 'male',
    children: ['g4e', 'g4f'],
  },
  {
    id: 'g3e',
    name: 'فيصل محمد الأمين',
    birthYear: 1953,
    city: 'مكة المكرمة',
    profession: 'عالم دين',
    parentId: 'g2b',
    generation: 3,
    isAlive: true,
    gender: 'male',
    children: ['g4g'],
  },
  {
    id: 'g3f',
    name: 'ناصر سعد الأمين',
    birthYear: 1955,
    city: 'الدمام',
    profession: 'مدير شركة',
    parentId: 'g2c',
    generation: 3,
    isAlive: true,
    gender: 'male',
    children: ['g4h', 'g4i'],
  },
  {
    id: 'g3g',
    name: 'عمر سعد الأمين',
    birthYear: 1960,
    city: 'الخبر',
    profession: 'محاسب قانوني',
    parentId: 'g2c',
    generation: 3,
    isAlive: true,
    gender: 'male',
    children: ['g4j'],
  },
  // Generation 4
  {
    id: 'g4a',
    name: 'محمد خالد الأمين',
    birthYear: 1975,
    city: 'الرياض',
    profession: 'طبيب',
    parentId: 'g3a',
    generation: 4,
    isAlive: true,
    gender: 'male',
    achievements: ['دكتوراه في القلب', 'بكالوريوس هارفارد'],
    children: ['g5a', 'g5b'],
  },
  {
    id: 'g4b',
    name: 'سارة خالد الأمين',
    birthYear: 1978,
    city: 'لندن',
    profession: 'مستشارة مالية',
    parentId: 'g3a',
    generation: 4,
    isAlive: true,
    gender: 'female',
    children: [],
  },
  {
    id: 'g4c',
    name: 'عبدالعزيز سلطان الأمين',
    birthYear: 1977,
    city: 'الرياض',
    profession: 'رائد أعمال',
    parentId: 'g3b',
    generation: 4,
    isAlive: true,
    gender: 'male',
    achievements: ['مؤسس 3 شركات ناشئة'],
    children: ['g5c'],
  },
  {
    id: 'g4d',
    name: 'لطيفة سلطان الأمين',
    birthYear: 1980,
    city: 'الرياض',
    profession: 'معلمة',
    parentId: 'g3b',
    generation: 4,
    isAlive: true,
    gender: 'female',
    children: [],
  },
  {
    id: 'g4e',
    name: 'يوسف أحمد الأمين',
    birthYear: 1973,
    city: 'جدة',
    profession: 'مهندس',
    parentId: 'g3d',
    generation: 4,
    isAlive: true,
    gender: 'male',
    children: ['g5d', 'g5e'],
  },
  {
    id: 'g4f',
    name: 'منى أحمد الأمين',
    birthYear: 1976,
    city: 'جدة',
    profession: 'طبيبة أسنان',
    parentId: 'g3d',
    generation: 4,
    isAlive: true,
    gender: 'female',
    children: [],
  },
  {
    id: 'g4g',
    name: 'عبدالرحمن فيصل الأمين',
    birthYear: 1979,
    city: 'المدينة المنورة',
    profession: 'إمام مسجد',
    parentId: 'g3e',
    generation: 4,
    isAlive: true,
    gender: 'male',
    children: ['g5f'],
  },
  {
    id: 'g4h',
    name: 'تركي ناصر الأمين',
    birthYear: 1980,
    city: 'الدمام',
    profession: 'مدير مشاريع',
    parentId: 'g3f',
    generation: 4,
    isAlive: true,
    gender: 'male',
    children: ['g5g'],
  },
  {
    id: 'g4i',
    name: 'ريم ناصر الأمين',
    birthYear: 1983,
    city: 'الرياض',
    profession: 'محامية',
    parentId: 'g3f',
    generation: 4,
    isAlive: true,
    gender: 'female',
    children: [],
  },
  {
    id: 'g4j',
    name: 'بندر عمر الأمين',
    birthYear: 1987,
    city: 'الخبر',
    profession: 'محاسب',
    parentId: 'g3g',
    generation: 4,
    isAlive: true,
    gender: 'male',
    children: ['g5h'],
  },
  // Generation 5
  {
    id: 'g5a',
    name: 'إبراهيم محمد الأمين',
    birthYear: 2000,
    city: 'الرياض',
    profession: 'طالب جامعي',
    parentId: 'g4a',
    generation: 5,
    isAlive: true,
    gender: 'male',
    children: [],
  },
  {
    id: 'g5b',
    name: 'لينا محمد الأمين',
    birthYear: 2003,
    city: 'الرياض',
    profession: 'طالبة ثانوي',
    parentId: 'g4a',
    generation: 5,
    isAlive: true,
    gender: 'female',
    children: [],
  },
  {
    id: 'g5c',
    name: 'هند عبدالعزيز الأمين',
    birthYear: 2005,
    city: 'الرياض',
    profession: 'طالبة',
    parentId: 'g4c',
    generation: 5,
    isAlive: true,
    gender: 'female',
    children: [],
  },
  {
    id: 'g5d',
    name: 'سلمى يوسف الأمين',
    birthYear: 1998,
    city: 'جدة',
    profession: 'مصممة',
    parentId: 'g4e',
    generation: 5,
    isAlive: true,
    gender: 'female',
    children: [],
  },
  {
    id: 'g5e',
    name: 'عمر يوسف الأمين',
    birthYear: 2001,
    city: 'جدة',
    profession: 'طالب هندسة',
    parentId: 'g4e',
    generation: 5,
    isAlive: true,
    gender: 'male',
    children: [],
  },
  {
    id: 'g5f',
    name: 'أنس عبدالرحمن الأمين',
    birthYear: 2004,
    city: 'المدينة المنورة',
    profession: 'طالب',
    parentId: 'g4g',
    generation: 5,
    isAlive: true,
    gender: 'male',
    children: [],
  },
  {
    id: 'g5g',
    name: 'دانة تركي الأمين',
    birthYear: 2006,
    city: 'الدمام',
    profession: 'طالبة',
    parentId: 'g4h',
    generation: 5,
    isAlive: true,
    gender: 'female',
    children: [],
  },
  {
    id: 'g5h',
    name: 'محمد بندر الأمين',
    birthYear: 2010,
    city: 'الخبر',
    profession: 'طالب ابتدائي',
    parentId: 'g4j',
    generation: 5,
    isAlive: true,
    gender: 'male',
    children: [],
  },
];

// ── NEWS & DIWANIYA DATA ──
export const familyNews: FamilyNews[] = [
  {
    id: 'n1',
    author: 'د. خالد عبدالله الأمين',
    authorRole: 'رئيس مجلس العائلة',
    content: 'بسم الله الرحمن الرحيم، يسعدنا دعوتكم لحضور اجتماع مجلس العائلة السنوي يوم الجمعة القادم في قصر الوالد — الرياض. سيتم مناقشة خطة التطوير العائلي لعام ١٤٤٧ هـ وصندوق المبرّة.',
    time: 'منذ ٣ ساعات',
    type: 'announcement',
    reactions: { heart: 47, clap: 23, prayer: 31 },
    pinned: true,
  },
  {
    id: 'n2',
    author: 'عبدالعزيز سلطان الأمين',
    authorRole: 'رائد أعمال',
    content: 'الحمد لله، تم إطلاق شركتنا الجديدة في مجال التقنية المالية "نماء تك" في حفل احتفالي بحضور نخبة من رجال الأعمال. فخور بهذا الإنجاز وشاكر لدعم عائلتنا الكريمة 🚀',
    time: 'منذ ٥ ساعات',
    type: 'achievement',
    reactions: { heart: 89, clap: 67, prayer: 12 },
  },
  {
    id: 'n3',
    author: 'محمد خالد الأمين',
    authorRole: 'طبيب قلبية',
    content: 'بكل فخر وسعادة أعلن تخرج ابني إبراهيم من جامعة الملك سعود بمرتبة الشرف الأولى في كلية الطب 🎓 اللهم اجعله من العلماء العاملين',
    time: 'منذ ١٢ ساعة',
    type: 'achievement',
    reactions: { heart: 134, clap: 98, prayer: 76 },
  },
  {
    id: 'n4',
    author: 'منى أحمد الأمين',
    authorRole: 'طبيبة أسنان',
    content: 'تذكير: حفل زفاف ابنة عمنا سلمى يوسف الأمين سيكون مساء الثلاثاء ٥ مارس في قاعة الروضة بجدة. نبارك للعريس والعروس وأهليهما الكرام 💍',
    time: 'منذ يوم واحد',
    type: 'event',
    reactions: { heart: 201, clap: 145, prayer: 89 },
  },
  {
    id: 'n5',
    author: 'ريم ناصر الأمين',
    authorRole: 'محامية',
    content: '📺 بث مباشر الآن: جلسة التراث والأنساب مع شيخنا الفاضل د. عبدالرحمن فيصل الأمين. انضموا للاستماع لقصص أجدادنا الكرام.',
    time: 'الآن',
    type: 'live',
    reactions: { heart: 34, clap: 28, prayer: 19 },
  },
  {
    id: 'n6',
    author: 'سلطان عبدالله الأمين',
    authorRole: 'نائب رئيس المجلس',
    content: 'رحل إلى رحمة الله تعالى والدنا الحاج عبدالله إبراهيم الأمين — رحمه الله رحمة واسعة وأسكنه فسيح جناته. صلاة الجنازة غداً بعد صلاة الفجر في المسجد الكبير.',
    time: 'منذ ٣ أيام',
    type: 'memorial',
    reactions: { heart: 312, clap: 0, prayer: 445 },
  },
];

// ── GALLERY ──
export const galleryItems: GalleryItem[] = [
  { id: 'g1', title: 'عشاء العائلة الكبير', year: '٢٠٢٤', type: 'photo', description: 'تجمع العائلة في منزل الوالد الكريم', tags: ['عائلة', 'تجمع'], uploader: 'خالد الأمين', likes: 89, color: '#2D4A3E' },
  { id: 'g2', title: 'رحلة الطائف', year: '٢٠٢٣', type: 'photo', description: 'رحلة الأطفال الصيفية إلى الطائف', tags: ['رحلة', 'أطفال'], uploader: 'سارة الأمين', likes: 67, color: '#3D2B1F' },
  { id: 'g3', title: 'حفل التخرج', year: '٢٠٢٤', type: 'video', description: 'تخرج محمد خالد من الجامعة', tags: ['تخرج', 'إنجاز'], uploader: 'محمد الأمين', likes: 145, color: '#1A3A5C' },
  { id: 'g4', title: 'زيارة المدينة المنورة', year: '٢٠٢٣', type: 'photo', description: 'رحلة العائلة لزيارة المدينة المنورة', tags: ['دين', 'سياحة'], uploader: 'عبدالرحمن الأمين', likes: 201, color: '#3D1F2B' },
  { id: 'g5', title: 'اليوم الوطني ٩٣', year: '٢٠٢٣', type: 'photo', description: 'احتفال العائلة باليوم الوطني', tags: ['وطن', 'احتفال'], uploader: 'تركي الأمين', likes: 78, color: '#1F3D2B' },
  { id: 'g6', title: 'إفطار رمضان', year: '٢٠٢٤', type: 'video', description: 'إفطار جماعي للعائلة في رمضان', tags: ['رمضان', 'تجمع'], uploader: 'نورة الأمين', likes: 234, color: '#2D2B3D' },
];

// ── TRANSACTIONS ──
export const transactions: Transaction[] = [
  { id: 't1', description: 'اشتراكات العائلة - فبراير ٢٠٢٦', amount: 24500, type: 'income', date: '١ فبراير ٢٠٢٦', member: 'المجموعة', approved: true, category: 'اشتراكات' },
  { id: 't2', description: 'منحة دراسية - إبراهيم محمد الأمين', amount: -8000, type: 'scholarship', date: '٣ فبراير ٢٠٢٦', member: 'إبراهيم الأمين', approved: true, category: 'منح' },
  { id: 't3', description: 'تبرع جمعية الأيتام الرياض', amount: -5000, type: 'charity', date: '٧ فبراير ٢٠٢٦', member: 'مجلس العائلة', approved: true, category: 'صدقة' },
  { id: 't4', description: 'مساعدة طارئة - علاج طبي', amount: -12000, type: 'expense', date: '١٠ فبراير ٢٠٢٦', member: 'ناصر الأمين', approved: true, category: 'صحة' },
  { id: 't5', description: 'اشتراكات العائلة - جدة وفرعها', amount: 18000, type: 'income', date: '١٥ فبراير ٢٠٢٦', member: 'فرع جدة', approved: true, category: 'اشتراكات' },
  { id: 't6', description: 'صيانة قاعة التجمعات العائلية', amount: -3500, type: 'expense', date: '١٨ فبراير ٢٠٢٦', member: 'أمين الصندوق', approved: true, category: 'صيانة' },
  { id: 't7', description: 'عائد استثمار الأسهم - محفظة العائلة', amount: 11200, type: 'income', date: '٢٠ فبراير ٢٠٢٦', member: 'المحفظة الاستثمارية', approved: true, category: 'استثمار' },
  { id: 't8', description: 'طلب منحة - سلمى يوسف الأمين', amount: -6000, type: 'scholarship', date: '٢٢ فبراير ٢٠٢٦', member: 'سلمى الأمين', approved: false, category: 'منح' },
];

// ── BUSINESSES ──
export const businesses: BusinessListing[] = [
  { id: 'b1', name: 'نماء تك', owner: 'عبدالعزيز سلطان الأمين', sector: 'تقنية مالية', city: 'الرياض', founded: 2023, logo: '💳', description: 'شركة ناشئة متخصصة في حلول الدفع الرقمي والتقنية المالية', verified: true, generation: 4, employees: 45 },
  { id: 'b2', name: 'عيادة الأمين للقلبية', owner: 'محمد خالد الأمين', sector: 'رعاية صحية', city: 'الرياض', founded: 2005, logo: '🏥', description: 'عيادة متخصصة في أمراض القلب والأوعية الدموية — خبرة تجاوز ٢٠ عاماً', verified: true, generation: 4, employees: 28 },
  { id: 'b3', name: 'الأمين للإنشاء والتطوير', owner: 'يوسف أحمد الأمين', sector: 'عقارات وإنشاء', city: 'جدة', founded: 1998, logo: '🏗️', description: 'شركة رائدة في التطوير العقاري وإنشاء المجمعات السكنية بالمنطقة الغربية', verified: true, generation: 4, employees: 120 },
  { id: 'b4', name: 'مكتب ريم للمحاماة', owner: 'ريم ناصر الأمين', sector: 'خدمات قانونية', city: 'الرياض', founded: 2012, logo: '⚖️', description: 'مكتب قانوني متخصص في التحكيم التجاري والعقود وقضايا الأعمال', verified: true, generation: 4, employees: 12 },
  { id: 'b5', name: 'الأمين للاستيراد والتصدير', owner: 'تركي ناصر الأمين', sector: 'تجارة دولية', city: 'الدمام', founded: 2008, logo: '🚢', description: 'شركة متخصصة في الاستيراد والتصدير مع شركاء في ٢٠ دولة حول العالم', verified: false, generation: 4, employees: 67 },
  { id: 'b6', name: 'عيادة منى لطب الأسنان', owner: 'منى أحمد الأمين', sector: 'رعاية صحية', city: 'جدة', founded: 2010, logo: '🦷', description: 'عيادة متخصصة في تجميل الأسنان والتقويم باستخدام أحدث التقنيات', verified: true, generation: 4, employees: 8 },
];

// ── LIVE EVENTS ──
export const liveEvents: LiveEvent[] = [
  { id: 'e1', title: 'جلسة التراث والأنساب مع الشيخ عبدالرحمن', host: 'د. عبدالرحمن فيصل الأمين', viewers: 347, isLive: true, startTime: 'الآن' },
];

// ── STATS ──
export const familyStats = {
  totalMembers: 2471,
  generations: 5,
  cities: 18,
  countries: 7,
  businesses: 23,
  scholars: 14,
  fundBalance: 847500,
  monthlyIncome: 53700,
  totalDonations: 125000,
  scholarships: 34,
  activeMembers: 1847,
  newThisYear: 38,
};

// ── NOTIFICATIONS (Silat al-Rahim) ──
export const notifications = [
  { id: 'nt1', type: 'birthday', message: 'عيد ميلاد خالد عبدالله الأمين — ٨١ عاماً اليوم 🎂', time: 'اليوم', priority: 'high' },
  { id: 'nt2', type: 'achievement', message: 'تهانينا لإبراهيم محمد على تخرجه بمرتبة الشرف 🎓', time: 'منذ ٢ أيام', priority: 'medium' },
  { id: 'nt3', type: 'event', message: 'تذكير: حفل زفاف سلمى بعد ٣ أيام 💍', time: 'منذ يوم', priority: 'medium' },
  { id: 'nt4', type: 'silence', message: 'لم تتواصل مع عمك سلطان منذ ٤٥ يوماً — تفقده اليوم', time: 'منذ ٣ أيام', priority: 'low' },
  { id: 'nt5', type: 'fund', message: 'طلب منحة جديد بانتظار موافقتك في صندوق المبرّة', time: 'منذ ساعة', priority: 'high' },
];
