import { useState } from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Live GitHub avatar for @renhetech (L2 — Framed Squircle).
 * Uses github.com/renhetech.png so changing the GitHub profile avatar updates
 * the logo automatically without rebuilding or hitting API rate limits.
 * Original avatar colors are preserved identically in light and dark modes.
 */
const GITHUB_AVATAR_URL = 'https://github.com/renhetech.png?size=96';

export function BrandMark({ className = '' }: BrandMarkProps) {
  const [failed, setFailed] = useState(false);

  const shapeClass = 'h-7 w-7 rounded-lg ring-1 ring-[var(--border-strong)]';

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 bg-[var(--bg-subtle)] text-[11px] font-semibold text-[var(--text-primary)] ${shapeClass} ${className}`}
        aria-hidden="true"
      >
        R
      </span>
    );
  }

  return (
    <img
      src={GITHUB_AVATAR_URL}
      alt="RenheTech logo"
      width={28}
      height={28}
      loading="eager"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover shrink-0 ${shapeClass} ${className}`}
    />
  );
}
