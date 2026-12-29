export type Lang = 'zh' | 'en';
export type Theme = 'light' | 'dark';

const LANG_KEY = 'renhetech_lang';
const THEME_KEY = 'renhetech_theme';

const CHINESE_TIMEZONES = new Set([
  'Asia/Shanghai',
  'Asia/Chongqing',
  'Asia/Harbin',
  'Asia/Urumqi',
  'Asia/Hong_Kong',
  'Asia/Macau',
  'Asia/Taipei',
  'PRC',
]);

export function detectInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'zh' || saved === 'en') {
      return saved;
    }

    const languages =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : [];

    if (languages.some((l) => l.toLowerCase().startsWith('zh'))) {
      return 'zh';
    }

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && CHINESE_TIMEZONES.has(tz)) {
      return 'zh';
    }
  } catch {
    // Fall back to English when browser environment cannot be determined.
  }
  return 'en';
}

export function persistLang(lang: Lang): void {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
}

export function detectInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }

    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fall back to light mode when system preference cannot be read.
  }
  return 'light';
}

export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.setAttribute('data-theme', theme);
}

export function persistTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
}
