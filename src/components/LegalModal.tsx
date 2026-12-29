import { useEffect } from 'react';
import { Mail, X } from 'lucide-react';
import { COMPANY, COPY } from '../data/company';
import type { Lang } from '../lib/preferences';

export type LegalModalKind = 'privacy' | 'support' | null;

interface LegalModalProps {
  kind: LegalModalKind;
  lang: Lang;
  onClose: () => void;
}

export function LegalModal({ kind, lang, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!kind) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [kind, onClose]);

  if (!kind) return null;

  const t = COPY[lang].legal;
  const isPrivacy = kind === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)] p-6 shadow-2xl text-[var(--text-primary)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-line)] pb-4">
          <h2 id="legal-modal-title" className="text-lg font-semibold tracking-tight">
            {isPrivacy ? t.privacyTitle : t.supportTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="rounded-md p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {(isPrivacy ? t.privacyBody : t.supportBody).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {!isPrivacy && (
            <div className="mt-4 rounded-lg border border-[var(--border-line)] bg-[var(--bg-subtle)] p-4 space-y-2.5 text-xs">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-[var(--text-muted)]">{t.supportEntityLabel}</span>
                <span className="font-medium text-[var(--text-primary)] sm:text-right">
                  {lang === 'zh' ? COMPANY.legalNameZh : COMPANY.legalNameEn}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-[var(--text-muted)]">{t.supportEmailLabel}</span>
                <a
                  href={`mailto:${COMPANY.workEmail}`}
                  className="inline-flex items-center gap-1.5 font-mono font-medium text-[var(--accent)] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {COMPANY.workEmail}
                </a>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-[var(--text-muted)] shrink-0">
                  {t.supportAddressLabel}
                </span>
                <span className="text-[var(--text-secondary)] sm:text-right">
                  {lang === 'zh' ? COMPANY.addressZh : COMPANY.addressEn}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[var(--btn-dark-bg)] px-4 py-2 text-xs font-medium text-[var(--btn-dark-fg)] hover:bg-[var(--btn-dark-hover)] transition-colors cursor-pointer"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
