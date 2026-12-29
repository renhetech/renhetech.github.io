import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import type { LegalModalKind } from './LegalModal';
import { COMPANY, COPY } from '../data/company';
import type { Lang } from '../lib/preferences';

interface SiteFooterProps {
  lang: Lang;
  onOpenLegal: (kind: LegalModalKind) => void;
}

/**
 * Compact 3-column enterprise footer.
 */
export function SiteFooter({ lang, onOpenLegal }: SiteFooterProps) {
  const t = COPY[lang];

  return (
    <footer className="border-t border-[var(--border-line)] bg-[var(--bg-footer)] pb-12 pt-10 transition-colors">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[var(--border-line)]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <BrandMark />
              <span className="text-[15px] font-semibold tracking-tight leading-none text-[var(--text-primary)]">
                {t.brand}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="text-[11px] text-[var(--text-muted)] leading-relaxed">
              {COMPANY.legalNameZh} · {COMPANY.legalNameEn}
            </div>
          </div>

          {/* Compliance & Code */}
          <div className="md:col-span-3 space-y-2.5 text-xs">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {t.footer.cols.compliance}
            </div>
            <ul className="space-y-2 text-[var(--text-secondary)]">
              <li>
                <a
                  href={COMPANY.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[var(--accent)] hover:underline"
                >
                  <span>{COMPANY.githubHandle}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('support')}
                  className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  {t.footer.support}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  {t.footer.privacy}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-2.5 text-xs">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {t.footer.cols.contact}
            </div>
            <div className="space-y-2 text-[var(--text-secondary)] leading-relaxed">
              <div>
                <a
                  href={`mailto:${COMPANY.workEmail}`}
                  className="font-mono text-[var(--accent)] hover:underline"
                >
                  {COMPANY.workEmail}
                </a>
              </div>
              <div className="text-[var(--text-secondary)]">
                {lang === 'zh' ? COMPANY.addressZh : COMPANY.addressEn}
              </div>
              <div className="font-mono text-[11px] text-[var(--text-muted)]">
                {t.footer.usccLabel}: {COMPANY.uscc}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
          <span>{t.footer.copyright}</span>
          <span>
            {t.metaFounded} · {t.metaLocation}
          </span>
        </div>
      </div>
    </footer>
  );
}
