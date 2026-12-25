export interface TopicVerseRef {
  surahNumber: number;
  ayahNumber: number;
  noteTr: string;
}

export interface QuranTopic {
  slug: string;
  titleTr: string;
  titleEn: string;
  descriptionTr: string;
  searchKeywordTr: string;
  searchKeywordEn: string;
  featuredVerses: TopicVerseRef[];
}

export const QURAN_TOPICS: QuranTopic[] = [
  {
    slug: 'sabir',
    titleTr: 'Sabır',
    titleEn: 'Patience',
    descriptionTr: 'Zorluk anlarında metanet, direnç ve Allah ile beraber olma bilinci.',
    searchKeywordTr: 'sabır',
    searchKeywordEn: 'patience',
    featuredVerses: [
      { surahNumber: 2, ayahNumber: 153, noteTr: 'Allah sabredenlerle beraberdir' },
      { surahNumber: 2, ayahNumber: 45, noteTr: 'Sabır ve namazla yardım istemek' },
      { surahNumber: 94, ayahNumber: 6, noteTr: 'Her güçlükle beraber bir kolaylık vardır' },
      { surahNumber: 3, ayahNumber: 200, noteTr: 'Sabır, yarış ve sebat çağrısı' },
    ],
  },
  {
    slug: 'sukur',
    titleTr: 'Şükür',
    titleEn: 'Gratitude',
    descriptionTr: 'Nimetin kadrini bilmek, kalpten hamdetmek ve bereketi artırmak.',
    searchKeywordTr: 'şükred',
    searchKeywordEn: 'grateful',
    featuredVerses: [
      { surahNumber: 14, ayahNumber: 7, noteTr: 'Şükrederseniz nimetimi artırırım' },
      { surahNumber: 2, ayahNumber: 152, noteTr: 'Beni anın ki ben de sizi anayım' },
      { surahNumber: 31, ayahNumber: 12, noteTr: 'Şükreden kendi iyiliği için şükreder' },
      { surahNumber: 16, ayahNumber: 18, noteTr: 'Allah’ın nimetlerini sayamazsınız' },
    ],
  },
  {
    slug: 'dua',
    titleTr: 'Dua',
    titleEn: 'Supplication',
    descriptionTr: 'Kulun Rabbiyle samimi yakarışı, ümidi ve icabet müjdesi.',
    searchKeywordTr: 'dua',
    searchKeywordEn: 'call upon',
    featuredVerses: [
      { surahNumber: 2, ayahNumber: 186, noteTr: 'Ben kullarıma çok yakınım' },
      { surahNumber: 40, ayahNumber: 60, noteTr: 'Bana dua edin, kabul edeyim' },
      { surahNumber: 2, ayahNumber: 201, noteTr: 'Rabbenâ âtinâ (Dünya ve ahiret iyiliği)' },
      { surahNumber: 25, ayahNumber: 77, noteTr: 'Duanız olmasa ne değeriniz var?' },
    ],
  },
  {
    slug: 'rizik',
    titleTr: 'Rızık & Bereket',
    titleEn: 'Provision',
    descriptionTr: 'Helal kazanç, paylaşma ve rızkın tek kaynağının Allah oluşu.',
    searchKeywordTr: 'rızık',
    searchKeywordEn: 'provision',
    featuredVerses: [
      { surahNumber: 65, ayahNumber: 3, noteTr: 'Ummadığı yerden rızıklandırma' },
      { surahNumber: 11, ayahNumber: 6, noteTr: 'Her canlının rızkı Allah’a aittir' },
      { surahNumber: 51, ayahNumber: 58, noteTr: 'Rızık veren yalnız Allah’tır' },
      { surahNumber: 2, ayahNumber: 261, noteTr: 'İnfakın kat kat bereketi' },
    ],
  },
  {
    slug: 'tevekkul',
    titleTr: 'Tevekkül',
    titleEn: 'Trust in Allah',
    descriptionTr: 'Elinden geleni yapıp sonucu güven ve huzurla Allah’a bırakmak.',
    searchKeywordTr: 'tevekkül',
    searchKeywordEn: 'rely upon',
    featuredVerses: [
      { surahNumber: 3, ayahNumber: 159, noteTr: 'Karar verince Allah’a tevekkül et' },
      { surahNumber: 65, ayahNumber: 3, noteTr: 'Güvenip dayanana Allah yeter' },
      { surahNumber: 3, ayahNumber: 173, noteTr: 'Allah bize yeter, O ne güzel vekildir' },
      { surahNumber: 9, ayahNumber: 51, noteTr: 'O bizim mevlâmızdır' },
    ],
  },
  {
    slug: 'merhamet',
    titleTr: 'Merhamet & Bağışlama',
    titleEn: 'Mercy & Forgiveness',
    descriptionTr: 'Ümitsizliği silen ilâhî rahmet ve kullar arası şefkat.',
    searchKeywordTr: 'merhamet',
    searchKeywordEn: 'mercy',
    featuredVerses: [
      { surahNumber: 39, ayahNumber: 53, noteTr: 'Allah’ın rahmetinden ümit kesmeyin' },
      { surahNumber: 7, ayahNumber: 156, noteTr: 'Rahmetim her şeyi kuşatmıştır' },
      { surahNumber: 21, ayahNumber: 107, noteTr: 'Seni âlemlere rahmet olarak gönderdik' },
      { surahNumber: 6, ayahNumber: 54, noteTr: 'Rabbiniz merhameti kendisine yazdı' },
    ],
  },
  {
    slug: 'anne-baba',
    titleTr: 'Anne & Baba',
    titleEn: 'Parents',
    descriptionTr: 'Ebeveyne iyilik, yumuşak söz ve hayır dua emri.',
    searchKeywordTr: 'ana baba',
    searchKeywordEn: 'parents',
    featuredVerses: [
      { surahNumber: 17, ayahNumber: 23, noteTr: 'Onlara “öf” bile deme' },
      { surahNumber: 17, ayahNumber: 24, noteTr: 'Şefkat ve merhamet duası' },
      { surahNumber: 31, ayahNumber: 14, noteTr: 'Bana ve anne-babana şükret' },
      { surahNumber: 46, ayahNumber: 15, noteTr: 'İyilik ve minnet bilinci' },
    ],
  },
  {
    slug: 'tovbe',
    titleTr: 'Tövbe & Arınma',
    titleEn: 'Repentance',
    descriptionTr: 'Hatadan dönmek, yeni bir sayfa açmak ve ilâhî affa sığınmak.',
    searchKeywordTr: 'tevbe',
    searchKeywordEn: 'repent',
    featuredVerses: [
      { surahNumber: 66, ayahNumber: 8, noteTr: 'Samimi bir tövbeyle yönelmek' },
      { surahNumber: 2, ayahNumber: 222, noteTr: 'Allah çok tövbe edenleri sever' },
      { surahNumber: 7, ayahNumber: 23, noteTr: 'Hz. Âdem’in tövbe duası' },
      { surahNumber: 4, ayahNumber: 110, noteTr: 'Bağışlanma dileyen Allah’ı affedici bulur' },
    ],
  },
  {
    slug: 'adalet',
    titleTr: 'Adalet & Doğruluk',
    titleEn: 'Justice & Truth',
    descriptionTr: 'Kendi aleyhine bile olsa hakkı ve ölçüyü gözetmek.',
    searchKeywordTr: 'adalet',
    searchKeywordEn: 'justice',
    featuredVerses: [
      { surahNumber: 16, ayahNumber: 90, noteTr: 'Adalet, iyilik ve yakınlara yardım' },
      { surahNumber: 4, ayahNumber: 135, noteTr: 'Kendiniz aleyhine de olsa adaletli olun' },
      { surahNumber: 5, ayahNumber: 8, noteTr: 'Öfkeniz sizi adaletsizliğe sevk etmesin' },
      { surahNumber: 4, ayahNumber: 58, noteTr: 'Emanetleri ehline vermek' },
    ],
  },
  {
    slug: 'namaz',
    titleTr: 'Namaz & Zikir',
    titleEn: 'Prayer & Remembrance',
    descriptionTr: 'Kalbin huzur bulduğu kulluk ve zikir daveti.',
    searchKeywordTr: 'namaz',
    searchKeywordEn: 'establish prayer',
    featuredVerses: [
      { surahNumber: 13, ayahNumber: 28, noteTr: 'Kalpler ancak Allah’ı anmakla huzur bulur' },
      { surahNumber: 29, ayahNumber: 45, noteTr: 'Namaz kötülüklerden alıkoyar' },
      { surahNumber: 20, ayahNumber: 14, noteTr: 'Beni anmak için namaz kıl' },
      { surahNumber: 23, ayahNumber: 2, noteTr: 'Namazlarında huşu içinde olanlar' },
    ],
  },
  {
    slug: 'ilim',
    titleTr: 'İlim & Hikmet',
    titleEn: 'Knowledge & Wisdom',
    descriptionTr: 'Okumak, düşünmek ve gerçeğin izinde yürümek.',
    searchKeywordTr: 'ilim',
    searchKeywordEn: 'knowledge',
    featuredVerses: [
      { surahNumber: 96, ayahNumber: 1, noteTr: 'Yaratan Rabbinin adıyla oku' },
      { surahNumber: 20, ayahNumber: 114, noteTr: 'Rabbim, ilmimi artır' },
      { surahNumber: 39, ayahNumber: 9, noteTr: 'Hiç bilenlerle bilmeyenler bir olur mu?' },
      { surahNumber: 58, ayahNumber: 11, noteTr: 'İlim sahiplerinin dereceleri' },
    ],
  },
  {
    slug: 'kardeslik',
    titleTr: 'Barış & Kardeşlik',
    titleEn: 'Peace & Brotherhood',
    descriptionTr: 'Güzellikle karşılık vermek, birlik olmak ve iyilikte yarışmak.',
    searchKeywordTr: 'kardeş',
    searchKeywordEn: 'brothers',
    featuredVerses: [
      { surahNumber: 49, ayahNumber: 10, noteTr: 'Müminler ancak kardeştir' },
      { surahNumber: 49, ayahNumber: 13, noteTr: 'Tanışıp kaynaşma hikmeti' },
      { surahNumber: 41, ayahNumber: 34, noteTr: 'Kötülüğü en güzel şekilde savmak' },
      { surahNumber: 5, ayahNumber: 2, noteTr: 'İyilik ve takvada yardımlaşmak' },
    ],
  },
];
