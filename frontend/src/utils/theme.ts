export type ThemeMode = 'light' | 'dark';
export type TextScale = 'normal' | 'large';

const THEME_STORAGE_KEY = 'synqora-theme';
const TEXT_SCALE_KEY = 'synqora-text-scale';
const THEME_EVENT = 'synqora-theme-change';

export function getStoredTheme(): ThemeMode {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function getStoredTextScale(): TextScale {
  try {
    return localStorage.getItem(TEXT_SCALE_KEY) === 'large' ? 'large' : 'normal';
  } catch {
    return 'normal';
  }
}

export function applyTheme(theme: ThemeMode): void {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted contexts
  }
  window.dispatchEvent(new CustomEvent<ThemeMode>(THEME_EVENT, { detail: theme }));
}

export function applyTextScale(scale: TextScale): void {
  if (scale === 'large') {
    document.documentElement.setAttribute('data-text-size', 'large');
  } else {
    document.documentElement.removeAttribute('data-text-size');
  }
  try {
    localStorage.setItem(TEXT_SCALE_KEY, scale);
  } catch {
    // Ignore storage errors
  }
}

export function initTheme(): ThemeMode {
  const theme = getStoredTheme();
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  if (getStoredTextScale() === 'large') {
    document.documentElement.setAttribute('data-text-size', 'large');
  }
  return theme;
}

export function subscribeThemeChange(listener: (theme: ThemeMode) => void): () => void {
  const handler = (event: Event) => {
    const customEvent = event as CustomEvent<ThemeMode>;
    listener(customEvent.detail);
  };
  window.addEventListener(THEME_EVENT, handler);
  return () => window.removeEventListener(THEME_EVENT, handler);
}
