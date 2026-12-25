import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Sparkles,
} from 'lucide-react';
import { DUAS } from '../data/esmaDua';
import {
  RELIGIOUS_DAYS,
  formatTurkishLongDate,
  getNextUpcomingDay,
  type ReligiousDay,
  type ReligiousDayCategory,
} from '../data/religiousDays';
import { getSurahMeta } from '../data/surahs';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { LanguageCode } from '../types/site';

interface ReligiousDaysViewProps {
  language: LanguageCode;
  onOpenSurah: (surahNumber: number, ayahNumber?: number) => void;
  onOpenDua: (duaSlug: string) => void;
}

type YearFilter = 'upcoming' | '2026' | '2027';

function getCountdownParts(targetIso: string, nowMs: number) {
  const [y, m, d] = targetIso.split('-').map(Number);
  const targetMs = new Date(y, m - 1, d, 0, 0, 0).getTime();
  const diff = Math.max(0, targetMs - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isToday: diff === 0 };
}

export function ReligiousDaysView({
  language,
  onOpenSurah,
  onOpenDua,
}: ReligiousDaysViewProps) {
  const isTr = language === 'tr';
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [yearFilter, setYearFilter] = useState<YearFilter>('upcoming');
  const [categoryFilter, setCategoryFilter] = useState<
    'Tümü' | ReligiousDayCategory
  >('Tümü');
  const [checkedTips, setCheckedTips] = useLocalStorage<Record<string, boolean>>(
    'tilavet_worship_tips_v1',
    {}
  );

  // Tick live countdown every second
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const nextDay = useMemo(() => getNextUpcomingDay(new Date(nowMs)), [nowMs]);
  const [selectedDayId, setSelectedDayId] = useState<string>(nextDay.id);

  const selectedDay: ReligiousDay = useMemo(
    () => RELIGIOUS_DAYS.find((d) => d.id === selectedDayId) ?? nextDay,
    [selectedDayId, nextDay]
  );

  const countdown = useMemo(
    () => getCountdownParts(nextDay.dateIso, nowMs),
    [nextDay.dateIso, nowMs]
  );

  const startOfTodayMs = useMemo(() => {
    const d = new Date(nowMs);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  }, [nowMs]);

  const filteredDays = useMemo(() => {
    return RELIGIOUS_DAYS.filter((item) => {
      if (categoryFilter !== 'Tümü' && item.category !== categoryFilter) {
        return false;
      }
      if (yearFilter === '2026') return item.year === 2026;
      if (yearFilter === '2027') return item.year === 2027;
      // upcoming
      const [y, m, d] = item.dateIso.split('-').map(Number);
      const ts = new Date(y, m - 1, d).getTime();
      return ts >= startOfTodayMs;
    });
  }, [categoryFilter, startOfTodayMs, yearFilter]);

  const toggleTip = (key: string) => {
    setCheckedTips((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-[var(--border-hairline)] pb-6">
        <p className="text-xs font-medium tracking-wide text-[var(--gold)]">
          {isTr
            ? 'Diyanet Takvimine Göre · 2026–2027'
            : 'Sacred Islamic Calendar · 2026–2027'}
        </p>
        <h1 className="font-display mt-1 text-4xl font-medium tracking-tight text-[var(--ink)]">
          {isTr
            ? 'Dini Günler ve Geceler Takvimi'
            : 'Religious Days & Sacred Nights'}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[var(--ink-muted)]">
          {isTr
            ? 'Kandiller, Ramazan ve bayramlara kalan süreyi canlı takip edin; her mübarek gün için önerilen surelere ve dualara tek dokunuşla ulaşın.'
            : 'Track live countdowns to sacred nights, Ramadan, and Eid alongside recommended Surahs and supplications.'}
        </p>
      </header>

      {/* Live Countdown Spotlight */}
      <section
        aria-label={isTr ? 'Yaklaşan mübarek gün geri sayım' : 'Upcoming countdown'}
        className="border-b border-[var(--border-hairline)] py-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[var(--accent)] font-medium">
              <Calendar className="h-3.5 w-3.5" />
              <span>
                {countdown.isToday
                  ? isTr
                    ? 'Bugün mübarek gün!'
                    : 'Today is the blessed day!'
                  : isTr
                  ? 'En Yakın Mübarek Gün'
                  : 'Next Upcoming Occasion'}
              </span>
            </div>
            <h2 className="font-display mt-1.5 text-3xl sm:text-4xl font-medium text-[var(--ink)]">
              {isTr ? nextDay.titleTr : nextDay.titleEn}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {formatTurkishLongDate(nextDay.dateIso)} · {nextDay.hijriDateTr}
            </p>
            <button
              type="button"
              onClick={() => setSelectedDayId(nextDay.id)}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
            >
              <span>
                {isTr ? 'Önerilen sure ve duaları gör' : 'View recommended readings'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Minimal tabular-nums countdown */}
          {!countdown.isToday && (
            <div className="grid grid-cols-4 gap-4 sm:gap-6 border-t pt-5 lg:border-t-0 lg:border-s lg:pt-0 lg:ps-8 border-[var(--border-hairline)] shrink-0">
              {[
                { val: countdown.days, labelTr: 'Gün', labelEn: 'Days' },
                { val: countdown.hours, labelTr: 'Saat', labelEn: 'Hours' },
                { val: countdown.minutes, labelTr: 'Dakika', labelEn: 'Min' },
                { val: countdown.seconds, labelTr: 'Saniye', labelEn: 'Sec' },
              ].map((unit) => (
                <div key={unit.labelTr} className="text-center">
                  <div className="font-display text-3xl sm:text-4xl font-medium text-[var(--ink)] tabular-nums">
                    {String(unit.val).padStart(2, '0')}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--ink-subtle)]">
                    {isTr ? unit.labelTr : unit.labelEn}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-[var(--surface)] p-1 text-xs">
          {(
            [
              { id: 'upcoming', label: isTr ? 'Yaklaşanlar' : 'Upcoming' },
              { id: '2027', label: '2027' },
              { id: '2026', label: '2026' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setYearFilter(tab.id)}
              className={`rounded-md px-3.5 py-1.5 font-medium transition-colors cursor-pointer whitespace-nowrap ${
                yearFilter === tab.id
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg bg-[var(--surface)] p-1 text-xs max-w-full">
          {(
            ['Tümü', 'Kandil', 'Ramazan & Bayram', 'Mübarek Gün'] as const
          ).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-md px-3 py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Calendar List + Selected Day Guide */}
      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        {/* Calendar List */}
        <div className="lg:col-span-7 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
          {filteredDays.length === 0 ? (
            <p className="py-10 text-sm text-[var(--ink-subtle)]">
              {isTr
                ? 'Bu filtrede kayıt bulunamadı.'
                : 'No entries match this filter.'}
            </p>
          ) : (
            filteredDays.map((day) => {
              const [y, m, d] = day.dateIso.split('-').map(Number);
              const dayMs = new Date(y, m - 1, d).getTime();
              const isPast = dayMs < startOfTodayMs;
              const isSelected = selectedDay.id === day.id;
              const isNext = nextDay.id === day.id;
              const diffDays = Math.ceil(
                (dayMs - startOfTodayMs) / (1000 * 60 * 60 * 24)
              );

              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => setSelectedDayId(day.id)}
                  className={`flex w-full items-center justify-between gap-4 py-4 px-2 text-start transition-colors cursor-pointer rounded-md ${
                    isSelected
                      ? 'bg-[var(--surface)]/80'
                      : 'hover:bg-[var(--surface)]/45'
                  } ${isPast ? 'opacity-65' : ''}`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--gold)]">
                      <span>{day.hijriDateTr}</span>
                      <span aria-hidden="true">·</span>
                      <span>{day.category}</span>
                    </div>
                    <h3
                      className={`font-display mt-0.5 text-xl sm:text-2xl font-medium ${
                        isSelected || isNext
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--ink)]'
                      }`}
                    >
                      {isTr ? day.titleTr : day.titleEn}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--ink-subtle)]">
                      {formatTurkishLongDate(day.dateIso)}
                    </p>
                  </div>

                  <div className="text-end shrink-0 tabular-nums">
                    {isPast ? (
                      <span className="text-xs text-[var(--ink-subtle)]">
                        {isTr ? 'Geçti' : 'Passed'}
                      </span>
                    ) : diffDays === 0 ? (
                      <span className="text-xs font-semibold text-[var(--accent)]">
                        {isTr ? 'Bugün' : 'Today'}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-[var(--ink-muted)]">
                        {diffDays} {isTr ? 'gün kaldı' : 'days left'}
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Selected Day Guidance */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)]/55 p-6">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--gold)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {selectedDay.hijriDateTr} · {selectedDay.category}
              </span>
            </div>

            <h3 className="font-display mt-1.5 text-3xl font-medium text-[var(--ink)]">
              {isTr ? selectedDay.titleTr : selectedDay.titleEn}
            </h3>
            <p className="mt-1 text-xs text-[var(--ink-subtle)]">
              {formatTurkishLongDate(selectedDay.dateIso)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
              {isTr ? selectedDay.summaryTr : selectedDay.summaryEn}
            </p>

            {/* Recommended Surahs */}
            <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-subtle)]">
                {isTr ? 'Önerilen Sure ve Ayetler' : 'Recommended Surahs'}
              </h4>
              <div className="mt-3 space-y-2">
                {selectedDay.recommendedSurahs.map((ref) => {
                  const meta = getSurahMeta(ref.surahNumber);
                  return (
                    <button
                      key={`${ref.surahNumber}-${ref.ayahNumber ?? 1}`}
                      type="button"
                      onClick={() => onOpenSurah(ref.surahNumber, ref.ayahNumber ?? 1)}
                      className="flex w-full items-center justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-start hover:border-[var(--accent)] transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[var(--ink)] truncate">
                          {meta.nameTr}{' '}
                          {ref.ayahNumber && ref.ayahNumber > 1
                            ? `· ${ref.ayahNumber}. Ayet`
                            : 'Suresi'}
                        </div>
                        <div className="text-xs text-[var(--ink-subtle)] truncate">
                          {ref.noteTr}
                        </div>
                      </div>
                      <BookOpen className="h-4 w-4 text-[var(--accent)] shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recommended Duas */}
            <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-subtle)]">
                {isTr ? 'Önerilen Dualar' : 'Recommended Supplications'}
              </h4>
              <div className="mt-3 space-y-2">
                {selectedDay.recommendedDuaSlugs.map((slug) => {
                  const dua = DUAS.find((d) => d.slug === slug);
                  if (!dua) return null;
                  return (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => onOpenDua(slug)}
                      className="flex w-full items-center justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-start hover:border-[var(--accent)] transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-medium text-[var(--ink)] truncate">
                        {isTr ? dua.titleTr : dua.titleEn}
                      </span>
                      <ArrowRight className="h-4 w-4 text-[var(--accent)] shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Worship Checklist */}
            <div className="mt-6 border-t border-[var(--border-hairline)] pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-subtle)]">
                {isTr ? 'İbadet ve Tefekkür Notları' : 'Reflection Checklist'}
              </h4>
              <ul className="mt-3 space-y-2">
                {selectedDay.worshipTipsTr.map((tip, idx) => {
                  const key = `${selectedDay.id}-${idx}`;
                  const done = Boolean(checkedTips[key]);
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() => toggleTip(key)}
                        className="flex w-full items-start gap-2.5 text-start text-xs leading-relaxed cursor-pointer group"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            done
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-[#fbf9f5] dark:text-[#111412]'
                              : 'border-[var(--border-hairline)] bg-[var(--canvas)] group-hover:border-[var(--accent)]'
                          }`}
                        >
                          {done && <Check className="h-3 w-3" />}
                        </span>
                        <span
                          className={
                            done
                              ? 'line-through text-[var(--ink-subtle)]'
                              : 'text-[var(--ink-muted)]'
                          }
                        >
                          {tip}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
