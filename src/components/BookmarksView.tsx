import { BookOpen, Check, Play, RotateCcw, Trash2 } from 'lucide-react';
import type { UiStrings } from '../data/i18n';
import { JUZ_LIST } from '../data/surahs';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { BookmarkItem, ReadingProgress } from '../types/quran';
import type { LanguageCode } from '../types/site';

interface BookmarksViewProps {
  strings: UiStrings;
  language: LanguageCode;
  bookmarks: BookmarkItem[];
  progress: ReadingProgress | null;
  onOpenSurah: (surahNumber: number, ayahNumber?: number, autoPlay?: boolean) => void;
  onRemoveBookmark: (id: string) => void;
  onBrowseSurahs: () => void;
}

export function BookmarksView({
  strings,
  language,
  bookmarks,
  progress,
  onOpenSurah,
  onRemoveBookmark,
  onBrowseSurahs,
}: BookmarksViewProps) {
  const [completedJuz, setCompletedJuz] = useLocalStorage<number[]>(
    'tilavet_hatim_juz_v1',
    []
  );

  const sortedBookmarks = [...bookmarks].sort((a, b) => b.createdAt - a.createdAt);
  const completedSet = new Set(completedJuz);
  const hatimCount = completedJuz.length;
  const hatimPct = Math.round((hatimCount / 30) * 100);
  const isTr = language === 'tr';

  const handleToggleJuz = (juzNumber: number) => {
    setCompletedJuz((prev) => {
      const exists = prev.includes(juzNumber);
      if (exists) return prev.filter((n) => n !== juzNumber);
      return [...prev, juzNumber].sort((a, b) => a - b);
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      <header className="border-b border-[var(--border-hairline)] pb-6">
        <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--ink)]">
          {strings.bookmarksTitle}
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
          {strings.bookmarksSubtitle}
        </p>
      </header>

      {progress && (
        <section className="mt-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/65 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[var(--gold)]">
                {strings.lastReadLabel}
              </p>
              <h2 className="font-display mt-1 text-2xl font-medium text-[var(--ink)]">
                {progress.surahNameTr}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--ink-subtle)] tabular-nums">
                {strings.ayahLabel} {progress.ayahNumber} / {progress.totalAyahs}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onOpenSurah(progress.surahNumber, progress.ayahNumber, false)
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{strings.continueReading}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenSurah(progress.surahNumber, progress.ayahNumber, true)
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>{strings.listen}</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 30-Juz Hatim Tracker */}
      <section
        aria-label={isTr ? 'Hatim Takip Çizelgesi' : 'Hatim Progress Tracker'}
        className="mt-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/45 p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
              {isTr ? 'Hatim Takip Çizelgesi' : '30-Juz Hatim Tracker'}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--ink-subtle)] tabular-nums">
              {isTr
                ? `${hatimCount} / 30 Cüz Tamamlandı (%${hatimPct})`
                : `${hatimCount} / 30 Juz Completed (${hatimPct}%)`}
            </p>
          </div>

          {hatimCount > 0 && (
            <button
              type="button"
              onClick={() => setCompletedJuz([])}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{isTr ? 'Sıfırla' : 'Reset'}</span>
            </button>
          )}
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-300"
            style={{ width: `${hatimPct}%` }}
          />
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6">
          {JUZ_LIST.map((juz) => {
            const done = completedSet.has(juz.number);
            return (
              <div
                key={juz.number}
                className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-xs transition-colors ${
                  done
                    ? 'border-[var(--accent)]/60 bg-[var(--accent)]/10 text-[var(--accent)]'
                    : 'border-[var(--border-hairline)] bg-[var(--canvas)] text-[var(--ink)] hover:bg-[var(--surface)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggleJuz(juz.number)}
                  aria-pressed={done}
                  className="flex flex-1 items-center gap-1.5 text-start cursor-pointer"
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      done
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412]'
                        : 'border-[var(--border-hairline)]'
                    }`}
                  >
                    {done && <Check className="h-2.5 w-2.5" />}
                  </span>
                  <span className="font-medium tabular-nums">
                    {strings.juzLabel} {juz.number}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSurah(juz.surahNumber, juz.ayahNumber, false)}
                  title={`${juz.surahNameTr} ${juz.ayahNumber}`}
                  aria-label={`${juz.surahNameTr} ${juz.ayahNumber}`}
                  className="ms-1 text-[var(--ink-subtle)] hover:text-[var(--accent)] cursor-pointer shrink-0"
                >
                  <BookOpen className="h-3 w-3" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-3">
          <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
            {strings.savedVerses}
          </h2>
          <span className="text-xs text-[var(--ink-subtle)] tabular-nums">
            {sortedBookmarks.length}
          </span>
        </div>

        {sortedBookmarks.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-2xl text-[var(--ink)]">
              {strings.emptyBookmarks}
            </p>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
              {strings.emptyBookmarksHint}
            </p>
            <button
              type="button"
              onClick={onBrowseSurahs}
              className="mt-6 rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
            >
              {strings.browseSurahs}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)]">
            {sortedBookmarks.map((item) => (
              <article key={item.id} className="py-6">
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenSurah(item.surahNumber, item.ayahNumber, false)
                    }
                    className="text-start group cursor-pointer"
                  >
                    <span className="font-display text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {item.surahNameTr}
                    </span>
                    <span className="mx-2 text-[var(--ink-subtle)]">·</span>
                    <span className="text-xs text-[var(--ink-subtle)] tabular-nums">
                      {strings.ayahLabel} {item.ayahNumber}
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenSurah(item.surahNumber, item.ayahNumber, true)
                      }
                      aria-label={strings.listen}
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveBookmark(item.id)}
                      aria-label="Remove"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <p className="font-arabic mt-4 text-right text-2xl leading-[2.1] text-[var(--ink)]">
                  {item.arabicSnippet}
                </p>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.translationSnippet}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
