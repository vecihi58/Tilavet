import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Check,
  Link2,
  Pause,
  Play,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { PROPHETS, type ProphetStory } from '../data/prophets';
import { getSurahMeta } from '../data/surahs';
import type { LanguageCode } from '../types/site';

interface ProphetsViewProps {
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  language: LanguageCode;
  onOpenSurah: (surahNumber: number, ayahNumber?: number) => void;
  onBeforeNarrate: () => void;
  externalStopSignal: number;
}

const RATES = [0.8, 0.9, 1, 1.15, 1.3];

function normalizeSearch(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .replace(/[âîûê]/g, (ch) => ({ â: 'a', î: 'i', û: 'u', ê: 'e' }[ch] ?? ch))
    .replace(/[‘’`'.]/g, '');
}

export function ProphetsView({
  selectedSlug,
  onSelectSlug,
  language,
  onOpenSurah,
  onBeforeNarrate,
  externalStopSignal,
}: ProphetsViewProps) {
  const [query, setQuery] = useState('');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const selectedId = useMemo(
    () =>
      selectedSlug
        ? PROPHETS.find((p) => p.slug === selectedSlug)?.id ?? null
        : null,
    [selectedSlug]
  );

  const selectProphetById = useCallback(
    (id: number | null) => {
      if (id === null) {
        onSelectSlug(null);
        return;
      }
      const match = PROPHETS.find((p) => p.id === id);
      onSelectSlug(match ? match.slug : null);
    },
    [onSelectSlug]
  );

  const handleCopyProphetLink = async (slug: string) => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/?peygamber=${slug}`
        : `/?peygamber=${slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedSlug(slug);
      window.setTimeout(() => setCopiedSlug(null), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  // Speech narration state
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [rate, setRate] = useState<number>(0.9);
  const [narratingProphetId, setNarratingProphetId] = useState<number | null>(
    null
  );
  const [activeSegmentIndex, setActiveSegmentIndex] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const sessionIdRef = useRef<number>(0);
  const rateRef = useRef<number>(rate);
  const selectedVoiceRef = useRef<string>(selectedVoiceURI);
  const voicesRef = useRef<SpeechSynthesisVoice[]>(voices);

  rateRef.current = rate;
  selectedVoiceRef.current = selectedVoiceURI;
  voicesRef.current = voices;

  // Load available speech synthesis voices (preferring Turkish)
  useEffect(() => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;

    const loadVoices = () => {
      const list = synth.getVoices();
      if (!list.length) return;
      const turkish = list.filter((v) =>
        v.lang.toLowerCase().startsWith('tr')
      );
      const pool = turkish.length > 0 ? turkish : list;
      setVoices(pool);
      setSelectedVoiceURI((prev) => {
        if (prev && pool.some((v) => v.voiceURI === prev)) return prev;
        return pool[0]?.voiceURI ?? '';
      });
    };

    loadVoices();
    synth.addEventListener('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener('voiceschanged', loadVoices);
    };
  }, [speechSupported]);

  const stopNarration = useCallback(() => {
    sessionIdRef.current += 1;
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
    setNarratingProphetId(null);
    setActiveSegmentIndex(0);
  }, [speechSupported]);

  // Cancel speech if user starts Quran audio or unmounts this view
  useEffect(() => {
    if (externalStopSignal > 0) {
      stopNarration();
    }
  }, [externalStopSignal, stopNarration]);

  useEffect(() => {
    return () => {
      sessionIdRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Build ordered narration chunks: title, each paragraph, and lesson
  const buildSegments = useCallback((prophet: ProphetStory): string[] => {
    return [
      `${prophet.nameTr} (${prophet.honorific}). ${prophet.titleTr}.`,
      ...prophet.paragraphs,
      `Kıssadan Hisse: ${prophet.lesson}`,
    ];
  }, []);

  const speakSegment = useCallback(
    (prophet: ProphetStory, index: number, sessionId: number) => {
      if (!speechSupported || sessionId !== sessionIdRef.current) return;
      const segments = buildSegments(prophet);
      if (index < 0 || index >= segments.length) {
        setIsSpeaking(false);
        setIsPaused(false);
        setActiveSegmentIndex(0);
        return;
      }

      const synth = window.speechSynthesis;
      synth.cancel();

      const utter = new SpeechSynthesisUtterance(segments[index]);
      utter.lang = 'tr-TR';
      utter.rate = rateRef.current;

      const chosenVoice = voicesRef.current.find(
        (v) => v.voiceURI === selectedVoiceRef.current
      );
      if (chosenVoice) {
        utter.voice = chosenVoice;
        utter.lang = chosenVoice.lang;
      }

      setNarratingProphetId(prophet.id);
      setActiveSegmentIndex(index);
      setIsSpeaking(true);
      setIsPaused(false);

      utter.onend = () => {
        if (sessionId !== sessionIdRef.current) return;
        if (index + 1 < segments.length) {
          speakSegment(prophet, index + 1, sessionId);
        } else {
          setIsSpeaking(false);
          setIsPaused(false);
        }
      };

      utter.onerror = (event) => {
        if (sessionId !== sessionIdRef.current) return;
        if (event.error === 'interrupted' || event.error === 'canceled') return;
        setIsSpeaking(false);
        setIsPaused(false);
      };

      synth.speak(utter);
    },
    [buildSegments, speechSupported]
  );

  const handleStartNarration = useCallback(
    (prophet: ProphetStory, startIndex = 0) => {
      if (!speechSupported) return;
      onBeforeNarrate();
      sessionIdRef.current += 1;
      const sid = sessionIdRef.current;
      speakSegment(prophet, startIndex, sid);
    },
    [onBeforeNarrate, speakSegment, speechSupported]
  );

  const handleTogglePlayPause = useCallback(
    (prophet: ProphetStory) => {
      if (!speechSupported) return;
      const synth = window.speechSynthesis;

      if (narratingProphetId === prophet.id && isSpeaking && !isPaused) {
        synth.pause();
        setIsPaused(true);
        return;
      }

      if (narratingProphetId === prophet.id && isSpeaking && isPaused) {
        synth.resume();
        setIsPaused(false);
        return;
      }

      handleStartNarration(prophet, 0);
    },
    [
      handleStartNarration,
      isPaused,
      isSpeaking,
      narratingProphetId,
      speechSupported,
    ]
  );

  const handleCycleRate = () => {
    const idx = RATES.indexOf(rate);
    const nextRate = RATES[(idx + 1) % RATES.length];
    setRate(nextRate);
    rateRef.current = nextRate;

    // Apply immediately by restarting current segment at the new speed
    if (narratingProphetId !== null && isSpeaking && !isPaused) {
      const p = PROPHETS.find((x) => x.id === narratingProphetId);
      if (p) {
        sessionIdRef.current += 1;
        speakSegment(p, activeSegmentIndex, sessionIdRef.current);
      }
    }
  };

  const filteredProphets = useMemo(() => {
    const q = normalizeSearch(query.trim());
    if (!q) return PROPHETS;
    return PROPHETS.filter(
      (p) =>
        String(p.id) === q ||
        normalizeSearch(p.nameTr).includes(q) ||
        normalizeSearch(p.titleTr).includes(q) ||
        normalizeSearch(p.quranRefs).includes(q) ||
        p.nameAr.includes(query.trim())
    );
  }, [query]);

  const selectedProphet = useMemo(
    () => PROPHETS.find((p) => p.id === selectedId) ?? null,
    [selectedId]
  );

  const narratingProphet = useMemo(
    () => PROPHETS.find((p) => p.id === narratingProphetId) ?? null,
    [narratingProphetId]
  );

  const totalSegments = narratingProphet
    ? buildSegments(narratingProphet).length
    : 0;

  // Story Detail View
  if (selectedProphet) {
    const prevProphet = PROPHETS.find((p) => p.id === selectedProphet.id - 1);
    const nextProphet = PROPHETS.find((p) => p.id === selectedProphet.id + 1);
    const relatedSurah = getSurahMeta(selectedProphet.relatedSurahNumber);
    const isThisNarrating = narratingProphetId === selectedProphet.id;
    const isThisPlaying = isThisNarrating && isSpeaking && !isPaused;
    const segmentsCount = buildSegments(selectedProphet).length;

    return (
      <div className="mx-auto max-w-3xl px-4 pb-32 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <button
            type="button"
            onClick={() => selectProphetById(null)}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Peygamberler</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopyProphetLink(selectedProphet.slug)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedSlug === selectedProphet.slug ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">Link Kopyalandı</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span>Bağlantıyı Kopyala</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenSurah(
                  selectedProphet.relatedSurahNumber,
                  selectedProphet.relatedAyahNumber ?? 1
                )
              }
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Kur’an’da Oku · {relatedSurah.nameTr}</span>
            </button>
          </div>
        </div>

        {/* Prophet Opening Header */}
        <header className="mt-10 border-b border-[var(--border-hairline)] pb-8 text-center">
          <p className="text-xs font-medium text-[var(--gold)] tabular-nums">
            {String(selectedProphet.id).padStart(2, '0')} ·{' '}
            {selectedProphet.periodTr}
          </p>

          <div className="font-arabic mt-3 text-4xl sm:text-5xl text-[var(--ink)]">
            {selectedProphet.nameAr}
          </div>

          <h1 className="font-display mt-2 text-3xl sm:text-5xl font-medium text-[var(--ink)] text-balance">
            {selectedProphet.nameTr}{' '}
            <span className="text-xl sm:text-2xl text-[var(--ink-subtle)]">
              ({selectedProphet.honorific})
            </span>
          </h1>

          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            {selectedProphet.titleTr}
          </p>

          <p className="mt-1 text-xs text-[var(--ink-subtle)]">
            {selectedProphet.quranRefs}
          </p>

          {/* Narration Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {speechSupported ? (
              <>
                <button
                  type="button"
                  onClick={() => handleTogglePlayPause(selectedProphet)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isThisPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" />
                      <span>Duraklat</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>
                        {isThisNarrating && isPaused
                          ? 'Devam Et'
                          : 'Sesli Dinle'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCycleRate}
                  title="Okuma hızı"
                  className="rounded-lg border border-[var(--border-hairline)] px-3 py-2 text-xs font-medium tabular-nums text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer"
                >
                  Hız: {rate}x
                </button>

                {voices.length > 1 && (
                  <select
                    aria-label="Ses seçimi"
                    value={selectedVoiceURI}
                    onChange={(e) => setSelectedVoiceURI(e.target.value)}
                    className="max-w-[200px] rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-2.5 py-2 text-xs text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
                  >
                    {voices.map((v) => (
                      <option key={v.voiceURI} value={v.voiceURI}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                )}
              </>
            ) : (
              <p className="text-xs text-[var(--ink-subtle)]">
                Bu tarayıcı sesli okuma özelliğini desteklemiyor.
              </p>
            )}
          </div>
        </header>

        {/* Story Paragraphs with Synchronized Reading Highlight */}
        <div className="mt-8 space-y-6">
          {selectedProphet.paragraphs.map((paragraph, idx) => {
            const segmentIdx = idx + 1;
            const isHighlighted =
              isThisNarrating && isSpeaking && activeSegmentIndex === segmentIdx;
            return (
              <div
                key={idx}
                onClick={() => handleStartNarration(selectedProphet, segmentIdx)}
                className={`rounded-lg px-4 py-3 -mx-4 transition-colors duration-200 cursor-pointer ${
                  isHighlighted
                    ? 'bg-[var(--accent)]/[0.065]'
                    : 'hover:bg-[var(--surface)]/50'
                }`}
                title="Bu paragraftan dinle"
              >
                <p className="text-[16px] leading-[1.9] text-[var(--ink)]">
                  {paragraph}
                </p>
              </div>
            );
          })}
        </div>

        {/* Closing Lesson (Kıssadan Hisse) */}
        <aside
          onClick={() =>
            handleStartNarration(selectedProphet, segmentsCount - 1)
          }
          className={`mt-10 rounded-xl border border-[var(--border-hairline)] p-6 transition-colors cursor-pointer ${
            isThisNarrating &&
            isSpeaking &&
            activeSegmentIndex === segmentsCount - 1
              ? 'bg-[var(--accent)]/[0.07]'
              : 'bg-[var(--surface)]/65 hover:bg-[var(--surface)]'
          }`}
        >
          <p className="text-xs font-medium text-[var(--gold)]">
            Kıssadan Hisse
          </p>
          <p className="font-display mt-2 text-2xl leading-snug text-[var(--ink)] italic">
            “{selectedProphet.lesson}”
          </p>
        </aside>

        {/* Previous / Next Prophet */}
        <nav
          aria-label="Peygamber geçişi"
          className="mt-12 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6"
        >
          {prevProphet ? (
            <button
              type="button"
              onClick={() => {
                selectProphetById(prevProphet.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{prevProphet.nameTr}</span>
            </button>
          ) : (
            <span />
          )}

          {nextProphet ? (
            <button
              type="button"
              onClick={() => {
                selectProphetById(nextProphet.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <span>{nextProphet.nameTr}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <span />
          )}
        </nav>

        {/* Persistent Narration Bar */}
        {narratingProphet && (
          <aside
            aria-label="Sesli anlatım oynatıcı"
            className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--canvas)]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
          >
            <div className="h-[3px] w-full bg-[var(--border-hairline)]">
              <div
                className="h-full bg-[var(--accent)] transition-[width] duration-200"
                style={{
                  width: `${
                    totalSegments > 0
                      ? Math.round(((activeSegmentIndex + 1) / totalSegments) * 100)
                      : 0
                  }%`,
                }}
              />
            </div>
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={() => selectProphetById(narratingProphet.id)}
                className="min-w-0 flex-1 text-start cursor-pointer"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink)] truncate">
                  <Volume2 className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                  <span className="truncate">
                    {narratingProphet.nameTr} ({narratingProphet.honorific})
                  </span>
                </div>
                <div className="text-xs text-[var(--ink-subtle)] tabular-nums">
                  Bölüm {activeSegmentIndex + 1}/{totalSegments} · Sesli Anlatım
                </div>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    handleStartNarration(
                      narratingProphet,
                      Math.max(0, activeSegmentIndex - 1)
                    )
                  }
                  aria-label="Önceki bölüm"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleTogglePlayPause(narratingProphet)}
                  aria-label={isSpeaking && !isPaused ? 'Duraklat' : 'Oynat'}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] cursor-pointer"
                >
                  {isSpeaking && !isPaused ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="h-4 w-4 fill-current translate-x-[1px]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleStartNarration(
                      narratingProphet,
                      Math.min(totalSegments - 1, activeSegmentIndex + 1)
                    )
                  }
                  aria-label="Sonraki bölüm"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCycleRate}
                  className="hidden sm:inline-flex px-2 py-1 text-xs font-medium tabular-nums text-[var(--ink-muted)] hover:text-[var(--ink)] rounded-md hover:bg-[var(--surface)] cursor-pointer"
                >
                  {rate}x
                </button>
                <button
                  type="button"
                  onClick={stopNarration}
                  aria-label="Kapat"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </aside>
        )}
      </div>
    );
  }

  // Prophets Directory View
  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6 lg:px-8">
      <header className="border-b border-[var(--border-hairline)] pb-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--ink)]">
              {language === 'tr' ? 'Peygamberler Hayatı' : 'Lives of the Prophets'}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
              {language === 'tr'
                ? 'Kur’an-ı Kerim’de adı geçen 25 peygamberin kıssalarını okuyabilir veya sesli olarak dinleyebilirsiniz.'
                : 'Read and listen to the stories of 25 prophets mentioned in the Quran (Turkish narration & text).'}
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-subtle)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Peygamber veya sure ara..."
              aria-label="Peygamber ara"
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2 ps-9 pe-9 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Aramayı temizle"
                className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {filteredProphets.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-2xl text-[var(--ink)]">
            Sonuç bulunamadı
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-5 rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
          >
            Aramayı Temizle
          </button>
        </div>
      ) : (
        <div className="mt-2 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProphets.map((prophet) => {
            const isThisPlaying =
              narratingProphetId === prophet.id && isSpeaking && !isPaused;
            return (
              <div
                key={prophet.id}
                className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] py-5 group"
              >
                <button
                  type="button"
                  onClick={() => {
                    selectProphetById(prophet.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex min-w-0 flex-1 items-center gap-3.5 text-start cursor-pointer"
                >
                  <span className="w-7 text-xs font-medium text-[var(--gold)] tabular-nums shrink-0">
                    {String(prophet.id).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-xl font-medium leading-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {prophet.nameTr}{' '}
                      <span className="text-sm text-[var(--ink-subtle)]">
                        ({prophet.honorific})
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--ink-subtle)] truncate">
                      {prophet.titleTr}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="font-arabic text-xl text-[var(--ink-muted)]">
                    {prophet.nameAr}
                  </span>
                  {speechSupported && (
                    <button
                      type="button"
                      onClick={() => {
                        selectProphetById(prophet.id);
                        handleTogglePlayPause(prophet);
                      }}
                      aria-label={`${prophet.nameTr} sesli dinle`}
                      title="Sesli dinle"
                      className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer ${
                        isThisPlaying
                          ? 'bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412]'
                          : 'text-[var(--ink-subtle)] hover:bg-[var(--surface)] hover:text-[var(--accent)]'
                      }`}
                    >
                      {isThisPlaying ? (
                        <Pause className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-current translate-x-[0.5px]" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Persistent Narration Bar on Directory */}
      {narratingProphet && (
        <aside
          aria-label="Sesli anlatım oynatıcı"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--canvas)]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => selectProphetById(narratingProphet.id)}
              className="min-w-0 flex-1 text-start cursor-pointer"
            >
              <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink)] truncate">
                <Volume2 className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                <span className="truncate">
                  {narratingProphet.nameTr} ({narratingProphet.honorific})
                </span>
              </div>
              <div className="text-xs text-[var(--ink-subtle)] tabular-nums">
                Bölüm {activeSegmentIndex + 1}/{totalSegments} · Devam ediyor
              </div>
            </button>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleTogglePlayPause(narratingProphet)}
                aria-label={isSpeaking && !isPaused ? 'Duraklat' : 'Oynat'}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412] cursor-pointer"
              >
                {isSpeaking && !isPaused ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current translate-x-[0.5px]" />
                )}
              </button>
              <button
                type="button"
                onClick={stopNarration}
                aria-label="Kapat"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
