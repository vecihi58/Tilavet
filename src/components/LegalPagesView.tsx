import { useState } from 'react';
import { ArrowLeft, Check, Copy, Mail, Send } from 'lucide-react';
import type { LanguageCode } from '../types/site';

export type LegalPageType = 'about' | 'privacy' | 'terms' | 'contact';

interface LegalLabels {
  home: string;
  about: string;
  privacy: string;
  terms: string;
  contact: string;
  updated: string;
  aboutHeading: string;
  privacyHeading: string;
  termsHeading: string;
  contactHeading: string;
  formName: string;
  formSubject: string;
  formMessage: string;
  formSend: string;
  formCopy: string;
  formCopied: string;
  formSentHint: string;
  formError: string;
  emailHiddenNote: string;
  showEmailBtn: string;
}

export const LEGAL_LABELS: Record<LanguageCode, LegalLabels> = {
  tr: {
    home: 'Ana Sayfa',
    about: 'Hakkımızda',
    privacy: 'Gizlilik ve Çerez',
    terms: 'Kullanım Koşulları',
    contact: 'İletişim',
    updated: 'Son güncelleme: 2026',
    aboutHeading: 'Hakkımızda',
    privacyHeading: 'Gizlilik Politikası ve Çerez Bildirimi',
    termsHeading: 'Kullanım Koşulları',
    contactHeading: 'İletişim',
    formName: 'Adınız',
    formSubject: 'Konu',
    formMessage: 'Mesajınız',
    formSend: 'E-posta Uygulamasında Aç',
    formCopy: 'Mesajı Kopyala',
    formCopied: 'Kopyalandı',
    formSentHint: 'Mesajınız e-posta taslağı olarak hazırlandı.',
    formError: 'Lütfen konu ve mesaj alanlarını doldurun.',
    emailHiddenNote:
      'Spam botlarına karşı e-posta adresimiz doğrudan metin olarak listelenmez.',
    showEmailBtn: 'E-posta adresini göster',
  },
  en: {
    home: 'Home',
    about: 'About Us',
    privacy: 'Privacy & Cookies',
    terms: 'Terms of Use',
    contact: 'Contact',
    updated: 'Last updated: 2026',
    aboutHeading: 'About Us',
    privacyHeading: 'Privacy Policy & Cookie Notice',
    termsHeading: 'Terms of Use',
    contactHeading: 'Contact',
    formName: 'Your Name',
    formSubject: 'Subject',
    formMessage: 'Message',
    formSend: 'Open in Email App',
    formCopy: 'Copy Message',
    formCopied: 'Copied',
    formSentHint: 'Your message has been prepared as an email draft.',
    formError: 'Please fill in both subject and message.',
    emailHiddenNote:
      'To prevent automated spam, our email address is hidden from crawlers.',
    showEmailBtn: 'Reveal email address',
  },
  ar: {
    home: 'الرئيسية',
    about: 'من نحن',
    privacy: 'الخصوصية وملفات الارتباط',
    terms: 'شروط الاستخدام',
    contact: 'اتصل بنا',
    updated: 'آخر تحديث: 2026',
    aboutHeading: 'من نحن',
    privacyHeading: 'سياسة الخصوصية وملفات تعريف الارتباط',
    termsHeading: 'شروط الاستخدام',
    contactHeading: 'اتصل بنا',
    formName: 'الاسم',
    formSubject: 'الموضوع',
    formMessage: 'الرسالة',
    formSend: 'فتح في تطبيق البريد',
    formCopy: 'نسخ الرسالة',
    formCopied: 'تم النسخ',
    formSentHint: 'تم تجهيز رسالتك كمسودة بريد إلكتروني.',
    formError: 'يرجى إدخال الموضوع والرسالة.',
    emailHiddenNote: 'لحمايته من الرسائل المزعجة لا نعرض البريد الإلكتروني نصًا مباشرًا.',
    showEmailBtn: 'إظهار البريد الإلكتروني',
  },
  de: {
    home: 'Startseite',
    about: 'Über uns',
    privacy: 'Datenschutz & Cookies',
    terms: 'Nutzungsbedingungen',
    contact: 'Kontakt',
    updated: 'Stand: 2026',
    aboutHeading: 'Über uns',
    privacyHeading: 'Datenschutzerklärung & Cookie-Hinweis',
    termsHeading: 'Nutzungsbedingungen',
    contactHeading: 'Kontakt',
    formName: 'Ihr Name',
    formSubject: 'Betreff',
    formMessage: 'Nachricht',
    formSend: 'Im E-Mail-Programm öffnen',
    formCopy: 'Nachricht kopieren',
    formCopied: 'Kopiert',
    formSentHint: 'Ihre Nachricht wurde als E-Mail-Entwurf vorbereitet.',
    formError: 'Bitte Betreff und Nachricht ausfüllen.',
    emailHiddenNote: 'Zum Schutz vor Spam wird unsere Adresse nicht im Klartext angezeigt.',
    showEmailBtn: 'E-Mail-Adresse anzeigen',
  },
  fr: {
    home: 'Accueil',
    about: 'À propos',
    privacy: 'Confidentialité & Cookies',
    terms: "Conditions d'utilisation",
    contact: 'Contact',
    updated: 'Dernière mise à jour : 2026',
    aboutHeading: 'À propos',
    privacyHeading: 'Politique de confidentialité et cookies',
    termsHeading: "Conditions d'utilisation",
    contactHeading: 'Contact',
    formName: 'Votre nom',
    formSubject: 'Sujet',
    formMessage: 'Message',
    formSend: "Ouvrir dans l'application mail",
    formCopy: 'Copier le message',
    formCopied: 'Copié',
    formSentHint: 'Votre message est prêt dans votre client de messagerie.',
    formError: 'Veuillez remplir le sujet et le message.',
    emailHiddenNote: "Pour éviter le spam, l'adresse e-mail n'est pas affichée en clair.",
    showEmailBtn: "Afficher l'adresse e-mail",
  },
  es: {
    home: 'Inicio',
    about: 'Sobre nosotros',
    privacy: 'Privacidad y Cookies',
    terms: 'Términos de uso',
    contact: 'Contacto',
    updated: 'Última actualización: 2026',
    aboutHeading: 'Sobre nosotros',
    privacyHeading: 'Política de privacidad y cookies',
    termsHeading: 'Términos de uso',
    contactHeading: 'Contacto',
    formName: 'Tu nombre',
    formSubject: 'Asunto',
    formMessage: 'Mensaje',
    formSend: 'Abrir en el correo',
    formCopy: 'Copiar mensaje',
    formCopied: 'Copiado',
    formSentHint: 'Tu mensaje se ha preparado como borrador.',
    formError: 'Por favor completa el asunto y el mensaje.',
    emailHiddenNote: 'Para evitar spam, el correo no se muestra en texto plano.',
    showEmailBtn: 'Mostrar correo electrónico',
  },
  ru: {
    home: 'Главная',
    about: 'О нас',
    privacy: 'Конфиденциальность',
    terms: 'Условия использования',
    contact: 'Контакты',
    updated: 'Обновлено: 2026',
    aboutHeading: 'О нас',
    privacyHeading: 'Политика конфиденциальности и cookie',
    termsHeading: 'Условия использования',
    contactHeading: 'Контакты',
    formName: 'Ваше имя',
    formSubject: 'Тема',
    formMessage: 'Сообщение',
    formSend: 'Открыть в почте',
    formCopy: 'Копировать сообщение',
    formCopied: 'Скопировано',
    formSentHint: 'Сообщение подготовлено как черновик письма.',
    formError: 'Пожалуйста, заполните тему и сообщение.',
    emailHiddenNote: 'Для защиты от спама адрес почты скрыт от ботов.',
    showEmailBtn: 'Показать e-mail',
  },
  id: {
    home: 'Beranda',
    about: 'Tentang Kami',
    privacy: 'Privasi & Cookie',
    terms: 'Ketentuan Penggunaan',
    contact: 'Kontak',
    updated: 'Pembaruan terakhir: 2026',
    aboutHeading: 'Tentang Kami',
    privacyHeading: 'Kebijakan Privasi & Cookie',
    termsHeading: 'Ketentuan Penggunaan',
    contactHeading: 'Kontak',
    formName: 'Nama Anda',
    formSubject: 'Subjek',
    formMessage: 'Pesan',
    formSend: 'Buka di Aplikasi Email',
    formCopy: 'Salin Pesan',
    formCopied: 'Disalin',
    formSentHint: 'Pesan Anda telah disiapkan sebagai draf email.',
    formError: 'Silakan isi subjek dan pesan.',
    emailHiddenNote: 'Untuk mencegah spam, alamat email tidak ditampilkan langsung.',
    showEmailBtn: 'Tampilkan alamat email',
  },
  ur: {
    home: 'ہوم',
    about: 'ہمارے بارے میں',
    privacy: 'رازداری اور کوکیز',
    terms: 'استعمال کی شرائط',
    contact: 'رابطہ کریں',
    updated: 'آخری اپ ڈیٹ: 2026',
    aboutHeading: 'ہمارے بارے میں',
    privacyHeading: 'رازداری کی پالیسی اور کوکیز کا نوٹس',
    termsHeading: 'استعمال کی شرائط',
    contactHeading: 'رابطہ کریں',
    formName: 'آپ کا نام',
    formSubject: 'موضوع',
    formMessage: 'پیغام',
    formSend: 'ای میل ایپ میں کھولیں',
    formCopy: 'پیغام کاپی کریں',
    formCopied: 'کاپی ہو گیا',
    formSentHint: 'آپ کا پیغام ای میل ڈرافٹ کے طور پر تیار ہے ۔',
    formError: 'براہ کرم موضوع اور پیغام درج کریں۔',
    emailHiddenNote: 'سپیم سے بچاؤ کے لیے ای میل براہ راست متن میں نہیں دکھائی جاتی۔',
    showEmailBtn: 'ای میل ظاہر کریں',
  },
  bs: {
    home: 'Početna',
    about: 'O nama',
    privacy: 'Privatnost i kolačići',
    terms: 'Uslovi korištenja',
    contact: 'Kontakt',
    updated: 'Posljednje ažuriranje: 2026',
    aboutHeading: 'O nama',
    privacyHeading: 'Politika privatnosti i kolačići',
    termsHeading: 'Uslovi korištenja',
    contactHeading: 'Kontakt',
    formName: 'Vaše ime',
    formSubject: 'Naslov',
    formMessage: 'Poruka',
    formSend: 'Otvori u e-mail programu',
    formCopy: 'Kopiraj poruku',
    formCopied: 'Kopirano',
    formSentHint: 'Vaša poruka je pripremljena kao nacrt e-maila.',
    formError: 'Molimo unesite naslov i poruku.',
    emailHiddenNote: 'Radi zaštite od spama adresa nije prikazana u otvorenom tekstu.',
    showEmailBtn: 'Prikaži e-mail adresu',
  },
};

// Assembled only upon explicit user action to deter automated email harvesters
function getContactAddress(): string {
  const parts = ['ibrahimtornuk', 'gmail.com'];
  return `${parts[0]}@${parts[1]}`;
}

interface LegalPagesViewProps {
  page: LegalPageType;
  siteName: string;
  language: LanguageCode;
  adsensePublisherId: string;
  onBack: () => void;
  onNavigateLegal: (page: LegalPageType) => void;
}

export function LegalPagesView({
  page,
  siteName,
  language,
  adsensePublisherId,
  onBack,
  onNavigateLegal,
}: LegalPagesViewProps) {
  const labels = LEGAL_LABELS[language] ?? LEGAL_LABELS.tr;
  const isTurkish = language === 'tr';

  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null);

  const pubId = adsensePublisherId || 'ca-pub-1640961097536600';

  const handleOpenMailDraft = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormNotice(null);
    if (!subject.trim() || !message.trim()) {
      setFormError(labels.formError);
      return;
    }
    const target = getContactAddress();
    const bodyLines = [
      name.trim() ? `${name.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter((line, idx) => line !== '' || idx === 1)
      .join('\n');
    const mailtoUrl = `mailto:${target}?subject=${encodeURIComponent(
      `[${siteName}] ${subject.trim()}`
    )}&body=${encodeURIComponent(bodyLines)}`;

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.click();
    setFormNotice(labels.formSentHint);
  };

  const handleCopyMessage = async () => {
    const target = getContactAddress();
    const payload = `To: ${target}\nSubject: [${siteName}] ${subject.trim()}\n${
      name.trim() ? `From: ${name.trim()}\n` : ''
    }\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{labels.home}</span>
        </button>

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg bg-[var(--surface)] p-0.5 text-xs max-w-full">
          {(
            [
              { id: 'about', label: labels.about },
              { id: 'privacy', label: labels.privacy },
              { id: 'terms', label: labels.terms },
              { id: 'contact', label: labels.contact },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateLegal(item.id)}
              className={`rounded-md px-3 py-1 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                page === item.id
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {page === 'privacy' && (
        <article className="mt-10 space-y-6 text-sm leading-relaxed text-[var(--ink-muted)]">
          <header className="border-b border-[var(--border-hairline)] pb-5">
            <h1 className="font-display text-4xl font-medium text-[var(--ink)]">
              {labels.privacyHeading}
            </h1>
            <p className="mt-1 text-xs text-[var(--ink-subtle)]">
              {labels.updated}
            </p>
          </header>

          {isTurkish ? (
            <>
              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  1. Genel Bilgi
                </h2>
                <p>
                  <strong>{siteName}</strong> olarak ziyaretçilerimizin
                  gizliliğine saygı duyuyoruz. Kur’an-ı Kerim okuma, sesli tilavet
                  dinleme ve peygamberler tarihi içeriklerimizi kullanırken
                  kişisel e-posta, telefon numarası veya adres bilgisi talep
                  edilmez.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  2. Google AdSense ve Çerezler
                </h2>
                <p>
                  Bu sitede reklam yayını için <strong>Google AdSense</strong> (
                  {pubId}) kullanılmaktadır. Google dâhil üçüncü taraf satıcılar,
                  kullanıcının bu siteye veya diğer web sitelerine yaptığı önceki
                  ziyaretlere dayalı olarak reklam sunmak için çerezlerden
                  yararlanır.
                </p>
                <p>
                  Google’ın reklam çerezlerini kullanımı, sizin bu siteye ve
                  internetteki diğer sitelere yaptığınız ziyaretlere göre size ve
                  kullanıcılara reklam sunulmasına olanak tanır. Kişiselleştirilmiş
                  reklamları istediğiniz zaman devre dışı bırakabilirsiniz:{' '}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] underline"
                  >
                    adssettings.google.com
                  </a>
                  .
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  3. Yerel Depolama ve İstatistikler
                </h2>
                <p>
                  Kaldığınız ayet, yer imleri, hatim takip çizelgesi, yazı boyutu,
                  tema ve dil tercihleriniz yalnızca kendi tarayıcınızda (
                  <code>localStorage</code>) saklanır. Site genelindeki günlük
                  ziyaret ve sesli dinleme sayıları ise kimlik bilgisi içermeyen
                  anonim toplam sayaçlar olarak tutulur.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  4. Ziyaretçi Yorumları
                </h2>
                <p>
                  Sitede yorum bıraktığınızda yalnızca yazdığınız isim ve yorum
                  metni kaydedilir. Yorumlar, site yönetiminin onayından sonra
                  herkese açık olarak yayınlanır ve uygunsuz içerikler yayından
                  kaldırılabilir.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  5. İletişim
                </h2>
                <p>
                  Gizlilik politikamızla ilgili her türlü soru veya kaldırma
                  talebi için İletişim sayfamızdan bize ulaşabilirsiniz.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  1. Overview
                </h2>
                <p>
                  <strong>{siteName}</strong> respects your privacy. You do not
                  need to provide an email address, phone number, or physical
                  address to read the Quran, listen to audio recitations, or
                  explore prophet biographies.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  2. Google AdSense &amp; Cookies
                </h2>
                <p>
                  This website uses <strong>Google AdSense</strong> ({pubId}) to
                  serve advertisements. Third-party vendors, including Google, use
                  cookies to serve ads based on a user’s prior visits to this
                  website or other websites.
                </p>
                <p>
                  You may opt out of personalized advertising at any time by
                  visiting{' '}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--accent)] underline"
                  >
                    adssettings.google.com
                  </a>
                  .
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  3. Local Storage &amp; Anonymous Metrics
                </h2>
                <p>
                  Your bookmarks, last-read verse, 30-Juz Hatim tracker, font
                  size, theme, and language preferences are stored strictly inside
                  your browser (<code>localStorage</code>). Site traffic counters
                  track anonymous aggregate numbers without storing personal
                  identifiers.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  4. Visitor Comments
                </h2>
                <p>
                  When you leave a comment, only the display name and message you
                  submit are saved. Comments are moderated before becoming visible
                  publicly.
                </p>
              </section>
            </>
          )}
        </article>
      )}

      {page === 'terms' && (
        <article className="mt-10 space-y-6 text-sm leading-relaxed text-[var(--ink-muted)]">
          <header className="border-b border-[var(--border-hairline)] pb-5">
            <h1 className="font-display text-4xl font-medium text-[var(--ink)]">
              {labels.termsHeading}
            </h1>
            <p className="mt-1 text-xs text-[var(--ink-subtle)]">
              {labels.updated}
            </p>
          </header>

          {isTurkish ? (
            <>
              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  1. Hizmetin Amacı
                </h2>
                <p>
                  <strong>{siteName}</strong>, Kur’an-ı Kerim okuma, çok dilli
                  meal karşılaştırma, sesli tilavet dinleme ve peygamber
                  kıssalarını sade bir arayüzle sunan bilgilendirici bir
                  platformdur. Siteyi kullanmanız bu koşulları kabul ettiğiniz
                  anlamına gelir.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  2. İçerik ve Kaynak Sorumluluğu
                </h2>
                <p>
                  Kur’an-ı Kerim metni, mealler ve sesli kıraat kayıtları açık
                  kaynaklı <strong>Al Quran Cloud</strong> hizmeti üzerinden
                  sağlanmaktadır. Olası aktarım veya yazım farklılıkları halinde
                  Diyanet İşleri Başkanlığı’nın resmî mushaf ve meallerinin esas
                  alınması tavsiye edilir.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  3. Kullanım ve Topluluk Kuralları
                </h2>
                <p>
                  Ziyaretçi yorumları bölümünde saygılı bir dil kullanılması
                  zorunludur. Hakaret, nefret söylemi, spam, reklam veya kişisel
                  bilgi içeren yorumlar yayınlanmaz ve silinebilir.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  4. Telif ve Paylaşım
                </h2>
                <p>
                  Ayet kartları ve sayfa bağlantıları kişisel kullanım, eğitim ve
                  sosyal paylaşım amacıyla kaynak gösterilerek özgürce
                  paylaşılabilir. Sitenin kaynak kodu ve özgün arayüz tasarımının
                  izinsiz kopyalanması yasaktır.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  5. Değişiklikler
                </h2>
                <p>
                  Site yönetimi bu kullanım koşullarını gerektiğinde güncelleyebilir.
                  Güncel sürüm her zaman bu sayfada yayınlanır.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  1. Purpose of Service
                </h2>
                <p>
                  <strong>{siteName}</strong> is an informational platform built
                  for reading the Holy Quran, exploring multi-language
                  translations, listening to recitations, and reading prophet
                  stories in a calm environment.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  2. Sources &amp; Accuracy
                </h2>
                <p>
                  Quranic text, translations, and verse-by-verse audio recitations
                  are provided via the open <strong>Al Quran Cloud</strong> API.
                  For authoritative scholarly reference, always consult officially
                  verified mushaf editions.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  3. Community Guidelines
                </h2>
                <p>
                  Comments must remain respectful. Spam, hate speech, promotional
                  links, or personal data will not be approved and may be removed.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
                  4. Sharing
                </h2>
                <p>
                  Shareable verse PNG cards and direct links may be shared freely
                  for personal, educational, and community purposes with
                  attribution.
                </p>
              </section>
            </>
          )}
        </article>
      )}

      {page === 'about' && (
        <article className="mt-10 space-y-6 text-sm leading-relaxed text-[var(--ink-muted)]">
          <header className="border-b border-[var(--border-hairline)] pb-5">
            <h1 className="font-display text-4xl font-medium text-[var(--ink)]">
              {labels.aboutHeading}
            </h1>
          </header>

          {isTurkish ? (
            <>
              <p>
                <strong>{siteName}</strong>, Kur’an-ı Kerim’i sade, hızlı ve
                dikkat dağıtmayan bir ortamda okumak ve dinlemek isteyen herkes
                için hazırlanmış bağımsız bir web platformudur.
              </p>

              <p>
                Sitede 114 sure ve 30 cüz için Osmanî hat metni, 10 farklı dilde
                güvenilir mealler (Diyanet İşleri, Diyanet Vakfı, Elmalılı Hamdi
                Yazır, Süleyman Ateş ve uluslararası mealler), Latin okunuş, yedi
                seçkin kârinin ayet bazlı sesli kıraati, 30 cüzlük hatim takip
                çizelgesi, paylaşılabilir ayet kartları ve Kur’an’da adı geçen 25
                peygamberin sesli anlatımlı hayat hikâyeleri yer almaktadır.
              </p>

              <p>
                Mushaf metni ve sesli kıraat akışları açık kaynaklı{' '}
                <strong>Al Quran Cloud</strong> hizmeti aracılığıyla
                sunulmaktadır. İçeriklerimizde herhangi bir hata veya yazım
                yanlışı fark ederseniz İletişim sayfasından bize bildirebilirsiniz.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>{siteName}</strong> is an independent web platform built
                for reading and listening to the Holy Quran in a calm, fast, and
                distraction-free environment.
              </p>
              <p>
                It includes all 114 surahs and 30 juz with Uthmani script,
                translations across 10 languages, transliteration, seven renowned
                reciters with verse-by-verse playback, a 30-Juz Hatim tracker,
                downloadable verse share cards, and narrated biographies of 25
                Quranic prophets.
              </p>
              <p>
                Text and audio recitation streams are powered by{' '}
                <strong>Al Quran Cloud</strong>. If you spot any inaccuracy,
                please reach out via the Contact page.
              </p>
            </>
          )}
        </article>
      )}

      {page === 'contact' && (
        <article className="mt-10 space-y-6 text-sm leading-relaxed text-[var(--ink-muted)]">
          <header className="border-b border-[var(--border-hairline)] pb-5">
            <h1 className="font-display text-4xl font-medium text-[var(--ink)]">
              {labels.contactHeading}
            </h1>
          </header>

          <p>
            {isTurkish
              ? 'Öneri, görüş, içerik bildirimi veya iş birliği talepleriniz için aşağıdaki formdan bize mesaj gönderebilirsiniz.'
              : 'Send us suggestions, feedback, content corrections, or collaboration inquiries using the form below.'}
          </p>

          <form
            onSubmit={handleOpenMailDraft}
            className="space-y-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/45 p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-medium text-[var(--ink-muted)]">
                  {labels.formName}
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-medium text-[var(--ink-muted)]">
                  {labels.formSubject} *
                </span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  maxLength={120}
                  required
                  className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                {labels.formMessage} *
              </span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                maxLength={2000}
                required
                className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{labels.formSend}</span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopyMessage()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedMsg ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span className="text-[var(--accent)]">
                      {labels.formCopied}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{labels.formCopy}</span>
                  </>
                )}
              </button>
            </div>

            {formError && (
              <p className="text-xs text-red-700 dark:text-red-400">
                {formError}
              </p>
            )}
            {formNotice && (
              <p className="text-xs font-medium text-[var(--accent)]">
                {formNotice}
              </p>
            )}
          </form>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border-hairline)] px-4 py-3 text-xs">
            <div className="flex items-center gap-2 text-[var(--ink-subtle)]">
              <Mail className="h-4 w-4 text-[var(--accent)] shrink-0" />
              <span>
                {revealedEmail ? (
                  <span className="font-medium text-[var(--ink)] select-all">
                    {revealedEmail}
                  </span>
                ) : (
                  labels.emailHiddenNote
                )}
              </span>
            </div>
            {!revealedEmail && (
              <button
                type="button"
                onClick={() => setRevealedEmail(getContactAddress())}
                className="font-medium text-[var(--accent)] hover:underline cursor-pointer whitespace-nowrap"
              >
                {labels.showEmailBtn}
              </button>
            )}
          </div>
        </article>
      )}
    </div>
  );
}
