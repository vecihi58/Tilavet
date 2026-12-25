import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Repeat,
  Repeat1,
  X,
} from 'lucide-react';
import { RECITERS } from '../data/surahs';
import { formatTime } from '../services/quranApi';
import type {
  AudioPhase,
  ReciterEditionId,
  RepeatMode,
} from '../types/quran';

interface AudioPlayerBarProps {
  surahNameTr: string;
  surahNumber: number;
  ayahNumber: number;
  totalAyahs: number;
  reciter: ReciterEditionId;
  phase: AudioPhase;
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  repeatMode: RepeatMode;
  playbackRate: number;
  errorMessage: string | null;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (time: number) => void;
  onCycleRepeat: () => void;
  onCycleRate: () => void;
  onOpenCurrentSurah: () => void;
  onClose: () => void;
}

const REPEAT_LABELS: Record<RepeatMode, string> = {
  off: 'Tekrar kapalı',
  ayah: 'Ayeti tekrarla',
  surah: 'Sureyi tekrarla',
};

export function AudioPlayerBar({
  surahNameTr,
  ayahNumber,
  totalAyahs,
  reciter,
  phase,
  isPlaying,
  isBuffering,
  currentTime,
  duration,
  repeatMode,
  playbackRate,
  errorMessage,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onCycleRepeat,
  onCycleRate,
  onOpenCurrentSurah,
  onClose,
}: AudioPlayerBarProps) {
  const reciterName =
    phase === 'translation'
      ? 'Türkçe Meal (Diyanet Vakfı)'
      : RECITERS.find((r) => r.id === reciter)?.name ?? 'Kâri';

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  return (
    <aside
      aria-label="Sesli tilavet oynatıcı"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-hairline)] bg-[var(--canvas)]/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
    >
      {/* Thin interactive progress track */}
      <div className="relative h-[3px] w-full bg-[var(--border-hairline)]">
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-150"
          style={{ width: `${progressPct}%` }}
        />
        <input
          type="range"
          min={0}
          max={duration || 100}
          step={0.1}
          value={Math.min(currentTime, duration || 100)}
          onChange={(e) => onSeek(Number(e.target.value))}
          aria-label="Ses konumu"
          className="absolute inset-0 h-4 -top-1.5 w-full opacity-0 cursor-pointer"
        />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Track information */}
        <button
          type="button"
          onClick={onOpenCurrentSurah}
          className="min-w-0 flex-1 text-left cursor-pointer group"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink)] truncate group-hover:text-[var(--accent)] transition-colors">
            <span className="truncate">{surahNameTr}</span>
            <span aria-hidden="true" className="text-[var(--ink-subtle)]">
              ·
            </span>
            <span className="tabular-nums text-[var(--ink-muted)] shrink-0">
              {ayahNumber}/{totalAyahs}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--ink-subtle)] truncate">
            {errorMessage ? (
              <span className="text-red-700 dark:text-red-400 truncate">
                {errorMessage}
              </span>
            ) : (
              <>
                <span className="truncate">{reciterName}</span>
                {phase === 'translation' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="shrink-0 text-[var(--accent)]">Meal</span>
                  </>
                )}
                {isBuffering && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="shrink-0">Yükleniyor</span>
                  </>
                )}
              </>
            )}
          </div>
        </button>

        {/* Playback controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Önceki ayet"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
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
            aria-label="Sonraki ayet"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Time & utility controls */}
        <div className="hidden sm:flex flex-1 items-center justify-end gap-3 shrink-0">
          <span className="text-xs text-[var(--ink-subtle)] tabular-nums whitespace-nowrap">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>

          <button
            type="button"
            onClick={onCycleRate}
            title="Oynatma hızı"
            className="px-2 py-1 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] rounded-md hover:bg-[var(--surface)] transition-colors tabular-nums cursor-pointer whitespace-nowrap"
          >
            {playbackRate}x
          </button>

          <button
            type="button"
            onClick={onCycleRepeat}
            title={REPEAT_LABELS[repeatMode]}
            aria-label={REPEAT_LABELS[repeatMode]}
            className={`flex h-8 w-8 items-center justify-center rounded-md transition-colors cursor-pointer ${
              repeatMode !== 'off'
                ? 'text-[var(--accent)] bg-[var(--surface)]'
                : 'text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
            }`}
          >
            {repeatMode === 'ayah' ? (
              <Repeat1 className="h-4 w-4" />
            ) : (
              <Repeat className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Oynatıcıyı kapat"
            className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Oynatıcıyı kapat"
          className="flex sm:hidden h-8 w-8 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--surface)] transition-colors cursor-pointer shrink-0"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
