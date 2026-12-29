interface BrandMarkProps {
  className?: string;
}

/**
 * Static inline SVG brand mark — M5 纵列翼片 (Vertical Fin Array, 浅底主色).
 * Embedded directly instead of fetching github.com/renhetech.png so the logo renders
 * instantaneously on first paint with zero external requests, zero layout shift, and
 * razor-sharp scaling (~0.7 KB inline, gzipped ~0.25 KB).
 * Original light-primary colors (#f3efe9 / #26221e / #b85d19) stay consistent in both
 * light and dark themes, matching the GitHub @renhetech avatar.
 */
export function BrandMark({ className = '' }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      width={28}
      height={28}
      fill="none"
      role="img"
      aria-label="RenheTech logo"
      className={`h-7 w-7 shrink-0 rounded-lg ring-1 ring-[var(--border-strong)] ${className}`}
    >
      <rect width="128" height="128" fill="#f3efe9" />
      <rect x="24" y="46" width="11" height="12.5" rx="2.5" fill="#26221e" />
      <rect x="41" y="30" width="11" height="28.5" rx="2.5" fill="#26221e" />
      <rect x="58.5" y="22" width="11" height="36.5" rx="2.5" fill="#26221e" />
      <rect x="76" y="30" width="11" height="28.5" rx="2.5" fill="#26221e" />
      <rect x="93" y="46" width="11" height="12.5" rx="2.5" fill="#26221e" />
      <rect x="24" y="60.5" width="80" height="7" rx="2" fill="#b85d19" />
      <rect x="24" y="69.5" width="11" height="22.5" rx="2.5" fill="#26221e" />
      <rect x="41" y="69.5" width="11" height="28.5" rx="2.5" fill="#26221e" />
      <rect x="58.5" y="69.5" width="11" height="36.5" rx="2.5" fill="#26221e" />
      <rect x="76" y="69.5" width="11" height="28.5" rx="2.5" fill="#26221e" />
      <rect x="93" y="69.5" width="11" height="22.5" rx="2.5" fill="#26221e" />
    </svg>
  );
}
