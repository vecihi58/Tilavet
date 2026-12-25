export interface EsmaName {
  number: number;
  arabic: string;
  nameTr: string;
  meaningTr: string;
  meaningEn: string;
  dhikrCount: number;
  reflectionTr: string;
}

export type DuaCategory =
  | 'Sabah & Akşam'
  | 'Şifa'
  | 'Bereket & Rızık'
  | 'Huzur & Korunma'
  | 'Tövbe & Bağışlanma'
  | 'Aile & Hayır';

export const DUA_CATEGORIES: Array<'Tümü' | DuaCategory> = [
  'Tümü',
  'Sabah & Akşam',
  'Şifa',
  'Bereket & Rızık',
  'Huzur & Korunma',
  'Tövbe & Bağışlanma',
  'Aile & Hayır',
];

export interface DuaItem {
  id: number;
  slug: string;
  category: DuaCategory;
  titleTr: string;
  titleEn: string;
  arabic: string;
  transliteration: string;
  meaningTr: string;
  meaningEn: string;
  sourceTr: string;
  recommendedCount: string;
}

export const ESMAUL_HUSNA: EsmaName[] = [
  { number: 1, arabic: 'الرَّحْمَنُ', nameTr: 'Er-Rahmân', meaningTr: 'Dünyada bütün varlıklara merhamet eden', meaningEn: 'The Most Merciful', dhikrCount: 298, reflectionTr: 'İyisiyle kötüsüyle tüm yaratılmışlara rahmetini esirgemeyendir.' },
  { number: 2, arabic: 'الرَّحِيمُ', nameTr: 'Er-Rahîm', meaningTr: 'Ahirette müminlere özel merhamet eden', meaningEn: 'The Especially Merciful', dhikrCount: 258, reflectionTr: 'İman ve salih amel sahiplerini sonsuz şefkatiyle kuşatandır.' },
  { number: 3, arabic: 'الْمَلِكُ', nameTr: 'El-Melik', meaningTr: 'Bütün kâinatın mutlak sahibi ve hükümdarı', meaningEn: 'The Absolute Ruler', dhikrCount: 90, reflectionTr: 'Mülkünde ortağı olmayan, dilediğini hükmeden tek hükümdardır.' },
  { number: 4, arabic: 'الْقُدُّوسُ', nameTr: 'El-Kuddûs', meaningTr: 'Her türlü eksiklikten münezzeh, tertemiz', meaningEn: 'The Pure One', dhikrCount: 170, reflectionTr: 'Kulların aklına gelen tüm kusur ve noksanlıklardan uzaktır.' },
  { number: 5, arabic: 'السَّلَامُ', nameTr: 'Es-Selâm', meaningTr: 'Esenlik, barış ve selâmet veren', meaningEn: 'The Source of Peace', dhikrCount: 131, reflectionTr: 'Kalplere güven, ruhlara huzur ve iki cihanda selâmet bahşeder.' },
  { number: 6, arabic: 'الْمُؤْمِنُ', nameTr: 'El-Mü’min', meaningTr: 'Güven veren, koruyan ve vaadine sadık', meaningEn: 'The Granter of Security', dhikrCount: 137, reflectionTr: 'Korkudan emin kılar, kullarına iman nuru ve emniyet verir.' },
  { number: 7, arabic: 'الْمُهَيْمِنُ', nameTr: 'El-Müheymin', meaningTr: 'Her şeyi görüp gözeten ve koruyan', meaningEn: 'The Guardian', dhikrCount: 145, reflectionTr: 'Bütün varlıkların hâlini her an bilen, gözetiminde tutandır.' },
  { number: 8, arabic: 'الْعَزِيزُ', nameTr: 'El-Azîz', meaningTr: 'İzzet sahibi, her şeye galip gelen', meaningEn: 'The Almighty', dhikrCount: 94, reflectionTr: 'Yenilmesi imkânsız, sonsuz güç ve onur sahibidir.' },
  { number: 9, arabic: 'الْجَبَّارُ', nameTr: 'El-Cebbâr', meaningTr: 'Kırıkları onaran, iradesini yürüten', meaningEn: 'The Compeller & Restorer', dhikrCount: 206, reflectionTr: 'Gönlü kırık kullarının yarasını saran ve her işi dilediğince düzelten.' },
  { number: 10, arabic: 'الْمُتَكَبِّرُ', nameTr: 'El-Mütekebbir', meaningTr: 'Büyüklük ve azamet sahibi', meaningEn: 'The Supreme', dhikrCount: 662, reflectionTr: 'Gerçek büyüklük yalnız O’na aittir; her yüceliğin üstündedir.' },
  { number: 11, arabic: 'الْخَالِقُ', nameTr: 'El-Hâlık', meaningTr: 'Yoktan var eden, yaratan', meaningEn: 'The Creator', dhikrCount: 731, reflectionTr: 'Her şeyi bir ölçü, denge ve hikmetle takdir edip yaratır.' },
  { number: 12, arabic: 'الْبَارِئُ', nameTr: 'El-Bâri’', meaningTr: 'Kusursuz ve uyumlu şekilde var eden', meaningEn: 'The Evolver', dhikrCount: 214, reflectionTr: 'Yarattıklarını birbirinden farklı ve kusursuz bir ahenkle düzenler.' },
  { number: 13, arabic: 'الْمُصَوِّرُ', nameTr: 'El-Musavvir', meaningTr: 'Her şeye en güzel şekli ve sureti veren', meaningEn: 'The Fashioner', dhikrCount: 336, reflectionTr: 'İnsana ve tüm canlılara eşsiz özellikler ve benzersiz biçimler verir.' },
  { number: 14, arabic: 'الْغَفَّارُ', nameTr: 'El-Gaffâr', meaningTr: 'Günahları tekrar tekrar bağışlayan', meaningEn: 'The Repeatedly Forgiving', dhikrCount: 1281, reflectionTr: 'Kul ne kadar tövbe ederse etsin kusurlarını örten ve affedendir.' },
  { number: 15, arabic: 'الْقَهَّارُ', nameTr: 'El-Kahhâr', meaningTr: 'Her şeye mutlak hâkim ve galip', meaningEn: 'The Subduer', dhikrCount: 306, reflectionTr: 'Bütün güçlerin üstünde, dilediği her hükmü geçerli kılan.' },
  { number: 16, arabic: 'الْوَهَّابُ', nameTr: 'El-Vehhâb', meaningTr: 'Karşılıksız çokça bağışlayan', meaningEn: 'The Bestower', dhikrCount: 14, reflectionTr: 'Hiçbir karşılık beklemeden nimetlerini cömertçe ihsan edendir.' },
  { number: 17, arabic: 'الرَّزَّاقُ', nameTr: 'Er-Rezzâk', meaningTr: 'Bütün canlıların rızkını veren', meaningEn: 'The Provider', dhikrCount: 308, reflectionTr: 'Hem maddi hem manevi rızıkların tek kaynağı ve ulaştırıcısıdır.' },
  { number: 18, arabic: 'الْفَتَّاحُ', nameTr: 'El-Fettâh', meaningTr: 'Hayır ve kolaylık kapılarını açan', meaningEn: 'The Opener', dhikrCount: 489, reflectionTr: 'Kapalı işleri çözen, gönüllere ferahlık ve rahmet kapıları açandır.' },
  { number: 19, arabic: 'الْعَلِيمُ', nameTr: 'El-Alîm', meaningTr: 'Her şeyi eksiksiz ve hakkıyla bilen', meaningEn: 'The All-Knowing', dhikrCount: 150, reflectionTr: 'Geçmişi, geleceği, gizliyi ve kalplerden geçeni bilir.' },
  { number: 20, arabic: 'الْقَابِضُ', nameTr: 'El-Kâbıd', meaningTr: 'Dilediğini hikmetle daraltan, tutan', meaningEn: 'The Withholder', dhikrCount: 903, reflectionTr: 'Rızkı ve imtihanı kullarının hayrına ölçülü kılan.' },
  { number: 21, arabic: 'الْبَاسِطُ', nameTr: 'El-Bâsıt', meaningTr: 'Dilediğini genişleten, ferahlık veren', meaningEn: 'The Expander', dhikrCount: 72, reflectionTr: 'Rızkı, gönülleri ve rahmeti genişletip açandır.' },
  { number: 22, arabic: 'الْخَافِضُ', nameTr: 'El-Hâfıd', meaningTr: 'Haksız yere kibirlenenleri alçaltan', meaningEn: 'The Abaser', dhikrCount: 1481, reflectionTr: 'Adaletiyle zulmü ve kibri düşüren, tevazu ehlini koruyandır.' },
  { number: 23, arabic: 'الرَّافِعُ', nameTr: 'Er-Râfi’', meaningTr: 'Dereceleri ve müminleri yükselten', meaningEn: 'The Exalter', dhikrCount: 351, reflectionTr: 'İman, ilim ve ihlas sahiplerinin mertebesini yüceltir.' },
  { number: 24, arabic: 'الْمُعِزُّ', nameTr: 'El-Mu’izz', meaningTr: 'İzzet, şeref ve güç veren', meaningEn: 'The Honourer', dhikrCount: 117, reflectionTr: 'Gerçek itibar ve izzet yalnız O’nun rızasındadır.' },
  { number: 25, arabic: 'الْمُذِلُّ', nameTr: 'El-Müzill', meaningTr: 'Zulmedenleri zillete düşüren', meaningEn: 'The Dishonourer', dhikrCount: 770, reflectionTr: 'Hakkı çiğneyenleri er geç adaletiyle karşılık verendir.' },
  { number: 26, arabic: 'السَّمِيعُ', nameTr: 'Es-Semî’', meaningTr: 'Her sesi ve gizli duayı işiten', meaningEn: 'The All-Hearing', dhikrCount: 180, reflectionTr: 'Dudaklardan dökülen her fısıltıyı ve gönül yakarışını duyar.' },
  { number: 27, arabic: 'الْبَصِيرُ', nameTr: 'El-Basîr', meaningTr: 'Her şeyi eksiksiz gören', meaningEn: 'The All-Seeing', dhikrCount: 302, reflectionTr: 'Karanlıktaki en küçük hareketi bile hakkıyla görendir.' },
  { number: 28, arabic: 'الْحَكَمُ', nameTr: 'El-Hakem', meaningTr: 'Mutlak adaletle hükmeden', meaningEn: 'The Judge', dhikrCount: 68, reflectionTr: 'Hükmünde yanılma ve haksızlık bulunmayan nihai yargıçtır.' },
  { number: 29, arabic: 'الْعَدْلُ', nameTr: 'El-Adl', meaningTr: 'Son derece adil, haksızlık etmeyen', meaningEn: 'The Utterly Just', dhikrCount: 104, reflectionTr: 'Zerre miktarı haksızlığa meydan vermeyen mutlak adalet sahibidir.' },
  { number: 30, arabic: 'اللَّطِيفُ', nameTr: 'El-Latîf', meaningTr: 'En ince lütuflarla iyilik eden', meaningEn: 'The Subtle & Kind', dhikrCount: 129, reflectionTr: 'Kullarının ummadığı yerden zarif lütuflar ve çıkışlar yaratır.' },
  { number: 31, arabic: 'الْخَبِيرُ', nameTr: 'El-Habîr', meaningTr: 'Her şeyin iç yüzünden haberdar olan', meaningEn: 'The All-Aware', dhikrCount: 812, reflectionTr: 'Dış görünüşün ardındaki gerçek niyet ve hikmeti bilir.' },
  { number: 32, arabic: 'الْحَلِيمُ', nameTr: 'El-Halîm', meaningTr: 'Cezalandırmada acele etmeyen, yumuşak davranan', meaningEn: 'The Forbearing', dhikrCount: 88, reflectionTr: 'Kullarına tövbe ve dönüş için mühlet veren sonsuz hilm sahibidir.' },
  { number: 33, arabic: 'الْعَظِيمُ', nameTr: 'El-Azîm', meaningTr: 'Akılların kavrayamayacağı kadar yüce', meaningEn: 'The Magnificent', dhikrCount: 1020, reflectionTr: 'Zâtında, sıfatlarında ve kudretinde sonsuz büyüklüktür.' },
  { number: 34, arabic: 'الْغَفُورُ', nameTr: 'El-Gafûr', meaningTr: 'Affı ve bağışlaması sonsuz olan', meaningEn: 'The Great Forgiver', dhikrCount: 1286, reflectionTr: 'Pişmanlıkla dönenleri rahmetiyle örten ve temize çıkarandır.' },
  { number: 35, arabic: 'الشَّكُورُ', nameTr: 'Eş-Şekûr', meaningTr: 'Az amele çok mükâfat veren', meaningEn: 'The Appreciative', dhikrCount: 526, reflectionTr: 'İhlasla yapılan en küçük iyiliği kat kat bereketlendirendir.' },
  { number: 36, arabic: 'الْعَلِيُّ', nameTr: 'El-Aliyy', meaningTr: 'Yücelikte eşi olmayan', meaningEn: 'The Most High', dhikrCount: 110, reflectionTr: 'Her türlü mekân, sınır ve tasavvurdan yücedir.' },
  { number: 37, arabic: 'الْكَبِيرُ', nameTr: 'El-Kebîr', meaningTr: 'Büyüklükte benzeri bulunmayan', meaningEn: 'The Greatest', dhikrCount: 232, reflectionTr: 'Bütün büyüklükler O’nun yanında küçük kalır.' },
  { number: 38, arabic: 'الْحَفِيظُ', nameTr: 'El-Hafîz', meaningTr: 'Her şeyi koruyup gözeten', meaningEn: 'The Preserver', dhikrCount: 998, reflectionTr: 'Kullarını kötülüklerden muhafaza eden ve amelleri kayıt altına alandır.' },
  { number: 39, arabic: 'الْمُقِيتُ', nameTr: 'El-Mukît', meaningTr: 'Her canlının gıdasını ve gücünü veren', meaningEn: 'The Sustainer', dhikrCount: 550, reflectionTr: 'Bedenlere rızık, ruhlara manevi kuvvet ulaştırandır.' },
  { number: 40, arabic: 'الْحَسِيبُ', nameTr: 'El-Hasîb', meaningTr: 'Kullarına kâfi gelen, hesaba çeken', meaningEn: 'The Reckoner', dhikrCount: 80, reflectionTr: 'Tevekkül edene tek başına yeter; herkesin hesabını adaletle görür.' },
  { number: 41, arabic: 'الْجَلِيلُ', nameTr: 'El-Celîl', meaningTr: 'Celâl, azamet ve heybet sahibi', meaningEn: 'The Majestic', dhikrCount: 73, reflectionTr: 'Kemâl sıfatlarıyla yüce, gönüllerde derin saygı uyandırandır.' },
  { number: 42, arabic: 'الْكَرِيمُ', nameTr: 'El-Kerîm', meaningTr: 'Sonsuz cömert ve lütuf sahibi', meaningEn: 'The Generous', dhikrCount: 270, reflectionTr: 'İstemeden de veren, verdiğini başa kakmayan kerem sahibidir.' },
  { number: 43, arabic: 'الرَّقِيبُ', nameTr: 'Er-Rakîb', meaningTr: 'Her an gözeten ve denetleyen', meaningEn: 'The Watchful', dhikrCount: 312, reflectionTr: 'Varlıkların her hâlinden bir an bile gafil olmayandır.' },
  { number: 44, arabic: 'الْمُجِيبُ', nameTr: 'El-Mücîb', meaningTr: 'Dualara icabet eden, karşılık veren', meaningEn: 'The Responsive', dhikrCount: 55, reflectionTr: 'Kendisine yönelen her gönül sesine en hayırlısıyla cevap verir.' },
  { number: 45, arabic: 'الْوَاسِعُ', nameTr: 'El-Vâsi’', meaningTr: 'Rahmeti ve ilmi her şeyi kuşatan', meaningEn: 'The All-Encompassing', dhikrCount: 137, reflectionTr: 'Lütfu, mağfireti ve imkânları sınırsız olandır.' },
  { number: 46, arabic: 'الْحَكِيمُ', nameTr: 'El-Hakîm', meaningTr: 'Her işi hikmetli ve yerli yerinde olan', meaningEn: 'The Wise', dhikrCount: 78, reflectionTr: 'Yarattığı ve takdir ettiği hiçbir şeyde anlamsızlık yoktur.' },
  { number: 47, arabic: 'الْوَدُودُ', nameTr: 'El-Vedûd', meaningTr: 'Kullarını çok seven ve sevilmeye en lâyık', meaningEn: 'The Most Loving', dhikrCount: 20, reflectionTr: 'Kalplere sevgi, şefkat ve muhabbet yerleştiren.' },
  { number: 48, arabic: 'الْمَجِيدُ', nameTr: 'El-Mecîd', meaningTr: 'Şanı yüce, ihsanı bol', meaningEn: 'The Glorious', dhikrCount: 57, reflectionTr: 'Hem zatı şerefli hem ikramı sonsuz olandır.' },
  { number: 49, arabic: 'الْبَاعِثُ', nameTr: 'El-Bâis', meaningTr: 'Ölüleri dirilten ve elçiler gönderen', meaningEn: 'The Resurrector', dhikrCount: 573, reflectionTr: 'Ölü kalplere iman, ölmüş topraklara hayat verendir.' },
  { number: 50, arabic: 'الشَّهِيدُ', nameTr: 'Eş-Şehîd', meaningTr: 'Her şeye şahit ve hazır olan', meaningEn: 'The Witness', dhikrCount: 319, reflectionTr: 'Hiçbir olay ve söz O’nun bilgisinin dışında kalmaz.' },
  { number: 51, arabic: 'الْحَقُّ', nameTr: 'El-Hakk', meaningTr: 'Varlığı değişmeyen mutlak gerçek', meaningEn: 'The Truth', dhikrCount: 108, reflectionTr: 'Her şey geçicidir; yalnız O bâkî ve gerçektir.' },
  { number: 52, arabic: 'الْوَكِيلُ', nameTr: 'El-Vekîl', meaningTr: 'Kendisine güvenip dayananların işini gören', meaningEn: 'The Trustee', dhikrCount: 66, reflectionTr: '“Allah bize yeter, O ne güzel vekildir” teslimiyetinin muhatabı.' },
  { number: 53, arabic: 'الْقَوِيُّ', nameTr: 'El-Kaviyy', meaningTr: 'Sonsuz ve eksiksiz güç sahibi', meaningEn: 'The All-Strong', dhikrCount: 116, reflectionTr: 'Kuvvetine yorgunluk ve acizlik asla erişmez.' },
  { number: 54, arabic: 'الْمَتِينُ', nameTr: 'El-Metîn', meaningTr: 'Sarsılmaz ve son derece sağlam', meaningEn: 'The Firm One', dhikrCount: 500, reflectionTr: 'Kudretinde gevşeklik bulunmayan ebedî dayanaktır.' },
  { number: 55, arabic: 'الْوَلِيُّ', nameTr: 'El-Veliyy', meaningTr: 'Müminlerin dostu ve yardımcısı', meaningEn: 'The Protecting Friend', dhikrCount: 46, reflectionTr: 'Karanlıklardan aydınlığa çıkaran gerçek dosttur.' },
  { number: 56, arabic: 'الْحَمِيدُ', nameTr: 'El-Hamîd', meaningTr: 'Her türlü övgüye en lâyık olan', meaningEn: 'The Praiseworthy', dhikrCount: 62, reflectionTr: 'Bütün hamd ve teşekkürlerin hakiki sahibidir.' },
  { number: 57, arabic: 'الْمُحْصِي', nameTr: 'El-Muhsî', meaningTr: 'Her şeyin sayısını tek tek bilen', meaningEn: 'The Counter', dhikrCount: 148, reflectionTr: 'Düşen her yaprağı ve yapılan her iyiliği eksiksiz sayar.' },
  { number: 58, arabic: 'الْمُبْدِئُ', nameTr: 'El-Mübdi’', meaningTr: 'Maddesiz ve örneksiz ilk defa yaratan', meaningEn: 'The Originator', dhikrCount: 56, reflectionTr: 'Kâinatı yokluktan ilk kez başlatan.' },
  { number: 59, arabic: 'الْمُعِيدُ', nameTr: 'El-Muîd', meaningTr: 'Yok ettikten sonra tekrar dirilten', meaningEn: 'The Restorer', dhikrCount: 124, reflectionTr: 'Her canlıyı yeniden hayata döndürmeye kadirdir.' },
  { number: 60, arabic: 'الْمُحْيِي', nameTr: 'El-Muhyî', meaningTr: 'Can veren ve dirilten', meaningEn: 'The Giver of Life', dhikrCount: 68, reflectionTr: 'Hayatı bağışlayan ve gönülleri zikirle diri tutandır.' },
  { number: 61, arabic: 'الْمُمِيتُ', nameTr: 'El-Mümît', meaningTr: 'Ölümü yaratan ve eceli takdir eden', meaningEn: 'The Bringer of Death', dhikrCount: 490, reflectionTr: 'Her canlıya belirli bir ömür ve hayırlı bir geçiş takdir eder.' },
  { number: 62, arabic: 'الْحَيُّ', nameTr: 'El-Hayy', meaningTr: 'Ezeli ve ebedî diri olan', meaningEn: 'The Ever-Living', dhikrCount: 18, reflectionTr: 'Ölümsüz, uyuklaması ve eksilmesi olmayan mutlak hayat sahibidir.' },
  { number: 63, arabic: 'الْقَيُّومُ', nameTr: 'El-Kayyûm', meaningTr: 'Her şeyi ayakta tutan ve yöneten', meaningEn: 'The Sustainer of All', dhikrCount: 156, reflectionTr: 'Göklerin ve yerin düzeni O’nun kudretiyle devam eder.' },
  { number: 64, arabic: 'الْوَاجِدُ', nameTr: 'El-Vâcid', meaningTr: 'Dilediğini anında bulan, hiçbir şeye muhtaç olmayan', meaningEn: 'The Finder', dhikrCount: 14, reflectionTr: 'Kendisinde hiçbir eksiklik bulunmayan mutlak zenginlik sahibidir.' },
  { number: 65, arabic: 'الْمَاجِدُ', nameTr: 'El-Mâcid', meaningTr: 'Kadir ve şanı yüce, cömertliği sonsuz', meaningEn: 'The Noble', dhikrCount: 48, reflectionTr: 'Büyük lütuflarla kullarına ikramda bulunan.' },
  { number: 66, arabic: 'الْوَاحِدُ', nameTr: 'El-Vâhid', meaningTr: 'Zâtında ve sıfatlarında tek olan', meaningEn: 'The One', dhikrCount: 19, reflectionTr: 'Eşi, benzeri ve ortağı olmayan biricik İlâh.' },
  { number: 67, arabic: 'الصَّمَدُ', nameTr: 'Es-Samed', meaningTr: 'Her şeyin kendisine muhtaç olduğu tek sığınak', meaningEn: 'The Eternal Refuge', dhikrCount: 134, reflectionTr: 'Hiçbir şeye ihtiyacı olmayıp herkesin kapısına yöneldiği.' },
  { number: 68, arabic: 'الْقَادِرُ', nameTr: 'El-Kâdir', meaningTr: 'Dilediğini yapmaya gücü yeten', meaningEn: 'The Able', dhikrCount: 305, reflectionTr: 'O’nun için zor veya imkânsız olan hiçbir şey yoktur.' },
  { number: 69, arabic: 'الْمُقْتَدِرُ', nameTr: 'El-Muktedir', meaningTr: 'Mutlak kudret ve tasarruf sahibi', meaningEn: 'The All-Powerful', dhikrCount: 744, reflectionTr: 'Bütün güçleri kuşatan sınırsız iktidar sahibidir.' },
  { number: 70, arabic: 'الْمُقَدِّمُ', nameTr: 'El-Mukaddim', meaningTr: 'Dilediğini öne geçiren', meaningEn: 'The Expediter', dhikrCount: 184, reflectionTr: 'İyilikte, hikmette ve rızada kullarını öne alan.' },
  { number: 71, arabic: 'الْمُؤَخِّرُ', nameTr: 'El-Muahhir', meaningTr: 'Dilediğini hikmetle erteleyen', meaningEn: 'The Delayer', dhikrCount: 846, reflectionTr: 'Her şeyi en hayırlı vaktine saklayan ve düzenleyen.' },
  { number: 72, arabic: 'الأَوَّلُ', nameTr: 'El-Evvel', meaningTr: 'Başlangıcı olmayan ilk', meaningEn: 'The First', dhikrCount: 37, reflectionTr: 'Her şeyden önce var olan ezelî yaratıcı.' },
  { number: 73, arabic: 'الآخِرُ', nameTr: 'El-Âhir', meaningTr: 'Sonu olmayan ebedî', meaningEn: 'The Last', dhikrCount: 801, reflectionTr: 'Her şey fani olduktan sonra da bâkî kalacak olan.' },
  { number: 74, arabic: 'الظَّاهِرُ', nameTr: 'Ez-Zâhir', meaningTr: 'Varlığı delilleriyle apaçık olan', meaningEn: 'The Manifest', dhikrCount: 1106, reflectionTr: 'Kâinattaki her eser O’nun varlığını ve kudretini gösterir.' },
  { number: 75, arabic: 'الْبَاطِنُ', nameTr: 'El-Bâtın', meaningTr: 'Duyularla tam kavranamayan, her şeye en yakın', meaningEn: 'The Hidden', dhikrCount: 62, reflectionTr: 'Kula şah damarından daha yakın olan gizli ve yüce.' },
  { number: 76, arabic: 'الْوَالِي', nameTr: 'El-Vâlî', meaningTr: 'Kâinatı tek başına idare eden', meaningEn: 'The Governor', dhikrCount: 47, reflectionTr: 'Bütün işlerin dizginini kudret elinde tutan.' },
  { number: 77, arabic: 'الْمُتَعَالِي', nameTr: 'El-Müteâlî', meaningTr: 'Her türlü tasavvurun üstünde yüce', meaningEn: 'The Self-Exalted', dhikrCount: 551, reflectionTr: 'Sınır ve kusurlardan büsbütün aşkın olandır.' },
  { number: 78, arabic: 'الْبَرُّ', nameTr: 'El-Berr', meaningTr: 'İyilik ve ihsanı pek bol olan', meaningEn: 'The Source of Goodness', dhikrCount: 202, reflectionTr: 'Kullarına karşı sonsuz yumuşak ve iyilikseverdir.' },
  { number: 79, arabic: 'التَّوَّابُ', nameTr: 'Et-Tevvâb', meaningTr: 'Tövbeleri daima kabul eden', meaningEn: 'The Acceptor of Repentance', dhikrCount: 409, reflectionTr: 'Hata edip dönen kullarına rahmet kapısını hep açık tutar.' },
  { number: 80, arabic: 'الْمُنْتَقِمُ', nameTr: 'El-Müntekim', meaningTr: 'Zalimleri adaletle cezalandıran', meaningEn: 'The Avenger', dhikrCount: 630, reflectionTr: 'Mazlumun hakkını yerde bırakmayan mutlak adalet sahibidir.' },
  { number: 81, arabic: 'الْعَفُوُّ', nameTr: 'El-Afüvv', meaningTr: 'Günahları tamamen silip affeden', meaningEn: 'The Pardoner', dhikrCount: 156, reflectionTr: 'Kadir Gecesi duasının özü: affı ve silmeyi çok sever.' },
  { number: 82, arabic: 'الرَّؤُوفُ', nameTr: 'Er-Raûf', meaningTr: 'Çok şefkatli ve merhametli', meaningEn: 'The Compassionate', dhikrCount: 287, reflectionTr: 'Kullarına güçlerinin üstünde yük yüklemeyen ince şefkat sahibi.' },
  { number: 83, arabic: 'مَالِكُ الْمُلْكِ', nameTr: 'Mâlikü’l-Mülk', meaningTr: 'Bütün mülkün ebedî sahibi', meaningEn: 'Owner of Sovereignty', dhikrCount: 212, reflectionTr: 'Mülkü dilediğine verir, dilediğinden hikmetle alır.' },
  { number: 84, arabic: 'ذُو الْجَلَالِ وَالْإِكْرَامِ', nameTr: 'Zü’l-Celâli ve’l-İkrâm', meaningTr: 'Büyüklük ve cömertlik sahibi', meaningEn: 'Lord of Majesty & Bounty', dhikrCount: 1100, reflectionTr: 'Hem sonsuz heybet hem sınırsız ikram sahibidir.' },
  { number: 85, arabic: 'الْمُقْسِطُ', nameTr: 'El-Muksit', meaningTr: 'Bütün işlerinde adalet ve denge kuran', meaningEn: 'The Equitable', dhikrCount: 209, reflectionTr: 'Kullar arasında hakkaniyetle dengeyi sağlayan.' },
  { number: 86, arabic: 'الْجَامِعُ', nameTr: 'El-Câmi’', meaningTr: 'İstediğini bir araya toplayan', meaningEn: 'The Gatherer', dhikrCount: 114, reflectionTr: 'Dağılmış gönülleri ve hayırları birleştiren.' },
  { number: 87, arabic: 'الْغَنِيُّ', nameTr: 'El-Ganiyy', meaningTr: 'Mutlak zengin, hiçbir şeye muhtaç olmayan', meaningEn: 'The Self-Sufficient', dhikrCount: 1060, reflectionTr: 'Bütün kullar O’na muhtaçtır; O ise kimseye muhtaç değildir.' },
  { number: 88, arabic: 'الْمُغْنِي', nameTr: 'El-Muğnî', meaningTr: 'Dilediğini zengin ve gönlü tok kılan', meaningEn: 'The Enricher', dhikrCount: 1100, reflectionTr: 'Gönle kanaat ve rızıkta bereket ihsan edendir.' },
  { number: 89, arabic: 'الْمَانِعُ', nameTr: 'El-Mâni’', meaningTr: 'Kötülüklere ve zararlara engel olan', meaningEn: 'The Preventer', dhikrCount: 161, reflectionTr: 'Bazen vermemesi de kulunu büyük bir zarardan korumasıdır.' },
  { number: 90, arabic: 'الضَّارُّ', nameTr: 'Ed-Dârr', meaningTr: 'Hikmeti gereği imtihan ve sıkıntı yaratan', meaningEn: 'The Distresser', dhikrCount: 1001, reflectionTr: 'Her güçlüğün ardında sabır ve rahmet kapıları saklıdır.' },
  { number: 91, arabic: 'النَّافِعُ', nameTr: 'En-Nâfi’', meaningTr: 'Fayda, hayır ve bereket yaratan', meaningEn: 'The Benefactor', dhikrCount: 201, reflectionTr: 'Gerçek fayda ve şifa yalnız O’nun izniyledir.' },
  { number: 92, arabic: 'النُّورُ', nameTr: 'En-Nûr', meaningTr: 'Gökleri, yeri ve kalpleri aydınlatan', meaningEn: 'The Light', dhikrCount: 256, reflectionTr: 'Hidayet ve iman ışığıyla yolları aydınlatandır.' },
  { number: 93, arabic: 'الْهَادِي', nameTr: 'El-Hâdî', meaningTr: 'Doğru yolu gösteren ve hidayet veren', meaningEn: 'The Guide', dhikrCount: 20, reflectionTr: 'Arayan gönüllere hakikati ve dosdoğru yolu açandır.' },
  { number: 94, arabic: 'الْبَدِيعُ', nameTr: 'El-Bedî’', meaningTr: 'Örneksiz ve eşsiz güzellikte yaratan', meaningEn: 'The Incomparable', dhikrCount: 86, reflectionTr: 'Göklerin ve yerin benzersiz sanatçısıdır.' },
  { number: 95, arabic: 'الْبَاقِي', nameTr: 'El-Bâkî', meaningTr: 'Sonsuza kadar var kalacak olan', meaningEn: 'The Everlasting', dhikrCount: 113, reflectionTr: 'Varlığının sonu olmayan tek ebedî dayanak.' },
  { number: 96, arabic: 'الْوَارِثُ', nameTr: 'El-Vâris', meaningTr: 'Her şeyin gerçek sahibi ve vârisi', meaningEn: 'The Inheritor', dhikrCount: 707, reflectionTr: 'Dünyadaki bütün emanetler sonunda O’na döner.' },
  { number: 97, arabic: 'الرَّشِيدُ', nameTr: 'Er-Reşîd', meaningTr: 'Her işi en doğru sonuca ulaştıran', meaningEn: 'The Guide to the Right Path', dhikrCount: 514, reflectionTr: 'Kullarına rüşd, basiret ve doğru kararlar ilham eder.' },
  { number: 98, arabic: 'الصَّبُورُ', nameTr: 'Es-Sabûr', meaningTr: 'Son derece sabırlı, acele etmeyen', meaningEn: 'The Patient', dhikrCount: 298, reflectionTr: 'Sabredenlerle beraber olan, kuluna tövbe için vakit tanıyandır.' },
  { number: 99, arabic: 'الْأَحَدُ', nameTr: 'El-Ehad', meaningTr: 'Biricik, eşi ve dengi olmayan tek İlâh', meaningEn: 'The Unique One', dhikrCount: 13, reflectionTr: 'İhlâs Suresi’nin özü: doğmamış, doğurmamış, dengi olmayan.' },
];

export const DUAS: DuaItem[] = [
  // Sabah & Akşam
  {
    id: 1,
    slug: 'sabah-duasi-hayir',
    category: 'Sabah & Akşam',
    titleTr: 'Sabaha Ulaşma ve Hayır Duası',
    titleEn: 'Morning Prayer for Goodness',
    arabic:
      'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
    transliteration:
      'Allâhümme bike asbahnâ ve bike emseynâ ve bike nahyâ ve bike nemûtü ve ileyke’n-nüşûr.',
    meaningTr:
      'Allah’ım! Senin lütuf ve yardımınla sabaha erdik, Senin yardımınla akşama ulaştık. Seninle yaşar, Seninle ölürüz ve dönüş yalnız Sanadır.',
    meaningEn:
      'O Allah, by Your leave we have reached the morning and by Your leave we have reached the evening. By You we live and die, and to You is our resurrection.',
    sourceTr: 'Tirmizî, Deavât, 13',
    recommendedCount: 'Her sabah 1 kez',
  },
  {
    id: 2,
    slug: 'aksam-duasi-teslimiyet',
    category: 'Sabah & Akşam',
    titleTr: 'Akşam Teslimiyet ve Huzur Duası',
    titleEn: 'Evening Prayer of Surrender',
    arabic:
      'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    transliteration:
      'Emseynâ ve emse’l-mülkü lillâh, velhamdü lillâh, lâ ilâhe illallâhü vahdehû lâ şerîke leh.',
    meaningTr:
      'Biz de bütün mülk de Allah’a ait olarak akşama ulaştık. Hamd Allah’a mahsustur. Allah’tan başka ilâh yoktur; O tektir ve ortağı yoktur.',
    meaningEn:
      'We have reached the evening and at this very time all sovereignty belongs to Allah. All praise is for Allah. There is none worthy of worship except Allah alone.',
    sourceTr: 'Müslim, Zikir, 74',
    recommendedCount: 'Her akşam 1 kez',
  },
  {
    id: 3,
    slug: 'faydali-ilim-helal-rizik',
    category: 'Sabah & Akşam',
    titleTr: 'Faydalı İlim, Helal Rızık ve Makbul Amel',
    titleEn: 'Prayer for Beneficial Knowledge & Pure Provision',
    arabic:
      'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    transliteration:
      'Allâhümme innî es’elüke ilmen nâfi’an, ve rızkan tayyiben, ve amelen mütekabbelen.',
    meaningTr:
      'Allah’ım! Senden faydalı ilim, helal ve temiz rızık ve kabul edilmiş salih amel diliyorum.',
    meaningEn:
      'O Allah, I ask You for beneficial knowledge, goodly provision, and deeds that are accepted.',
    sourceTr: 'İbn Mâce, İkâme, 32',
    recommendedCount: 'Sabah namazı sonrası 1 kez',
  },
  {
    id: 4,
    slug: 'uyumadan-once-dua',
    category: 'Sabah & Akşam',
    titleTr: 'Uyku Öncesi Emanet Duası',
    titleEn: 'Prayer Before Sleep',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismikellâhümme emûtü ve ahyâ.',
    meaningTr:
      'Allah’ım! Senin adını anarak uyur (ölür gibi dinlenir) ve Senin adınla uyanırım.',
    meaningEn: 'In Your name, O Allah, I die and I live.',
    sourceTr: 'Buhârî, Deavât, 7',
    recommendedCount: 'Uyumadan önce 1 kez',
  },

  // Şifa
  {
    id: 5,
    slug: 'genel-sifa-duasi',
    category: 'Şifa',
    titleTr: 'Peygamber Efendimizin Şifa Duası',
    titleEn: 'The Prophet’s Prayer for Healing',
    arabic:
      'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
    transliteration:
      'Allâhümme Rabbe’n-nâs, ezhibi’l-be’s. İşfi ente’ş-Şâfî, lâ şifâe illâ şifâük, şifâen lâ yuğâdiru sekamâ.',
    meaningTr:
      'Ey insanların Rabbi olan Allah’ım! Şu rahatsızlığı gider, şifa ver. Şifa veren ancak Sensin. Senin vereceğin şifadan başka şifa yoktur; geride hiçbir hastalık izi bırakmayan bir şifa nasip eyle.',
    meaningEn:
      'O Allah, Lord of mankind, remove the hardship and grant healing, for You are the Healer. There is no healing except Yours—a healing that leaves no illness behind.',
    sourceTr: 'Buhârî, Tıb, 38; Müslim, Selâm, 46',
    recommendedCount: 'İhtiyaç hâlinde 3 veya 7 kez',
  },
  {
    id: 6,
    slug: 'afiyet-ve-saglik-duasi',
    category: 'Şifa',
    titleTr: 'Beden, İşitme ve Görme Afiyeti Duası',
    titleEn: 'Prayer for Health of Body & Senses',
    arabic:
      'اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي',
    transliteration:
      'Allâhümme âfinî fî bedenî, Allâhümme âfinî fî sem’î, Allâhümme âfinî fî basarî.',
    meaningTr:
      'Allah’ım! Bedenime afiyet ver. Allah’ım! Kulaklarıma afiyet ver. Allah’ım! Gözlerime afiyet ver.',
    meaningEn:
      'O Allah, grant me wellness in my body, wellness in my hearing, and wellness in my sight.',
    sourceTr: 'Ebû Dâvûd, Edeb, 110',
    recommendedCount: 'Sabah-akşam 3 kez',
  },
  {
    id: 7,
    slug: 'eyyub-aleyhisselam-duasi',
    category: 'Şifa',
    titleTr: 'Hz. Eyyûb’un Şifa Niyazı',
    titleEn: 'Prophet Ayyub’s Supplication for Healing',
    arabic: 'أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ',
    transliteration: 'Ennî messeniye’d-durru ve ente erhamu’r-râhimîn.',
    meaningTr:
      'Rabbim! Gerçekten bana bir dert dokundu; Sen ise merhametlilerin en merhametlisisin.',
    meaningEn:
      'Indeed, adversity has touched me, and You are the Most Merciful of the merciful.',
    sourceTr: 'Enbiyâ Suresi, 83. Ayet',
    recommendedCount: 'Sıkıntı anlarında içtenlikle',
  },
  {
    id: 8,
    slug: 'agri-icin-sifa-duasi',
    category: 'Şifa',
    titleTr: 'Ağrı ve Sızı Anında Okunacak Dua',
    titleEn: 'Supplication for Physical Pain',
    arabic:
      'أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ',
    transliteration:
      'Eûzü billâhi ve kudretihî min şerri mâ ecidü ve uhâzir.',
    meaningTr:
      'Hissettiğim ve çekindiğim bu ağrının ve hastalığın şerrinden Allah’a ve O’nun kudretine sığınırım.',
    meaningEn:
      'I seek refuge in Allah and His power from the evil of what I find and fear.',
    sourceTr: 'Müslim, Selâm, 67',
    recommendedCount: 'Bismillah (3x) sonrası 7 kez',
  },

  // Bereket & Rızık
  {
    id: 9,
    slug: 'borctan-kurtulma-rizik-duasi',
    category: 'Bereket & Rızık',
    titleTr: 'Helal Rızık ve Borçtan Kurtulma Duası',
    titleEn: 'Prayer for Lawful Provision & Debt Relief',
    arabic:
      'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
    transliteration:
      'Allâhümmekfinî bi-halâlike an harâmik, ve ağninî bi-fadlike ammen sivâk.',
    meaningTr:
      'Allah’ım! Helal rızkınla beni harama muhtaç olmaktan koru ve lütfunla beni Senden başkasına muhtaç etmeyecek kadar zengin kıl.',
    meaningEn:
      'O Allah, suffice me with what You have made lawful so I have no need of what is unlawful, and enrich me by Your grace from all besides You.',
    sourceTr: 'Tirmizî, Deavât, 110',
    recommendedCount: 'Her namaz sonrası okunabilir',
  },
  {
    id: 10,
    slug: 'hz-musa-rizik-duasi',
    category: 'Bereket & Rızık',
    titleTr: 'Hz. Mûsâ’nın Hayır ve Rızık Duası',
    titleEn: 'Prophet Musa’s Prayer for Provision',
    arabic: 'رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ',
    transliteration: 'Rabbi innî limâ enzelte ileyye min hayrin fakîr.',
    meaningTr:
      'Rabbim! Doğrusu bana indireceğin her türlü hayra ve nimete muhtacım.',
    meaningEn:
      'My Lord, indeed I am in need of whatever good You would send down to me.',
    sourceTr: 'Kasas Suresi, 24. Ayet',
    recommendedCount: 'Yeni iş ve dua vakitlerinde',
  },
  {
    id: 11,
    slug: 'ev-ve-is-bereket-duasi',
    category: 'Bereket & Rızık',
    titleTr: 'Evin ve Kazancın Bereketi Duası',
    titleEn: 'Prayer for Blessings in Home & Livelihood',
    arabic:
      'اللَّهُمَّ اغْفِرْ لِي ذَنْبِي، وَوَسِّعْ لِي فِي دَارِي، وَبَارِكْ لِي فِي رِزْقِي',
    transliteration:
      'Allâhümmağfir lî zenbî, ve vessi’ lî fî dârî, ve bârik lî fî rızkî.',
    meaningTr:
      'Allah’ım! Günahımı bağışla, evime ve yuvama genişlik ver, rızkımı bereketlendir.',
    meaningEn:
      'O Allah, forgive my sin, grant spaciousness in my home, and bless my provision.',
    sourceTr: 'Tirmizî, Deavât, 79',
    recommendedCount: 'Abdest ve namaz sonrası',
  },
  {
    id: 12,
    slug: 'hayirli-isler-ve-kolaylik',
    category: 'Bereket & Rızık',
    titleTr: 'Zorlukların Kolaylaşması Duası',
    titleEn: 'Prayer for Ease in Difficult Matters',
    arabic:
      'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
    transliteration:
      'Allâhümme lâ sehle illâ mâ ce’altehû sehlâ, ve ente tec’alü’l-hazne izâ şi’te sehlâ.',
    meaningTr:
      'Allah’ım! Senin kolaylaştırdığından başka hiçbir kolaylık yoktur. Sen dilediğin zaman zor olanı da kolaylaştırırsın.',
    meaningEn:
      'O Allah, there is no ease except in what You make easy, and You make the difficult easy if You will.',
    sourceTr: 'İbn Hibbân, Sahîh, 974',
    recommendedCount: 'Önemli işler ve sınavlar öncesi',
  },

  // Huzur & Korunma
  {
    id: 13,
    slug: 'uzuntu-ve-kaygi-duasi',
    category: 'Huzur & Korunma',
    titleTr: 'Üzüntü, Kaygı ve Tembellikten Sığınma',
    titleEn: 'Refuge from Anxiety & Grief',
    arabic:
      'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    transliteration:
      'Allâhümme innî eûzü bike mine’l-hemmi ve’l-hazen, ve’l-aczi ve’l-kesel, ve’l-buhli ve’l-cübn, ve dala’i’d-deyni ve galebeti’r-ricâl.',
    meaningTr:
      'Allah’ım! Kaygıdan ve üzüntüden, acizlikten ve tembellikten, cimrilikten ve korkaklıktan, borç yükünden ve insanların baskısından Sana sığınırım.',
    meaningEn:
      'O Allah, I seek refuge in You from anxiety and sorrow, weakness and laziness, miserliness and cowardice, the burden of debt, and being overpowered by others.',
    sourceTr: 'Buhârî, Deavât, 36',
    recommendedCount: 'Sabah ve akşam 1 kez',
  },
  {
    id: 14,
    slug: 'hz-yunus-ferahlik-duasi',
    category: 'Huzur & Korunma',
    titleTr: 'Hz. Yûnus’un Sıkıntıdan Kurtuluş Duası',
    titleEn: 'Prophet Yunus’s Prayer of Deliverance',
    arabic:
      'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transliteration:
      'Lâ ilâhe illâ ente sübhâneke innî küntü mine’z-zâlimîn.',
    meaningTr:
      'Senden başka ilâh yoktur. Seni her türlü eksiklikten tenzih ederim. Gerçekten ben nefsine zulmedenlerden oldum.',
    meaningEn:
      'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
    sourceTr: 'Enbiyâ Suresi, 87. Ayet',
    recommendedCount: 'Gönül daraldığında 40 kez',
  },
  {
    id: 15,
    slug: 'her-turlu-kotulukten-korunma',
    category: 'Huzur & Korunma',
    titleTr: 'Her Türlü Zarardan Korunma Duası',
    titleEn: 'Prayer of Protection',
    arabic:
      'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration:
      'Bismillâhillezî lâ yedurru me’a’smihî şey’ün fi’l-ardi velâ fi’s-semâi ve hüve’s-Semî’u’l-Alîm.',
    meaningTr:
      'İsmi anıldığında yerde ve gökte hiçbir şeyin zarar veremeyeceği Allah’ın adıyla. O, her şeyi işiten ve bilendir.',
    meaningEn:
      'In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.',
    sourceTr: 'Ebû Dâvûd, Edeb, 110; Tirmizî, Deavât, 13',
    recommendedCount: 'Sabah ve akşam 3 kez',
  },
  {
    id: 16,
    slug: 'kalbi-dinde-sabit-kilma',
    category: 'Huzur & Korunma',
    titleTr: 'Kalbi İman Üzere Sabit Kılma Duası',
    titleEn: 'Prayer for Steadfastness of the Heart',
    arabic:
      'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
    transliteration: 'Yâ mukallibe’l-kulûb, sebbit kalbî alâ dînik.',
    meaningTr:
      'Ey kalpleri hâlden hâle çeviren Allah’ım! Kalbimi Senin dinin üzere sabit kıl.',
    meaningEn: 'O Turner of the hearts, keep my heart firm upon Your religion.',
    sourceTr: 'Tirmizî, Kader, 7',
    recommendedCount: 'Sık sık tekrar edilir',
  },

  // Tövbe & Bağışlanma
  {
    id: 17,
    slug: 'seyyidul-istigfar',
    category: 'Tövbe & Bağışlanma',
    titleTr: 'Seyyidü’l-İstiğfâr (Tövbelerin Efendisi)',
    titleEn: 'Master Supplication for Forgiveness',
    arabic:
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    transliteration:
      'Allâhümme ente Rabbî lâ ilâhe illâ ent, halaktenî ve ene abdüke, eûzü bike min şerri mâ sana’t, ebû’ü leke bi-ni’metike aleyye ve ebû’ü bi-zenbî fağfir lî feinnehû lâ yağfiru’z-zünûbe illâ ent.',
    meaningTr:
      'Allah’ım! Sen benim Rabbimsin, Senden başka ilâh yoktur. Beni Sen yarattın, ben Senin kulunum. Yaptıklarımın şerrinden Sana sığınırım. Nimetlerini ikrar eder, günahlarımı itiraf ederim. Beni bağışla; çünkü günahları Senden başka affeden yoktur.',
    meaningEn:
      'O Allah, You are my Lord, none has the right to be worshipped except You. You created me and I am Your servant. I seek refuge in You from the evil of what I have done. I acknowledge Your blessings upon me and I confess my sin, so forgive me, for none forgives sins except You.',
    sourceTr: 'Buhârî, Deavât, 2',
    recommendedCount: 'Sabah ve akşam 1 kez',
  },
  {
    id: 18,
    slug: 'kadir-gecesi-af-duasi',
    category: 'Tövbe & Bağışlanma',
    titleTr: 'Kadir Gecesi Af ve Mağfiret Duası',
    titleEn: 'Laylatul Qadr Forgiveness Dua',
    arabic:
      'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    transliteration: 'Allâhümme inneke afüvvün tuhibbu’l-afve fa’fü annî.',
    meaningTr:
      'Allah’ım! Sen çok affedicisin, affetmeyi seversin; beni de affeyle.',
    meaningEn:
      'O Allah, You are Pardoning and You love to pardon, so pardon me.',
    sourceTr: 'Tirmizî, Deavât, 84',
    recommendedCount: 'Kandil ve Kadir gecelerinde bolca',
  },
  {
    id: 19,
    slug: 'hz-adem-tovbe-duasi',
    category: 'Tövbe & Bağışlanma',
    titleTr: 'Hz. Âdem ile Hz. Havvâ’nın Tövbe Duası',
    titleEn: 'Prayer of Adam and Hawwa',
    arabic:
      'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    transliteration:
      'Rabbenâ zalemnâ enfüsenâ ve in lem tağfir lenâ ve terhamnâ lenekûnenne mine’l-hâsirîn.',
    meaningTr:
      'Rabbimiz! Biz kendimize zulmettik. Eğer bizi bağışlamaz ve bize merhamet etmezsen elbette ziyana uğrayanlardan oluruz.',
    meaningEn:
      'Our Lord, we have wronged ourselves, and if You do not forgive us and have mercy upon us, we will surely be among the losers.',
    sourceTr: 'A’râf Suresi, 23. Ayet',
    recommendedCount: 'İstiğfar anlarında',
  },
  {
    id: 20,
    slug: 'kisa-istigfar-tesbihi',
    category: 'Tövbe & Bağışlanma',
    titleTr: 'Gündelik İstiğfar Duası',
    titleEn: 'Daily Seeking of Forgiveness',
    arabic:
      'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Estağfirullâhe’l-Azîm ve etûbü ileyh.',
    meaningTr:
      'Yüce Allah’tan bağışlanma diler ve O’na tövbe ederek yönelirim.',
    meaningEn: 'I seek forgiveness from Allah the Almighty and turn to Him in repentance.',
    sourceTr: 'Müslim, Zikir, 41',
    recommendedCount: 'Günde 100 kez',
  },

  // Aile & Hayır
  {
    id: 21,
    slug: 'rabbena-atina-duasi',
    category: 'Aile & Hayır',
    titleTr: 'Dünya ve Ahiret İyiliği (Rabbenâ Âtinâ)',
    titleEn: 'Prayer for Goodness in Both Worlds',
    arabic:
      'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration:
      'Rabbenâ âtinâ fi’d-dünyâ haseneten ve fi’l-âhireti haseneten ve kınâ azâbe’n-nâr.',
    meaningTr:
      'Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi ateş azabından koru.',
    meaningEn:
      'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    sourceTr: 'Bakara Suresi, 201. Ayet',
    recommendedCount: 'Her namaz ve dua sonunda',
  },
  {
    id: 22,
    slug: 'anne-baba-icin-dua',
    category: 'Aile & Hayır',
    titleTr: 'Anne ve Baba İçin Merhamet Duası',
    titleEn: 'Prayer of Mercy for Parents',
    arabic:
      'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    transliteration: 'Rabbi’rhamhümâ kemâ rabbeyânî sağîrâ.',
    meaningTr:
      'Rabbim! Küçüklüğümde beni şefkatle büyüttükleri gibi Sen de anne ve babama merhamet eyle.',
    meaningEn:
      'My Lord, have mercy upon them both as they brought me up when I was small.',
    sourceTr: 'İsrâ Suresi, 24. Ayet',
    recommendedCount: 'Her namaz sonrasında',
  },
  {
    id: 23,
    slug: 'es-ve-cocuklar-icin-dua',
    category: 'Aile & Hayır',
    titleTr: 'Eş ve Evlatlar İçin Göz Aydınlığı Duası',
    titleEn: 'Prayer for Spouse and Children',
    arabic:
      'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    transliteration:
      'Rabbenâ heb lenâ min ezvâcinâ ve zürriyyâtinâ kurrate a’yünin vec’alnâ li’l-müttekîne imâmâ.',
    meaningTr:
      'Rabbimiz! Bize gözümüzün aydınlığı olacak eşler ve çocuklar bağışla ve bizi takva sahiplerine önder kıl.',
    meaningEn:
      'Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us leaders for the righteous.',
    sourceTr: 'Furkân Suresi, 74. Ayet',
    recommendedCount: 'Aile huzuru için her gün',
  },
  {
    id: 24,
    slug: 'ibrahim-namaz-ve-nesil-duasi',
    category: 'Aile & Hayır',
    titleTr: 'Hz. İbrâhîm’in Nesil ve Mağfiret Duası',
    titleEn: 'Prophet Ibrahim’s Prayer for Offspring & Prayer',
    arabic:
      'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ',
    transliteration:
      'Rabbi’c’alnî mukîme’s-salâti ve min zürriyyetî, Rabbenâ ve tekabbel duâ’.',
    meaningTr:
      'Rabbim! Beni ve soyumdan gelenleri namazı dosdoğru kılanlardan eyle. Rabbimiz! Duamı kabul buyur.',
    meaningEn:
      'My Lord, make me an establisher of prayer, and from my descendants. Our Lord, accept my supplication.',
    sourceTr: 'İbrâhîm Suresi, 40. Ayet',
    recommendedCount: 'Namazlardan sonra',
  },
];
