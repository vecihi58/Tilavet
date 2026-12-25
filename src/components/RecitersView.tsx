import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Link2,
  Pause,
  Play,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import {
  RECITER_COUNTRIES,
  RECITER_PROFILES,
  type ReciterCountry,
  type ReciterProfile,
} from '../data/reciters';
import { getSurahMeta } from '../data/surahs';
import type { ReciterEditionId } from '../types/quran';
import type { LanguageCode } from '../types/site';

interface RecitersViewProps {
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  language: LanguageCode;
  selectedReciter: ReciterEditionId;
  onSelectReciter: (reciter: ReciterEditionId) => void;
  onListenWithReciter: (reciter: ReciterEditionId, surahNumber: number) => void;
  onBeforeSamplePlay: () => void;
  externalStopSignal: number;
}

function normalize(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .replace(/[âîûê]/g, (ch) => ({ â: 'a', î: 'i', û: 'u', ê: 'e' }[ch] ?? ch))
    .replace(/[‘’`'.]/g, '');
}

export function RecitersView({
  selectedSlug,
  onSelectSlug,
  language,
  selectedReciter,
  onSelectReciter,
  onListenWithReciter,
  onBeforeSamplePlay,
  externalStopSignal,
}: RecitersViewProps) {
  const isTr = language === 'tr';
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState<'Tümü' | ReciterCountry>('Tümü');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  // Instant Fatiha sample audio preview
  const sampleAudioRef = useRef<HTMLAudioElement | null>(null);
  const [playingId, setPlayingId] = useState<ReciterEditionId | null>(null);
  const [sampleError, setSampleError] = useState<string | null>(null);

  const stopSample = useCallback(() => {
    const audio = sampleAudioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setPlayingId(null);
    setSampleError(null);
  }, []);

  useEffect(() => {
    if (externalStopSignal > 0) {
      stopSample();
    }
  }, [externalStopSignal, stopSample]);

  useEffect(() => {
    return () => {
      if (sampleAudioRef.current) {
        sampleAudioRef.current.pause();
        sampleAudioRef.current.src = '';
      }
    };
  }, []);

  const handleToggleSample = (profile: ReciterProfile) => {
    const audio = sampleAudioRef.current;
    if (!audio) return;

    if (playingId === profile.id) {
      stopSample();
      return;
    }

    onBeforeSamplePlay();
    setSampleError(null);
    audio.src = profile.sampleAudioUrl;
    audio
      .play()
      .then(() => {
        setPlayingId(profile.id);
      })
      .catch(() => {
        setPlayingId(null);
        setSampleError(
          isTr
            ? 'Ses örneği şu an başlatılamadı. Tekrar deneyin.'
            : 'Unable to play sample right now.'
        );
      });
  };

  const handleCopyLink = async (slug: string) => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/?kari=${slug}`
        : `/?kari=${slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedSlug(slug);
      window.setTimeout(() => setCopiedSlug(null), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const selectedProfile = useMemo(
    () =>
      selectedSlug
        ? RECITER_PROFILES.find((r) => r.slug === selectedSlug) ?? null
        : null,
    [selectedSlug]
  );

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return RECITER_PROFILES.filter((item) => {
      if (country !== 'Tümü' && item.country !== country) return false;
      if (!q) return true;
      return (
        String(item.rank) === q ||
        normalize(item.nameTr).includes(q) ||
        normalize(item.country).includes(q) ||
        normalize(item.styleTr).includes(q) ||
        normalize(item.voiceTagTr).includes(q) ||
        item.nameAr.includes(query.trim())
      );
    });
  }, [country, query]);

  const activeSampleProfile = useMemo(
    () => RECITER_PROFILES.find((r) => r.id === playingId) ?? null,
    [playingId]
  );

  // Reciter Detail View
  if (selectedProfile) {
    const prev = RECITER_PROFILES.find((r) => r.rank === selectedProfile.rank - 1);
    const next = RECITER_PROFILES.find((r) => r.rank === selectedProfile.rank + 1);
    const isPlayingThis = playingId === selectedProfile.id;
    const isDefault = selectedReciter === selectedProfile.id;

    return (
      <div className="mx-auto max-w-3xl px-4 pb-28 pt-8 sm:px-6 lg:px-8">
        <audio
          ref={sampleAudioRef}
          preload="none"
          onEnded={() => setPlayingId(null)}
          onError={() => {
            setPlayingId(null);
            setSampleError(
              isTr ? 'Ses örneği yüklenemedi.' : 'Could not load audio sample.'
            );
          }}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <button
            type="button"
            onClick={() => onSelectSlug(null)}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{isTr ? 'Tüm Kâriler' : 'All Reciters'}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleCopyLink(selectedProfile.slug)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedSlug === selectedProfile.slug ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span className="text-[var(--accent)]">
                  {isTr ? 'Link Kopyalandı' : 'Link Copied'}
                </span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5" />
                <span>{isTr ? 'Bağlantıyı Kopyala' : 'Copy Link'}</span>
              </>
            )}
          </button>
        </div>

        <header className="mt-10 border-b border-[var(--border-hairline)] pb-8 text-center">
          <p className="text-xs font-medium text-[var(--gold)] tabular-nums">
            {String(selectedProfile.rank).padStart(2, '0')} ·{' '}
            {selectedProfile.country} · {selectedProfile.years}
          </p>

          <div className="font-arabic mt-3 text-4xl sm:text-5xl text-[var(--ink)]">
            {selectedProfile.nameAr}
          </div>

          <h1 className="font-display mt-2 text-3xl sm:text-5xl font-medium text-[var(--ink)] text-balance">
            {selectedProfile.nameTr}
          </h1>

          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            {selectedProfile.roleTr}
          </p>
          <p className="mt-1 text-xs text-[var(--ink-subtle)]">
            {selectedProfile.styleTr} · {selectedProfile.voiceTagTr}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleToggleSample(selectedProfile)}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isPlayingThis ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" />
                  <span>{isTr ? 'Örneği Durdur' : 'Stop Sample'}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>
                    {isTr ? 'Ses Örneği Dinle (Besmele)' : 'Play Audio Sample'}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                stopSample();
                onListenWithReciter(
                  selectedProfile.id,
                  selectedProfile.recommendedSurahs[0]?.surahNumber ?? 1
                );
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-4 py-2.5 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>
                {isTr ? 'Bu Kâri ile Okumaya Başla' : 'Read with This Reciter'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectReciter(selectedProfile.id)}
              className={`rounded-lg border px-4 py-2.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isDefault
                  ? 'border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]'
                  : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {isDefault
                ? isTr
                  ? 'Varsayılan Kâriniz'
                  : 'Default Reciter'
                : isTr
                ? 'Varsayılan Yap'
                : 'Set as Default'}
            </button>
          </div>

          {sampleError && (
            <p className="mt-3 text-xs text-red-700 dark:text-red-400">
              {sampleError}
            </p>
          )}
        </header>

        {/* Biography */}
        <section className="mt-8 space-y-5">
          {isTr ? (
            selectedProfile.bioTr.map((para, idx) => (
              <p
                key={idx}
                className="text-[16px] leading-[1.9] text-[var(--ink)]"
              >
                {para}
              </p>
            ))
          ) : (
            <p className="text-[16px] leading-[1.9] text-[var(--ink)]">
              {selectedProfile.bioEn}
            </p>
          )}
        </section>

        {/* Recommended Surahs */}
        <section className="mt-10 border-t border-[var(--border-hairline)] pt-8">
          <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
            {isTr
              ? 'Öne Çıkan Tilavet Önerileri'
              : 'Recommended Surahs to Listen'}
          </h2>
          <div className="mt-4 divide-y divide-[var(--border-hairline)]">
            {selectedProfile.recommendedSurahs.map((rec) => {
              const meta = getSurahMeta(rec.surahNumber);
              return (
                <div
                  key={rec.surahNumber}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs text-[var(--gold)] tabular-nums">
                        {String(meta.number).padStart(2, '0')}
                      </span>
                      <span className="font-display text-xl font-medium text-[var(--ink)]">
                        {meta.nameTr} {isTr ? 'Suresi' : ''}
                      </span>
                    </div>
                    {isTr && (
                      <p className="mt-0.5 ps-6 text-xs text-[var(--ink-subtle)]">
                        {rec.noteTr}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      stopSample();
                      onListenWithReciter(selectedProfile.id, meta.number);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>{isTr ? 'Dinle' : 'Listen'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Previous / Next */}
        <nav
          aria-label="Kâri geçişi"
          className="mt-12 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6"
        >
          {prev ? (
            <button
              type="button"
              onClick={() => {
                stopSample();
                onSelectSlug(prev.slug);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{prev.nameTr}</span>
            </button>
          ) : (
            <span />
          )}

          {next ? (
            <button
              type="button"
              onClick={() => {
                stopSample();
                onSelectSlug(next.slug);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <span>{next.nameTr}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <span />
          )}
        </nav>
      </div>
    );
  }

  // Directory View
  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6 lg:px-8">
      <audio
        ref={sampleAudioRef}
        preload="none"
        onEnded={() => setPlayingId(null)}
        onError={() => {
          setPlayingId(null);
          setSampleError(
            isTr ? 'Ses örneği yüklenemedi.' : 'Could not load audio sample.'
          );
        }}
      />

      <header className="border-b border-[var(--border-hairline)] pb-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--ink)]">
              {isTr
                ? 'En İyi Kur’an Okuyanlar'
                : 'World-Renowned Quran Reciters'}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)] max-w-2xl">
              {isTr
                ? 'Dünya genelinde milyonlarca müminin gönlünde yer edinmiş 12 seçkin hâfızın ses örneğini anında dinleyin, hayatlarını okuyun ve dilediğinizi varsayılan kâri olarak seçin.'
                : 'Listen to instant audio previews from 12 celebrated Quran reciters, explore their biographies, and choose your default recitation voice.'}
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-subtle)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isTr ? 'Kâri, ülke veya üslup ara...' : 'Search reciter...'}
              aria-label={isTr ? 'Kâri ara' : 'Search reciter'}
              className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] py-2 ps-9 pe-9 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Region Filter */}
        <div className="mt-5 flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg bg-[var(--surface)] p-1 w-fit max-w-full text-xs">
          {RECITER_COUNTRIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCountry(item)}
              className={`rounded-md px-3.5 py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                country === item
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {item === 'Tümü' ? (isTr ? 'Tümü (12)' : 'All (12)') : item}
            </button>
          ))}
        </div>

        {sampleError && (
          <p className="mt-3 text-xs text-red-700 dark:text-red-400">
            {sampleError}
          </p>
        )}
      </header>

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-2xl text-[var(--ink)]">
            {isTr ? 'Sonuç bulunamadı' : 'No reciters found'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCountry('Tümü');
            }}
            className="mt-5 rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
          >
            {isTr ? 'Filtreyi Temizle' : 'Clear Filter'}
          </button>
        </div>
      ) : (
        <div className="mt-2 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((reciter) => {
            const isPlayingThis = playingId === reciter.id;
            const isDefault = selectedReciter === reciter.id;

            return (
              <article
                key={reciter.id}
                className="flex flex-col justify-between border-b border-[var(--border-hairline)] py-6 group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        stopSample();
                        onSelectSlug(reciter.slug);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="min-w-0 flex-1 text-start cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-xs text-[var(--gold)] tabular-nums">
                        <span>{String(reciter.rank).padStart(2, '0')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{reciter.country}</span>
                      </div>
                      <h2 className="font-display mt-1 text-2xl font-medium leading-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {reciter.nameTr}
                      </h2>
                    </button>

                    <span className="font-arabic text-xl text-[var(--ink-muted)] shrink-0">
                      {reciter.nameAr}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-[var(--ink-subtle)]">
                    {reciter.voiceTagTr}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                    {isTr ? reciter.bioTr[0] : reciter.bioEn}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleSample(reciter)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isPlayingThis
                          ? 'bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412]'
                          : 'border border-[var(--border-hairline)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                      }`}
                    >
                      {isPlayingThis ? (
                        <>
                          <Pause className="h-3 w-3 fill-current" />
                          <span>{isTr ? 'Durdur' : 'Stop'}</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3 fill-current" />
                          <span>{isTr ? 'Örnek Dinle' : 'Preview'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectReciter(reciter.id)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        isDefault
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--ink-subtle)] hover:text-[var(--ink)] hover:bg-[var(--surface)]'
                      }`}
                    >
                      {isDefault
                        ? isTr
                          ? 'Seçili'
                          : 'Active'
                        : isTr
                        ? 'Seç'
                        : 'Select'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      stopSample();
                      onSelectSlug(reciter.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-medium text-[var(--ink-subtle)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isTr ? 'Profil →' : 'Profile →'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Minimal persistent preview indicator on directory */}
      {activeSampleProfile && (
        <aside
          aria-label="Ses örneği oynatıcı"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--canvas)]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2 text-sm font-medium text-[var(--ink)] truncate">
              <Volume2 className="h-4 w-4 text-[var(--accent)] shrink-0" />
              <span className="truncate">{activeSampleProfile.nameTr}</span>
              <span className="hidden sm:inline text-xs font-normal text-[var(--ink-subtle)]">
                · {isTr ? 'Besmele Örneği' : 'Sample'}
              </span>
            </div>
            <button
              type="button"
              onClick={stopSample}
              aria-label={isTr ? 'Durdur' : 'Stop'}
              className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
