import type { UiStrings } from '../data/i18n';
import type { AppRoute, ReadingProgress } from '../types/quran';

interface TopBarProps {
  siteName: string;
  route: AppRoute;
  strings: UiStrings;
  onNavigate: (route: AppRoute) => void;
  onResumeReading: () => void;
  progress: ReadingProgress | null;
}

export function TopBar({
  siteName,
  route,
  strings,
  onNavigate,
  onResumeReading,
  progress,
}: TopBarProps) {
  const navItems: Array<{ id: AppRoute; label: string }> = [
    { id: 'home', label: strings.navHome },
    { id: 'surahs', label: strings.navSurahs },
    { id: 'search', label: strings.navSearch },
    { id: 'esmadua', label: strings.navEsmaDua },
    { id: 'prophets', label: strings.navProphets },
    { id: 'hadiths', label: strings.navHadiths },
    { id: 'reciters', label: strings.navReciters },
    { id: 'adhan', label: strings.navAdhan },
    { id: 'calendar', label: strings.navCalendar },
    { id: 'bookmarks', label: strings.navBookmarks },
    { id: 'admin', label: strings.navAdmin },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-2xl font-semibold tracking-tight text-[var(--ink)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {siteName}
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Ana menü"
          className="hidden lg:flex items-center gap-3.5 xl:gap-4 text-[13px] font-medium"
        >
          {navItems.map((item) => {
            const isActive =
              route === item.id ||
              (item.id === 'surahs' && (route === 'reader' || route === 'juz'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[1.5px] bg-[var(--accent)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onResumeReading}
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {progress ? strings.btnResume : strings.btnRead}
          </button>
        </div>
      </div>

      {/* Compact scrollable tablet/mobile link row */}
      <nav
        aria-label="Mobil menü"
        className="flex lg:hidden items-center justify-start gap-1 border-t border-[var(--border-hairline)] px-3 h-11 text-xs font-medium overflow-x-auto no-scrollbar"
      >
        {navItems.map((item) => {
          const isActive =
            route === item.id ||
            (item.id === 'surahs' && (route === 'reader' || route === 'juz'));
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-2.5 py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
