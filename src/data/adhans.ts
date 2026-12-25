export type AdhanCategory =
  | 'Haremeyn'
  | 'Sabah Ezanı'
  | 'İstanbul Makamı'
  | 'Seçkin Müezzinler'
  | 'Ezan Duası';

export const ADHAN_CATEGORIES: Array<'Tümü' | AdhanCategory> = [
  'Tümü',
  'Haremeyn',
  'Sabah Ezanı',
  'İstanbul Makamı',
  'Seçkin Müezzinler',
  'Ezan Duası',
];

export interface AdhanTrack {
  id: number;
  slug: string;
  titleTr: string;
  titleEn: string;
  subtitleTr: string;
  subtitleEn: string;
  muezzin: string;
  locationTr: string;
  locationEn: string;
  durationSec: number;
  category: AdhanCategory;
  isFajr?: boolean;
  isDua?: boolean;
  audioUrl: string;
  descriptionTr: string;
  descriptionEn: string;
}

export const ADHANS: AdhanTrack[] = [
  {
    id: 1,
    slug: 'mekke-mescidi-haram-aksam',
    titleTr: 'Mekke · Mescid-i Harâm Akşam Ezanı',
    titleEn: 'Makkah · Masjid al-Haram Maghrib Adhan',
    subtitleTr: 'Kâbe-i Muazzama’dan canlı makamlı ezan kaydı',
    subtitleEn: 'Live Maghrib call to prayer from the Grand Mosque',
    muezzin: 'Şeyh Ali Ahmed Molla (Hoca)',
    locationTr: 'Mekke-i Mükerreme',
    locationEn: 'Makkah, Saudi Arabia',
    durationSec: 208,
    category: 'Haremeyn',
    audioUrl:
      'https://archive.org/download/2913MakkahMaghribAdhanSheikhKhoja/2-9-13%20Makkah%20Maghrib%20Adhan%20Sheikh%20Khoja.mp3',
    descriptionTr:
      'Harem-i Şerîf’in vakur ve geniş yankılı atmosferini yansıtan akşam ezanı. Uzun nefesleri ve berrak telaffuzuyla gönüllerde derin bir huşu uyandırır.',
    descriptionEn:
      'A serene Maghrib call to prayer recorded from Masjid al-Haram in Makkah, marked by dignified pacing and clear resonance.',
  },
  {
    id: 2,
    slug: 'medine-mescidi-nebevi-sabah',
    titleTr: 'Medine · Mescid-i Nebevî Sabah Ezanı',
    titleEn: 'Madinah · Al-Masjid an-Nabawi Fajr Adhan',
    subtitleTr: 'Essalâtü hayrun mine’n-nevm ilâveli sabah ezanı',
    subtitleEn: 'Fajr call to prayer with the dawn invocation',
    muezzin: 'Şeyh Sünbül',
    locationTr: 'Medine-i Münevvere',
    locationEn: 'Madinah, Saudi Arabia',
    durationSec: 304,
    category: 'Haremeyn',
    isFajr: true,
    audioUrl:
      'https://archive.org/download/31813MadinahFajrAdhanSheikhSunbul/31-8-13%20Madinah%20Fajr%20Adhan%20Sheikh%20Sunbul.mp3',
    descriptionTr:
      'Ravza-i Mutahhara’nın seher vaktindeki sükûnetini taşıyan eşsiz bir sabah ezanı. “Namaz uykudan hayırlıdır” nidasıyla güne manevi bir başlangıç sunar.',
    descriptionEn:
      'A tranquil dawn adhan from the Prophet’s Mosque in Madinah, featuring the classic Fajr refrain that prayer is better than sleep.',
  },
  {
    id: 3,
    slug: 'medine-mescidi-nebevi-ikindi',
    titleTr: 'Medine · Mescid-i Nebevî İkindi Ezanı',
    titleEn: 'Madinah · Al-Masjid an-Nabawi Asr Adhan',
    subtitleTr: 'Hicazî usulde sade ve etkileyici Medine tilaveti',
    subtitleEn: 'Classic Hijazi melody from the Prophet’s Mosque',
    muezzin: 'Şeyh Süreyhî',
    locationTr: 'Medine-i Münevvere',
    locationEn: 'Madinah, Saudi Arabia',
    durationSec: 255,
    category: 'Haremeyn',
    audioUrl:
      'https://archive.org/download/BeautifulMadinahAdhanAlAsr15thJan15BySHeikhSurayhi/Beautiful%20Madinah%20Adhan%20Al-Asr%2015th%20Jan%20%2715%20by%20SHeikh%20Surayhi.mp3',
    descriptionTr:
      'Medine-i Münevvere’nin köklü müezzinlik geleneğini yansıtan ikindi ezanı. İnce nağmeleri ve yumuşak geçişleriyle dinleyeni tefekküre davet eder.',
    descriptionEn:
      'An evocative Asr adhan from Madinah reflecting the city’s revered vocal heritage and gentle melodic transitions.',
  },
  {
    id: 4,
    slug: 'istanbul-makami-ezan',
    titleTr: 'İstanbul Makamı Ezan',
    titleEn: 'Istanbul Style Adhan',
    subtitleTr: 'Osmanlı-Türk mûsikîsi tavrıyla klasik okuyuş',
    subtitleEn: 'Traditional Ottoman-Turkish maqam recitation',
    muezzin: 'Fatih Özer',
    locationTr: 'İstanbul, Türkiye',
    locationEn: 'Istanbul, Türkiye',
    durationSec: 122,
    category: 'İstanbul Makamı',
    audioUrl:
      'https://archive.org/download/FatihOzer-EzanIstanbulMakami/FatihOzer-EzanIstanbulMakami.mp3',
    descriptionTr:
      'Türk din mûsikîsinin asırlık İstanbul tavrını taşıyan duru bir ezan kaydı. Dengeli makam seyri ve sıcak tınısıyla Anadolu’nun ezan geleneğini yaşatır.',
    descriptionEn:
      'A classic Istanbul-style adhan rooted in Ottoman-Turkish sacred music tradition, balanced and heartfelt in tone.',
  },
  {
    id: 5,
    slug: 'misari-el-afasi-sabah',
    titleTr: 'Mişari Râşid el-Afâsî Sabah Ezanı',
    titleEn: 'Mishary Rashid Alafasy Fajr Adhan',
    subtitleTr: 'Dünyaca sevilen berrak sesle seher nidası',
    subtitleEn: 'Beloved clear dawn call to prayer',
    muezzin: 'Mişari Râşid el-Afâsî',
    locationTr: 'Kuveyt',
    locationEn: 'Kuwait',
    durationSec: 188,
    category: 'Sabah Ezanı',
    isFajr: true,
    audioUrl:
      'https://archive.org/download/adhan.notifications/Mishary_Rashid_al_Afasy_Fajr_Adhan.mp3',
    descriptionTr:
      'Duru nefesi ve ölçülü makamıyla milyonların gönlünde yer eden Mişari el-Afâsî’nin sabah ezanı. Özellikle seher vakitlerinde huzurla dinlenen seçkin bir kayıttır.',
    descriptionEn:
      'A deeply moving Fajr adhan by Sheikh Mishary Rashid Alafasy, cherished worldwide for its purity and calm cadence.',
  },
  {
    id: 6,
    slug: 'nasir-el-katami-ezani',
    titleTr: 'Nâsır el-Katâmî Ezanı',
    titleEn: 'Nasser Al-Qatami Adhan',
    subtitleTr: 'Hüzünlü ve derinden etkileyen modern okuyuş',
    subtitleEn: 'Soulful and deeply resonant recitation',
    muezzin: 'Nâsır el-Katâmî',
    locationTr: 'Riyad, Suudi Arabistan',
    locationEn: 'Riyadh, Saudi Arabia',
    durationSec: 145,
    category: 'Seçkin Müezzinler',
    audioUrl:
      'https://archive.org/download/adhan.notifications/Nasser_al_Qatami_Adhan.mp3',
    descriptionTr:
      'İçtenliği ve güçlü ses rengiyle tanınan Nâsır el-Katâmî’den gönlü yumuşatan, sade ve tok bir namaza çağrı kaydı.',
    descriptionEn:
      'A warm, resonant adhan by Nasser Al-Qatami, appreciated for its emotional sincerity and clear projection.',
  },
  {
    id: 7,
    slug: 'macid-el-hemezani-ezani',
    titleTr: 'Mâcid el-Hemezânî Ezanı',
    titleEn: 'Majed Al-Hamathani Adhan',
    subtitleTr: 'Ağırbaşlı tempo ve duru makam geçişleri',
    subtitleEn: 'Measured tempo with gentle melodic flow',
    muezzin: 'Mâcid el-Hemezânî',
    locationTr: 'Suudi Arabistan',
    locationEn: 'Saudi Arabia',
    durationSec: 219,
    category: 'Seçkin Müezzinler',
    audioUrl:
      'https://archive.org/download/adhan.notifications/Majed_al_Hamathani_Adhan.mp3',
    descriptionTr:
      'Yavaş ve vakur okuyuşuyla her cümlesini tefekkür ettiren, kulakta hoş bir sada bırakan seçkin bir ezan kaydı.',
    descriptionEn:
      'A stately, unhurried call to prayer by Majed Al-Hamathani that invites quiet reflection with every phrase.',
  },
  {
    id: 8,
    slug: 'ahmed-el-imadi-ezani',
    titleTr: 'Ahmed el-İmâdî Ezanı',
    titleEn: 'Ahmed Al-Imadi Adhan',
    subtitleTr: 'Akıcı, parlak ve berrak Körfez üslubu',
    subtitleEn: 'Clear and flowing Gulf-style recitation',
    muezzin: 'Ahmed el-İmâdî',
    locationTr: 'Katar',
    locationEn: 'Qatar',
    durationSec: 179,
    category: 'Seçkin Müezzinler',
    audioUrl:
      'https://archive.org/download/adhan.notifications/Ahmed_al_Imadi_Adhan.mp3',
    descriptionTr:
      'Temiz artikülasyonu ve sükûnet veren melodisiyle öne çıkan Ahmed el-İmâdî’nin namaza çağrısı.',
    descriptionEn:
      'A luminous and crisp adhan by Ahmed Al-Imadi, distinguished by smooth phrasing and serene tone.',
  },
  {
    id: 9,
    slug: 'muhtar-hac-suleyman-ezani',
    titleTr: 'Muhtâr Hâc Süleyman Ezanı',
    titleEn: 'Mokhtar Hadj Slimane Adhan',
    subtitleTr: 'Kuzey Afrika esintili içten ve doğal okuyuş',
    subtitleEn: 'Heartfelt North African vocal character',
    muezzin: 'Muhtâr Hâc Süleyman',
    locationTr: 'Cezayir / Fransa',
    locationEn: 'Algeria / France',
    durationSec: 195,
    category: 'Seçkin Müezzinler',
    audioUrl:
      'https://archive.org/download/adhan.notifications/Mokhtar_Hadj_Slimane_Adhan.mp3',
    descriptionTr:
      'Sade, abartısız ve son derece samimi bir üslupla okunan, gönle ferahlık veren namaza çağrı.',
    descriptionEn:
      'An understated and deeply sincere call to prayer by Mokhtar Hadj Slimane with gentle North African warmth.',
  },
  {
    id: 10,
    slug: 'ezan-duasi',
    titleTr: 'Ezan Duası',
    titleEn: 'Supplication After the Adhan',
    subtitleTr: 'Ezan bitiminde okunan nebevî vesîle duası',
    subtitleEn: 'Authentic Prophetic dua recited after the call to prayer',
    muezzin: 'Sesli Okunuş',
    locationTr: 'Sünnet-i Seniyye',
    locationEn: 'Prophetic Tradition',
    durationSec: 30,
    category: 'Ezan Duası',
    isDua: true,
    audioUrl:
      'https://archive.org/download/adhan.notifications/Dua_after_Adhan.mp3',
    descriptionTr:
      'Ezan bittikten sonra okunması Peygamber Efendimiz (s.a.v.) tarafından tavsiye edilen faziletli dua. Buhârî rivayetine göre bu duayı okuyana kıyamet günü şefaat müjdelenmiştir.',
    descriptionEn:
      'The blessed supplication taught by the Prophet (peace be upon him) to be recited right after the Adhan concludes (Sahih al-Bukhari).',
  },
];

export interface AdhanLine {
  id: number;
  repeat: number;
  arabic: string;
  transliteration: string;
  meaningTr: string;
  meaningEn: string;
  fajrOnly?: boolean;
}

export const ADHAN_WORDS: AdhanLine[] = [
  {
    id: 1,
    repeat: 4,
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allâhu ekber',
    meaningTr: 'Allah en büyüktür.',
    meaningEn: 'Allah is the Greatest.',
  },
  {
    id: 2,
    repeat: 2,
    arabic: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ',
    transliteration: 'Eşhedü en lâ ilâhe illallâh',
    meaningTr: 'Şahitlik ederim ki Allah’tan başka ilâh yoktur.',
    meaningEn: 'I bear witness that there is no god worthy of worship except Allah.',
  },
  {
    id: 3,
    repeat: 2,
    arabic: 'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
    transliteration: 'Eşhedü enne Muhammeden Rasûlullâh',
    meaningTr: 'Şahitlik ederim ki Muhammed Allah’ın elçisidir.',
    meaningEn: 'I bear witness that Muhammad is the Messenger of Allah.',
  },
  {
    id: 4,
    repeat: 2,
    arabic: 'حَيَّ عَلَى الصَّلَاةِ',
    transliteration: 'Hayye ale’s-salâh',
    meaningTr: 'Haydi namaza!',
    meaningEn: 'Hasten to prayer.',
  },
  {
    id: 5,
    repeat: 2,
    arabic: 'حَيَّ عَلَى الْفَلَاحِ',
    transliteration: 'Hayye ale’l-felâh',
    meaningTr: 'Haydi kurtuluşa!',
    meaningEn: 'Hasten to success.',
  },
  {
    id: 6,
    repeat: 2,
    arabic: 'الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ',
    transliteration: 'Essalâtü hayrun mine’n-nevm',
    meaningTr: 'Namaz uykudan hayırlıdır.',
    meaningEn: 'Prayer is better than sleep.',
    fajrOnly: true,
  },
  {
    id: 7,
    repeat: 2,
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allâhu ekber',
    meaningTr: 'Allah en büyüktür.',
    meaningEn: 'Allah is the Greatest.',
  },
  {
    id: 8,
    repeat: 1,
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ',
    transliteration: 'Lâ ilâhe illallâh',
    meaningTr: 'Allah’tan başka ilâh yoktur.',
    meaningEn: 'There is no god worthy of worship except Allah.',
  },
];

export const ADHAN_DUA = {
  arabic:
    'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ',
  transliteration:
    'Allâhümme Rabbe hâzihi’d-da’veti’t-tâmme ve’s-salâti’l-kâime, âti Muhammedeni’l-vesîlete ve’l-fazîlete, ve’b’ashü makâmen mahmûdeni’llezî ve’adteh.',
  meaningTr:
    'Ey bu eksiksiz davetin ve kılınacak namazın Rabbi olan Allah’ım! Muhammed’e vesîleyi ve fazîleti ihsan et. Onu kendisine vaad ettiğin Makâm-ı Mahmûd’a ulaştır.',
  meaningEn:
    'O Allah, Lord of this perfect call and established prayer, grant Muhammad the intercession and favor, and raise him to the praised station that You have promised him.',
  sourceTr: 'Kaynak: Sahîh-i Buhârî, Ezân, 8',
  sourceEn: 'Source: Sahih al-Bukhari, Book of Adhan',
};
