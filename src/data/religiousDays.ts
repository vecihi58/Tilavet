export type ReligiousDayCategory = 'Kandil' | 'Ramazan & Bayram' | 'Mübarek Gün';

export interface ReligiousDay {
  id: string;
  year: 2026 | 2027;
  dateIso: string; // YYYY-MM-DD (local official Diyanet date)
  hijriDateTr: string;
  titleTr: string;
  titleEn: string;
  category: ReligiousDayCategory;
  summaryTr: string;
  summaryEn: string;
  recommendedSurahs: Array<{ surahNumber: number; ayahNumber?: number; noteTr: string }>;
  recommendedDuaSlugs: string[];
  worshipTipsTr: string[];
}

export const RELIGIOUS_DAYS: ReligiousDay[] = [
  // 2026
  {
    id: 'mirac-2026',
    year: 2026,
    dateIso: '2026-01-15',
    hijriDateTr: '26 Receb 1447',
    titleTr: 'Mi’râc Kandili',
    titleEn: 'Laylat al-Mi’raj',
    category: 'Kandil',
    summaryTr:
      'Peygamber Efendimizin (s.a.v.) Mescid-i Harâm’dan Mescid-i Aksâ’ya ve oradan ilâhî huzura yükselişinin hatırası; beş vakit namazın müjdelendiği mübarek gecedir.',
    summaryEn:
      'Commemorates the Prophet’s miraculous night journey and ascension, during which the five daily prayers were gifted.',
    recommendedSurahs: [
      { surahNumber: 17, ayahNumber: 1, noteTr: 'İsrâ Suresi (İsrâ mucizesi)' },
      { surahNumber: 2, ayahNumber: 285, noteTr: 'Âmenerrasûlü (Mi’râc hediyesi)' },
      { surahNumber: 53, ayahNumber: 1, noteTr: 'Necm Suresi' },
    ],
    recommendedDuaSlugs: ['ibrahim-namaz-ve-nesil-duasi', 'seyyidul-istigfar'],
    worshipTipsTr: [
      'Beş vakit namazı huşu ile kılmak ve kaza namazı eda etmek',
      'İsrâ Suresi’ni ve Âmenerrasûlü’yü anlamıyla okumak',
      'Salavat ve istiğfar ile geceyi ihya etmek',
    ],
  },
  {
    id: 'berat-2026',
    year: 2026,
    dateIso: '2026-02-02',
    hijriDateTr: '14 Şa’bân 1447',
    titleTr: 'Berât Kandili',
    titleEn: 'Laylat al-Bara’ah',
    category: 'Kandil',
    summaryTr:
      'Ramazan ayının müjdecisi olan, kulların tövbe ve dualarıyla günah yüklerinden arınma niyazında bulunduğu bağışlanma gecesidir.',
    summaryEn:
      'The Night of Forgiveness midway through Sha’ban, heralding the approaching month of Ramadan.',
    recommendedSurahs: [
      { surahNumber: 44, ayahNumber: 1, noteTr: 'Duhân Suresi' },
      { surahNumber: 36, ayahNumber: 1, noteTr: 'Yâsîn Suresi' },
      { surahNumber: 67, ayahNumber: 1, noteTr: 'Mülk Suresi' },
    ],
    recommendedDuaSlugs: ['seyyidul-istigfar', 'kadir-gecesi-af-duasi'],
    worshipTipsTr: [
      'Bol bol istiğfar edip helâlleşmek',
      'Kur’an-ı Kerim okuyup Ramazan’a kalben hazırlanmak',
      'Anne-baba ve ihtiyaç sahipleri için dua etmek',
    ],
  },
  {
    id: 'ramazan-baslangic-2026',
    year: 2026,
    dateIso: '2026-02-19',
    hijriDateTr: '1 Ramazan 1447',
    titleTr: 'Ramazan-ı Şerîf Başlangıcı',
    titleEn: 'Beginning of Ramadan',
    category: 'Ramazan & Bayram',
    summaryTr:
      'Kur’an-ı Kerim’in indirildiği, on bir ayın sultanı, rahmet, mağfiret ve paylaşma ayının ilk günü.',
    summaryEn:
      'The first day of the blessed month of Ramadan, the month of fasting, Quran, and mercy.',
    recommendedSurahs: [
      { surahNumber: 2, ayahNumber: 183, noteTr: 'Oruç ayetleri' },
      { surahNumber: 1, ayahNumber: 1, noteTr: 'Fâtiha Suresi' },
    ],
    recommendedDuaSlugs: ['rabbena-atina-duasi', 'faydali-ilim-helal-rizik'],
    worshipTipsTr: [
      'Günlük en az 1 cüz ile hatim planı başlatmak',
      'Teravih namazı ve iftar sofralarında infak bilinci taşımak',
    ],
  },
  {
    id: 'kadir-2026',
    year: 2026,
    dateIso: '2026-03-16',
    hijriDateTr: '26 Ramazan 1447',
    titleTr: 'Kadir Gecesi',
    titleEn: 'Laylat al-Qadr',
    category: 'Kandil',
    summaryTr:
      'Kur’an-ı Kerim’in indirilmeye başlandığı, “bin aydan daha hayırlı” olduğu müjdelenen en müstesna gece.',
    summaryEn:
      'The Night of Decree, better than a thousand months, when the first verses of the Quran were revealed.',
    recommendedSurahs: [
      { surahNumber: 97, ayahNumber: 1, noteTr: 'Kadir Suresi' },
      { surahNumber: 96, ayahNumber: 1, noteTr: 'Alak Suresi (İlk vahiy)' },
      { surahNumber: 112, ayahNumber: 1, noteTr: 'İhlâs Suresi' },
    ],
    recommendedDuaSlugs: ['kadir-gecesi-af-duasi', 'seyyidul-istigfar'],
    worshipTipsTr: [
      '“Allâhümme inneke afüvvün tuhibbu’l-afve fa’fü annî” duasını bolca okumak',
      'Kadir Suresi’ni anlamıyla okuyup tefekkür etmek',
    ],
  },
  {
    id: 'ramazan-bayrami-2026',
    year: 2026,
    dateIso: '2026-03-20',
    hijriDateTr: '1 Şevvâl 1447',
    titleTr: 'Ramazan Bayramı (1. Gün)',
    titleEn: 'Eid al-Fitr',
    category: 'Ramazan & Bayram',
    summaryTr:
      'Bir aylık oruç ve sabır eğitiminin ardından müminlerin sevinç, şükür ve kardeşlik içinde buluştuğu bayram sabahı (20–22 Mart 2026).',
    summaryEn:
      'The festival of breaking the fast celebrating gratitude, charity, and togetherness after Ramadan.',
    recommendedSurahs: [
      { surahNumber: 87, ayahNumber: 1, noteTr: 'A’lâ Suresi' },
      { surahNumber: 108, ayahNumber: 1, noteTr: 'Kevser Suresi' },
    ],
    recommendedDuaSlugs: ['anne-baba-icin-dua', 'rabbena-atina-duasi'],
    worshipTipsTr: [
      'Bayram namazı öncesinde fitre sadakasını tamamlamak',
      'Aile büyüklerini ziyaret edip dargınlıkları bitirmek',
    ],
  },
  {
    id: 'kurban-bayrami-2026',
    year: 2026,
    dateIso: '2026-05-27',
    hijriDateTr: '10 Zilhicce 1447',
    titleTr: 'Kurban Bayramı (1. Gün)',
    titleEn: 'Eid al-Adha',
    category: 'Ramazan & Bayram',
    summaryTr:
      'Hz. İbrâhîm ve Hz. İsmâîl’in teslimiyetini hatırlatan, paylaşma ve yardımlaşmanın zirveye ulaştığı mübarek bayram (27–30 Mayıs 2026).',
    summaryEn:
      'The Festival of Sacrifice honoring devotion, sharing, and solidarity (May 27–30, 2026).',
    recommendedSurahs: [
      { surahNumber: 37, ayahNumber: 99, noteTr: 'Sâffât Suresi (Hz. İbrâhîm kıssası)' },
      { surahNumber: 108, ayahNumber: 1, noteTr: 'Kevser Suresi' },
    ],
    recommendedDuaSlugs: ['ibrahim-namaz-ve-nesil-duasi', 'es-ve-cocuklar-icin-dua'],
    worshipTipsTr: [
      'Teşrik tekbirlerini unutmamak',
      'İhtiyaç sahipleriyle paylaşımı çoğaltmak',
    ],
  },
  {
    id: 'hicri-yilbasi-2026',
    year: 2026,
    dateIso: '2026-06-16',
    hijriDateTr: '1 Muharrem 1448',
    titleTr: 'Hicrî Yılbaşı',
    titleEn: 'Islamic New Year (1448 AH)',
    category: 'Mübarek Gün',
    summaryTr:
      'Peygamber Efendimizin Mekke’den Medine’ye hicretini esas alan Hicrî 1448 yılının ilk günü.',
    summaryEn: 'The beginning of the Islamic lunar year 1448 AH.',
    recommendedSurahs: [
      { surahNumber: 9, ayahNumber: 40, noteTr: 'Tevbe Suresi (Hicret ayeti)' },
      { surahNumber: 103, ayahNumber: 1, noteTr: 'Asr Suresi' },
    ],
    recommendedDuaSlugs: ['sabah-duasi-hayir', 'kalbi-dinde-sabit-kilma'],
    worshipTipsTr: [
      'Geçen yılın muhasebesini yapıp yeni yıl için hayır duası etmek',
    ],
  },
  {
    id: 'asure-2026',
    year: 2026,
    dateIso: '2026-06-25',
    hijriDateTr: '10 Muharrem 1448',
    titleTr: 'Âşûrâ Günü',
    titleEn: 'Day of Ashura',
    category: 'Mübarek Gün',
    summaryTr:
      'Bereket, şükür ve paylaşma geleneğinin yaşatıldığı; Muharrem ayının onuncu mübarek günü.',
    summaryEn: 'The blessed tenth day of Muharram marked by fasting, gratitude, and remembrance.',
    recommendedSurahs: [
      { surahNumber: 20, ayahNumber: 1, noteTr: 'Tâhâ Suresi' },
      { surahNumber: 11, ayahNumber: 44, noteTr: 'Hûd Suresi (Hz. Nûh)' },
    ],
    recommendedDuaSlugs: ['hz-yunus-ferahlik-duasi', 'ev-ve-is-bereket-duasi'],
    worshipTipsTr: [
      'Mümkünse 9–10 veya 10–11 Muharrem’de nâfile oruç tutmak',
      'Komşu ve ihtiyaç sahipleriyle ikram paylaşmak',
    ],
  },
  {
    id: 'mevlid-2026',
    year: 2026,
    dateIso: '2026-08-24',
    hijriDateTr: '11 Rebîülevvel 1448',
    titleTr: 'Mevlid Kandili',
    titleEn: 'Mawlid al-Nabi',
    category: 'Kandil',
    summaryTr:
      'Âlemlere rahmet olarak gönderilen Sevgili Peygamberimiz Hz. Muhammed Mustafa’nın (s.a.v.) dünyayı teşrifinin yıl dönümü.',
    summaryEn:
      'Honors the birth and merciful legacy of the Prophet Muhammad (peace be upon him).',
    recommendedSurahs: [
      { surahNumber: 33, ayahNumber: 56, noteTr: 'Ahzâb Suresi (Salavat ayeti)' },
      { surahNumber: 21, ayahNumber: 107, noteTr: 'Enbiyâ Suresi (Rahmet elçisi)' },
      { surahNumber: 94, ayahNumber: 1, noteTr: 'İnşirâh Suresi' },
    ],
    recommendedDuaSlugs: ['anne-baba-icin-dua', 'kisa-istigfar-tesbihi'],
    worshipTipsTr: [
      'Salât ü selâmı çoğaltmak',
      'Peygamber Efendimizin güzel ahlâkından bir hadisi hayatımıza taşımak',
    ],
  },
  {
    id: 'regaib-2026',
    year: 2026,
    dateIso: '2026-12-10',
    hijriDateTr: '1 Receb 1448',
    titleTr: 'Üç Ayların Başlangıcı ve Regâib Kandili',
    titleEn: 'Three Months & Laylat al-Raghaib',
    category: 'Kandil',
    summaryTr:
      'Receb, Şa’bân ve Ramazan bereket ikliminin kapısını açan, rağbet ve duaların Rabbimize yöneldiği mübarek gece.',
    summaryEn:
      'Marks the arrival of the sacred three months (Rajab, Sha’ban, and Ramadan).',
    recommendedSurahs: [
      { surahNumber: 67, ayahNumber: 1, noteTr: 'Mülk Suresi' },
      { surahNumber: 36, ayahNumber: 1, noteTr: 'Yâsîn Suresi' },
    ],
    recommendedDuaSlugs: ['ev-ve-is-bereket-duasi', 'rabbena-atina-duasi'],
    worshipTipsTr: [
      '“Allah’ım Receb ve Şa’bân’ı bize mübarek kıl, bizi Ramazan’a ulaştır” duasını okumak',
    ],
  },

  // 2027 (All official Diyanet dates)
  {
    id: 'mirac-2027',
    year: 2027,
    dateIso: '2027-01-04',
    hijriDateTr: '26 Receb 1448',
    titleTr: 'Mi’râc Kandili',
    titleEn: 'Laylat al-Mi’raj',
    category: 'Kandil',
    summaryTr:
      'Peygamber Efendimizin (s.a.v.) Mescid-i Harâm’dan Mescid-i Aksâ’ya ve ilâhî huzura yükselişinin yâd edildiği, namazın ümmete hediye edildiği gece.',
    summaryEn:
      'Commemorates the night journey and ascension of the Prophet (peace be upon him) and the gift of daily prayer.',
    recommendedSurahs: [
      { surahNumber: 17, ayahNumber: 1, noteTr: 'İsrâ Suresi' },
      { surahNumber: 2, ayahNumber: 285, noteTr: 'Âmenerrasûlü' },
      { surahNumber: 53, ayahNumber: 1, noteTr: 'Necm Suresi' },
    ],
    recommendedDuaSlugs: ['ibrahim-namaz-ve-nesil-duasi', 'seyyidul-istigfar'],
    worshipTipsTr: [
      'Namazları vaktinde ve huşu ile kılmaya niyet etmek',
      'İsrâ Suresi ve Âmenerrasûlü ayetlerini tefekkürle okumak',
      'Gönül kırgınlıklarını onarıp sevdiklerimize dua etmek',
    ],
  },
  {
    id: 'berat-2027',
    year: 2027,
    dateIso: '2027-01-22',
    hijriDateTr: '14 Şa’bân 1448',
    titleTr: 'Berât Kandili',
    titleEn: 'Laylat al-Bara’ah',
    category: 'Kandil',
    summaryTr:
      'Ramazan ayının kapısına yaklaşırken arınma, af dileme ve yenilenme fırsatı sunan mübarek gece.',
    summaryEn: 'The blessed Night of Forgiveness before the arrival of Ramadan.',
    recommendedSurahs: [
      { surahNumber: 44, ayahNumber: 1, noteTr: 'Duhân Suresi' },
      { surahNumber: 36, ayahNumber: 1, noteTr: 'Yâsîn Suresi' },
      { surahNumber: 67, ayahNumber: 1, noteTr: 'Mülk Suresi' },
    ],
    recommendedDuaSlugs: ['seyyidul-istigfar', 'kadir-gecesi-af-duasi'],
    worshipTipsTr: [
      'Kulluk muhasebesi yapıp bolca istiğfar etmek',
      'Yakınlarımızla helâlleşmek ve sadaka vermek',
    ],
  },
  {
    id: 'ramazan-baslangic-2027',
    year: 2027,
    dateIso: '2027-02-08',
    hijriDateTr: '1 Ramazan 1448',
    titleTr: 'Ramazan-ı Şerîf Başlangıcı',
    titleEn: 'Beginning of Ramadan',
    category: 'Ramazan & Bayram',
    summaryTr:
      'Rahmet ve bereket ayı Ramazan’ın ilk günü; Kur’an tilaveti, oruç, sabır ve infak mevsimi.',
    summaryEn: 'First day of the sacred fasting month of Ramadan 1448 AH.',
    recommendedSurahs: [
      { surahNumber: 2, ayahNumber: 183, noteTr: 'Bakara Suresi (Oruç ayetleri)' },
      { surahNumber: 1, ayahNumber: 1, noteTr: 'Fâtiha Suresi' },
    ],
    recommendedDuaSlugs: ['rabbena-atina-duasi', 'faydali-ilim-helal-rizik'],
    worshipTipsTr: [
      'Tilavet Yer İmleri sayfasındaki 30 cüz hatim takibini başlatmak',
      'Her gün düzenli Kur’an meali okumak',
    ],
  },
  {
    id: 'kadir-2027',
    year: 2027,
    dateIso: '2027-03-05',
    hijriDateTr: '26 Ramazan 1448',
    titleTr: 'Kadir Gecesi',
    titleEn: 'Laylat al-Qadr',
    category: 'Kandil',
    summaryTr:
      '“Bin aydan daha hayırlı” olduğu Kur’an-ı Kerim’de bildirilen, meleklerin yeryüzüne indiği bereket ve selâmet gecesi.',
    summaryEn: 'The Night of Decree, better than a thousand months.',
    recommendedSurahs: [
      { surahNumber: 97, ayahNumber: 1, noteTr: 'Kadir Suresi' },
      { surahNumber: 96, ayahNumber: 1, noteTr: 'Alak Suresi' },
      { surahNumber: 112, ayahNumber: 1, noteTr: 'İhlâs Suresi' },
    ],
    recommendedDuaSlugs: ['kadir-gecesi-af-duasi', 'seyyidul-istigfar'],
    worshipTipsTr: [
      'Kadir Gecesi af duasını kalpten ve çokça okumak',
      'Sessiz bir tefekkür saati ayırıp şükür ve niyazda bulunmak',
    ],
  },
  {
    id: 'ramazan-bayrami-2027',
    year: 2027,
    dateIso: '2027-03-09',
    hijriDateTr: '1 Şevvâl 1448',
    titleTr: 'Ramazan Bayramı (1. Gün)',
    titleEn: 'Eid al-Fitr',
    category: 'Ramazan & Bayram',
    summaryTr:
      'Ramazan orucunun ardından sevinç ve şükürle karşılanan bayram (9–11 Mart 2027).',
    summaryEn: 'Celebration of Eid al-Fitr after Ramadan (March 9–11, 2027).',
    recommendedSurahs: [
      { surahNumber: 87, ayahNumber: 1, noteTr: 'A’lâ Suresi' },
      { surahNumber: 108, ayahNumber: 1, noteTr: 'Kevser Suresi' },
    ],
    recommendedDuaSlugs: ['anne-baba-icin-dua', 'rabbena-atina-duasi'],
    worshipTipsTr: [
      'Fıtır sadakasını bayram namazından önce ulaştırmak',
      'Büyükleri ziyaret edip çocukları sevindirmek',
    ],
  },
  {
    id: 'kurban-bayrami-2027',
    year: 2027,
    dateIso: '2027-05-16',
    hijriDateTr: '10 Zilhicce 1448',
    titleTr: 'Kurban Bayramı (1. Gün)',
    titleEn: 'Eid al-Adha',
    category: 'Ramazan & Bayram',
    summaryTr:
      'Teslimiyet, infak ve kardeşliğin simgesi olan dört günlük mübarek bayram (16–19 Mayıs 2027).',
    summaryEn: 'Festival of Sacrifice (May 16–19, 2027).',
    recommendedSurahs: [
      { surahNumber: 37, ayahNumber: 99, noteTr: 'Sâffât Suresi' },
      { surahNumber: 108, ayahNumber: 1, noteTr: 'Kevser Suresi' },
    ],
    recommendedDuaSlugs: ['ibrahim-namaz-ve-nesil-duasi', 'es-ve-cocuklar-icin-dua'],
    worshipTipsTr: [
      'Arefe gününden itibaren teşrik tekbirlerini getirmek',
      'Kurban ve ikramlarla dayanışmayı güçlendirmek',
    ],
  },
  {
    id: 'hicri-yilbasi-2027',
    year: 2027,
    dateIso: '2027-06-06',
    hijriDateTr: '1 Muharrem 1449',
    titleTr: 'Hicrî Yılbaşı',
    titleEn: 'Islamic New Year (1449 AH)',
    category: 'Mübarek Gün',
    summaryTr:
      'Hicrî 1449 yılının başlangıcı; hicretin fedakârlık ve kardeşlik ruhunu hatırlama günü.',
    summaryEn: 'First day of the Islamic year 1449 AH.',
    recommendedSurahs: [
      { surahNumber: 9, ayahNumber: 40, noteTr: 'Tevbe Suresi' },
      { surahNumber: 103, ayahNumber: 1, noteTr: 'Asr Suresi' },
    ],
    recommendedDuaSlugs: ['sabah-duasi-hayir', 'kalbi-dinde-sabit-kilma'],
    worshipTipsTr: [
      'Yeni yıl için hayırlı niyetler belirleyip şükür namazı kılmak',
    ],
  },
  {
    id: 'asure-2027',
    year: 2027,
    dateIso: '2027-06-15',
    hijriDateTr: '10 Muharrem 1449',
    titleTr: 'Âşûrâ Günü',
    titleEn: 'Day of Ashura',
    category: 'Mübarek Gün',
    summaryTr:
      'Bereket, paylaşım ve birçok peygamberin kurtuluşunu hatırlatan Muharrem’in onuncu günü.',
    summaryEn: 'The tenth day of Muharram marked by reflection and gratitude.',
    recommendedSurahs: [
      { surahNumber: 20, ayahNumber: 1, noteTr: 'Tâhâ Suresi' },
      { surahNumber: 11, ayahNumber: 44, noteTr: 'Hûd Suresi' },
    ],
    recommendedDuaSlugs: ['hz-yunus-ferahlik-duasi', 'ev-ve-is-bereket-duasi'],
    worshipTipsTr: [
      'Nâfile oruç tutup aileye ve komşulara ikramda bulunmak',
    ],
  },
  {
    id: 'mevlid-2027',
    year: 2027,
    dateIso: '2027-08-13',
    hijriDateTr: '11 Rebîülevvel 1449',
    titleTr: 'Mevlid Kandili',
    titleEn: 'Mawlid al-Nabi',
    category: 'Kandil',
    summaryTr:
      'Âlemlere rahmet olarak gönderilen Hz. Muhammed Mustafa’nın (s.a.v.) velâdetinin yâd edildiği gece.',
    summaryEn: 'Honoring the birth and example of the Prophet Muhammad (peace be upon him).',
    recommendedSurahs: [
      { surahNumber: 33, ayahNumber: 56, noteTr: 'Ahzâb Suresi (Salavat ayeti)' },
      { surahNumber: 21, ayahNumber: 107, noteTr: 'Enbiyâ Suresi' },
    ],
    recommendedDuaSlugs: ['kisa-istigfar-tesbihi', 'rabbena-atina-duasi'],
    worshipTipsTr: [
      'Salavat ve siyer okumalarına vakit ayırmak',
    ],
  },
  {
    id: 'uc-aylar-2027',
    year: 2027,
    dateIso: '2027-11-29',
    hijriDateTr: '1 Receb 1449',
    titleTr: 'Üç Ayların Başlangıcı',
    titleEn: 'Start of the Three Sacred Months',
    category: 'Mübarek Gün',
    summaryTr:
      'Receb ayıyla birlikte başlayan manevi hazırlık, dua ve bereket mevsimi.',
    summaryEn: 'Beginning of Rajab and the three blessed months leading to Ramadan.',
    recommendedSurahs: [
      { surahNumber: 1, ayahNumber: 1, noteTr: 'Fâtiha Suresi' },
      { surahNumber: 67, ayahNumber: 1, noteTr: 'Mülk Suresi' },
    ],
    recommendedDuaSlugs: ['ev-ve-is-bereket-duasi', 'kalbi-dinde-sabit-kilma'],
    worshipTipsTr: [
      'Düzenli günlük Kur’an ve dua alışkanlığı başlatmak',
    ],
  },
  {
    id: 'regaib-2027',
    year: 2027,
    dateIso: '2027-12-02',
    hijriDateTr: '3 Receb 1449',
    titleTr: 'Regâib Kandili',
    titleEn: 'Laylat al-Raghaib',
    category: 'Kandil',
    summaryTr:
      'Receb ayının ilk cuma gecesi; gönüllerin rahmet ve mağfirete yöneldiği gece.',
    summaryEn: 'The first Friday night of Rajab, a night of prayer and hope.',
    recommendedSurahs: [
      { surahNumber: 36, ayahNumber: 1, noteTr: 'Yâsîn Suresi' },
      { surahNumber: 67, ayahNumber: 1, noteTr: 'Mülk Suresi' },
    ],
    recommendedDuaSlugs: ['seyyidul-istigfar', 'rabbena-atina-duasi'],
    worshipTipsTr: [
      'Peygamberimizin Üç Aylar duasını okuyup niyet tazelemek',
    ],
  },
  {
    id: 'mirac-2027-aralik',
    year: 2027,
    dateIso: '2027-12-24',
    hijriDateTr: '26 Receb 1449',
    titleTr: 'Mi’râc Kandili (1449 Hicrî)',
    titleEn: 'Laylat al-Mi’raj (1449 AH)',
    category: 'Kandil',
    summaryTr:
      'Hicrî takvimin miladi takvimden kısa olması sebebiyle 2027 yılında ikinci kez idrak edilen Mi’râc Kandili.',
    summaryEn:
      'Second occurrence of Laylat al-Mi’raj in Gregorian year 2027 due to the lunar calendar cycle.',
    recommendedSurahs: [
      { surahNumber: 17, ayahNumber: 1, noteTr: 'İsrâ Suresi' },
      { surahNumber: 2, ayahNumber: 285, noteTr: 'Âmenerrasûlü' },
    ],
    recommendedDuaSlugs: ['ibrahim-namaz-ve-nesil-duasi', 'kadir-gecesi-af-duasi'],
    worshipTipsTr: [
      'Beş vakit namaz şuurunu tazelemek ve Âmenerrasûlü okumak',
    ],
  },
];

export function formatTurkishLongDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long',
  });
}

export function getNextUpcomingDay(now: Date): ReligiousDay {
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  for (const day of RELIGIOUS_DAYS) {
    const [y, m, d] = day.dateIso.split('-').map(Number);
    const ts = new Date(y, m - 1, d).getTime();
    if (ts >= startOfToday) return day;
  }
  return RELIGIOUS_DAYS[RELIGIOUS_DAYS.length - 1];
}
