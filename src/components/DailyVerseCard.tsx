import { useState } from 'react';
import { BookOpen, Check, Download, Link2, Play } from 'lucide-react';
import { downloadVerseCardPng, getDailyVerse } from '../data/dailyVerses';
import type { LanguageCode } from '../types/site';

interface DailyVerseCardProps {
  siteName: string;
  language: LanguageCode;
  onOpenAyah: (surahNumber: number, ayahNumber: number, autoPlay?: boolean) => void;
}

export function DailyVerseCard({
  siteName,
  language,
  onOpenAyah,
}: DailyVerseCardProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const verse = getDailyVerse();
  const translationText = language === 'en' ? verse.textEn : verse.textTr;

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?sure=${verse.surahNumber}&ayet=${verse.ayahNumber}`
      : `/?sure=${verse.surahNumber}&ayet=${verse.ayahNumber}`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <section
      aria-label="Günün Ayeti"
      className="mt-14 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/50 px-6 py-8 sm:px-10 sm:py-10 text-center"
    >
      <p className="text-xs font-medium tracking-wide text-[var(--gold)]">
        {language === 'en' ? 'Verse of the Day' : 'Günün Ayeti'} ·{' '}
        {verse.surahNameTr} {verse.surahNumber}:{verse.ayahNumber}
      </p>

      <p className="font-arabic mt-5 text-3xl sm:text-4xl leading-[2.05] text-[var(--ink)]">
        {verse.arabic}
      </p>

      <p className="font-display mx-auto mt-4 max-w-2xl text-xl sm:text-2xl leading-relaxed text-[var(--ink-muted)] italic">
        “{translationText}”
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => onOpenAyah(verse.surahNumber, verse.ayahNumber, true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>{language === 'en' ? 'Listen' : 'Ayeti Dinle'}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenAyah(verse.surahNumber, verse.ayahNumber, false)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>{language === 'en' ? 'Read Context' : 'Surede Aç'}</span>
        </button>

        <button
          type="button"
          onClick={handleCopyShareLink}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer whitespace-nowrap"
        >
          {copiedLink ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span className="text-[var(--accent)]">
                {language === 'en' ? 'Link Copied' : 'Link Kopyalandı'}
              </span>
            </>
          ) : (
            <>
              <Link2 className="h-3.5 w-3.5" />
              <span>{language === 'en' ? 'Copy Link' : 'Bağlantıyı Kopyala'}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => downloadVerseCardPng(verse, siteName, translationText)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5" />
          <span>{language === 'en' ? 'Download Card' : 'Kartı İndir (PNG)'}</span>
        </button>
      </div>
    </section>
  );
}
