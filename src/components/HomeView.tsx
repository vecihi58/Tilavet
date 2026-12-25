import { ArrowRight, BookOpen, Play } from 'lucide-react';
import type { UiStrings } from '../data/i18n';
import {
  FEATURED_SURAH_LINKS,
  RECITERS,
  getSurahMeta,
} from '../data/surahs';
import type {
  AppRoute,
  ReadingProgress,
  ReciterEditionId,
} from '../types/quran';
import type { LanguageCode, SiteSettings } from '../types/site';
import { AdSenseSlot } from './AdSenseSlot';
import { CommentsSection } from './CommentsSection';
import { DailyVerseCard } from './DailyVerseCard';

const HERO_IMAGE = '/src/assets/images/hero_mushaf_sanctuary_1798201235558.jpg';
const EBRU_IMAGE = '/src/assets/images/archival_marbled_paper_1798201236294.jpg';

interface HomeViewProps {
  strings: UiStrings;
  language: LanguageCode;
  siteSettings: SiteSettings;
  progress: ReadingProgress | null;
  selectedReciter: ReciterEditionId;
  onSelectReciter: (reciter: ReciterEditionId) => void;
  onOpenSurah: (surahNumber: number, ayahNumber?: number, autoPlay?: boolean) => void;
  onBrowseSurahs: () => void;
  onBrowseJuz: () => void;
  onBrowseReciters: () => void;
  onNavigateRoute: (route: AppRoute) => void;
}

export function HomeView({
  strings,
  language,
  siteSettings,
  progress,
  selectedReciter,
  onSelectReciter,
  onOpenSurah,
  onBrowseSurahs,
  onBrowseJuz,
  onBrowseReciters,
  onNavigateRoute,
}: HomeViewProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      {/* Two-column balanced editorial hero split */}
      <section className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium tracking-wide text-[var(--gold)]">
            {strings.heroKicker}
          </p>

          <h1 className="font-display mt-3 text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-[1.06] tracking-tight text-[var(--ink)] text-balance">
            {strings.heroTitle}
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--ink-muted)]">
            {siteSettings.siteTagline || strings.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                progress
                  ? onOpenSurah(progress.surahNumber, progress.ayahNumber, false)
                  : onOpenSurah(1, 1, true)
              }
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {progress ? (
                <>
                  <BookOpen className="h-4 w-4" />
                  <span>{strings.continueReading}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{strings.heroStartBtn}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onBrowseSurahs}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{strings.heroAllSurahsBtn}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {progress && (
            <p className="mt-4 text-xs text-[var(--ink-subtle)] tabular-nums">
              {strings.lastReadLabel}: {progress.surahNameTr} · {progress.ayahNumber}/
              {progress.totalAyahs}
            </p>
          )}
        </div>

        {/* Hero visual frame */}
        <figure className="lg:col-span-6 flex flex-col">
          <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] aspect-[16/11] lg:h-full lg:aspect-auto min-h-[260px]">
            <img
              src={HERO_IMAGE}
              alt={strings.heroCaption}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-opacity duration-300"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <figcaption className="mt-2.5 text-xs text-[var(--ink-subtle)]">
            {strings.heroCaption}
          </figcaption>
        </figure>
      </section>

      {/* Quiet full-width unboxed factual index row */}
      <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[var(--border-hairline)] py-6 sm:grid-cols-4">
        <button
          type="button"
          onClick={onBrowseSurahs}
          className="text-start group cursor-pointer"
        >
          <div className="font-display text-3xl font-medium text-[var(--ink)] tabular-nums group-hover:text-[var(--accent)] transition-colors">
            114
          </div>
          <div className="mt-0.5 text-xs text-[var(--ink-subtle)]">
            {strings.statSurahs}
          </div>
        </button>
        <div className="text-start">
          <div className="font-display text-3xl font-medium text-[var(--ink)] tabular-nums">
            6.236
          </div>
          <div className="mt-0.5 text-xs text-[var(--ink-subtle)]">
            {strings.statAyahs}
          </div>
        </div>
        <button
          type="button"
          onClick={onBrowseJuz}
          className="text-start group cursor-pointer"
        >
          <div className="font-display text-3xl font-medium text-[var(--ink)] tabular-nums group-hover:text-[var(--accent)] transition-colors">
            30
          </div>
          <div className="mt-0.5 text-xs text-[var(--ink-subtle)]">
            {strings.statJuz}
          </div>
        </button>
        <button
          type="button"
          onClick={onBrowseReciters}
          className="text-start group cursor-pointer"
        >
          <div className="font-display text-3xl font-medium text-[var(--ink)] tabular-nums group-hover:text-[var(--accent)] transition-colors">
            {RECITERS.length}
          </div>
          <div className="mt-0.5 text-xs text-[var(--ink-subtle)]">
            {strings.statReciters}
          </div>
        </button>
      </div>

      {/* Verse of the Day with Shareable YouTube Link & Downloadable PNG Card */}
      <DailyVerseCard
        siteName={siteSettings.siteName}
        language={language}
        onOpenAyah={(surah, ayah, autoPlay) =>
          onOpenSurah(surah, ayah, autoPlay)
        }
      />

      {/* Quiet Editorial Quick-Access Index */}
      <section className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4 border-y border-[var(--border-hairline)]">
        {(
          [
            {
              route: 'esmadua',
              titleTr: 'Esmaü’l-Hüsna & Dualar',
              titleEn: '99 Names & Duas',
              descTr: '99 İsim, zikir sayacı ve sesli dualar',
              descEn: 'Names, dhikr counter & audio prayers',
            },
            {
              route: 'calendar',
              titleTr: 'Dini Günler Takvimi',
              titleEn: 'Sacred Calendar',
              descTr: 'Kandiller, Ramazan ve canlı geri sayım',
              descEn: 'Sacred nights & live countdown',
            },
            {
              route: 'search',
              titleTr: 'Kur’an’da Kelime Ara',
              titleEn: 'Search the Quran',
              descTr: 'Sabır, şükür, dua ve tüm konularda ara',
              descEn: 'Live keyword & topic search',
            },
            {
              route: 'adhan',
              titleTr: 'Ezan (Namaza Çağrı)',
              titleEn: 'Adhan Recordings',
              descTr: 'Mekke, Medine, İstanbul ve ezan duası',
              descEn: 'Haramayn, Istanbul & post-adhan dua',
            },
          ] as const
        ).map((item) => (
          <button
            key={item.route}
            type="button"
            onClick={() => onNavigateRoute(item.route)}
            className="flex flex-col justify-between py-5 text-start group cursor-pointer border-b last:border-b-0 sm:border-b-0 border-[var(--border-hairline)]"
          >
            <div>
              <h3 className="font-display text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                {language === 'tr' ? item.titleTr : item.titleEn}
              </h3>
              <p className="mt-1 text-xs text-[var(--ink-subtle)]">
                {language === 'tr' ? item.descTr : item.descEn}
              </p>
            </div>
            <span className="mt-2.5 text-xs font-medium text-[var(--accent)] opacity-85 group-hover:opacity-100">
              {language === 'tr' ? 'Keşfet →' : 'Explore →'}
            </span>
          </button>
        ))}
      </section>

      {/* Optional Google AdSense Slot (renders only when enabled & configured by Admin) */}
      <AdSenseSlot
        enabled={siteSettings.adsenseEnabled}
        publisherId={siteSettings.adsensePublisherId}
        slotId={siteSettings.adsenseSlotHome}
        label={strings.advertisementLabel}
      />

      {/* Frequently recited collection */}
      <section className="mt-14">
        <div className="flex items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <h2 className="font-display text-3xl font-medium text-[var(--ink)]">
              {strings.featuredTitle}
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {strings.featuredSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onBrowseSurahs}
            className="text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {strings.goToIndex}
          </button>
        </div>

        <div className="grid divide-y divide-[var(--border-hairline)] sm:grid-cols-2 sm:divide-y-0 sm:gap-x-10 lg:grid-cols-3">
          {FEATURED_SURAH_LINKS.map((item) => {
            const meta = getSurahMeta(item.surahNumber);
            return (
              <div
                key={`${item.surahNumber}-${item.ayahNumber ?? 1}`}
                className="flex items-center justify-between gap-4 py-5 border-b border-[var(--border-hairline)] group"
              >
                <button
                  type="button"
                  onClick={() =>
                    onOpenSurah(item.surahNumber, item.ayahNumber, false)
                  }
                  className="min-w-0 flex-1 text-start cursor-pointer"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs text-[var(--gold)] tabular-nums">
                      {String(meta.number).padStart(2, '0')}
                    </span>
                    <span className="font-display text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {language === 'tr' ? item.label : meta.nameTr}
                    </span>
                  </div>
                  <p className="mt-1 ps-6 text-xs text-[var(--ink-subtle)] tabular-nums">
                    {meta.ayahCount} {strings.ayahLabel}
                  </p>
                </button>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-arabic text-xl text-[var(--ink-muted)]">
                    {meta.nameAr}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenSurah(item.surahNumber, item.ayahNumber ?? 1, true)
                    }
                    aria-label={`${meta.nameTr} ${strings.listen}`}
                    title={strings.listen}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current translate-x-[0.5px]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reciter selection paired with archival ebru paper visual */}
      <section className="mt-16 grid items-stretch gap-8 border-t border-[var(--border-hairline)] pt-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] aspect-[4/3] lg:h-full lg:aspect-auto min-h-[240px]">
            <img
              src={EBRU_IMAGE}
              alt="Classical marbled paper"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-medium text-[var(--ink)]">
                {strings.reciterSectionTitle}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)]">
                {strings.reciterSectionSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onBrowseReciters}
              className="text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {language === 'tr'
                ? `En İyi ${RECITERS.length} Kâriyi Gör →`
                : `All ${RECITERS.length} Reciters →`}
            </button>
          </div>

          <div className="mt-6 grid divide-y divide-[var(--border-hairline)] sm:grid-cols-2 sm:gap-x-8">
            {RECITERS.slice(0, 8).map((reciter) => {
              const active = reciter.id === selectedReciter;
              return (
                <button
                  key={reciter.id}
                  type="button"
                  onClick={() => onSelectReciter(reciter.id)}
                  className="flex items-center justify-between py-3 text-start transition-colors cursor-pointer group border-b border-[var(--border-hairline)]"
                >
                  <div className="min-w-0 pe-3">
                    <div
                      className={`text-sm font-medium truncate transition-colors ${
                        active
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--ink)] group-hover:text-[var(--accent)]'
                      }`}
                    >
                      {reciter.name}
                    </div>
                    <div className="text-xs text-[var(--ink-subtle)]">
                      {reciter.style}
                    </div>
                  </div>
                  <span
                    className={`text-xs shrink-0 ${
                      active
                        ? 'font-medium text-[var(--accent)]'
                        : 'text-[var(--ink-subtle)] opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {active ? strings.selected : strings.select}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Public moderated comments */}
      <CommentsSection
        surahNumber={0}
        language={language}
        strings={strings}
        enabled={siteSettings.commentsEnabled}
      />
    </div>
  );
}
