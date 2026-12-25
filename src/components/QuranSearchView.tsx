import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Link2,
  Loader2,
  Search,
  X,
} from 'lucide-react';
import { QURAN_TOPICS, type QuranTopic } from '../data/quranTopics';
import { getSurahMeta } from '../data/surahs';
import type { TranslationEditionId } from '../types/quran';
import type { LanguageCode } from '../types/site';

interface QuranSearchViewProps {
  language: LanguageCode;
  translationEdition: TranslationEditionId;
  onOpenSurah: (surahNumber: number, ayahNumber?: number, autoPlay?: boolean) => void;
}

interface SearchMatch {
  number: number; // global ayah number
  text: string;
  surahNumber: number;
  numberInSurah: number;
  surahNameTr: string;
  surahNameAr: string;
}

const searchCache = new Map<string, { count: number; matches: SearchMatch[] }>();

function highlightMatch(text: string, query: string): string {
  // Return plain string (safe rendering via JSX below)
  return text.trim() || query;
}

export function QuranSearchView({
  language,
  translationEdition,
  onOpenSurah,
}: QuranSearchViewProps) {
  const isTr = language === 'tr';
  const [input, setInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [selectedTopicSlug, setSelectedTopicSlug] = useState<string>('sabir');
  const [results, setResults] = useState<SearchMatch[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const selectedTopic: QuranTopic = useMemo(
    () =>
      QURAN_TOPICS.find((t) => t.slug === selectedTopicSlug) ?? QURAN_TOPICS[0],
    [selectedTopicSlug]
  );

  // Pick a search-friendly edition matching user language
  const searchEdition = useMemo(() => {
    if (translationEdition === 'ar.muyassar') return 'tr.diyanet';
    return translationEdition;
  }, [translationEdition]);

  const runSearch = useCallback(
    async (rawQuery: string) => {
      const cleaned = rawQuery.trim();
      if (cleaned.length < 2) {
        setActiveQuery('');
        setResults([]);
        setTotalCount(0);
        setErrorMsg(null);
        return;
      }

      const cacheKey = `${searchEdition}:${cleaned.toLocaleLowerCase('tr')}`;
      setActiveQuery(cleaned);
      setErrorMsg(null);

      const cached = searchCache.get(cacheKey);
      if (cached) {
        setResults(cached.matches);
        setTotalCount(cached.count);
        setIsLoading(false);
        return;
      }

      if (abortRef.current) {
        abortRef.current.abort();
      }
      const controller = new AbortController();
      abortRef.current = controller;
      setIsLoading(true);

      try {
        const encoded = encodeURIComponent(cleaned);
        const res = await fetch(
          `https://api.alquran.cloud/v1/search/${encoded}/all/${searchEdition}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          if (res.status === 404) {
            searchCache.set(cacheKey, { count: 0, matches: [] });
            setResults([]);
            setTotalCount(0);
            setIsLoading(false);
            return;
          }
          throw new Error('Arama yanıtı alınamadı.');
        }

        const json = (await res.json()) as {
          code: number;
          data?: {
            count?: number;
            matches?: Array<{
              number: number;
              text: string;
              numberInSurah: number;
              surah: { number: number; name: string };
            }>;
          };
        };

        const rawMatches = json.data?.matches ?? [];
        const normalized: SearchMatch[] = rawMatches.slice(0, 60).map((m) => {
          const meta = getSurahMeta(m.surah.number);
          return {
            number: m.number,
            text: m.text,
            surahNumber: m.surah.number,
            numberInSurah: m.numberInSurah,
            surahNameTr: meta.nameTr,
            surahNameAr: meta.nameAr,
          };
        });

        const count = json.data?.count ?? normalized.length;
        searchCache.set(cacheKey, { count, matches: normalized });
        setResults(normalized);
        setTotalCount(count);
        setIsLoading(false);
      } catch (err: unknown) {
        if (controller.signal.aborted) return;
        setIsLoading(false);
        setErrorMsg(
          err instanceof Error
            ? err.message
            : isTr
            ? 'Arama sırasında bir hata oluştu.'
            : 'Search failed.'
        );
      }
    },
    [isTr, searchEdition]
  );

  // Trigger initial search on mount? No — keep it super clean showing curated topics + featured verses immediately, then search on Enter or topic search button!
  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  const handleSelectTopic = (topic: QuranTopic) => {
    setSelectedTopicSlug(topic.slug);
    const kw = isTr ? topic.searchKeywordTr : topic.searchKeywordEn;
    setInput(kw);
    void runSearch(kw);
  };

  const handleCopyVerse = async (match: SearchMatch) => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/?sure=${match.surahNumber}&ayet=${match.numberInSurah}`
        : `/?sure=${match.surahNumber}&ayet=${match.numberInSurah}`;
    const payload = `"${match.text.trim()}" — ${match.surahNameTr} Suresi, ${match.numberInSurah}. Ayet\n${shareUrl}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(`text-${match.number}`);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopyLink = async (match: SearchMatch) => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/?sure=${match.surahNumber}&ayet=${match.numberInSurah}`
        : `/?sure=${match.surahNumber}&ayet=${match.numberInSurah}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(`link-${match.number}`);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const renderHighlighted = (text: string, term: string) => {
    const cleanText = highlightMatch(text, term);
    const cleanTerm = term.trim();
    if (!cleanTerm) return cleanText;
    const escaped = cleanTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const parts = cleanText.split(regex);
    return parts.map((part, i) =>
      part.toLocaleLowerCase('tr') === cleanTerm.toLocaleLowerCase('tr') ? (
        <mark
          key={i}
          className="rounded bg-[var(--accent)]/15 px-0.5 text-[var(--accent)] font-medium"
        >
          {part}
        </mark>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-[var(--border-hairline)] pb-6">
        <p className="text-xs font-medium tracking-wide text-[var(--gold)]">
          {isTr ? 'Canlı Meal & Konu Fihristi' : 'Live Verse & Topic Search'}
        </p>
        <h1 className="font-display mt-1 text-4xl font-medium tracking-tight text-[var(--ink)]">
          {isTr ? 'Kur’an İçinde Kelime ve Konu Arama' : 'Search the Quran'}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-muted)]">
          {isTr
            ? 'Sabır, şükür, dua, rızık, merhamet gibi kavramları veya dilediğiniz bir kelimeyi 6.236 ayetin Türkçe mealinde anında arayın.'
            : 'Search across all 6,236 verses by keyword or explore curated Quranic themes.'}
        </p>

        {/* Search Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runSearch(input);
          }}
          className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:max-w-2xl"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-subtle)]" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isTr
                  ? 'Kelime yazın (ör. sabır, dua, rızık, merhamet)...'
                  : 'Enter a keyword (e.g. patience, mercy, prayer)...'
              }
              aria-label={isTr ? 'Kur’an içinde ara' : 'Search the Quran'}
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2.5 ps-10 pe-9 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
            {input && (
              <button
                type="button"
                onClick={() => {
                  setInput('');
                  setActiveQuery('');
                  setResults([]);
                  setTotalCount(0);
                  setErrorMsg(null);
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
            disabled={isLoading || input.trim().length < 2}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{isTr ? 'Ayet Ara' : 'Search'}</span>
          </button>
        </form>
      </header>

      {/* Topic Selector */}
      <section className="mt-8">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-subtle)]">
          {isTr ? 'Konu Başlıkları' : 'Browse by Topic'}
        </h2>
        <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3 lg:grid-cols-4 border-t border-[var(--border-hairline)]">
          {QURAN_TOPICS.map((topic) => {
            const active = selectedTopicSlug === topic.slug;
            return (
              <button
                key={topic.slug}
                type="button"
                onClick={() => handleSelectTopic(topic)}
                className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] py-3 text-start transition-colors cursor-pointer group"
              >
                <span
                  className={`font-display text-lg font-medium transition-colors ${
                    active
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--ink)] group-hover:text-[var(--accent)]'
                  }`}
                >
                  {isTr ? topic.titleTr : topic.titleEn}
                </span>
                <ArrowRight
                  className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                    active
                      ? 'opacity-100 text-[var(--accent)]'
                      : 'opacity-0 group-hover:opacity-60 text-[var(--ink-subtle)]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Live Search Results */}
      {(isLoading || activeQuery || errorMsg) && (
        <section className="mt-10 border-t border-[var(--border-hairline)] pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink)]">
              {isLoading
                ? isTr
                  ? 'Ayetler aranıyor...'
                  : 'Searching verses...'
                : isTr
                ? `“${activeQuery}” için sonuçlar`
                : `Results for “${activeQuery}”`}
            </h2>
            {!isLoading && !errorMsg && (
              <span className="text-xs text-[var(--ink-subtle)] tabular-nums">
                {totalCount > 60
                  ? isTr
                    ? `${totalCount} ayet bulundu (ilk 60 gösteriliyor)`
                    : `${totalCount} matches (showing first 60)`
                  : isTr
                  ? `${totalCount} ayet bulundu`
                  : `${totalCount} matches`}
              </span>
            )}
          </div>

          {errorMsg && (
            <p className="mt-4 text-sm text-red-700 dark:text-red-400">
              {errorMsg}
            </p>
          )}

          {!isLoading && !errorMsg && results.length === 0 && (
            <p className="mt-4 text-sm text-[var(--ink-muted)]">
              {isTr
                ? 'Bu kelimeyle birebir eşleşen ayet bulunamadı. Daha kısa bir kök kelime deneyin (örneğin “sabır” yerine “sabret” veya “şükür” yerine “şükred”).'
                : 'No exact match found. Try a shorter root keyword.'}
            </p>
          )}

          {!isLoading && results.length > 0 && (
            <div className="mt-4 divide-y divide-[var(--border-hairline)]">
              {results.map((match) => (
                <article key={match.number} className="py-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenSurah(match.surahNumber, match.numberInSurah, false)
                      }
                      className="inline-flex items-baseline gap-2 text-start group cursor-pointer"
                    >
                      <span className="text-xs text-[var(--gold)] tabular-nums">
                        {String(match.surahNumber).padStart(2, '0')}:
                        {match.numberInSurah}
                      </span>
                      <span className="font-display text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {match.surahNameTr}{' '}
                        {isTr ? 'Suresi' : ''}
                      </span>
                    </button>

                    <span className="font-arabic text-lg text-[var(--ink-subtle)]">
                      {match.surahNameAr}
                    </span>
                  </div>

                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink)]">
                    {renderHighlighted(match.text, activeQuery)}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenSurah(match.surahNumber, match.numberInSurah, false)
                      }
                      className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{isTr ? 'Surede Oku' : 'Read in Surah'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleCopyVerse(match)}
                      className="inline-flex items-center gap-1 text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      {copiedId === `text-${match.number}` ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                          <span className="text-[var(--accent)]">
                            {isTr ? 'Kopyalandı' : 'Copied'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{isTr ? 'Metni Kopyala' : 'Copy'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleCopyLink(match)}
                      className="inline-flex items-center gap-1 text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      {copiedId === `link-${match.number}` ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                          <span className="text-[var(--accent)]">
                            {isTr ? 'Link Kopyalandı' : 'Link Copied'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Link2 className="h-3.5 w-3.5" />
                          <span>{isTr ? 'Bağlantı' : 'Link'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Curated Landmark Verses for Selected Topic */}
      <section className="mt-12 border-t border-[var(--border-hairline)] pt-8">
        <p className="text-xs font-medium tracking-wide text-[var(--gold)]">
          {isTr ? 'Seçme Ayet Rehberi' : 'Featured Topic Guide'}
        </p>
        <h2 className="font-display mt-1 text-3xl font-medium text-[var(--ink)]">
          {isTr ? selectedTopic.titleTr : selectedTopic.titleEn}
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">
          {selectedTopic.descriptionTr}
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {selectedTopic.featuredVerses.map((ref) => {
            const meta = getSurahMeta(ref.surahNumber);
            return (
              <button
                key={`${ref.surahNumber}-${ref.ayahNumber}`}
                type="button"
                onClick={() => onOpenSurah(ref.surahNumber, ref.ayahNumber, false)}
                className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/45 p-4 text-start hover:border-[var(--accent)] transition-colors cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="text-xs text-[var(--gold)] tabular-nums">
                    {meta.nameTr} · {ref.ayahNumber}. Ayet
                  </div>
                  <div className="mt-1 text-sm font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {ref.noteTr}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[var(--ink-subtle)] group-hover:text-[var(--accent)] shrink-0" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
