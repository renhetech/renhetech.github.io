import { Mail, MapPin } from 'lucide-react';
import { CAREERS, COMPANY, COPY } from '../data/company';
import type { Lang } from '../lib/preferences';

export function CareersSection({ lang }: { lang: Lang }) {
  const t = COPY[lang].careers;

  return (
    <div className="space-y-8">
      {/* Culture Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {t.cultureHighlights.map((item) => (
          <div
            key={item.title}
            className="border border-[var(--border-line)] bg-[var(--bg-surface)] p-5"
          >
            <div className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* 3-Column Role Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {CAREERS.map((role) => {
          const mailtoHref = `mailto:${COMPANY.workEmail}?subject=${encodeURIComponent(
            role.mailSubject[lang],
          )}`;

          return (
            <article
              key={role.id}
              className="border border-[var(--border-line)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                  <span className="text-[var(--accent)] font-medium">{role.department[lang]}</span>
                  <span>·</span>
                  <span>{role.type[lang]}</span>
                </div>
                <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {role.title[lang]}
                </h3>
                <div className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                  <MapPin className="h-3 w-3" />
                  <span>{role.location[lang]}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {role.summary[lang]}
                </p>

                <div className="mt-5 pt-4 border-t border-[var(--border-line)] space-y-4 text-xs leading-relaxed">
                  <div>
                    <h4 className="font-semibold text-[var(--text-primary)] mb-2">
                      {t.respLabel}
                    </h4>
                    <ul className="space-y-1.5 text-[var(--text-secondary)] list-disc pl-4">
                      {role.responsibilities[lang].map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[var(--text-primary)] mb-2">
                      {t.reqLabel}
                    </h4>
                    <ul className="space-y-1.5 text-[var(--text-secondary)] list-disc pl-4">
                      {role.requirements[lang].map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[var(--text-primary)] mb-1.5">
                      {t.bonusLabel}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {role.bonus[lang].map((item) => (
                        <span
                          key={item}
                          className="bg-[var(--bg-subtle)] px-2 py-1 text-[11px] text-[var(--text-secondary)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 bg-[var(--btn-dark-bg)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--btn-dark-fg)] hover:bg-[var(--btn-dark-hover)] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{t.applyBtn}</span>
              </a>
            </article>
          );
        })}
      </div>

      {/* Open Application Note */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-dashed border-[var(--border-strong)] px-5 py-4 bg-[var(--bg-surface)]/70">
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">{t.openNote}</p>
        <a
          href={`mailto:${COMPANY.workEmail}?subject=${encodeURIComponent(t.generalSubject)}`}
          className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0 self-start sm:self-auto"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>{t.generalApply}</span>
        </a>
      </div>
    </div>
  );
}
