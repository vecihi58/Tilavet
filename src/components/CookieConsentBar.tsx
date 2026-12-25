import { useState } from 'react';

interface CookieConsentBarProps {
  offsetBottom?: boolean;
  onOpenPrivacy: () => void;
}

const STORAGE_KEY = 'tilavet_cookie_ack_v1';

export function CookieConsentBar({
  offsetBottom = false,
  onOpenPrivacy,
}: CookieConsentBarProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) !== '1';
    } catch {
      return false;
    }
  });

  if (!visible) return null;

  const handleAccept = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Çerez bildirimi"
      className={`fixed inset-x-0 z-50 border-t border-[var(--border-hairline)] bg-[var(--canvas)]/98 backdrop-blur-md ${
        offsetBottom ? 'bottom-[74px]' : 'bottom-0 pb-[env(safe-area-inset-bottom)]'
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
          Bu sitede okuma tercihlerinizi hatırlamak ve Google AdSense reklam
          hizmetini sunmak için çerezler kullanılmaktadır.{' '}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-[var(--accent)] underline cursor-pointer"
          >
            Gizlilik Politikası
          </button>
        </p>
        <button
          type="button"
          onClick={handleAccept}
          className="self-start sm:self-auto rounded-lg bg-[var(--accent)] px-4 py-1.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Anladım
        </button>
      </div>
    </div>
  );
}
