import type { ReciterEditionId } from '../types/quran';

export type ReciterCountry = 'Mısır' | 'Suudi Arabistan' | 'Kuveyt';

export interface ReciterProfile {
  id: ReciterEditionId;
  rank: number;
  slug: string;
  nameTr: string;
  nameAr: string;
  country: ReciterCountry;
  years: string;
  roleTr: string;
  styleTr: string;
  voiceTagTr: string;
  sampleAudioUrl: string;
  bioTr: string[];
  bioEn: string;
  recommendedSurahs: Array<{ surahNumber: number; noteTr: string }>;
}

export const RECITER_PROFILES: ReciterProfile[] = [
  {
    id: 'ar.alafasy',
    rank: 1,
    slug: 'misari-alafasi',
    nameTr: 'Mişari Râşid el-Afâsî',
    nameAr: 'مشاري راشد العفاسي',
    country: 'Kuveyt',
    years: 'd. 1976',
    roleTr: 'Büyük Cami İmamı · Kuveyt',
    styleTr: 'Murattel · Akıcı ve Duru',
    voiceTagTr: 'Yumuşak, Berrak ve Dinlendirici',
    sampleAudioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3',
    bioTr: [
      '1976 yılında Kuveyt’te doğan Şeyh Mişari Râşid el-Afâsî, Medine-i Münevvere İslam Üniversitesi Kur’an-ı Kerim Fakültesi’nde kıraat ve tefsir eğitimi almış, on kıraat üzerine icâzet kazanmıştır.',
      'Duru telaffuzu, ölçülü makâm geçişleri ve gönle huzur veren ses tonu sayesinde dünya genelinde en çok dinlenen çağdaş kârilerden biri olmuştur. Özellikle günlük tilavet ve ezber takibi yapan okuyucular için son derece anlaşılır bir okuyuşa sahiptir.',
    ],
    bioEn:
      'Kuwaiti reciter trained at the Islamic University of Madinah in the ten Qira’at, widely loved for his clear articulation and calm, melodic murattel style.',
    recommendedSurahs: [
      { surahNumber: 55, noteTr: 'Akıcı ve huzurlu kıraat' },
      { surahNumber: 36, noteTr: 'Günlük dinleme için ideal' },
      { surahNumber: 67, noteTr: 'Gece tilaveti önerisi' },
    ],
  },
  {
    id: 'ar.husary',
    rank: 2,
    slug: 'mahmud-halil-husari',
    nameTr: 'Mahmûd Halîl el-Husarî',
    nameAr: 'محمود خليل الحصري',
    country: 'Mısır',
    years: '1917 – 1980',
    roleTr: 'Mısır Kur’an Kıraat Reisi · Ezher',
    styleTr: 'Murattel · Talim ve Tecvid Ekolü',
    voiceTagTr: 'Kusursuz Tecvid, Ağırbaşlı ve Öğretici',
    sampleAudioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.husary/1.mp3',
    bioTr: [
      '1917’de Mısır’ın Tanta şehri yakınlarında doğan Mahmûd Halîl el-Husarî, henüz sekiz yaşında hâfız olmuş ve modern çağda Kur’an-ı Kerim’i baştan sona murattel üslupla kayda geçiren ilk büyük kâri olarak tarihe geçmiştir.',
      'Harf mahreçlerindeki benzersiz titizliği ve vakıf-ibtidâ hassasiyeti sebebiyle dünya çapında Kur’an öğrenenlerin, hâfızlık talebelerinin ve tecvid çalışanların bir numaralı başvuru kaynağı kabul edilir.',
    ],
    bioEn:
      'Egyptian master reciter who recorded the first complete murattel Quran, universally trusted as the benchmark for Tajweed accuracy and learning.',
    recommendedSurahs: [
      { surahNumber: 1, noteTr: 'Tecvid ve mahreç çalışması' },
      { surahNumber: 2, noteTr: 'Ezber ve talim için eşsiz' },
      { surahNumber: 78, noteTr: 'Cüz 30 talim önerisi' },
    ],
  },
  {
    id: 'ar.abdulbasitmurattal',
    rank: 3,
    slug: 'abdulbasit-abdussamed',
    nameTr: 'Abdülbâsıt Abdüssamed',
    nameAr: 'عبد الباسط عبد الصمد',
    country: 'Mısır',
    years: '1927 – 1988',
    roleTr: 'Hüseyin Camii ve İmam Şâfiî Kârisi',
    styleTr: 'Murattel · Klasik Mısır Ekolü',
    voiceTagTr: 'Güçlü Nefes, Derinlikli ve Tarihî',
    sampleAudioUrl:
      'https://cdn.islamic.network/quran/audio/192/ar.abdulbasitmurattal/1.mp3',
    bioTr: [
      '1927 yılında Yukarı Mısır’da doğan Abdülbâsıt Abdüssamed, “Altın Boğaz” ve “Cennet Sesi” unvanlarıyla anılan yirminci yüzyılın en unutulmaz kıraat ustalarından biridir.',
      'Yüksek nefes kudreti, harflerdeki sarsılmaz denge ve gönülleri titreten klasik Mısır tavrıyla hem mücevved hem de murattel okuyuşları kuşaklar boyunca milyonlarca müminin hafızasında iz bırakmıştır.',
    ],
    bioEn:
      'Iconic 20th-century Egyptian Qari celebrated worldwide for extraordinary breath control and commanding, deeply resonant classical recitation.',
    recommendedSurahs: [
      { surahNumber: 19, noteTr: 'Mısır ekolünün başyapıtlarından' },
      { surahNumber: 89, noteTr: 'Güçlü vurgu ve makâm' },
      { surahNumber: 93, noteTr: 'Kısa surelerde derin huzur' },
    ],
  },
  {
    id: 'ar.minshawi',
    rank: 4,
    slug: 'muhammed-siddik-minsavi',
    nameTr: 'Muhammed Sıddîk el-Minşâvî',
    nameAr: 'محمد صديق المنشاوي',
    country: 'Mısır',
    years: '1920 – 1969',
    roleTr: 'Mısır’ın Büyük Kıraat Üstadı',
    styleTr: 'Murattel · Huşû ve Tefekkür',
    voiceTagTr: 'İçli, Hüzünlü ve Derin Huşû',
    sampleAudioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.minshawi/1.mp3',
    bioTr: [
      'Köklü bir hâfızlık ailesinde yetişen Muhammed Sıddîk el-Minşâvî, ayetlerin manasını sesine en samimi şekilde yansıtan büyük kâri olarak “Ağlayan Ses” lakabıyla gönüllerde taht kurmuştur.',
      'Sadelikten ödün vermeyen, gösterişten uzak ve bütünüyle Allah korkusu ile rahmet ümidini hissettiren tilaveti, tefekkür ederek Kur’an dinlemek isteyenler için eşsiz bir derinlik sunar.',
    ],
    bioEn:
      'Revered Egyptian master known for his humble, deeply emotional delivery that conveys the reverence and spiritual meaning of every verse.',
    recommendedSurahs: [
      { surahNumber: 12, noteTr: 'Kıssa derinliğiyle unutulmaz' },
      { surahNumber: 18, noteTr: 'Cuma günü tefekkür önerisi' },
      { surahNumber: 56, noteTr: 'Derin huşû dolu okuyuş' },
    ],
  },
  {
    id: 'ar.mahermuaiqly',
    rank: 5,
    slug: 'mahir-muaykili',
    nameTr: 'Mâhir el-Muaykılî',
    nameAr: 'ماهر المعيقلي',
    country: 'Suudi Arabistan',
    years: 'd. 1969',
    roleTr: 'Mescid-i Harâm İmamı ve Hatibi · Mekke',
    styleTr: 'Murattel · Hızlı ve Akıcı Kâbe Tavrı',
    voiceTagTr: 'Dengeli, İçten ve Enerjik',
    sampleAudioUrl:
      'https://cdn.islamic.network/quran/audio/128/ar.mahermuaiqly/1.mp3',
    bioTr: [
      '1969 yılında Medine-i Münevvere’de doğan Şeyh Mâhir el-Muaykılî, bir süre Mescid-i Nebevî’de imamlık yaptıktan sonra 2007 yılından itibaren Mekke-i Mükerreme’deki Mescid-i Harâm imamlığı görevini üstlenmiştir.',
      'Kâbe-i Muazzama’nın manevi atmosferini yansıtan akıcı temposu, berrak telaffuzu ve samimi vurgularıyla özellikle teravih ve hatim dinleyicilerinin en çok tercih ettiği isimlerdendir.',
    ],
    bioEn:
      'Imam of Masjid al-Haram in Makkah, beloved globally for his fluent, steady pacing and heartfelt recitation reminiscent of Ramadan nights.',
    recommendedSurahs: [
      { surahNumber: 36, noteTr: 'Akıcı Kâbe tavrı' },
      { surahNumber: 55, noteTr: 'Dengeli ritim ve huzur' },
      { surahNumber: 32, noteTr: 'Sabah dinleme önerisi' },
    ],
  },
  {
    id: 'ar.abdurrahmaansudais',
    rank: 6,
    slug: 'abdurrahman-sudeys',
    nameTr: 'Abdurrahman es-Südeys',
    nameAr: 'عبد الرحمن السديس',
    country: 'Suudi Arabistan',
    years: 'd. 1960',
    roleTr: 'Mescid-i Harâm Baş İmamı · Mekke',
    styleTr: 'Murattel · Heybetli Hicaz Ekolü',
    voiceTagTr: 'Gür, Coşkulu ve Kâbe Hatırası',
    sampleAudioUrl:
      'https://cdn.islamic.network/quran/audio/192/ar.abdurrahmaansudais/1.mp3',
    bioTr: [
      'Henüz on iki yaşında hâfızlığını tamamlayan Şeyh Abdurrahman es-Südeys, 1984 yılından bu yana Mescid-i Harâm’da imamlık yapmakta ve dünyanın dört bir yanından milyonlarca Müslümanın Kâbe hatıralarında yer almaktadır.',
      'Kendine özgü vakur sesi, güçlü ayet sonu duruşları ve duygusal vurgularıyla özellikle uzun surelerin hatim kıraatinde eşsiz bir atmosfer oluşturur.',
    ],
    bioEn:
      'Long-serving Chief Imam of Masjid al-Haram, instantly recognizable for his resonant, commanding voice and moving recitation in Makkah.',
    recommendedSurahs: [
      { surahNumber: 2, noteTr: 'Hicaz ekolüyle hatim' },
      { surahNumber: 48, noteTr: 'Vakur ve güçlü okuyuş' },
      { surahNumber: 112, noteTr: 'Klasik Kâbe namaz tavrı' },
    ],
  },
  {
    id: 'ar.shaatree',
    rank: 7,
    slug: 'ebu-bekir-satiri',
    nameTr: 'Ebû Bekir eş-Şâtırî',
    nameAr: 'أبو بكر الشاطري',
    country: 'Suudi Arabistan',
    years: 'd. 1970',
    roleTr: 'Cidde · Kıraat Âlimi ve İmam',
    styleTr: 'Murattel · Sakin ve Düşündürücü',
    voiceTagTr: 'Sıcak, Derin ve Huzur Verici',
    sampleAudioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.shaatree/1.mp3',
    bioTr: [
      '1970 yılında Cidde’de dünyaya gelen Şeyh Ebû Bekir eş-Şâtırî, Şeyh Eymen Rüşdî Süveyd’den kıraat icâzeti almış ve yıllarca Cidde’nin önemli camilerinde imamlık görevini sürdürmüştür.',
      'Acele etmeyen sakin temposu, özellikle gece vakitlerinde dinlendiğinde kalbe sükûnet veren sıcak tınısıyla dinleyenleri ayetler üzerinde derin tefekküre davet eder.',
    ],
    bioEn:
      'Jeddah-based Imam certified by Shaykh Ayman Suwaid, admired for a warm, unhurried, deeply contemplative recitation style.',
    recommendedSurahs: [
      { surahNumber: 67, noteTr: 'Gece sükûneti için ideal' },
      { surahNumber: 18, noteTr: 'Dengeli ve derin kıraat' },
      { surahNumber: 25, noteTr: 'Huşûlu duruşlar' },
    ],
  },
  {
    id: 'ar.saoodshuraym',
    rank: 8,
    slug: 'suud-sureym',
    nameTr: 'Suûd eş-Şüreym',
    nameAr: 'سعود الشريم',
    country: 'Suudi Arabistan',
    years: 'd. 1966',
    roleTr: 'Eski Mescid-i Harâm İmamı · Mekke',
    styleTr: 'Murattel · Seri ve Disiplinli Hicaz',
    voiceTagTr: 'Net, Keskin ve Tempo Dengeli',
    sampleAudioUrl:
      'https://cdn.islamic.network/quran/audio/64/ar.saoodshuraym/1.mp3',
    bioTr: [
      'Riyad’da doğan ve 1991 yılından itibaren otuz yılı aşkın süre Mescid-i Harâm’da imamlık ve hatiplik yapan Şeyh Suûd eş-Şüreym, fıkıh ve yargı alanındaki akademik birikimiyle de tanınır.',
      'Hızlı fakat son derece düzenli temposu, net harf telaffuzu ve klasik Hicaz vakarı sayesinde uzun sureleri tek oturuşta takip etmek isteyenler için vazgeçilmez bir okuyuştur.',
    ],
    bioEn:
      'Renowned scholar and longtime Imam of Masjid al-Haram, known for crisp articulation and disciplined, swift-flowing Hijazi recitation.',
    recommendedSurahs: [
      { surahNumber: 3, noteTr: 'Kesintisiz hatim temposu' },
      { surahNumber: 9, noteTr: 'Ciddiyet ve vakar' },
      { surahNumber: 50, noteTr: 'Etkileyici ayet vurgusu' },
    ],
  },
  {
    id: 'ar.hudhaify',
    rank: 9,
    slug: 'ali-huzeyfi',
    nameTr: 'Ali Abdurrahman el-Huzeyfî',
    nameAr: 'علي بن عبد الرحمن الحذيفي',
    country: 'Suudi Arabistan',
    years: 'd. 1947',
    roleTr: 'Mescid-i Nebevî Baş İmamı · Medine',
    styleTr: 'Murattel · Medine Talim Ekolü',
    voiceTagTr: 'Ağırbaşlı, Vakur ve Çok Net',
    sampleAudioUrl: 'https://cdn.islamic.network/quran/audio/128/ar.hudhaify/1.mp3',
    bioTr: [
      'Mescid-i Nebevî’nin efsanevi baş imamlarından Şeyh Ali Abdurrahman el-Huzeyfî, kıraat ilminde çağımızın en büyük otoritelerinden biri kabul edilir.',
      'Medine-i Münevvere’nin sükûnetini taşıyan ağır, düzenli ve harf hakkını eksiksiz veren okuyuşu, hem ibadet huşûsu hem de doğru telaffuz çalışmak isteyen okuyucular için güvenilir bir rehberdir.',
    ],
    bioEn:
      'Chief Imam of the Prophet’s Mosque in Madinah, revered as a leading authority in Qira’at with dignified, measured clarity.',
    recommendedSurahs: [
      { surahNumber: 4, noteTr: 'Uzun ayetlerde üstün düzen' },
      { surahNumber: 36, noteTr: 'Sakin Medine tavrı' },
      { surahNumber: 24, noteTr: 'Net mahreç ve talim' },
    ],
  },
  {
    id: 'ar.ahmedajamy',
    rank: 10,
    slug: 'ahmed-acemi',
    nameTr: 'Ahmed el-Acemî',
    nameAr: 'أحمد بن علي العجمي',
    country: 'Suudi Arabistan',
    years: 'd. 1968',
    roleTr: 'Hâfız ve Kıraat Üstadı · El-Huber',
    styleTr: 'Murattel · Duygulu ve Güçlü',
    voiceTagTr: 'Coşkulu, Zengin Makâm ve Akıcı',
    sampleAudioUrl:
      'https://cdn.islamic.network/quran/audio/128/ar.ahmedajamy/1.mp3',
    bioTr: [
      'Suudi Arabistan’ın doğu bölgesinden yetişen Şeyh Ahmed bin Ali el-Acemî, özellikle gençler ve geniş dinleyici kitleleri arasında duygusal gücü yüksek tilavetiyle büyük sevgi kazanmıştır.',
      'Zengin ton geçişleri ve ayetlerin anlam atmosferini doğrudan hissettiren samimi okuyuşuyla özellikle rahmet ve kıyamet temalı surelerde derin etki bırakır.',
    ],
    bioEn:
      'Widely admired Saudi reciter recognized for expressive tonal depth and heartfelt emphasis across reflective passages.',
    recommendedSurahs: [
      { surahNumber: 55, noteTr: 'Coşkulu ve akıcı yorum' },
      { surahNumber: 56, noteTr: 'Güçlü kıyamet vurgusu' },
      { surahNumber: 20, noteTr: 'Derinlikli kıssa anlatımı' },
    ],
  },
  {
    id: 'ar.hanirifai',
    rank: 11,
    slug: 'hani-rifai',
    nameTr: 'Hânî er-Rifâî',
    nameAr: 'هاني الرفاعي',
    country: 'Suudi Arabistan',
    years: 'd. 1974',
    roleTr: 'Anânî Camii İmamı · Cidde',
    styleTr: 'Murattel · İnce ve Hüzünlü',
    voiceTagTr: 'Yumuşak, İçten ve Ağlatan',
    sampleAudioUrl:
      'https://cdn.islamic.network/quran/audio/192/ar.hanirifai/1.mp3',
    bioTr: [
      'Cidde’nin tanınmış imamlarından Şeyh Hânî er-Rifâî, sesindeki incelik ve ayetlerin mânâsı karşısındaki samimi teessürüyle dünya genelinde çok özel bir dinleyici kitlesine sahiptir.',
      'Duygusal derinliği yüksek, sade ve kalbe doğrudan dokunan okuyuşu özellikle sessiz gece saatlerinde dinlemek için tavsiye edilir.',
    ],
    bioEn:
      'Jeddah Imam cherished for his tender, introspective voice and deeply sincere emotional connection to the Quranic text.',
    recommendedSurahs: [
      { surahNumber: 14, noteTr: 'İçten ve hüzünlü kıraat' },
      { surahNumber: 39, noteTr: 'Rahmet ayetlerinde huşû' },
      { surahNumber: 75, noteTr: 'Tefekkür dolu yorum' },
    ],
  },
  {
    id: 'ar.muhammadjibreel',
    rank: 12,
    slug: 'muhammed-cibril',
    nameTr: 'Muhammed Cibrîl',
    nameAr: 'محمد جبريل',
    country: 'Mısır',
    years: 'd. 1964',
    roleTr: 'Amr bin Âs Camii İmamı · Kahire',
    styleTr: 'Murattel · Modern Mısır Tavrı',
    voiceTagTr: 'Güçlü, Açık ve Heyecan Verici',
    sampleAudioUrl:
      'https://cdn.islamic.network/quran/audio/128/ar.muhammadjibreel/1.mp3',
    bioTr: [
      'Dokuz yaşında hâfız olan ve Kahire’deki tarihî Amr bin Âs Camii’nde yıllarca yüz binlere namaz kıldıran Şeyh Muhammed Cibrîl, özellikle Kadir Gecesi duaları ve etkileyici teravih okuyuşlarıyla tanınır.',
      'Klasik Mısır mektebinin görkemini çağdaş bir akıcılıkla birleştiren berrak sesi, hem uzun hem kısa surelerde güçlü bir manevi bağ kurar.',
    ],
    bioEn:
      'Celebrated Egyptian reciter of Cairo’s historic Amr ibn al-As Mosque, known for commanding clarity and deeply moving Ramadan recitations.',
    recommendedSurahs: [
      { surahNumber: 97, noteTr: 'Kadir Gecesi hatırası' },
      { surahNumber: 17, noteTr: 'Güçlü ve berrak kıraat' },
      { surahNumber: 36, noteTr: 'Modern Mısır tavrı' },
    ],
  },
];

export const RECITER_COUNTRIES: Array<'Tümü' | ReciterCountry> = [
  'Tümü',
  'Mısır',
  'Suudi Arabistan',
  'Kuveyt',
];
