import { ArrowUpRight } from 'lucide-react';
import { FAQS } from '../data/company';
import type { Lang } from '../lib/preferences';

/**
 * All FAQs expanded by default so visitors can scan answers immediately
 * without clicking each row open.
 */
export function FaqAccordion({ lang }: { lang: Lang }) {
  return (
    <div className="divide-y divide-[var(--border-line)] border border-[var(--border-line)] bg-[var(--bg-surface)]">
      {FAQS.map((item) => (
        <article key={item.q.en} className="px-6 py-5 space-y-2">
          <h3 className="text-sm sm:text-[15px] font-semibold text-[var(--text-primary)]">
            {item.q[lang]}
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
            {item.a[lang]}
          </p>
          {item.link && (
            <a
              href={item.link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 pt-0.5 font-mono text-xs font-medium text-[var(--accent)] hover:underline"
            >
              <span>{item.link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
