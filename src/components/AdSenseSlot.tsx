import { useEffect, useRef } from 'react';
import { ADSENSE_PUB_REGEX, ADSENSE_SLOT_REGEX } from '../types/site';

interface AdSenseSlotProps {
  enabled: boolean;
  publisherId: string;
  slotId: string;
  label: string;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

function ensureAdSenseScript(publisherId: string) {
  if (!ADSENSE_PUB_REGEX.test(publisherId) || !publisherId) return;
  const scriptId = 'tilavet-adsense-script';
  if (
    document.getElementById(scriptId) ||
    document.querySelector(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
    )
  ) {
    return;
  }

  const script = document.createElement('script');
  script.id = scriptId;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
    publisherId
  )}`;
  document.head.appendChild(script);
}

export function AdSenseSlot({
  enabled,
  publisherId,
  slotId,
  label,
  className = '',
}: AdSenseSlotProps) {
  const pushedRef = useRef(false);

  const isValidConfig =
    enabled &&
    publisherId.length > 0 &&
    slotId.length > 0 &&
    ADSENSE_PUB_REGEX.test(publisherId) &&
    ADSENSE_SLOT_REGEX.test(slotId);

  useEffect(() => {
    if (!isValidConfig) return;
    ensureAdSenseScript(publisherId);
    if (pushedRef.current) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or preview sandbox may block ad push silently
    }
  }, [isValidConfig, publisherId, slotId]);

  if (!isValidConfig) return null;

  return (
    <div
      className={`my-8 border-y border-[var(--border-hairline)] py-4 text-center ${className}`}
      aria-label={label}
    >
      <p className="mb-2 text-[11px] text-[var(--ink-subtle)]">{label}</p>
      <ins
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={publisherId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
