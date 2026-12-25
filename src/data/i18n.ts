import type { LanguageCode } from '../types/site';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  defaultTranslationEdition: string;
  translationLabel: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'tr', nativeName: 'Türkçe', dir: 'ltr', defaultTranslationEdition: 'tr.diyanet', translationLabel: 'Diyanet İşleri' },
  { code: 'en', nativeName: 'English', dir: 'ltr', defaultTranslationEdition: 'en.sahih', translationLabel: 'Saheeh International' },
  { code: 'ar', nativeName: 'العربية', dir: 'rtl', defaultTranslationEdition: 'ar.muyassar', translationLabel: 'التفسير الميسر' },
  { code: 'de', nativeName: 'Deutsch', dir: 'ltr', defaultTranslationEdition: 'de.bubenheim', translationLabel: 'Bubenheim & Elyas' },
  { code: 'fr', nativeName: 'Français', dir: 'ltr', defaultTranslationEdition: 'fr.hamidullah', translationLabel: 'Hamidullah' },
  { code: 'es', nativeName: 'Español', dir: 'ltr', defaultTranslationEdition: 'es.cortes', translationLabel: 'Julio Cortés' },
  { code: 'ru', nativeName: 'Русский', dir: 'ltr', defaultTranslationEdition: 'ru.kuliev', translationLabel: 'Э. Кулиев' },
  { code: 'id', nativeName: 'Bahasa Indonesia', dir: 'ltr', defaultTranslationEdition: 'id.indonesian', translationLabel: 'Kemenag RI' },
  { code: 'ur', nativeName: 'اردو', dir: 'rtl', defaultTranslationEdition: 'ur.jalandhry', translationLabel: 'جالندہری' },
  { code: 'bs', nativeName: 'Bosanski', dir: 'ltr', defaultTranslationEdition: 'bs.korkut', translationLabel: 'Besim Korkut' },
];

export interface UiStrings {
  navHome: string;
  navSurahs: string;
  navJuz: string;
  navProphets: string;
  navHadiths: string;
  navReciters: string;
  navAdhan: string;
  navEsmaDua: string;
  navCalendar: string;
  navSearch: string;
  navBookmarks: string;
  navAdmin: string;
  btnResume: string;
  btnRead: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroStartBtn: string;
  heroAllSurahsBtn: string;
  heroCaption: string;
  lastReadLabel: string;
  statSurahs: string;
  statAyahs: string;
  statJuz: string;
  statReciters: string;
  featuredTitle: string;
  featuredSubtitle: string;
  goToIndex: string;
  reciterSectionTitle: string;
  reciterSectionSubtitle: string;
  selected: string;
  select: string;
  surahIndexTitle: string;
  surahIndexSubtitle: string;
  juzIndexTitle: string;
  juzIndexSubtitle: string;
  searchPlaceholder: string;
  filterAll: string;
  filterMeccan: string;
  filterMedinan: string;
  noResults: string;
  clearFilter: string;
  bookmarksTitle: string;
  bookmarksSubtitle: string;
  savedVerses: string;
  emptyBookmarks: string;
  emptyBookmarksHint: string;
  browseSurahs: string;
  continueReading: string;
  listen: string;
  pause: string;
  playSurah: string;
  settings: string;
  layoutVerse: string;
  layoutMushaf: string;
  commentsTitle: string;
  commentsSubtitle: string;
  commentNamePlaceholder: string;
  commentTextPlaceholder: string;
  commentSubmit: string;
  commentSentNotice: string;
  noCommentsYet: string;
  ayahLabel: string;
  pageLabel: string;
  juzLabel: string;
  sajdaLabel: string;
  reciterLabel: string;
  translationLabel: string;
  fontSizeLabel: string;
  showTransliteration: string;
  showTranslation: string;
  playMealAfterArabic: string;
  displayOptionsLabel: string;
  footerSource: string;
  advertisementLabel: string;
  siteWideLabel: string;
}

const TR: UiStrings = {
  navHome: 'Ana Sayfa',
  navSurahs: 'Sureler',
  navJuz: 'Cüzler',
  navProphets: 'Peygamberler',
  navHadiths: 'Hadisler',
  navReciters: 'Kâriler',
  navAdhan: 'Ezan',
  navEsmaDua: 'Esmâ & Dua',
  navCalendar: 'Takvim',
  navSearch: 'Ara',
  navBookmarks: 'Yer İmleri',
  navAdmin: 'Yönetim',
  btnResume: 'Kaldığım Yer',
  btnRead: 'Oku',
  heroKicker: 'Kur’an-ı Kerim Okuma ve Dinleme',
  heroTitle: 'Huzurla dinle, anlayarak oku.',
  heroSubtitle:
    'Osmanlı hattına sadık Mushaf yazımı, güvenilir mealler, Latin okunuş ve on iki seçkin hâfızın ayet bazlı sesli kıraati ile sade bir tilavet alanı.',
  heroStartBtn: 'Fâtiha ile Başla',
  heroAllSurahsBtn: 'Tüm Sureler',
  heroCaption: 'Sade, dikkat dağıtmayan okuma ve ayet takipli dinleme deneyimi',
  lastReadLabel: 'Son okunan',
  statSurahs: 'Sure · Mekkî ve Medenî',
  statAyahs: 'Ayet · Osmanî Hat',
  statJuz: 'Cüz · Hızlı Geçiş',
  statReciters: 'Kâri · Ayet Bazlı Kıraat',
  featuredTitle: 'Sık Okunan Sureler',
  featuredSubtitle: 'Tek dokunuşla okuyabilir veya sesli tilaveti başlatabilirsiniz.',
  goToIndex: 'Fihriste Git',
  reciterSectionTitle: 'Tilavet Kârisi Seçimi',
  reciterSectionSubtitle:
    'Tercih ettiğiniz hâfızı belirleyin; her sure ve ayet bu okuyuşla sırasıyla çalınır. Dilerseniz her ayetten sonra Türkçe sesli meal de dinleyebilirsiniz.',
  selected: 'Seçili',
  select: 'Seç',
  surahIndexTitle: 'Sure Fihristi',
  surahIndexSubtitle: '114 sure arasından isim, numara veya anlamıyla arama yapın.',
  juzIndexTitle: 'Cüz Fihristi',
  juzIndexSubtitle: '30 cüzün başlangıç sure ve ayetine doğrudan geçin.',
  searchPlaceholder: 'Sure adı, numara veya anlamı ara...',
  filterAll: 'Tümü',
  filterMeccan: 'Mekkî',
  filterMedinan: 'Medenî',
  noResults: 'Sonuç bulunamadı',
  clearFilter: 'Filtreyi Temizle',
  bookmarksTitle: 'Yer İmleri',
  bookmarksSubtitle: 'Kaldığınız ayet ve kaydettiğiniz ayetler bu cihazda saklanır.',
  savedVerses: 'Kaydedilen Ayetler',
  emptyBookmarks: 'Henüz yer imi eklemediniz',
  emptyBookmarksHint:
    'Okuma sırasında herhangi bir ayetin yanındaki yer imi simgesine tıklayarak kaydedebilirsiniz.',
  browseSurahs: 'Surelere Göz At',
  continueReading: 'Okumaya Devam Et',
  listen: 'Dinle',
  pause: 'Duraklat',
  playSurah: 'Sureyi Dinle',
  settings: 'Ayarlar',
  layoutVerse: 'Ayet Ayet',
  layoutMushaf: 'Mushaf',
  commentsTitle: 'Ziyaretçi Yorumları',
  commentsSubtitle: 'Düşünce ve dualarınızı paylaşın; yorumlar onaylandıktan sonra yayınlanır.',
  commentNamePlaceholder: 'Adınız',
  commentTextPlaceholder: 'Düşüncenizi yazın...',
  commentSubmit: 'Gönder',
  commentSentNotice: 'Yorumunuz alındı. Yönetici onayından sonra görünecektir.',
  noCommentsYet: 'Henüz yayınlanmış yorum yok. İlk yorumu siz yazabilirsiniz.',
  ayahLabel: 'Ayet',
  pageLabel: 'Sayfa',
  juzLabel: 'Cüz',
  sajdaLabel: 'Secde Ayeti',
  reciterLabel: 'Kâri (Sesli Okuyan)',
  translationLabel: 'Meal Kaynağı',
  fontSizeLabel: 'Arapça Hat Boyutu',
  showTransliteration: 'Latin harflerle okunuşu göster',
  showTranslation: 'Meali göster',
  playMealAfterArabic: 'Her ayetten sonra sesli Türkçe meal çal',
  displayOptionsLabel: 'Görünüm ve Ses Seçenekleri',
  footerSource: 'Mushaf metni ve sesli kıraatler Al Quran Cloud aracılığıyla sunulmaktadır.',
  advertisementLabel: 'Reklam',
  siteWideLabel: 'Genel',
};

const EN: UiStrings = {
  navHome: 'Home',
  navSurahs: 'Surahs',
  navJuz: 'Juz',
  navProphets: 'Prophets',
  navHadiths: 'Hadiths',
  navReciters: 'Reciters',
  navAdhan: 'Adhan',
  navEsmaDua: 'Names & Duas',
  navCalendar: 'Calendar',
  navSearch: 'Search',
  navBookmarks: 'Bookmarks',
  navAdmin: 'Admin',
  btnResume: 'Resume',
  btnRead: 'Read',
  heroKicker: 'Quran Reading and Recitation',
  heroTitle: 'Listen in peace, read with understanding.',
  heroSubtitle:
    'A calm recitation space featuring Uthmani script, trusted translations in ten languages, transliteration, and verse-by-verse audio from twelve renowned reciters.',
  heroStartBtn: 'Start with Al-Fatihah',
  heroAllSurahsBtn: 'All Surahs',
  heroCaption: 'Distraction-free reading and synchronized verse recitation',
  lastReadLabel: 'Last read',
  statSurahs: 'Surahs · Meccan & Medinan',
  statAyahs: 'Ayahs · Uthmani Script',
  statJuz: 'Juz · Quick Navigation',
  statReciters: 'Reciters · Verse Audio',
  featuredTitle: 'Frequently Read Surahs',
  featuredSubtitle: 'Read or begin audio recitation with a single tap.',
  goToIndex: 'Browse Index',
  reciterSectionTitle: 'Choose Reciter',
  reciterSectionSubtitle:
    'Select your preferred reciter; every surah and ayah will follow this voice seamlessly.',
  selected: 'Selected',
  select: 'Select',
  surahIndexTitle: 'Surah Index',
  surahIndexSubtitle: 'Search all 114 surahs by name, number, or meaning.',
  juzIndexTitle: 'Juz Index',
  juzIndexSubtitle: 'Jump directly to the opening verse of any of the 30 juz.',
  searchPlaceholder: 'Search surah name, number, or meaning...',
  filterAll: 'All',
  filterMeccan: 'Meccan',
  filterMedinan: 'Medinan',
  noResults: 'No results found',
  clearFilter: 'Clear Filter',
  bookmarksTitle: 'Bookmarks',
  bookmarksSubtitle: 'Your reading progress and saved ayahs are stored on this device.',
  savedVerses: 'Saved Ayahs',
  emptyBookmarks: 'No bookmarks yet',
  emptyBookmarksHint: 'Click the bookmark icon beside any ayah while reading to save it here.',
  browseSurahs: 'Browse Surahs',
  continueReading: 'Continue Reading',
  listen: 'Listen',
  pause: 'Pause',
  playSurah: 'Play Surah',
  settings: 'Settings',
  layoutVerse: 'Verse View',
  layoutMushaf: 'Mushaf',
  commentsTitle: 'Visitor Reflections',
  commentsSubtitle: 'Share a thought or prayer. Comments appear after admin review.',
  commentNamePlaceholder: 'Your name',
  commentTextPlaceholder: 'Write your comment...',
  commentSubmit: 'Send',
  commentSentNotice: 'Thank you. Your comment is awaiting admin approval.',
  noCommentsYet: 'No approved comments yet. Be the first to share a note.',
  ayahLabel: 'Ayah',
  pageLabel: 'Page',
  juzLabel: 'Juz',
  sajdaLabel: 'Sajda Ayah',
  reciterLabel: 'Reciter',
  translationLabel: 'Translation',
  fontSizeLabel: 'Arabic Font Size',
  showTransliteration: 'Show Latin transliteration',
  showTranslation: 'Show translation',
  playMealAfterArabic: 'Play Turkish audio meal after each ayah',
  displayOptionsLabel: 'Display & Audio',
  footerSource: 'Quran text and audio streams provided via Al Quran Cloud.',
  advertisementLabel: 'Advertisement',
  siteWideLabel: 'General',
};

const AR: UiStrings = {
  navHome: 'الرئيسية',
  navSurahs: 'السور',
  navJuz: 'الأجزاء',
  navProphets: 'الأنبياء',
  navHadiths: 'الأحاديث',
  navReciters: 'القراء',
  navAdhan: 'الأذان',
  navEsmaDua: 'الأسماء والدعاء',
  navCalendar: 'التقويم',
  navSearch: 'بحث',
  navBookmarks: 'المحفوظات',
  navAdmin: 'الإدارة',
  btnResume: 'متابعة القراءة',
  btnRead: 'اقرأ',
  heroKicker: 'تلاوة القرآن الكريم وقراءته',
  heroTitle: 'استمع بطمأنينة، واقرأ بتدبر.',
  heroSubtitle:
    'مساحة هادئة لتلاوة القرآن الكريم بالرسم العثماني مع الترجمات الموثوقة بعشر لغات وتلاوة صوتية آية بآية لاثني عشر قارئاً.',
  heroStartBtn: 'ابدأ بالفاتحة',
  heroAllSurahsBtn: 'جميع السور',
  heroCaption: 'قراءة هادئة وتلاوة متزامنة آية بآية',
  lastReadLabel: 'آخر قراءة',
  statSurahs: 'سورة · مكية ومدنية',
  statAyahs: 'آية · الرسم العثماني',
  statJuz: 'جزء · وصول سريع',
  statReciters: 'قراء · تلاوة آية بآية',
  featuredTitle: 'سور يُكثر من تلاوتها',
  featuredSubtitle: 'اقرأ أو استمع إلى التلاوة بنقرة واحدة.',
  goToIndex: 'عرض الفهرس',
  reciterSectionTitle: 'اختيار القارئ',
  reciterSectionSubtitle: 'اختر القارئ المفضل لديك لتلاوة السور والآيات بصوته.',
  selected: 'مختار',
  select: 'اختيار',
  surahIndexTitle: 'فهرس السور',
  surahIndexSubtitle: 'ابحث بين ١١٤ سورة بالاسم أو الرقم أو المعنى.',
  juzIndexTitle: 'فهرس الأجزاء',
  juzIndexSubtitle: 'انتقل مباشرة إلى بداية أي جزء من الأجزاء الثلاثين.',
  searchPlaceholder: 'ابحث عن سورة أو رقم...',
  filterAll: 'الكل',
  filterMeccan: 'مكية',
  filterMedinan: 'مدنية',
  noResults: 'لا توجد نتائج',
  clearFilter: 'مسح البحث',
  bookmarksTitle: 'المحفوظات',
  bookmarksSubtitle: 'يُحفظ موضع القراءة والآيات المحفوظة على هذا الجهاز.',
  savedVerses: 'الآيات المحفوظة',
  emptyBookmarks: 'لا توجد محفوظات بعد',
  emptyBookmarksHint: 'اضغط على أيقونة الحفظ بجانب أي آية للاحتفاظ بها هنا.',
  browseSurahs: 'تصفح السور',
  continueReading: 'متابعة القراءة',
  listen: 'استمع',
  pause: 'إيقاف مؤقت',
  playSurah: 'استماع للسورة',
  settings: 'الإعدادات',
  layoutVerse: 'آية بآية',
  layoutMushaf: 'مصحف',
  commentsTitle: 'تعليقات الزوار',
  commentsSubtitle: 'شارك خواطرك ودعاءك؛ تظهر التعليقات بعد مراجعة المشرف.',
  commentNamePlaceholder: 'الاسم',
  commentTextPlaceholder: 'اكتب تعليقك...',
  commentSubmit: 'إرسال',
  commentSentNotice: 'تم استلام تعليقك وسيظهر بعد موافقة المشرف.',
  noCommentsYet: 'لا توجد تعليقات منشورة بعد.',
  ayahLabel: 'آية',
  pageLabel: 'صفحة',
  juzLabel: 'جزء',
  sajdaLabel: 'آية سجدة',
  reciterLabel: 'القارئ',
  translationLabel: 'الترجمة / التفسير',
  fontSizeLabel: 'حجم الخط العربي',
  showTransliteration: 'إظهار النطق اللاتيني',
  showTranslation: 'إظهار الترجمة / التفسير',
  playMealAfterArabic: 'تشغيل الترجمة الصوتية التركية بعد الآية',
  displayOptionsLabel: 'خيارات العرض والصوت',
  footerSource: 'يتم توفير نص المصحف والتلاوات الصوتية عبر Al Quran Cloud.',
  advertisementLabel: 'إعلان',
  siteWideLabel: 'عام',
};

const DE: UiStrings = {
  ...EN,
  navHome: 'Startseite',
  navSurahs: 'Suren',
  navJuz: 'Dschuz',
  navProphets: 'Propheten',
  navHadiths: 'Hadithe',
  navReciters: 'Rezitatoren',
  navAdhan: 'Gebetsruf',
  navEsmaDua: 'Namen & Bittgebete',
  navCalendar: 'Kalender',
  navSearch: 'Suche',
  navBookmarks: 'Lesezeichen',
  navAdmin: 'Admin',
  btnResume: 'Weiterlesen',
  btnRead: 'Lesen',
  heroKicker: 'Koran lesen und anhören',
  heroTitle: 'In Ruhe hören, mit Verständnis lesen.',
  heroSubtitle:
    'Eine ruhige Rezitationsplattform mit Uthmani-Schrift, Übersetzungen in zehn Sprachen und Vers-für-Vers-Audio von zwölf Rezitatoren.',
  heroStartBtn: 'Mit Al-Fatiha starten',
  heroAllSurahsBtn: 'Alle Suren',
  featuredTitle: 'Häufig gelesene Suren',
  reciterSectionTitle: 'Rezitator wählen',
  surahIndexTitle: 'Surenverzeichnis',
  juzIndexTitle: 'Dschuz-Verzeichnis',
  searchPlaceholder: 'Sure suchen...',
  filterAll: 'Alle',
  filterMeccan: 'Mekkanisch',
  filterMedinan: 'Medinensisch',
  bookmarksTitle: 'Lesezeichen',
  commentsTitle: 'Besucherkommentare',
  commentNamePlaceholder: 'Ihr Name',
  commentTextPlaceholder: 'Schreiben Sie Ihren Kommentar...',
  commentSubmit: 'Senden',
  commentSentNotice: 'Vielen Dank. Ihr Kommentar wird nach Freigabe sichtbar.',
  settings: 'Einstellungen',
  playSurah: 'Sure anhören',
  listen: 'Hören',
  pause: 'Pause',
  advertisementLabel: 'Anzeige',
};

const FR: UiStrings = {
  ...EN,
  navHome: 'Accueil',
  navSurahs: 'Sourates',
  navJuz: 'Juz',
  navProphets: 'Prophètes',
  navHadiths: 'Hadiths',
  navReciters: 'Récitateurs',
  navAdhan: 'Adhan',
  navEsmaDua: 'Noms & Invocations',
  navCalendar: 'Calendrier',
  navSearch: 'Recherche',
  navBookmarks: 'Favoris',
  navAdmin: 'Admin',
  btnResume: 'Reprendre',
  btnRead: 'Lire',
  heroKicker: 'Lecture et récitation du Coran',
  heroTitle: 'Écoutez en paix, lisez avec compréhension.',
  heroSubtitle:
    'Un espace serein avec écriture Uthmani, traductions en dix langues et récitation verset par verset par douze récitateurs.',
  heroStartBtn: 'Commencer par Al-Fatiha',
  heroAllSurahsBtn: 'Toutes les sourates',
  featuredTitle: 'Sourates souvent lues',
  reciterSectionTitle: 'Choisir le récitateur',
  surahIndexTitle: 'Index des sourates',
  juzIndexTitle: 'Index des Juz',
  searchPlaceholder: 'Rechercher une sourate...',
  filterAll: 'Toutes',
  filterMeccan: 'Mecquoise',
  filterMedinan: 'Médinoise',
  bookmarksTitle: 'Favoris',
  commentsTitle: 'Commentaires des visiteurs',
  commentNamePlaceholder: 'Votre nom',
  commentTextPlaceholder: 'Écrivez votre commentaire...',
  commentSubmit: 'Envoyer',
  commentSentNotice: 'Merci. Votre commentaire est en attente de validation.',
  settings: 'Paramètres',
  playSurah: 'Écouter la sourate',
  listen: 'Écouter',
  pause: 'Pause',
  advertisementLabel: 'Publicité',
};

const ES: UiStrings = {
  ...EN,
  navHome: 'Inicio',
  navSurahs: 'Suras',
  navJuz: 'Yuz',
  navProphets: 'Profetas',
  navHadiths: 'Hadices',
  navReciters: 'Recitadores',
  navAdhan: 'Adhan',
  navEsmaDua: 'Nombres y Duas',
  navCalendar: 'Calendario',
  navSearch: 'Buscar',
  navBookmarks: 'Marcadores',
  navAdmin: 'Admin',
  btnResume: 'Continuar',
  btnRead: 'Leer',
  heroKicker: 'Lectura y recitación del Corán',
  heroTitle: 'Escucha en paz, lee con comprensión.',
  heroStartBtn: 'Empezar con Al-Fatiha',
  heroAllSurahsBtn: 'Todas las suras',
  featuredTitle: 'Suras frecuentes',
  reciterSectionTitle: 'Elegir recitador',
  surahIndexTitle: 'Índice de suras',
  searchPlaceholder: 'Buscar sura...',
  filterAll: 'Todas',
  bookmarksTitle: 'Marcadores',
  commentsTitle: 'Comentarios',
  commentNamePlaceholder: 'Tu nombre',
  commentTextPlaceholder: 'Escribe tu comentario...',
  commentSubmit: 'Enviar',
  commentSentNotice: 'Gracias. Tu comentario se publicará tras aprobación.',
  settings: 'Ajustes',
  playSurah: 'Escuchar sura',
  listen: 'Escuchar',
  pause: 'Pausa',
  advertisementLabel: 'Publicidad',
};

const RU: UiStrings = {
  ...EN,
  navHome: 'Главная',
  navSurahs: 'Суры',
  navJuz: 'Джузы',
  navProphets: 'Пророки',
  navHadiths: 'Хадисы',
  navReciters: 'Чтецы',
  navAdhan: 'Азан',
  navEsmaDua: 'Имена и Дуа',
  navCalendar: 'Календарь',
  navSearch: 'Поиск',
  navBookmarks: 'Закладки',
  navAdmin: 'Админ',
  btnResume: 'Продолжить',
  btnRead: 'Читать',
  heroKicker: 'Чтение и прослушивание Корана',
  heroTitle: 'Слушайте спокойно, читайте с пониманием.',
  heroStartBtn: 'Начать с Аль-Фатихи',
  heroAllSurahsBtn: 'Все суры',
  featuredTitle: 'Часто читаемые суры',
  reciterSectionTitle: 'Выбор чтеца',
  surahIndexTitle: 'Список сур',
  searchPlaceholder: 'Поиск суры...',
  filterAll: 'Все',
  bookmarksTitle: 'Закладки',
  commentsTitle: 'Комментарии',
  commentNamePlaceholder: 'Ваше имя',
  commentTextPlaceholder: 'Напишите комментарий...',
  commentSubmit: 'Отправить',
  commentSentNotice: 'Спасибо. Комментарий появится после проверки.',
  settings: 'Настройки',
  playSurah: 'Слушать суру',
  listen: 'Слушать',
  pause: 'Пауза',
  advertisementLabel: 'Реклама',
};

const ID: UiStrings = {
  ...EN,
  navHome: 'Beranda',
  navSurahs: 'Surah',
  navJuz: 'Juz',
  navProphets: 'Para Nabi',
  navHadiths: 'Hadits',
  navReciters: 'Qari',
  navAdhan: 'Azan',
  navEsmaDua: 'Asma & Doa',
  navCalendar: 'Kalender',
  navSearch: 'Cari',
  navBookmarks: 'Penanda',
  navAdmin: 'Admin',
  btnResume: 'Lanjutkan',
  btnRead: 'Baca',
  heroKicker: 'Bacaan dan Tilawah Al-Qur’an',
  heroTitle: 'Dengarkan dengan tenang, baca dengan paham.',
  heroStartBtn: 'Mulai Al-Fatihah',
  heroAllSurahsBtn: 'Semua Surah',
  featuredTitle: 'Surah Pilihan',
  reciterSectionTitle: 'Pilih Qari',
  surahIndexTitle: 'Daftar Surah',
  searchPlaceholder: 'Cari surah...',
  filterAll: 'Semua',
  bookmarksTitle: 'Penanda',
  commentsTitle: 'Komentar Pengunjung',
  commentNamePlaceholder: 'Nama Anda',
  commentTextPlaceholder: 'Tulis komentar...',
  commentSubmit: 'Kirim',
  commentSentNotice: 'Terima kasih. Komentar menunggu persetujuan admin.',
  settings: 'Pengaturan',
  playSurah: 'Putar Surah',
  listen: 'Dengar',
  pause: 'Jeda',
  advertisementLabel: 'Iklan',
};

const UR: UiStrings = {
  ...AR,
  navHome: 'صفحہ اول',
  navSurahs: 'سورتیں',
  navJuz: 'پارے',
  navProphets: 'انبیاء',
  navHadiths: 'احادیث',
  navReciters: 'قراء',
  navAdhan: 'اذان',
  navEsmaDua: 'اسماء و دعا',
  navCalendar: 'تقویم',
  navSearch: 'تلاش',
  navBookmarks: 'نشانیاں',
  navAdmin: 'ایڈمن',
  btnResume: 'جاری رکھیں',
  btnRead: 'پڑھیں',
  heroKicker: 'قرآن کریم کی تلاوت اور مطالعہ',
  heroTitle: 'سکون سے سنیں، سمجھ کر پڑھیں۔',
  heroStartBtn: 'فاتحہ سے شروع کریں',
  heroAllSurahsBtn: 'تمام سورتیں',
  featuredTitle: 'کثرت سے پڑھی جانے والی سورتیں',
  reciterSectionTitle: 'قاری کا انتخاب',
  surahIndexTitle: 'سورتوں کی فہرست',
  juzIndexTitle: 'پاروں کی فہرست',
  searchPlaceholder: 'سورت تلاش کریں...',
  filterAll: 'تمام',
  bookmarksTitle: 'نشانیاں',
  commentsTitle: 'زائرین کے تاثرات',
  commentNamePlaceholder: 'آپ کا نام',
  commentTextPlaceholder: 'اپنا تبصرہ لکھیں...',
  commentSubmit: 'بھیجیں',
  commentSentNotice: 'شکریہ۔ آپ کا تبصرہ منظوری کے بعد شائع ہوگا۔',
  settings: 'ترتیبات',
  playSurah: 'سورت سنیں',
  listen: 'سنیں',
  pause: 'روکیں',
  advertisementLabel: 'اشتہار',
};

const BS: UiStrings = {
  ...EN,
  navHome: 'Početna',
  navSurahs: 'Sure',
  navJuz: 'Džuzovi',
  navProphets: 'Poslanici',
  navHadiths: 'Hadisi',
  navReciters: 'Učači',
  navAdhan: 'Ezan',
  navEsmaDua: 'Imena i Dove',
  navCalendar: 'Kalendar',
  navSearch: 'Pretraga',
  navBookmarks: 'Oznake',
  navAdmin: 'Admin',
  btnResume: 'Nastavi',
  btnRead: 'Čitaj',
  heroKicker: 'Učenje i slušanje Kur’ana',
  heroTitle: 'Slušaj u miru, čitaj s razumijevanjem.',
  heroStartBtn: 'Počni s Fatihom',
  heroAllSurahsBtn: 'Sve sure',
  featuredTitle: 'Često učene sure',
  reciterSectionTitle: 'Izaberi učača',
  surahIndexTitle: 'Spisak sura',
  searchPlaceholder: 'Pretraži suru...',
  filterAll: 'Sve',
  bookmarksTitle: 'Oznake',
  commentsTitle: 'Komentari posjetilaca',
  commentNamePlaceholder: 'Vaše ime',
  commentTextPlaceholder: 'Napišite komentar...',
  commentSubmit: 'Pošalji',
  commentSentNotice: 'Hvala. Komentar će biti objavljen nakon odobrenja.',
  settings: 'Postavke',
  playSurah: 'Slušaj suru',
  listen: 'Slušaj',
  pause: 'Pauza',
  advertisementLabel: 'Oglas',
};

export const UI_STRINGS: Record<LanguageCode, UiStrings> = {
  tr: TR,
  en: EN,
  ar: AR,
  de: DE,
  fr: FR,
  es: ES,
  ru: RU,
  id: ID,
  ur: UR,
  bs: BS,
};

export function getLanguageMeta(code: LanguageCode): LanguageOption {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}
