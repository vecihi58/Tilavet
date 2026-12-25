import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Link2,
  Minus,
  Moon,
  Pause,
  Play,
  Plus,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { downloadVerseCardPng } from '../data/dailyVerses';
import type { UiStrings } from '../data/i18n';
import { RECITERS, SURAHS, TRANSLATIONS, getSurahMeta } from '../data/surahs';
import {
  BISMILLAH_ARABIC,
  BISMILLAH_TRANSLATION,
} from '../services/quranApi';
import type {
  BookmarkItem,
  CombinedAyah,
  ReaderSettings,
  ReadingProgress,
  ReciterEditionId,
  SurahContent,
  TranslationEditionId,
} from '../types/quran';
import type { LanguageCode, SiteSettings } from '../types/site';
import { AdSenseSlot } from './AdSenseSlot';
import { AyahRosette } from './AyahRosette';
import { CommentsSection } from './CommentsSection';

interface ReaderViewProps {
  surahNumber: number;
  content: SurahContent | null;
  isLoading: boolean;
  error: string | null;
  targetAyah: number | null;
  activeAudioSurah: number | null;
  activeAudioAyah: number | null;
  isAudioPlaying: boolean;
  settings: ReaderSettings;
  siteSettings: SiteSettings;
  language: LanguageCode;
  strings: UiStrings;
  bookmarks: BookmarkItem[];
  progress: ReadingProgress | null;
  onUpdateSettings: (patch: Partial<ReaderSettings>) => void;
  onBackToDirectory: () => void;
  onSelectSurah: (surahNumber: number, ayahNumber?: number) => void;
  onPlayAyah: (ayahNumber: number) => void;
  onPlaySurah: () => void;
  onToggleBookmark: (ayah: CombinedAyah) => void;
  onSetProgress: (ayahNumber: number) => void;
  onRetry: () => void;
}

export function ReaderView({
  surahNumber,
  content,
  isLoading,
  error,
  targetAyah,
  activeAudioSurah,
  activeAudioAyah,
  isAudioPlaying,
  settings,
  siteSettings,
  language,
  strings,
  bookmarks,
  progress,
  onUpdateSettings,
  onBackToDirectory,
  onSelectSurah,
  onPlayAyah,
  onPlaySurah,
  onToggleBookmark,
  onSetProgress,
  onRetry,
}: ReaderViewProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [copiedAyah, setCopiedAyah] = useState<number | null>(null);
  const [copiedLinkAyah, setCopiedLinkAyah] = useState<number | null>(null);
  const [selectedMushafAyah, setSelectedMushafAyah] = useState<number | null>(null);

  const meta = getSurahMeta(surahNumber);
  const isThisSurahPlaying = activeAudioSurah === surahNumber && isAudioPlaying;
  const activeAyahInThisSurah =
    activeAudioSurah === surahNumber ? activeAudioAyah : null;

  useEffect(() => {
    if (!content || !targetAyah) return;
    const el = document.getElementById(`ayah-${surahNumber}-${targetAyah}`);
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }, [content, surahNumber, targetAyah]);

  useEffect(() => {
    if (!content || !activeAyahInThisSurah) return;
    const el = document.getElementById(
      `ayah-${surahNumber}-${activeAyahInThisSurah}`
    );
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [content, surahNumber, activeAyahInThisSurah]);

  const handleCopy = async (ayah: CombinedAyah) => {
    const text = `${ayah.arabic}\n\n${ayah.translation}\n— ${meta.nameTr}, ${ayah.numberInSurah}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAyah(ayah.numberInSurah);
      window.setTimeout(() => setCopiedAyah(null), 1800);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleCopyAyahLink = async (ayahNumber: number) => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/?sure=${surahNumber}&ayet=${ayahNumber}`
        : `/?sure=${surahNumber}&ayet=${ayahNumber}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLinkAyah(ayahNumber);
      window.setTimeout(() => setCopiedLinkAyah(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownloadAyahCard = (ayah: CombinedAyah) => {
    downloadVerseCardPng(
      {
        surahNumber,
        ayahNumber: ayah.numberInSurah,
        surahNameTr: meta.nameTr,
        arabic: ayah.arabic,
        textTr: ayah.translation,
        textEn: ayah.translation,
      },
      siteSettings.siteName,
      ayah.translation
    );
  };

  const isBookmarked = (ayahNumber: number) =>
    bookmarks.some(
      (b) => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber
    );

  const isLastRead = (ayahNumber: number) =>
    progress?.surahNumber === surahNumber && progress?.ayahNumber === ayahNumber;

  const selectedMushafObj =
    content?.ayahs.find(
      (a) => a.numberInSurah === (selectedMushafAyah ?? activeAyahInThisSurah ?? 1)
    ) ?? null;

  const showBismillah = surahNumber !== 1 && surahNumber !== 9;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-28 pt-6 sm:px-6 lg:px-8">
      {/* Compact Workspace Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToDirectory}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{strings.navSurahs}</span>
          </button>

          <select
            aria-label={strings.navSurahs}
            value={surahNumber}
            onChange={(e) => onSelectSurah(Number(e.target.value), 1)}
            className="rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
          >
            {SURAHS.map((s) => (
              <option key={s.number} value={s.number}>
                {s.number}. {s.nameTr}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-lg bg-[var(--surface)] p-0.5">
            <button
              type="button"
              onClick={() => onUpdateSettings({ layout: 'verse' })}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                settings.layout === 'verse'
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {strings.layoutVerse}
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ layout: 'mushaf' })}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                settings.layout === 'mushaf'
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {strings.layoutMushaf}
            </button>
          </div>

          <button
            type="button"
            onClick={() => onUpdateSettings({ darkMode: !settings.darkMode })}
            aria-label={settings.darkMode ? 'Light' : 'Dark'}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            {settings.darkMode ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              settingsOpen
                ? 'border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)]'
                : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{strings.settings}</span>
          </button>
        </div>
      </div>

      {settingsOpen && (
        <section
          aria-label={strings.settings}
          className="mt-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/75 p-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                {strings.reciterLabel}
              </span>
              <select
                value={settings.reciter}
                onChange={(e) =>
                  onUpdateSettings({
                    reciter: e.target.value as ReciterEditionId,
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
              >
                {RECITERS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.style})
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                {strings.translationLabel}
              </span>
              <select
                value={settings.translation}
                onChange={(e) =>
                  onUpdateSettings({
                    translation: e.target.value as TranslationEditionId,
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
              >
                {TRANSLATIONS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                {strings.fontSizeLabel}
              </span>
              <div className="mt-1.5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSettings({
                      arabicFontSize: Math.max(22, settings.arabicFontSize - 2),
                    })
                  }
                  aria-label="Decrease"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-xs tabular-nums text-[var(--ink)] w-10 text-center">
                  {settings.arabicFontSize}px
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSettings({
                      arabicFontSize: Math.min(48, settings.arabicFontSize + 2),
                    })
                  }
                  aria-label="Increase"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 text-xs text-[var(--ink)]">
              <span className="font-medium text-[var(--ink-muted)]">
                {strings.displayOptionsLabel}
              </span>
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={settings.showTransliteration}
                  onChange={(e) =>
                    onUpdateSettings({ showTransliteration: e.target.checked })
                  }
                  className="h-3.5 w-3.5 accent-[var(--accent)]"
                />
                <span>{strings.showTransliteration}</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={settings.showTranslation}
                  onChange={(e) =>
                    onUpdateSettings({ showTranslation: e.target.checked })
                  }
                  className="h-3.5 w-3.5 accent-[var(--accent)]"
                />
                <span>{strings.showTranslation}</span>
              </label>
              {settings.translation.startsWith('tr.') && (
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={settings.playTranslationAfterArabic}
                    onChange={(e) =>
                      onUpdateSettings({
                        playTranslationAfterArabic: e.target.checked,
                      })
                    }
                    className="h-3.5 w-3.5 accent-[var(--accent)]"
                  />
                  <span>{strings.playMealAfterArabic} (TR)</span>
                </label>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Surah Header */}
      <header className="mt-10 border-b border-[var(--border-hairline)] pb-8 text-center">
        <p className="text-xs font-medium text-[var(--gold)] tabular-nums">
          {meta.number} · {meta.ayahCount} {strings.ayahLabel} ·{' '}
          {strings.juzLabel} {meta.juzStart}
        </p>

        <div className="font-arabic mt-3 text-4xl sm:text-5xl text-[var(--ink)]">
          سُورَةُ {meta.nameAr}
        </div>

        <h1 className="font-display mt-2 text-3xl sm:text-4xl font-medium text-[var(--ink)]">
          {meta.nameTr}
        </h1>

        <p className="mt-1 text-sm text-[var(--ink-subtle)]">{meta.meaningTr}</p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onPlaySurah}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap"
          >
            {isThisSurahPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 fill-current" />
                <span>{strings.pause}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{strings.playSurah}</span>
              </>
            )}
          </button>

          <span className="text-xs text-[var(--ink-subtle)] hidden sm:inline">
            {RECITERS.find((r) => r.id === settings.reciter)?.name}
          </span>
        </div>

        {showBismillah && (
          <div className="mt-10 pt-6 border-t border-[var(--border-hairline)]/70">
            <p className="font-arabic text-3xl sm:text-4xl leading-[1.9] text-[var(--ink)]">
              {BISMILLAH_ARABIC}
            </p>
            {settings.showTranslation && language === 'tr' && (
              <p className="mt-2 text-xs text-[var(--ink-subtle)]">
                {BISMILLAH_TRANSLATION}
              </p>
            )}
          </div>
        )}
      </header>

      {isLoading && (
        <div className="py-16 space-y-10" aria-busy="true">
          {[1, 2, 3, 4].map((row) => (
            <div
              key={row}
              className="border-b border-[var(--border-hairline)] pb-8 animate-pulse"
            >
              <div className="ml-auto h-8 w-4/5 rounded bg-[var(--surface)]" />
              <div className="ml-auto mt-3 h-8 w-3/5 rounded bg-[var(--surface)]" />
              <div className="mt-6 h-4 w-full max-w-xl rounded bg-[var(--surface)]" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && error && (
        <div className="py-16 text-center">
          <p className="font-display text-2xl text-[var(--ink)]">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] cursor-pointer"
          >
            ↻
          </button>
        </div>
      )}

      {!isLoading && !error && content && settings.layout === 'verse' && (
        <div className="divide-y divide-[var(--border-hairline)]">
          {content.ayahs.map((ayah) => {
            const isActive = activeAyahInThisSurah === ayah.numberInSurah;
            const isPlayingThis = isActive && isAudioPlaying;
            const bookmarked = isBookmarked(ayah.numberInSurah);
            const lastRead = isLastRead(ayah.numberInSurah);

            return (
              <article
                key={ayah.numberInSurah}
                id={`ayah-${surahNumber}-${ayah.numberInSurah}`}
                className={`scroll-mt-28 py-8 transition-colors duration-200 ${
                  isActive
                    ? 'bg-[var(--accent)]/[0.045] -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-lg'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <AyahRosette
                      number={ayah.numberInSurah}
                      active={isActive}
                      size="md"
                    />
                    <span className="text-xs text-[var(--ink-subtle)] tabular-nums">
                      {strings.pageLabel} {ayah.page} · {strings.juzLabel}{' '}
                      {ayah.juz}
                      {ayah.sajda && (
                        <>
                          {' '}
                          ·{' '}
                          <span className="text-[var(--gold)] font-medium">
                            {strings.sajdaLabel}
                          </span>
                        </>
                      )}
                      {lastRead && (
                        <>
                          {' '}
                          ·{' '}
                          <span className="text-[var(--accent)] font-medium">
                            {strings.btnResume}
                          </span>
                        </>
                      )}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onPlayAyah(ayah.numberInSurah)}
                      aria-label={isPlayingThis ? strings.pause : strings.listen}
                      className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[var(--accent)] bg-[var(--surface)]'
                          : 'text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)]'
                      }`}
                    >
                      {isPlayingThis ? (
                        <Pause className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-current translate-x-[0.5px]" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(ayah)}
                      aria-label="Bookmark"
                      className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors cursor-pointer ${
                        bookmarked
                          ? 'text-[var(--gold)]'
                          : 'text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${
                          bookmarked ? 'fill-current' : ''
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopy(ayah)}
                      aria-label="Copy text"
                      title="Metni kopyala"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                    >
                      {copiedAyah === ayah.numberInSurah ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleCopyAyahLink(ayah.numberInSurah)}
                      aria-label="Copy direct link"
                      title="Bağlantıyı kopyala"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                    >
                      {copiedLinkAyah === ayah.numberInSurah ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      ) : (
                        <Link2 className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadAyahCard(ayah)}
                      aria-label="Download PNG card"
                      title="Kartı indir (PNG)"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSetProgress(ayah.numberInSurah)}
                      className={`hidden sm:inline-flex px-2 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        lastRead
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--ink-subtle)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {strings.btnResume}
                    </button>
                  </div>
                </div>

                <p
                  className="font-arabic mt-6 text-right leading-[2.35] text-[var(--ink)]"
                  style={{ fontSize: `${settings.arabicFontSize}px` }}
                >
                  {ayah.arabic}
                </p>

                {settings.showTransliteration && ayah.transliteration && (
                  <p className="mt-5 max-w-3xl text-[13px] italic leading-relaxed text-[var(--ink-subtle)]">
                    {ayah.transliteration}
                  </p>
                )}

                {settings.showTranslation && ayah.translation && (
                  <p
                    className={`mt-3 max-w-3xl leading-[1.75] text-[var(--ink-muted)] ${
                      settings.translation === 'ar.muyassar' ||
                      settings.translation === 'ur.jalandhry'
                        ? 'text-right font-arabic text-xl'
                        : ''
                    }`}
                    style={
                      settings.translation === 'ar.muyassar' ||
                      settings.translation === 'ur.jalandhry'
                        ? undefined
                        : { fontSize: `${settings.translationFontSize}px` }
                    }
                  >
                    {ayah.translation}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}

      {!isLoading && !error && content && settings.layout === 'mushaf' && (
        <div className="pt-8">
          <div
            className="font-arabic rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/35 px-6 py-8 sm:px-12 sm:py-12 text-center leading-[2.6] text-[var(--ink)]"
            style={{ fontSize: `${settings.arabicFontSize}px` }}
          >
            {content.ayahs.map((ayah) => {
              const isActive =
                activeAyahInThisSurah === ayah.numberInSurah ||
                selectedMushafAyah === ayah.numberInSurah;
              return (
                <button
                  key={ayah.numberInSurah}
                  id={`ayah-${surahNumber}-${ayah.numberInSurah}`}
                  type="button"
                  onClick={() => {
                    setSelectedMushafAyah(ayah.numberInSurah);
                    onPlayAyah(ayah.numberInSurah);
                  }}
                  className={`inline cursor-pointer rounded px-1 transition-colors ${
                    isActive
                      ? 'bg-[var(--accent)]/12 text-[var(--accent)]'
                      : 'hover:bg-[var(--surface)]'
                  }`}
                >
                  <span>{ayah.arabic}</span>
                  <AyahRosette
                    number={ayah.numberInSurah}
                    active={isActive}
                    size="sm"
                    inline
                  />
                </button>
              );
            })}
          </div>

          {selectedMushafObj && settings.showTranslation && (
            <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-[var(--gold)] tabular-nums">
                  {meta.nameTr} · {strings.ayahLabel}{' '}
                  {selectedMushafObj.numberInSurah}
                </p>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(selectedMushafObj)}
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      isBookmarked(selectedMushafObj.numberInSurah)
                        ? 'fill-current text-[var(--gold)]'
                        : ''
                    }`}
                  />
                </button>
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)]">
                {selectedMushafObj.translation}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Optional Google AdSense Slot inside Reader (only rendered when Admin enables it) */}
      <AdSenseSlot
        enabled={siteSettings.adsenseEnabled}
        publisherId={siteSettings.adsensePublisherId}
        slotId={siteSettings.adsenseSlotReader}
        label={strings.advertisementLabel}
      />

      {/* Previous / Next Surah Navigation */}
      <nav
        aria-label="Surah navigation"
        className="mt-10 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6"
      >
        {surahNumber > 1 ? (
          <button
            type="button"
            onClick={() => {
              onSelectSurah(surahNumber - 1, 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{getSurahMeta(surahNumber - 1).nameTr}</span>
          </button>
        ) : (
          <span />
        )}

        {surahNumber < 114 ? (
          <button
            type="button"
            onClick={() => {
              onSelectSurah(surahNumber + 1, 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <span>{getSurahMeta(surahNumber + 1).nameTr}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        ) : (
          <span />
        )}
      </nav>

      {/* Per-surah moderated visitor comments */}
      <CommentsSection
        surahNumber={surahNumber}
        language={language}
        strings={strings}
        enabled={siteSettings.commentsEnabled}
      />
    </div>
  );
}
