import { Moon, Sun } from 'lucide-react';
import { COPY } from '../data/company';
import type { Lang, Theme } from '../lib/preferences';

interface HeaderControlsProps {
  lang: Lang;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export function HeaderControls({
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
}: HeaderControlsProps) {
  const t = COPY[lang];

  return (
    <div className="inline-flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={onToggleLang}
        aria-label={t.langToggle.aria}
        title={t.langToggle.aria}
        className="inline-flex h-8 items-center justify-center rounded-md border border-[var(--border-line)] bg-[var(--bg-surface)] px-2.5 font-mono text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
      >
        {t.langToggle.label}
      </button>
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? t.themeToggle.toLight : t.themeToggle.toDark}
        title={theme === 'dark' ? t.themeToggle.toLight : t.themeToggle.toDark}
        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-line)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
      >
        {theme === 'dark' ? (
          <Sun className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
