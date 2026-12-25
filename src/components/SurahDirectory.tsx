import { useEffect, useMemo, useState } from 'react';
import { Play, Search, X } from 'lucide-react';
import type { UiStrings } from '../data/i18n';
import { JUZ_LIST, SURAHS } from '../data/surahs';
import {
  searchQuranVerses,
  type VerseSearchMatch,
} from '../services/quranApi';
import type { RevelationType, TranslationEditionId } from '../types/quran';

interface SurahDirectoryProps {
  mode: 'surahs' | 'juz';
  strings: UiStrings;
  translationEdition: TranslationEditionId;
  onChangeMode: (mode: 'surahs' | 'juz') => void;
  onOpenSurah: (surahNumber: number, ayahNumber?: number, autoPlay?: boolean) => void;
}

type FilterValue = 'all' | RevelationType;
type DirectoryTab = 'surahs' | 'juz' | 'search';

function normalizeTr(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .replace(/[âîûê]/g, (ch) =>
      ({ â: 'a', î: 'i', û: 'u', ê: 'e' }[ch] ?? ch)
    )
    .replace(/[‘’`']/g, '');
}

export function SurahDirectory({
  mode,
  strings,
  translationEdition,
  onChangeMode,
  onOpenSurah,
}: SurahDirectoryProps) {
  const [activeTab, setActiveTab] = useState<DirectoryTab>(mode);
  const [query, setQuery] = useState('');
  const [revelationFilter, setRevelationFilter] = useState<FilterValue>('all');

  const [verseQuery, setVerseQuery] = useState('');
  const [verseResults, setVerseResults] = useState<VerseSearchMatch[]>([]);
  const [searchingVerses, setSearchingVerses] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchedOnce, setSearchedOnce] = useState(false);

  useEffect(() => {
    setActiveTab(mode);
  }, [mode]);

  const filteredSurahs = useMemo(() => {
    const q = normalizeTr(query.trim());
    return SURAHS.filter((surah) => {
      if (revelationFilter !== 'all' && surah.revelationType !== revelationFilter) {
        return false;
      }
      if (!q) return true;
      return (
        String(surah.number) === q ||
        normalizeTr(surah.nameTr).includes(q) ||
        normalizeTr(surah.meaningTr).includes(q) ||
        surah.nameAr.includes(query.trim())
      );
    });
  }, [query, revelationFilter]);

  const handleVerseSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = verseQuery.trim();
    if (q.length < 2) return;
    setSearchingVerses(true);
    setSearchError(null);
    setSearchedOnce(true);
    try {
      const matches = await searchQuranVerses(q, translationEdition);
      setVerseResults(matches);
    } catch (err) {
      setSearchError(
        err instanceof Error ? err.message : 'Arama yapılamadı.'
      );
    } finally {
      setSearchingVerses(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      <header className="border-b border-[var(--border-hairline)] pb-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--ink)]">
              {activeTab === 'juz'
                ? strings.juzIndexTitle
                : activeTab === 'search'
                ? 'Ayet ve Kelime Arama'
                : strings.surahIndexTitle}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
              {activeTab === 'juz'
                ? strings.juzIndexSubtitle
                : activeTab === 'search'
                ? '6.236 ayetin meali içinde kelime arayın ve doğrudan ilgili ayete gidin.'
                : strings.surahIndexSubtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-lg bg-[var(--surface)] p-1 self-start sm:self-auto overflow-x-auto max-w-full no-scrollbar">
            <button
              type="button"
              onClick={() => {
                setActiveTab('surahs');
                onChangeMode('surahs');
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'surahs'
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {strings.navSurahs} (114)
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('juz');
                onChangeMode('juz');
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'juz'
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {strings.navJuz} (30)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('search')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'search'
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              Ayet Ara
            </button>
          </div>
        </div>

        {activeTab === 'surahs' && (
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-subtle)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={strings.searchPlaceholder}
                aria-label={strings.searchPlaceholder}
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2 ps-9 pe-9 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={strings.clearFilter}
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="inline-flex items-center gap-1 rounded-lg bg-[var(--surface)] p-1 self-start sm:self-auto">
              {(
                [
                  { id: 'all', label: strings.filterAll },
                  { id: 'Mekkî', label: strings.filterMeccan },
                  { id: 'Medenî', label: strings.filterMedinan },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRevelationFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    revelationFilter === tab.id
                      ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'search' && (
          <form
            onSubmit={handleVerseSearch}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1 sm:max-w-md">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-subtle)]" />
              <input
                type="text"
                value={verseQuery}
                onChange={(e) => setVerseQuery(e.target.value)}
                placeholder="Örn: sabır, şükür, rahmet, namaz..."
                aria-label="Meal içinde kelime ara"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2.5 ps-9 pe-9 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
              />
              {verseQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setVerseQuery('');
                    setVerseResults([]);
                    setSearchedOnce(false);
                  }}
                  aria-label="Temizle"
                  className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={searchingVerses || verseQuery.trim().length < 2}
              className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {searchingVerses ? 'Aranıyor...' : 'Ayetlerde Ara'}
            </button>
          </form>
        )}
      </header>

      {activeTab === 'surahs' && (
        filteredSurahs.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-2xl text-[var(--ink)]">
              {strings.noResults}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setRevelationFilter('all');
              }}
              className="mt-5 rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
            >
              {strings.clearFilter}
            </button>
          </div>
        ) : (
          <div className="mt-2 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSurahs.map((surah) => (
              <div
                key={surah.number}
                className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] py-4 group"
              >
                <button
                  type="button"
                  onClick={() => onOpenSurah(surah.number, 1, false)}
                  className="flex min-w-0 flex-1 items-center gap-3.5 text-start cursor-pointer"
                >
                  <span className="w-7 text-xs font-medium text-[var(--gold)] tabular-nums shrink-0">
                    {String(surah.number).padStart(3, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-xl font-medium leading-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {surah.nameTr}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--ink-subtle)] truncate">
                      <span className="truncate">{surah.meaningTr}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums shrink-0">
                        {surah.ayahCount} {strings.ayahLabel}
                      </span>
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="font-arabic text-xl text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors">
                    {surah.nameAr}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenSurah(surah.number, 1, true)}
                    aria-label={`${surah.nameTr} ${strings.listen}`}
                    title={strings.listen}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-subtle)] hover:bg-[var(--surface)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current translate-x-[0.5px]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {activeTab === 'juz' && (
        <div className="mt-2 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {JUZ_LIST.map((juz) => (
            <button
              key={juz.number}
              type="button"
              onClick={() => onOpenSurah(juz.surahNumber, juz.ayahNumber, false)}
              className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] py-4 text-start group cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-7 text-xs font-medium text-[var(--gold)] tabular-nums shrink-0">
                  {String(juz.number).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div className="font-display text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {strings.juzLabel} {juz.number}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--ink-subtle)] truncate tabular-nums">
                    {juz.surahNameTr} · {strings.ayahLabel} {juz.ayahNumber}
                  </div>
                </div>
              </div>
              <span className="text-xs font-medium text-[var(--ink-subtle)] group-hover:text-[var(--accent)] transition-colors shrink-0">
                {strings.btnRead}
              </span>
            </button>
          ))}
        </div>
      )}

      {activeTab === 'search' && (
        <div className="mt-6">
          {searchError && (
            <p className="py-6 text-sm text-red-700 dark:text-red-400">
              {searchError}
            </p>
          )}
          {!searchingVerses && searchedOnce && verseResults.length === 0 && !searchError && (
            <div className="py-12 text-center">
              <p className="font-display text-2xl text-[var(--ink)]">
                Eşleşen ayet bulunamadı
              </p>
              <p className="mt-1 text-sm text-[var(--ink-subtle)]">
                Farklı bir kelime deneyebilirsiniz (ör. “sabır”, “dua”, “cennet”).
              </p>
            </div>
          )}
          {verseResults.length > 0 && (
            <div className="divide-y divide-[var(--border-hairline)]">
              <p className="pb-3 text-xs text-[var(--ink-subtle)] tabular-nums">
                {verseResults.length} sonuç gösteriliyor
              </p>
              {verseResults.map((m) => (
                <article
                  key={`${m.surahNumber}:${m.ayahNumber}`}
                  className="py-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenSurah(m.surahNumber, m.ayahNumber, false)}
                      className="text-start group cursor-pointer"
                    >
                      <span className="font-display text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {m.surahNameTr} Suresi
                      </span>
                      <span className="mx-2 text-[var(--ink-subtle)]">·</span>
                      <span className="text-xs text-[var(--ink-subtle)] tabular-nums">
                        {m.ayahNumber}. Ayet
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenSurah(m.surahNumber, m.ayahNumber, true)}
                      aria-label="Dinle"
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-subtle)] hover:bg-[var(--surface)] hover:text-[var(--accent)] cursor-pointer shrink-0"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </button>
                  </div>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)]">
                    {m.text}
                  </p>
                </article>
              ))}
            </div>
          )}
          {!searchedOnce && (
            <div className="py-10 flex flex-wrap gap-2">
              {['sabır', 'şükür', 'merhamet', 'dua', 'namaz', 'tevekkül'].map(
                (word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => {
                      setVerseQuery(word);
                      setSearchingVerses(true);
                      setSearchedOnce(true);
                      searchQuranVerses(word, translationEdition)
                        .then(setVerseResults)
                        .catch((err) =>
                          setSearchError(
                            err instanceof Error
                              ? err.message
                              : 'Arama yapılamadı.'
                          )
                        )
                        .finally(() => setSearchingVerses(false));
                    }}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)]/55 px-3 py-1.5 text-xs text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {word}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
