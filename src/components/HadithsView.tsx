import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Link2,
  Pause,
  Play,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { downloadVerseCardPng } from '../data/dailyVerses';
import {
  HADITHS,
  HADITH_CATEGORIES,
  type HadithCategory,
  type HadithItem,
} from '../data/hadiths';
import type { LanguageCode } from '../types/site';

interface HadithsViewProps {
  siteName: string;
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  language: LanguageCode;
  onBeforeNarrate: () => void;
  externalStopSignal: number;
}

const RATES = [0.8, 0.9, 1, 1.15, 1.3];

function normalize(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .replace(/[âîûê]/g, (ch) => ({ â: 'a', î: 'i', û: 'u', ê: 'e' }[ch] ?? ch))
    .replace(/[‘’`'.]/g, '');
}

export function HadithsView({
  siteName,
  selectedSlug,
  onSelectSlug,
  language,
  onBeforeNarrate,
  externalStopSignal,
}: HadithsViewProps) {
  const isTr = language === 'tr';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Tümü' | HadithCategory>('Tümü');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [copiedLinkId, setCopiedLinkId] = useState<number | null>(null);

  // Speech narration state
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [rate, setRate] = useState<number>(0.9);
  const [speakingId, setSpeakingId] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(false);

  const sessionIdRef = useRef(0);
  const rateRef = useRef(rate);
  const voiceRef = useRef(selectedVoiceURI);
  const voicesRef = useRef(voices);
  const autoAdvanceRef = useRef(autoAdvance);

  rateRef.current = rate;
  voiceRef.current = selectedVoiceURI;
  voicesRef.current = voices;
  autoAdvanceRef.current = autoAdvance;

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return HADITHS.filter((h) => {
      if (category !== 'Tümü' && h.category !== category) return false;
      if (!q) return true;
      return (
        String(h.id) === q ||
        normalize(h.titleTr).includes(q) ||
        normalize(h.turkish).includes(q) ||
        normalize(h.narrator).includes(q) ||
        normalize(h.source).includes(q) ||
        normalize(h.english).includes(q) ||
        h.arabic.includes(query.trim())
      );
    });
  }, [category, query]);

  const filteredRef = useRef(filtered);
  filteredRef.current = filtered;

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
    return () => synth.removeEventListener('voiceschanged', loadVoices);
  }, [speechSupported]);

  const stopNarration = useCallback(() => {
    sessionIdRef.current += 1;
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
    setSpeakingId(null);
    setAutoAdvance(false);
  }, [speechSupported]);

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

  const speakHadith = useCallback(
    (item: HadithItem, sessionId: number, includeReflection: boolean) => {
      if (!speechSupported || sessionId !== sessionIdRef.current) return;
      const synth = window.speechSynthesis;
      synth.cancel();

      const textParts = [
        `${item.titleTr}.`,
        `${item.narrator} rivayet ediyor.`,
        item.turkish,
      ];
      if (includeReflection && item.reflection) {
        textParts.push(`Açıklama: ${item.reflection}`);
      }
      textParts.push(`Kaynak: ${item.source.split(';')[0]}.`);

      const utter = new SpeechSynthesisUtterance(textParts.join(' '));
      utter.lang = 'tr-TR';
      utter.rate = rateRef.current;

      const chosen = voicesRef.current.find(
        (v) => v.voiceURI === voiceRef.current
      );
      if (chosen) {
        utter.voice = chosen;
        utter.lang = chosen.lang;
      }

      setSpeakingId(item.id);
      setIsSpeaking(true);
      setIsPaused(false);

      utter.onend = () => {
        if (sessionId !== sessionIdRef.current) return;
        if (autoAdvanceRef.current) {
          const list = filteredRef.current;
          const idx = list.findIndex((h) => h.id === item.id);
          if (idx >= 0 && idx + 1 < list.length) {
            speakHadith(list[idx + 1], sessionId, false);
            return;
          }
        }
        setIsSpeaking(false);
        setIsPaused(false);
      };

      utter.onerror = (event) => {
        if (sessionId !== sessionIdRef.current) return;
        if (event.error === 'interrupted' || event.error === 'canceled') return;
        setIsSpeaking(false);
        setIsPaused(false);
      };

      synth.speak(utter);
    },
    [speechSupported]
  );

  const handleTogglePlay = useCallback(
    (item: HadithItem, sequential = false, includeReflection = true) => {
      if (!speechSupported) return;
      const synth = window.speechSynthesis;

      if (!sequential && speakingId === item.id && isSpeaking && !isPaused) {
        synth.pause();
        setIsPaused(true);
        return;
      }
      if (!sequential && speakingId === item.id && isSpeaking && isPaused) {
        synth.resume();
        setIsPaused(false);
        return;
      }

      onBeforeNarrate();
      setAutoAdvance(sequential);
      autoAdvanceRef.current = sequential;
      sessionIdRef.current += 1;
      speakHadith(item, sessionIdRef.current, includeReflection);
    },
    [isPaused, isSpeaking, onBeforeNarrate, speakHadith, speakingId, speechSupported]
  );

  const handleStep = useCallback(
    (delta: number) => {
      const list = filteredRef.current.length ? filteredRef.current : HADITHS;
      const currentIdx = list.findIndex((h) => h.id === speakingId);
      const nextIdx =
        currentIdx === -1
          ? 0
          : Math.min(list.length - 1, Math.max(0, currentIdx + delta));
      const target = list[nextIdx];
      if (!target) return;
      onBeforeNarrate();
      sessionIdRef.current += 1;
      speakHadith(target, sessionIdRef.current, !autoAdvanceRef.current);
    },
    [onBeforeNarrate, speakHadith, speakingId]
  );

  const handleCycleRate = () => {
    const idx = RATES.indexOf(rate);
    const nextRate = RATES[(idx + 1) % RATES.length];
    setRate(nextRate);
    rateRef.current = nextRate;

    if (speakingId !== null && isSpeaking && !isPaused) {
      const current = HADITHS.find((h) => h.id === speakingId);
      if (current) {
        sessionIdRef.current += 1;
        speakHadith(current, sessionIdRef.current, !autoAdvanceRef.current);
      }
    }
  };

  const handleCopyText = async (item: HadithItem) => {
    const text = isTr
      ? `${item.arabic}\n\n“${item.turkish}”\n— ${item.narrator} (${item.source})`
      : `${item.arabic}\n\n“${item.english}”\n— ${item.narrator} (${item.source})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopyLink = async (item: HadithItem) => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/?hadis=${item.slug}`
        : `/?hadis=${item.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLinkId(item.id);
      window.setTimeout(() => setCopiedLinkId(null), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  const handleDownloadCard = (item: HadithItem) => {
    downloadVerseCardPng(
      {
        surahNumber: item.id,
        ayahNumber: 0,
        surahNameTr: `${item.narrator} · ${item.source.split(';')[0]}`,
        arabic: item.arabic,
        textTr: item.turkish,
        textEn: item.english,
      },
      siteName,
      isTr ? item.turkish : item.english
    );
  };

  const selectedHadith = useMemo(
    () =>
      selectedSlug ? HADITHS.find((h) => h.slug === selectedSlug) ?? null : null,
    [selectedSlug]
  );

  const activeHadith = useMemo(
    () => HADITHS.find((h) => h.id === speakingId) ?? null,
    [speakingId]
  );

  // Detail View
  if (selectedHadith) {
    const prev = HADITHS.find((h) => h.id === selectedHadith.id - 1);
    const next = HADITHS.find((h) => h.id === selectedHadith.id + 1);
    const isThisPlaying =
      speakingId === selectedHadith.id && isSpeaking && !isPaused;

    return (
      <div className="mx-auto max-w-3xl px-4 pb-32 pt-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <button
            type="button"
            onClick={() => onSelectSlug(null)}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{isTr ? 'Tüm Hadisler' : 'All Hadiths'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopyText(selectedHadith)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer whitespace-nowrap"
            >
              {copiedId === selectedHadith.id ? (
                <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{isTr ? 'Metni Kopyala' : 'Copy Text'}</span>
            </button>

            <button
              type="button"
              onClick={() => void handleCopyLink(selectedHadith)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)] cursor-pointer whitespace-nowrap"
            >
              {copiedLinkId === selectedHadith.id ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">
                    {isTr ? 'Link Kopyalandı' : 'Copied'}
                  </span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span>{isTr ? 'Bağlantıyı Kopyala' : 'Copy Link'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleDownloadCard(selectedHadith)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)] cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{isTr ? 'Kartı İndir' : 'Download PNG'}</span>
            </button>
          </div>
        </div>

        <header className="mt-10 border-b border-[var(--border-hairline)] pb-8 text-center">
          <p className="text-xs font-medium text-[var(--gold)] tabular-nums">
            {String(selectedHadith.id).padStart(2, '0')} · {selectedHadith.category}
          </p>

          <h1 className="font-display mt-3 text-3xl sm:text-5xl font-medium text-[var(--ink)] text-balance">
            {selectedHadith.titleTr}
          </h1>

          <p className="font-arabic mt-7 text-3xl sm:text-4xl leading-[2.05] text-[var(--ink)]">
            {selectedHadith.arabic}
          </p>

          <p className="font-display mx-auto mt-6 max-w-2xl text-2xl leading-relaxed text-[var(--ink-muted)] italic">
            “{isTr ? selectedHadith.turkish : selectedHadith.english}”
          </p>

          <p className="mt-4 text-xs text-[var(--ink-subtle)]">
            {selectedHadith.narrator} · {selectedHadith.source}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {speechSupported ? (
              <>
                <button
                  type="button"
                  onClick={() => handleTogglePlay(selectedHadith, false, true)}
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
                        {speakingId === selectedHadith.id && isPaused
                          ? 'Devam Et'
                          : 'Sesli Dinle'}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCycleRate}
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

        <aside className="mt-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/55 p-6">
          <p className="text-xs font-medium text-[var(--gold)]">
            {isTr ? 'Kısa Açıklama ve Hikmet' : 'Reflection (Turkish)'}
          </p>
          <p className="mt-2 text-[15px] leading-[1.85] text-[var(--ink)]">
            {selectedHadith.reflection}
          </p>
        </aside>

        <nav
          aria-label="Hadis geçişi"
          className="mt-12 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6"
        >
          {prev ? (
            <button
              type="button"
              onClick={() => {
                onSelectSlug(prev.slug);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{prev.titleTr}</span>
            </button>
          ) : (
            <span />
          )}

          {next ? (
            <button
              type="button"
              onClick={() => {
                onSelectSlug(next.slug);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <span>{next.titleTr}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <span />
          )}
        </nav>

        {activeHadith && (
          <NarrationBar
            hadith={activeHadith}
            isPlaying={isSpeaking && !isPaused}
            rate={rate}
            onPrev={() => handleStep(-1)}
            onNext={() => handleStep(1)}
            onTogglePlay={() => handleTogglePlay(activeHadith, autoAdvance, !autoAdvance)}
            onCycleRate={handleCycleRate}
            onOpen={() => onSelectSlug(activeHadith.slug)}
            onClose={stopNarration}
          />
        )}
      </div>
    );
  }

  // Directory View
  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6 lg:px-8">
      <header className="border-b border-[var(--border-hairline)] pb-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--ink)]">
              {isTr ? 'Hadîs-i Şerîfler (Kırk Hadis)' : 'Selected Sahih Hadiths'}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)] max-w-2xl">
              {isTr
                ? 'Güvenilir kaynaklardan (Buhârî, Müslim, Tirmizî) seçilmiş 40 hadîs-i şerîfi okuyun, tek tek veya sırayla sesli dinleyin ve paylaşılabilir kart olarak indirin.'
                : 'Read, listen sequentially (Turkish narration), and download shareable PNG cards for 40 authentic Hadiths from Bukhari, Muslim, and Tirmidhi.'}
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-subtle)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isTr ? 'Hadis, râvî veya kaynak ara...' : 'Search hadith...'}
              aria-label={isTr ? 'Hadis ara' : 'Search hadith'}
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2 ps-9 pe-9 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear"
                className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg bg-[var(--surface)] p-1 max-w-full text-xs">
            {HADITH_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3 py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {cat === 'Tümü'
                  ? `${isTr ? 'Tümü' : 'All'} (${HADITHS.length})`
                  : cat}
              </button>
            ))}
          </div>

          {speechSupported && filtered.length > 0 && (
            <button
              type="button"
              onClick={() => handleTogglePlay(filtered[0], true, false)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>
                {isTr ? 'Tümünü Sırayla Dinle' : 'Listen All Sequentially'}
              </span>
            </button>
          )}
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-2xl text-[var(--ink)]">
            {isTr ? 'Sonuç bulunamadı' : 'No results found'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('Tümü');
            }}
            className="mt-5 rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
          >
            {isTr ? 'Filtreyi Temizle' : 'Clear Filter'}
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-hairline)]">
          {filtered.map((item) => {
            const isThisPlaying =
              speakingId === item.id && isSpeaking && !isPaused;
            return (
              <article
                key={item.id}
                className={`py-7 transition-colors ${
                  speakingId === item.id && isSpeaking
                    ? 'bg-[var(--accent)]/[0.045] -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-lg'
                    : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSlug(item.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex items-baseline gap-2.5 text-start group cursor-pointer"
                  >
                    <span className="text-xs font-medium text-[var(--gold)] tabular-nums">
                      {String(item.id).padStart(2, '0')}
                    </span>
                    <span className="font-display text-2xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {item.titleTr}
                    </span>
                  </button>

                  <div className="flex items-center gap-1">
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() => handleTogglePlay(item, false, true)}
                        aria-label={isThisPlaying ? 'Duraklat' : 'Dinle'}
                        title="Sesli dinle"
                        className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors cursor-pointer ${
                          isThisPlaying
                            ? 'bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412]'
                            : 'text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)]'
                        }`}
                      >
                        {isThisPlaying ? (
                          <Pause className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Play className="h-3.5 w-3.5 fill-current translate-x-[0.5px]" />
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => void handleCopyText(item)}
                      aria-label="Copy"
                      title="Metni kopyala"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleCopyLink(item)}
                      aria-label="Copy link"
                      title="Bağlantıyı kopyala"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)] cursor-pointer"
                    >
                      {copiedLinkId === item.id ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                      ) : (
                        <Link2 className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadCard(item)}
                      aria-label="Download PNG"
                      title="Kartı indir (PNG)"
                      className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <p className="font-arabic mt-4 text-right text-2xl sm:text-3xl leading-[2.05] text-[var(--ink)]">
                  {item.arabic}
                </p>

                <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[var(--ink-muted)]">
                  “{isTr ? item.turkish : item.english}”
                </p>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-subtle)]">
                  <span>
                    {item.narrator} · {item.source}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSlug(item.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="font-medium text-[var(--accent)] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    {isTr ? 'Açıklama ve Dinle →' : 'Read More →'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {activeHadith && (
        <NarrationBar
          hadith={activeHadith}
          isPlaying={isSpeaking && !isPaused}
          rate={rate}
          onPrev={() => handleStep(-1)}
          onNext={() => handleStep(1)}
          onTogglePlay={() => handleTogglePlay(activeHadith, autoAdvance, !autoAdvance)}
          onCycleRate={handleCycleRate}
          onOpen={() => onSelectSlug(activeHadith.slug)}
          onClose={stopNarration}
        />
      )}
    </div>
  );
}

interface NarrationBarProps {
  hadith: HadithItem;
  isPlaying: boolean;
  rate: number;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onCycleRate: () => void;
  onOpen: () => void;
  onClose: () => void;
}

function NarrationBar({
  hadith,
  isPlaying,
  rate,
  onPrev,
  onNext,
  onTogglePlay,
  onCycleRate,
  onOpen,
  onClose,
}: NarrationBarProps) {
  return (
    <aside
      aria-label="Hadis sesli oynatıcı"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--canvas)]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpen}
          className="min-w-0 flex-1 text-start cursor-pointer"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink)] truncate">
            <Volume2 className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
            <span className="truncate">{hadith.titleTr}</span>
          </div>
          <div className="text-xs text-[var(--ink-subtle)] truncate tabular-nums">
            Hadis {hadith.id} · {hadith.narrator}
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Önceki hadis"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current translate-x-[1px]" />
            )}
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Sonraki hadis"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCycleRate}
            className="hidden sm:inline-flex px-2 py-1 text-xs font-medium tabular-nums text-[var(--ink-muted)] hover:text-[var(--ink)] rounded-md hover:bg-[var(--surface)] cursor-pointer"
          >
            {rate}x
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
