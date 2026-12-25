import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Link2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ADHANS,
  ADHAN_CATEGORIES,
  ADHAN_DUA,
  ADHAN_WORDS,
  type AdhanCategory,
  type AdhanTrack,
} from '../data/adhans';
import { formatTime } from '../services/quranApi';
import type { LanguageCode } from '../types/site';

interface AdhanViewProps {
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  language: LanguageCode;
  onBeforePlay: () => void;
  externalStopSignal: number;
}

export function AdhanView({
  selectedSlug,
  onSelectSlug,
  language,
  onBeforePlay,
  externalStopSignal,
}: AdhanViewProps) {
  const isTr = language === 'tr';
  const [category, setCategory] = useState<'Tümü' | AdhanCategory>('Tümü');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  // Audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadedUrlRef = useRef<string>('');
  const [activeTrackId, setActiveTrackId] = useState<number>(() => {
    if (selectedSlug) {
      const match = ADHANS.find((t) => t.slug === selectedSlug);
      if (match) return match.id;
    }
    return ADHANS[0].id;
  });
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeTrack = useMemo(
    () => ADHANS.find((t) => t.id === activeTrackId) ?? ADHANS[0],
    [activeTrackId]
  );

  // Sync spotlight when URL ?ezan=<slug> changes
  useEffect(() => {
    if (!selectedSlug) return;
    const match = ADHANS.find((t) => t.slug === selectedSlug);
    if (match && match.id !== activeTrackId) {
      setActiveTrackId(match.id);
      setCurrentTime(0);
      setDuration(0);
      setErrorMsg(null);
    }
  }, [selectedSlug, activeTrackId]);

  const stopPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
    }
    setIsPlaying(false);
    setIsBuffering(false);
  }, []);

  // Honor external stop signal (Quran / Prophet / Hadith / Reciter started)
  useEffect(() => {
    if (externalStopSignal > 0) {
      stopPlayback();
    }
  }, [externalStopSignal, stopPlayback]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  const filteredTracks = useMemo(() => {
    if (category === 'Tümü') return ADHANS;
    if (category === 'Sabah Ezanı') {
      return ADHANS.filter((t) => t.isFajr || t.category === 'Sabah Ezanı');
    }
    return ADHANS.filter((t) => t.category === category);
  }, [category]);

  const startTrack = useCallback(
    (track: AdhanTrack) => {
      const audio = audioRef.current;
      if (!audio) return;

      onBeforePlay();
      setErrorMsg(null);
      setHasInteracted(true);
      setActiveTrackId(track.id);
      onSelectSlug(track.slug);
      setCurrentTime(0);
      setDuration(0);
      setIsBuffering(true);

      loadedUrlRef.current = track.audioUrl;
      audio.src = track.audioUrl;
      audio.muted = isMuted;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsBuffering(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setIsBuffering(false);
          setErrorMsg(
            isTr
              ? 'Ses başlatılamadı. Oynat tuşuna tekrar dokunun.'
              : 'Could not start audio. Tap play to retry.'
          );
        });
    },
    [isMuted, isTr, onBeforePlay, onSelectSlug]
  );

  const handleTogglePlayTrack = useCallback(
    (track: AdhanTrack) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (activeTrackId === track.id && loadedUrlRef.current === track.audioUrl) {
        if (isPlaying) {
          audio.pause();
          setIsPlaying(false);
        } else {
          onBeforePlay();
          setHasInteracted(true);
          setErrorMsg(null);
          setIsBuffering(true);
          audio
            .play()
            .then(() => {
              setIsPlaying(true);
              setIsBuffering(false);
            })
            .catch(() => {
              setIsPlaying(false);
              setIsBuffering(false);
              setErrorMsg(
                isTr
                  ? 'Ses başlatılamadı. Tekrar deneyin.'
                  : 'Unable to resume audio.'
              );
            });
        }
        return;
      }

      startTrack(track);
    },
    [activeTrackId, isPlaying, isTr, onBeforePlay, startTrack]
  );

  const handlePrevTrack = useCallback(() => {
    const idx = ADHANS.findIndex((t) => t.id === activeTrackId);
    const prev = ADHANS[(idx - 1 + ADHANS.length) % ADHANS.length];
    startTrack(prev);
  }, [activeTrackId, startTrack]);

  const handleNextTrack = useCallback(() => {
    const idx = ADHANS.findIndex((t) => t.id === activeTrackId);
    const next = ADHANS[(idx + 1) % ADHANS.length];
    startTrack(next);
  }, [activeTrackId, startTrack]);

  const handleReplay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || loadedUrlRef.current !== activeTrack.audioUrl) {
      startTrack(activeTrack);
      return;
    }
    onBeforePlay();
    audio.currentTime = 0;
    setCurrentTime(0);
    setHasInteracted(true);
    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setIsBuffering(false);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [activeTrack, onBeforePlay, startTrack]);

  const handleToggleMute = useCallback(() => {
    const next = !isMuted;
    setIsMuted(next);
    if (audioRef.current) {
      audioRef.current.muted = next;
    }
  }, [isMuted]);

  const handleSeek = useCallback((nextTime: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(nextTime)) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, []);

  const handleCopyLink = async (slug: string) => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/?ezan=${slug}`
        : `/?ezan=${slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedSlug(slug);
      window.setTimeout(() => setCopiedSlug(null), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleAudioError = () => {
    setIsPlaying(false);
    setIsBuffering(false);
    setErrorMsg(
      isTr
        ? 'Ses kaydı şu an yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.'
        : 'Unable to load this recording right now. Please try again.'
    );
  };

  const duaTrack = useMemo(
    () => ADHANS.find((t) => t.isDua) ?? ADHANS[ADHANS.length - 1],
    []
  );

  const effectiveDuration = duration > 0 ? duration : activeTrack.durationSec;
  const progressPct =
    effectiveDuration > 0
      ? Math.min(100, Math.max(0, (currentTime / effectiveDuration) * 100))
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-32 pt-10 sm:px-6 lg:px-8">
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onPlaying={() => {
          setIsBuffering(false);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={handleAudioEnded}
        onError={handleAudioError}
      />

      {/* Editorial Header */}
      <header className="border-b border-[var(--border-hairline)] pb-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[var(--gold)]">
              {isTr ? 'Namaza Çağrı · Sesli Arşiv' : 'Call to Prayer · Audio Archive'}
            </p>
            <h1 className="font-display mt-1 text-4xl font-medium tracking-tight text-[var(--ink)]">
              {isTr ? 'En Güzel Ezan Sesleri' : 'Most Beautiful Adhan Recordings'}
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-muted)]">
              {isTr
                ? 'Mekke, Medine, İstanbul makamı ve seçkin müezzinlerden canlı ezan kayıtlarını huzurla dinleyin; ezan sözlerini, anlamlarını ve ezan duasını takip edin.'
                : 'Listen to live recordings from Makkah, Madinah, Istanbul, and renowned muezzins alongside the Arabic text, transliteration, meanings, and post-adhan supplication.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleTogglePlayTrack(activeTrack)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 fill-current" />
                <span>{isTr ? 'Duraklat' : 'Pause'}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{isTr ? 'Ezanı Dinle' : 'Play Adhan'}</span>
              </>
            )}
          </button>
        </div>

        {/* Category Filter Strip */}
        <div className="mt-5 flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg bg-[var(--surface)] p-1 w-fit max-w-full text-xs">
          {ADHAN_CATEGORIES.map((item) => {
            const label =
              item === 'Tümü'
                ? isTr
                  ? `Tümü (${ADHANS.length})`
                  : `All (${ADHANS.length})`
                : isTr
                ? item
                : item === 'Haremeyn'
                ? 'Haramayn'
                : item === 'Sabah Ezanı'
                ? 'Fajr'
                : item === 'İstanbul Makamı'
                ? 'Istanbul'
                : item === 'Seçkin Müezzinler'
                ? 'Muezzins'
                : 'Dua';
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-md px-3.5 py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === item
                    ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Spotlight Active Player */}
      <section
        aria-label={isTr ? 'Seçili ezan oynatıcı' : 'Active adhan player'}
        className="border-b border-[var(--border-hairline)] py-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--gold)] tabular-nums">
              <span>{String(activeTrack.id).padStart(2, '0')}</span>
              <span aria-hidden="true">·</span>
              <span>{isTr ? activeTrack.locationTr : activeTrack.locationEn}</span>
              <span aria-hidden="true">·</span>
              <span>{activeTrack.category}</span>
            </div>

            <h2 className="font-display mt-1.5 text-3xl sm:text-4xl font-medium tracking-tight text-[var(--ink)]">
              {isTr ? activeTrack.titleTr : activeTrack.titleEn}
            </h2>

            <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
              {activeTrack.muezzin}
            </p>

            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-subtle)]">
              {isTr ? activeTrack.descriptionTr : activeTrack.descriptionEn}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrevTrack}
              aria-label={isTr ? 'Önceki kayıt' : 'Previous recording'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => handleTogglePlayTrack(activeTrack)}
              aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="h-5 w-5 fill-current translate-x-[1px]" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNextTrack}
              aria-label={isTr ? 'Sonraki kayıt' : 'Next recording'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleReplay}
              title={isTr ? 'Baştan çal' : 'Replay'}
              aria-label={isTr ? 'Baştan çal' : 'Replay'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              title={isMuted ? (isTr ? 'Sesi aç' : 'Unmute') : isTr ? 'Sessize al' : 'Mute'}
              aria-label={isMuted ? (isTr ? 'Sesi aç' : 'Unmute') : isTr ? 'Sessize al' : 'Mute'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => void handleCopyLink(activeTrack.slug)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedSlug === activeTrack.slug ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--accent)]">
                    {isTr ? 'Kopyalandı' : 'Copied'}
                  </span>
                </>
              ) : (
                <>
                  <Link2 className="h-3.5 w-3.5" />
                  <span>{isTr ? 'Paylaş' : 'Share'}</span>
                </>
              )}
            </button>

            <a
              href={activeTrack.audioUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={`${activeTrack.slug}.mp3`}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>MP3</span>
            </a>
          </div>
        </div>

        {/* Scrubber */}
        <div className="mt-6 flex items-center gap-3">
          <span className="w-10 text-xs text-[var(--ink-subtle)] tabular-nums shrink-0">
            {formatTime(currentTime)}
          </span>
          <div className="relative flex-1 flex items-center">
            <input
              type="range"
              min={0}
              max={effectiveDuration}
              step={0.5}
              value={Math.min(currentTime, effectiveDuration)}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label={isTr ? 'Kayıt konumu' : 'Track progress'}
              className="tilavet-range w-full cursor-pointer"
            />
          </div>
          <span className="w-10 text-end text-xs text-[var(--ink-subtle)] tabular-nums shrink-0">
            {formatTime(effectiveDuration)}
          </span>
        </div>

        {(isBuffering || errorMsg) && (
          <p
            className={`mt-2.5 text-xs ${
              errorMsg
                ? 'text-red-700 dark:text-red-400'
                : 'text-[var(--ink-subtle)]'
            }`}
          >
            {errorMsg ?? (isTr ? 'Ses kaydı hazırlanıyor...' : 'Buffering audio...')}
          </p>
        )}
      </section>

      {/* Track Directory Grid */}
      <section aria-label={isTr ? 'Ezan kayıtları' : 'Adhan recordings'} className="mt-2">
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTracks.map((track) => {
            const isSelected = activeTrack.id === track.id;
            const isPlayingThis = isSelected && isPlaying;

            return (
              <article
                key={track.id}
                className="flex flex-col justify-between border-b border-[var(--border-hairline)] py-6 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--gold)] tabular-nums">
                    <div className="flex items-center gap-2 min-w-0">
                      <span>{String(track.id).padStart(2, '0')}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">
                        {isTr ? track.locationTr : track.locationEn}
                      </span>
                    </div>
                    <span className="shrink-0 text-[var(--ink-subtle)]">
                      {formatTime(track.durationSec)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTogglePlayTrack(track)}
                    className="mt-1.5 w-full text-start cursor-pointer"
                  >
                    <h3
                      className={`font-display text-2xl font-medium leading-tight transition-colors ${
                        isSelected
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--ink)] group-hover:text-[var(--accent)]'
                      }`}
                    >
                      {isTr ? track.titleTr : track.titleEn}
                    </h3>
                  </button>

                  <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                    {track.muezzin}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-subtle)] line-clamp-2">
                    {isTr ? track.subtitleTr : track.subtitleEn}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleTogglePlayTrack(track)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isPlayingThis
                        ? 'bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412]'
                        : isSelected
                        ? 'border border-[var(--accent)] text-[var(--accent)]'
                        : 'border border-[var(--border-hairline)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                    }`}
                  >
                    {isPlayingThis ? (
                      <>
                        <Pause className="h-3 w-3 fill-current" />
                        <span>{isTr ? 'Duraklat' : 'Pause'}</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 fill-current" />
                        <span>{isTr ? 'Dinle' : 'Play'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleCopyLink(track.slug)}
                    className="inline-flex items-center gap-1 px-2 py-1 text-xs text-[var(--ink-subtle)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedSlug === track.slug ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span className="text-[var(--accent)]">
                          {isTr ? 'Kopyalandı' : 'Copied'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" />
                        <span>{isTr ? 'Link' : 'Link'}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Adhan Words & Supplication */}
      <section className="mt-14 grid gap-12 border-t border-[var(--border-hairline)] pt-12 lg:grid-cols-12">
        {/* Words of the Adhan */}
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-wide text-[var(--gold)]">
            {isTr ? 'Anlam ve Okunuş' : 'Words & Meaning'}
          </p>
          <h2 className="font-display mt-1 text-3xl font-medium text-[var(--ink)]">
            {isTr ? 'Ezan Sözleri ve Türkçe Anlamı' : 'Words of the Adhan'}
          </h2>
          <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
            {isTr
              ? '“Essalâtü hayrun mine’n-nevm” ifadesi yalnızca sabah ezanında “Hayye ale’l-felâh”tan sonra iki kez okunur.'
              : 'The line “Prayer is better than sleep” is recited twice exclusively during the Fajr (dawn) Adhan.'}
          </p>

          <div className="mt-6 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
            {ADHAN_WORDS.map((line) => (
              <div
                key={line.id}
                className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-[var(--gold)] tabular-nums">
                    <span>{line.repeat}×</span>
                    {line.fajrOnly && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[var(--accent)]">
                          {isTr ? 'Sabah ezanına özel' : 'Fajr only'}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-[var(--ink)]">
                    {line.transliteration}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    {isTr ? line.meaningTr : line.meaningEn}
                  </p>
                </div>

                <p
                  dir="rtl"
                  className="font-arabic text-2xl sm:text-3xl leading-relaxed text-[var(--ink)] text-end shrink-0"
                >
                  {line.arabic}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Ezan Duası */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/55 p-6 sm:p-8">
            <p className="text-xs font-medium tracking-wide text-[var(--gold)]">
              {isTr ? 'Ezan Sonrası Sünnet' : 'After the Adhan'}
            </p>
            <h2 className="font-display mt-1 text-3xl font-medium text-[var(--ink)]">
              {isTr ? 'Ezan Duası' : 'Supplication After Adhan'}
            </h2>

            <p
              dir="rtl"
              className="font-arabic mt-6 text-right text-2xl sm:text-[26px] leading-[2.1] text-[var(--ink)]"
            >
              {ADHAN_DUA.arabic}
            </p>

            <p className="mt-5 text-sm italic leading-relaxed text-[var(--ink-muted)]">
              {ADHAN_DUA.transliteration}
            </p>

            <p className="mt-4 border-t border-[var(--border-hairline)] pt-4 text-sm leading-relaxed text-[var(--ink)]">
              {isTr ? ADHAN_DUA.meaningTr : ADHAN_DUA.meaningEn}
            </p>

            <p className="mt-3 text-xs text-[var(--ink-subtle)]">
              {isTr ? ADHAN_DUA.sourceTr : ADHAN_DUA.sourceEn}
            </p>

            <button
              type="button"
              onClick={() => handleTogglePlayTrack(duaTrack)}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {activeTrack.id === duaTrack.id && isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" />
                  <span>{isTr ? 'Duayı Duraklat' : 'Pause Dua'}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{isTr ? 'Ezan Duasını Dinle' : 'Listen to Adhan Dua'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Persistent bottom audio bar once user plays an Adhan */}
      {hasInteracted && (
        <aside
          aria-label={isTr ? 'Ezan oynatıcı' : 'Adhan audio player'}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--canvas)]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
        >
          <div className="relative h-[3px] w-full bg-[var(--border-hairline)]">
            <div
              className="h-full bg-[var(--accent)] transition-[width] duration-150"
              style={{ width: `${progressPct}%` }}
            />
            <input
              type="range"
              min={0}
              max={effectiveDuration}
              step={0.5}
              value={Math.min(currentTime, effectiveDuration)}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label={isTr ? 'Ses konumu' : 'Seek'}
              className="absolute inset-0 -top-1.5 h-4 w-full opacity-0 cursor-pointer"
            />
          </div>

          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-[var(--ink)]">
                {isTr ? activeTrack.titleTr : activeTrack.titleEn}
              </div>
              <div className="truncate text-xs text-[var(--ink-subtle)]">
                {activeTrack.muezzin}
                {isBuffering ? (isTr ? ' · Yükleniyor' : ' · Loading') : ''}
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrevTrack}
                aria-label={isTr ? 'Önceki' : 'Previous'}
                className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => handleTogglePlayTrack(activeTrack)}
                aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current translate-x-[1px]" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNextTrack}
                aria-label={isTr ? 'Sonraki' : 'Next'}
                className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="hidden sm:flex flex-1 items-center justify-end gap-3 shrink-0">
              <span className="text-xs text-[var(--ink-subtle)] tabular-nums whitespace-nowrap">
                {formatTime(currentTime)} / {formatTime(effectiveDuration)}
              </span>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Sesi aç' : 'Sessize al'}
                className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  stopPlayback();
                  setHasInteracted(false);
                }}
                aria-label={isTr ? 'Kapat' : 'Close'}
                className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                stopPlayback();
                setHasInteracted(false);
              }}
              aria-label={isTr ? 'Kapat' : 'Close'}
              className="flex sm:hidden h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
