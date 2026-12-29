import { useEffect, useState } from 'react';
import { ArrowUpRight, FolderGit2, Mail } from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { CareersSection } from './components/CareersSection';
import { FaqAccordion } from './components/FaqAccordion';
import { HeaderControls } from './components/HeaderControls';
import { LegalModal, type LegalModalKind } from './components/LegalModal';
import { RepoSection } from './components/RepoSection';
import { SiteFooter } from './components/SiteFooter';
import {
  CAPABILITIES,
  COMPANY,
  COPY,
  MILESTONES,
  STANDARDS,
} from './data/company';
import {
  applyTheme,
  detectInitialLang,
  detectInitialTheme,
  persistLang,
  persistTheme,
  type Lang,
  type Theme,
} from './lib/preferences';

export function App() {
  const [lang, setLang] = useState<Lang>(() => detectInitialLang());
  const [theme, setTheme] = useState<Theme>(() => detectInitialTheme());
  const [legalModal, setLegalModal] = useState<LegalModalKind>(null);

  const t = COPY[lang];

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? '韧核科技 — 东阳韧核科技有限公司'
        : 'RENHETECH — Dongyang Renhe Technology Co., Ltd.';
  }, [lang]);

  const handleToggleLang = () => {
    const next: Lang = lang === 'zh' ? 'en' : 'zh';
    setLang(next);
    persistLang(next);
  };

  const handleToggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    persistTheme(next);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] bg-subtle-grid transition-colors">
      {/* Top Navigation Bar — brand & nav share exact font-sans vertical baseline */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-line)] bg-[var(--bg-header)] backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex h-16 items-center justify-between gap-4">
          <a
            href="#overview"
            className="inline-flex items-center gap-2.5 shrink-0 leading-none"
          >
            <BrandMark />
            <span className="text-[15px] font-semibold tracking-tight leading-none text-[var(--text-primary)]">
              {t.brand}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[13px] font-medium leading-none text-[var(--text-secondary)]">
            {t.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex items-center leading-none hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <HeaderControls
            lang={lang}
            theme={theme}
            onToggleLang={handleToggleLang}
            onToggleTheme={handleToggleTheme}
          />
        </div>

        {/* Compact mobile scroll nav */}
        <nav className="md:hidden flex items-center gap-5 overflow-x-auto border-t border-[var(--border-line)] px-5 py-2.5 text-xs font-medium text-[var(--text-secondary)]">
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap hover:text-[var(--accent)] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero */}
        <section id="overview" className="scroll-mt-20 pt-16 sm:pt-24 pb-14 text-center">
          <h1 className="mx-auto max-w-4xl text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.13] text-[var(--text-primary)]">
            {t.hero.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {t.hero.subheadline}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={COMPANY.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[var(--btn-dark-bg)] px-6 py-3 font-mono text-xs font-medium text-[var(--btn-dark-fg)] hover:bg-[var(--btn-dark-hover)] transition-colors"
            >
              <FolderGit2 className="h-4 w-4" />
              <span>{t.hero.primaryCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 py-3 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>
        </section>

        {/* Pain -> Answer -> Vision Manifesto Showcase */}
        <section className="pb-16 sm:pb-24">
          <div className="border border-[var(--border-line)] bg-[var(--bg-surface)] overflow-hidden">
            <div className="px-6 sm:px-10 pt-10 pb-8 border-b border-[var(--border-line)]">
              <h2 className="max-w-3xl text-2xl sm:text-3xl font-bold tracking-tight leading-snug text-[var(--text-primary)]">
                {t.manifesto.headline}
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {t.manifesto.lead}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 bg-[var(--bg-subtle)]/75 border-b lg:border-b-0 lg:border-r border-[var(--border-line)]">
                <div className="text-xs font-semibold tracking-wide text-[var(--text-muted)] mb-5">
                  {t.manifesto.painTitle}
                </div>
                <ul className="space-y-5">
                  {t.manifesto.painItems.map((item, idx) => (
                    <li key={item.title} className="flex gap-3.5">
                      <span className="font-mono text-xs text-[var(--text-muted)] pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </div>
                        <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8">
                <div className="text-xs font-semibold tracking-wide text-[var(--accent)] mb-5">
                  {t.manifesto.promiseTitle}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {t.manifesto.promiseItems.map((item) => (
                    <div
                      key={item.label}
                      className="border-t-2 border-[var(--accent-border)] pt-3.5"
                    >
                      <div className="text-base font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </div>
                      <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border-line)] px-6 sm:px-10 py-8 bg-[var(--accent-soft)]">
              <blockquote className="max-w-3xl text-base sm:text-lg font-medium leading-relaxed text-[var(--text-primary)]">
                “{t.manifesto.visionQuote}”
              </blockquote>
              <p className="mt-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                {t.manifesto.visionSub}
              </p>
            </div>
          </div>
        </section>

        {/* Capabilities — Crisp 2x2 Matrix */}
        <section
          id="capabilities"
          className="scroll-mt-20 py-16 sm:py-20 border-t border-[var(--border-line)]"
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold tracking-tight">{t.capabilities.title}</h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)]">{t.capabilities.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 border border-[var(--border-line)] bg-[var(--bg-surface)]">
            {CAPABILITIES.map((cap, idx) => (
              <div
                key={cap.code}
                className={`p-7 sm:p-8 ${idx % 2 === 1 ? 'md:border-l md:border-[var(--border-line)]' : ''} ${
                  idx >= 2 ? 'border-t border-[var(--border-line)]' : ''
                } ${idx === 1 ? 'border-t md:border-t-0 border-[var(--border-line)]' : ''}`}
              >
                <span className="font-mono text-xs text-[var(--accent)] font-medium">
                  {cap.code}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">{cap.title[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {cap.summary[lang]}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cap.deliverables[lang].map((d) => (
                    <span
                      key={d}
                      className="border border-[var(--border-line)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Software & Repositories — 3-Column Showcase */}
        <section
          id="software"
          className="scroll-mt-20 py-16 sm:py-20 border-t border-[var(--border-line)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{t.software.title}</h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
                {t.software.subtitle}
              </p>
            </div>
            <a
              href={COMPANY.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] hover:underline shrink-0"
            >
              <span>{COMPANY.githubHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <RepoSection lang={lang} />
        </section>

        {/* Engineering Standards Strip */}
        <section className="py-16 sm:py-20 border-t border-[var(--border-line)]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold tracking-tight">{t.standards.title}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STANDARDS.map((s) => (
              <div key={s.code} className="border-t-2 border-[var(--accent)] pt-4">
                <div className="font-mono text-xs text-[var(--text-muted)]">{s.code}</div>
                <h3 className="mt-2 text-base font-semibold">{s.title[lang]}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {s.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* About, Milestones & Registration */}
        <section
          id="about"
          className="scroll-mt-20 py-16 sm:py-20 border-t border-[var(--border-line)] space-y-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl font-bold tracking-tight">{t.about.title}</h2>
              {t.about.story.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]"
                >
                  {p}
                </p>
              ))}
            </div>
            <div className="lg:col-span-6 border border-[var(--border-line)] bg-[var(--bg-surface)] p-6 sm:p-8">
              <h3 className="text-sm font-semibold mb-5">{t.about.milestonesTitle}</h3>
              <div className="space-y-5 divide-y divide-[var(--border-line)]">
                {MILESTONES.map((ms, i) => (
                  <div key={ms.date} className={i > 0 ? 'pt-5' : ''}>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-semibold text-[var(--text-primary)]">{ms.date}</span>
                      <span className="text-[var(--accent)]">{ms.tag[lang]}</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold">{ms.title[lang]}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {ms.desc[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Standard Corporate Registration Info */}
          <div className="border border-[var(--border-line)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <h3 className="text-sm font-semibold mb-5">{t.about.entityTitle}</h3>
            <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 text-xs">
              {t.about.entityFields.map((field) => (
                <div
                  key={field.label}
                  className="border-b border-[var(--border-line)] pb-3"
                >
                  <dt className="text-[var(--text-muted)]">{field.label}</dt>
                  <dd className="mt-1 text-[var(--text-primary)] leading-relaxed break-words">
                    {'href' in field && field.href ? (
                      <a
                        href={field.href}
                        className="font-mono text-[var(--accent)] hover:underline"
                      >
                        {field.value}
                      </a>
                    ) : (
                      <span className={'mono' in field && field.mono ? 'font-mono' : ''}>
                        {field.value}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Careers — 3-Column Open Roles Grid */}
        <section
          id="careers"
          className="scroll-mt-20 py-16 sm:py-20 border-t border-[var(--border-line)] space-y-8"
        >
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight">{t.careers.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.careers.subtitle}
            </p>
          </div>
          <CareersSection lang={lang} />
        </section>

        {/* FAQ — Two-Column Split */}
        <section className="py-16 sm:py-20 border-t border-[var(--border-line)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-bold tracking-tight">{t.faq.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.faq.subtitle}
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion lang={lang} />
          </div>
        </section>

        {/* Contact Banner */}
        <section
          id="contact"
          className="scroll-mt-20 py-16 sm:py-20 border-t border-[var(--border-line)]"
        >
          <div className="border border-[var(--border-line)] bg-[var(--bg-surface)] p-8 sm:p-12 text-center space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">{t.contact.title}</h2>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.contact.desc}
            </p>
            <div className="pt-2">
              <a
                href={`mailto:${COMPANY.workEmail}`}
                className="inline-flex items-center gap-2.5 bg-[var(--btn-dark-bg)] px-6 py-3 font-mono text-xs font-medium text-[var(--btn-dark-fg)] hover:bg-[var(--btn-dark-hover)] transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>{COMPANY.workEmail}</span>
              </a>
            </div>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              {t.contact.responseHint}
            </p>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} onOpenLegal={setLegalModal} />
      <LegalModal kind={legalModal} lang={lang} onClose={() => setLegalModal(null)} />
    </div>
  );
}

export default App;
