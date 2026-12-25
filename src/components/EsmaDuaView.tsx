import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Link2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { downloadVerseCardPng } from '../data/dailyVerses';
import {
  DUAS,
  DUA_CATEGORIES,
  ESMAUL_HUSNA,
  type DuaCategory,
  type DuaItem,
  type EsmaName,
} from '../data/esmaDua';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { LanguageCode } from '../types/site';

interface EsmaDuaViewProps {
  siteName: string;
  language: LanguageCode;
  initialTab?: 'esma' | 'duas';
  selectedDuaSlug: string | null;
  onSelectDuaSlug: (slug: string | null) => void;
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

export function EsmaDuaView({
  siteName,
  language,
  initialTab = 'esma',
  selectedDuaSlug,
  onSelectDuaSlug,
  onBeforeNarrate,
  externalStopSignal,
}: EsmaDuaViewProps) {
  const isTr = language === 'tr';
  const [tab, setTab] = useState<'esma' | 'duas'>(() =>
    selectedDuaSlug ? 'duas' : initialTab
  );
  const [query, setQuery] = useState('');
  const [duaCategory, setDuaCategory] = useState<'Tümü' | DuaCategory>('Tümü');
  const [activeEsmaNum, setActiveEsmaNum] = useState<number>(1);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [dhikrCounts, setDhikrCounts] = useLocalStorage<Record<number, number>>(
    'tilavet_esma_zikir_v1',
    {}
  );

  // Sync tab when navigated via ?dua=<slug>
  useEffect(() => {
    if (selectedDuaSlug) {
      setTab('duas');
      setDuaCategory('Tümü');
    }
  }, [selectedDuaSlug]);

  // Speech synthesis state
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [rate, setRate] = useState<number>(0.9);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null); // 'esma-1' | 'dua-5'
  const [speakingLabel, setSpeakingLabel] = useState<string>('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(false);

  const sessionRef = useRef(0);
  const rateRef = useRef(rate);
  const autoAdvanceRef = useRef(autoAdvance);
  rateRef.current = rate;
  autoAdvanceRef.current = autoAdvance;

  const filteredEsma = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return ESMAUL_HUSNA;
    return ESMAUL_HUSNA.filter(
      (item) =>
        String(item.number) === q ||
        normalize(item.nameTr).includes(q) ||
        normalize(item.meaningTr).includes(q) ||
        normalize(item.meaningEn).includes(q) ||
        item.arabic.includes(query.trim())
    );
  }, [query]);

  const filteredDuas = useMemo(() => {
    const q = normalize(query.trim());
    return DUAS.filter((item) => {
      if (duaCategory !== 'Tümü' && item.category !== duaCategory) return false;
      if (!q) return true;
      return (
        normalize(item.titleTr).includes(q) ||
        normalize(item.meaningTr).includes(q) ||
        normalize(item.transliteration).includes(q) ||
        normalize(item.category).includes(q) ||
        item.arabic.includes(query.trim())
      );
    });
  }, [duaCategory, query]);

  const filteredEsmaRef = useRef(filteredEsma);
  const filteredDuasRef = useRef(filteredDuas);
  filteredEsmaRef.current = filteredEsma;
  filteredDuasRef.current = filteredDuas;

  const stopSpeech = useCallback(() => {
    sessionRef.current += 1;
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeakingKey(null);
    setSpeakingLabel('');
    setIsSpeaking(false);
    setIsPaused(false);
    setAutoAdvance(false);
  }, [speechSupported]);

  useEffect(() => {
    if (externalStopSignal > 0) {
      stopSpeech();
    }
  }, [externalStopSignal, stopSpeech]);

  useEffect(() => {
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported]);

  const pickTurkishVoice = useCallback((): SpeechSynthesisVoice | null => {
    if (!speechSupported) return null;
    const list = window.speechSynthesis.getVoices();
    const tr = list.find((v) => v.lang.toLowerCase().startsWith('tr'));
    return tr ?? null;
  }, [speechSupported]);

  const speakEsmaItem = useCallback(
    (item: EsmaName, sequential: boolean) => {
      if (!speechSupported) return;
      onBeforeNarrate();
      sessionRef.current += 1;
      const mySession = sessionRef.current;
      window.speechSynthesis.cancel();

      const text = isTr
        ? `${item.nameTr}. ${item.meaningTr}. ${item.reflectionTr}`
        : `${item.nameTr}. ${item.meaningEn}.`;

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = isTr ? 'tr-TR' : 'en-US';
      const voice = isTr ? pickTurkishVoice() : null;
      if (voice) utter.voice = voice;
      utter.rate = rateRef.current;

      setActiveEsmaNum(item.number);
      setSpeakingKey(`esma-${item.number}`);
      setSpeakingLabel(`${item.number}. ${item.nameTr}`);
      setIsSpeaking(true);
      setIsPaused(false);
      setAutoAdvance(sequential);

      utter.onend = () => {
        if (sessionRef.current !== mySession) return;
        if (autoAdvanceRef.current) {
          const pool = filteredEsmaRef.current;
          const idx = pool.findIndex((e) => e.number === item.number);
          const next = pool[idx + 1];
          if (next) {
            window.setTimeout(() => {
              if (sessionRef.current === mySession) {
                speakEsmaItem(next, true);
              }
            }, 450);
            return;
          }
        }
        setSpeakingKey(null);
        setIsSpeaking(false);
        setIsPaused(false);
        setAutoAdvance(false);
      };

      utter.onerror = () => {
        if (sessionRef.current !== mySession) return;
        setSpeakingKey(null);
        setIsSpeaking(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utter);
    },
    [isTr, onBeforeNarrate, pickTurkishVoice, speechSupported]
  );

  const speakDuaItem = useCallback(
    (item: DuaItem, sequential: boolean) => {
      if (!speechSupported) return;
      onBeforeNarrate();
      sessionRef.current += 1;
      const mySession = sessionRef.current;
      window.speechSynthesis.cancel();

      const text = isTr
        ? `${item.titleTr}. Okunuşu: ${item.transliteration}. Anlamı: ${item.meaningTr}`
        : `${item.titleEn}. ${item.meaningEn}`;

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = isTr ? 'tr-TR' : 'en-US';
      const voice = isTr ? pickTurkishVoice() : null;
      if (voice) utter.voice = voice;
      utter.rate = rateRef.current;

      onSelectDuaSlug(item.slug);
      setSpeakingKey(`dua-${item.id}`);
      setSpeakingLabel(isTr ? item.titleTr : item.titleEn);
      setIsSpeaking(true);
      setIsPaused(false);
      setAutoAdvance(sequential);

      utter.onend = () => {
        if (sessionRef.current !== mySession) return;
        if (autoAdvanceRef.current) {
          const pool = filteredDuasRef.current;
          const idx = pool.findIndex((d) => d.id === item.id);
          const next = pool[idx + 1];
          if (next) {
            window.setTimeout(() => {
              if (sessionRef.current === mySession) {
                speakDuaItem(next, true);
              }
            }, 600);
            return;
          }
        }
        setSpeakingKey(null);
        setIsSpeaking(false);
        setIsPaused(false);
        setAutoAdvance(false);
      };

      utter.onerror = () => {
        if (sessionRef.current !== mySession) return;
        setSpeakingKey(null);
        setIsSpeaking(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utter);
    },
    [isTr, onBeforeNarrate, onSelectDuaSlug, pickTurkishVoice, speechSupported]
  );

  const handleTogglePause = () => {
    if (!speechSupported || !isSpeaking) return;
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  };

  const handleCycleRate = () => {
    const idx = RATES.indexOf(rate);
    setRate(RATES[(idx + 1) % RATES.length]);
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const activeEsma = useMemo(
    () => ESMAUL_HUSNA.find((e) => e.number === activeEsmaNum) ?? ESMAUL_HUSNA[0],
    [activeEsmaNum]
  );

  const activeEsmaCount = dhikrCounts[activeEsma.number] ?? 0;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-32 pt-10 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-[var(--border-hairline)] pb-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[var(--gold)]">
              {isTr ? '99 İsim ve Seçkin Dualar' : '99 Names & Supplications'}
            </p>
            <h1 className="font-display mt-1 text-4xl font-medium tracking-tight text-[var(--ink)]">
              {isTr
                ? 'Esmaü’l-Hüsna ve Sesli Dualar'
                : '99 Names of Allah & Audio Duas'}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-muted)]">
              {isTr
                ? 'Allah’ın 99 güzel ismini Arapça yazılışı, okunuşu ve anlamıyla tefekkür edin; sabah-akşam, şifa ve bereket dualarını sesli dinleyin.'
                : 'Contemplate the 99 Names of Allah with transliteration and meanings, and listen to authentic prayers for daily life.'}
            </p>
          </div>

          {speechSupported && (
            <button
              type="button"
              onClick={() => {
                if (tab === 'esma' && filteredEsma.length > 0) {
                  speakEsmaItem(filteredEsma[0], true);
                } else if (tab === 'duas' && filteredDuas.length > 0) {
                  speakDuaItem(filteredDuas[0], true);
                }
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>
                {isTr ? 'Tümünü Sırayla Dinle' : 'Listen Sequentially'}
              </span>
            </button>
          )}
        </div>

        {/* Main Tab Switcher + Search */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-1 rounded-lg bg-[var(--surface)] p-1 text-xs w-fit">
            <button
              type="button"
              onClick={() => {
                setTab('esma');
                onSelectDuaSlug(null);
              }}
              className={`rounded-md px-4 py-1.5 font-medium transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'esma'
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {isTr ? 'Esmaü’l-Hüsna (99)' : '99 Names'}
            </button>
            <button
              type="button"
              onClick={() => setTab('duas')}
              className={`rounded-md px-4 py-1.5 font-medium transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'duas'
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {isTr ? `Sesli Dualar (${DUAS.length})` : `Duas (${DUAS.length})`}
            </button>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-subtle)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                tab === 'esma'
                  ? isTr
                    ? 'İsim veya anlam ara...'
                    : 'Search name or meaning...'
                  : isTr
                  ? 'Dua veya konu ara...'
                  : 'Search dua...'
              }
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2 ps-9 pe-9 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Temizle"
                className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Dua Category Filter */}
        {tab === 'duas' && (
          <div className="mt-4 flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg bg-[var(--surface)] p-1 text-xs w-fit max-w-full">
            {DUA_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setDuaCategory(cat)}
                className={`rounded-md px-3 py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  duaCategory === cat
                    ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {cat === 'Tümü' ? (isTr ? 'Tümü' : 'All') : cat}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ESMAÜ'L-HÜSNA TAB */}
      {tab === 'esma' && (
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Spotlight Active Name & Zikir Counter */}
          <aside className="lg:col-span-4 lg:order-2">
            <div className="sticky top-24 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/55 p-6 text-center">
              <p className="text-xs font-medium text-[var(--gold)] tabular-nums">
                {String(activeEsma.number).padStart(2, '0')} / 99
              </p>
              <div className="font-arabic mt-4 text-5xl text-[var(--ink)]">
                {activeEsma.arabic}
              </div>
              <h2 className="font-display mt-3 text-3xl font-medium text-[var(--ink)]">
                {activeEsma.nameTr}
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-muted)]">
                {isTr ? activeEsma.meaningTr : activeEsma.meaningEn}
              </p>
              {isTr && (
                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-subtle)]">
                  {activeEsma.reflectionTr}
                </p>
              )}

              {/* Built-in quiet zikir counter */}
              <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
                <p className="text-xs text-[var(--ink-subtle)] tabular-nums">
                  {isTr ? 'Önerilen zikir' : 'Suggested count'}:{' '}
                  {activeEsma.dhikrCount}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setDhikrCounts((prev) => ({
                      ...prev,
                      [activeEsma.number]: (prev[activeEsma.number] ?? 0) + 1,
                    }))
                  }
                  className="mt-3 flex w-full flex-col items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] py-5 hover:border-[var(--accent)] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span className="font-display text-4xl font-medium text-[var(--accent)] tabular-nums">
                    {activeEsmaCount}
                  </span>
                  <span className="mt-1 text-[11px] text-[var(--ink-subtle)]">
                    {isTr ? 'Saymak için dokun' : 'Tap to count'}
                  </span>
                </button>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDhikrCounts((prev) => ({
                        ...prev,
                        [activeEsma.number]: 0,
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs text-[var(--ink-subtle)] hover:bg-[var(--canvas)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{isTr ? 'Sıfırla' : 'Reset'}</span>
                  </button>
                  {speechSupported && (
                    <button
                      type="button"
                      onClick={() => {
                        if (speakingKey === `esma-${activeEsma.number}`) {
                          stopSpeech();
                        } else {
                          speakEsmaItem(activeEsma, false);
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] cursor-pointer"
                    >
                      {speakingKey === `esma-${activeEsma.number}` ? (
                        <>
                          <Pause className="h-3 w-3 fill-current" />
                          <span>{isTr ? 'Durdur' : 'Stop'}</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3 fill-current" />
                          <span>{isTr ? 'Sesli Dinle' : 'Listen'}</span>
                        </>
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      downloadVerseCardPng(
                        {
                          surahNumber: activeEsma.number,
                          ayahNumber: 99,
                          surahNameTr: activeEsma.nameTr,
                          arabic: activeEsma.arabic,
                          textTr: activeEsma.meaningTr,
                          textEn: activeEsma.meaningEn,
                        },
                        siteName,
                        isTr ? activeEsma.meaningTr : activeEsma.meaningEn
                      )
                    }
                    title={isTr ? 'Kart indir' : 'Download card'}
                    className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs text-[var(--ink-subtle)] hover:bg-[var(--canvas)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* 99 Names Grid */}
          <div className="lg:col-span-8 lg:order-1 grid gap-x-6 sm:grid-cols-2 border-t border-[var(--border-hairline)]">
            {filteredEsma.map((item) => {
              const selected = item.number === activeEsma.number;
              const isPlayingThis = speakingKey === `esma-${item.number}`;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => setActiveEsmaNum(item.number)}
                  className={`flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] py-4 px-2 text-start transition-colors cursor-pointer rounded-md ${
                    selected
                      ? 'bg-[var(--surface)]/75'
                      : 'hover:bg-[var(--surface)]/40'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-[var(--gold)] tabular-nums">
                      <span>{String(item.number).padStart(2, '0')}</span>
                      {isPlayingThis && (
                        <Volume2 className="h-3 w-3 text-[var(--accent)]" />
                      )}
                    </div>
                    <div
                      className={`font-display text-xl font-medium truncate ${
                        selected ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                      }`}
                    >
                      {item.nameTr}
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--ink-subtle)] line-clamp-1">
                      {isTr ? item.meaningTr : item.meaningEn}
                    </p>
                  </div>
                  <span className="font-arabic text-2xl text-[var(--ink)] shrink-0">
                    {item.arabic}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* DUALAR TAB */}
      {tab === 'duas' && (
        <div className="mt-6 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
          {filteredDuas.length === 0 ? (
            <p className="py-12 text-center text-sm text-[var(--ink-subtle)]">
              {isTr ? 'Sonuç bulunamadı.' : 'No prayers found.'}
            </p>
          ) : (
            filteredDuas.map((dua) => {
              const isSelected = selectedDuaSlug === dua.slug;
              const isPlayingThis = speakingKey === `dua-${dua.id}`;
              const shareUrl =
                typeof window !== 'undefined'
                  ? `${window.location.origin}/?dua=${dua.slug}`
                  : `/?dua=${dua.slug}`;

              return (
                <article
                  key={dua.id}
                  id={`dua-${dua.slug}`}
                  className={`py-8 px-3 -mx-3 rounded-xl transition-colors ${
                    isSelected ? 'bg-[var(--surface)]/60' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--gold)]">
                    <div className="flex items-center gap-2">
                      <span>{String(dua.id).padStart(2, '0')}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dua.category}</span>
                    </div>
                    <span className="text-[var(--ink-subtle)]">
                      {dua.recommendedCount}
                    </span>
                  </div>

                  <h2 className="font-display mt-1.5 text-2xl sm:text-3xl font-medium text-[var(--ink)]">
                    {isTr ? dua.titleTr : dua.titleEn}
                  </h2>

                  <p
                    dir="rtl"
                    className="font-arabic mt-5 text-right text-2xl sm:text-3xl leading-[2.1] text-[var(--ink)]"
                  >
                    {dua.arabic}
                  </p>

                  <p className="mt-4 text-sm italic leading-relaxed text-[var(--ink-muted)]">
                    {dua.transliteration}
                  </p>

                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink)]">
                    {isTr ? dua.meaningTr : dua.meaningEn}
                  </p>

                  <p className="mt-2 text-xs text-[var(--ink-subtle)]">
                    {dua.sourceTr}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() => {
                          if (isPlayingThis) {
                            stopSpeech();
                          } else {
                            speakDuaItem(dua, false);
                          }
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isPlayingThis
                            ? 'bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412]'
                            : 'border border-[var(--border-hairline)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                        }`}
                      >
                        {isPlayingThis ? (
                          <>
                            <Pause className="h-3.5 w-3.5 fill-current" />
                            <span>{isTr ? 'Durdur' : 'Stop'}</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-current" />
                            <span>{isTr ? 'Sesli Dinle' : 'Listen'}</span>
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        void handleCopy(
                          `text-${dua.id}`,
                          `${dua.titleTr}\n\n${dua.arabic}\n\n${dua.transliteration}\n\n${dua.meaningTr}\n(${dua.sourceTr})\n${shareUrl}`
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-2 text-xs text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
                    >
                      {copiedKey === `text-${dua.id}` ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                          <span className="text-[var(--accent)]">
                            {isTr ? 'Kopyalandı' : 'Copied'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{isTr ? 'Kopyala' : 'Copy'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleCopy(`link-${dua.id}`, shareUrl)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-2 text-xs text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
                    >
                      {copiedKey === `link-${dua.id}` ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                          <span className="text-[var(--accent)]">
                            {isTr ? 'Link Kopyalandı' : 'Copied'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Link2 className="h-3.5 w-3.5" />
                          <span>{isTr ? 'Bağlantı' : 'Link'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        downloadVerseCardPng(
                          {
                            surahNumber: dua.id,
                            ayahNumber: 1,
                            surahNameTr: dua.titleTr,
                            arabic: dua.arabic,
                            textTr: dua.meaningTr,
                            textEn: dua.meaningEn,
                          },
                          siteName,
                          isTr ? dua.meaningTr : dua.meaningEn
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-2 text-xs text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{isTr ? 'Kart' : 'Card'}</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      )}

      {/* Persistent bottom speech narration bar */}
      {isSpeaking && (
        <aside
          aria-label="Sesli okuma oynatıcı"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--canvas)]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2 text-sm font-medium text-[var(--ink)] truncate">
              <Volume2 className="h-4 w-4 text-[var(--accent)] shrink-0" />
              <span className="truncate">{speakingLabel}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleTogglePause}
                aria-label={isPaused ? 'Devam et' : 'Duraklat'}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                {isPaused ? (
                  <Play className="h-4 w-4 fill-current translate-x-[1px]" />
                ) : (
                  <Pause className="h-4 w-4 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={handleCycleRate}
                className="rounded-md px-2 py-1 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] tabular-nums cursor-pointer"
              >
                {rate}x
              </button>

              <button
                type="button"
                onClick={stopSpeech}
                aria-label="Durdur"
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
