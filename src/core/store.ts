import type { DemoMode, TimezoneMode } from './clock';
import type { Lang } from './i18n';

export type LayoutVariant = 'A' | 'B' | 'C';
export type GlowMode = 'site' | 'warm' | 'pure';

export interface Preferences {
  view: LayoutVariant;
  lang: Lang;
  tz: TimezoneMode;
  glow: GlowMode;
}

const STORAGE_KEY = 'happy2027_prefs_v1';

function detectDefaultLang(): Lang {
  const raw = (navigator.language || '').toLowerCase();
  if (raw.startsWith('ja')) return 'ja-JP';
  if (raw.startsWith('en')) return 'en-US';
  return 'zh-CN';
}

function isLayoutVariant(v: string | null): v is LayoutVariant {
  return v === 'A' || v === 'B' || v === 'C';
}

function isLang(v: string | null): v is Lang {
  return v === 'zh-CN' || v === 'ja-JP' || v === 'en-US';
}

function isTimezoneMode(v: string | null): v is TimezoneMode {
  return v === 'utc8' || v === 'local';
}

function isGlowMode(v: string | null): v is GlowMode {
  return v === 'site' || v === 'warm' || v === 'pure';
}

export function loadPreferences(): Preferences {
  const defaults: Preferences = {
    view: 'A',
    lang: detectDefaultLang(),
    tz: 'utc8',
    glow: 'site',
  };

  let saved: Partial<Preferences> = {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      if (isLayoutVariant(String(parsed.view ?? ''))) saved.view = parsed.view as LayoutVariant;
      if (isLang(String(parsed.lang ?? ''))) saved.lang = parsed.lang as Lang;
      if (isTimezoneMode(String(parsed.tz ?? ''))) saved.tz = parsed.tz as TimezoneMode;
      if (isGlowMode(String(parsed.glow ?? ''))) saved.glow = parsed.glow as GlowMode;
    }
  } catch {
    // Ignore storage errors (private mode, quota, etc.)
  }

  const params = new URLSearchParams(window.location.search);
  const urlView = params.get('view')?.toUpperCase() ?? null;
  const urlLang = params.get('lang');
  const urlTz = params.get('tz');
  const urlGlow = params.get('glow');

  return {
    view: isLayoutVariant(urlView) ? urlView : (saved.view ?? defaults.view),
    lang: isLang(urlLang) ? urlLang : (saved.lang ?? defaults.lang),
    tz: isTimezoneMode(urlTz) ? urlTz : (saved.tz ?? defaults.tz),
    glow: isGlowMode(urlGlow) ? urlGlow : (saved.glow ?? defaults.glow),
  };
}

export function savePreferences(prefs: Preferences): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors
  }
}

export function getDemoModeFromUrl(): DemoMode {
  const raw = new URLSearchParams(window.location.search).get('demo')?.toLowerCase();
  if (raw === 'final10') return 'final10';
  if (raw === '2027' || raw === 'celebration') return '2027';
  return 'none';
}

export function syncViewToUrl(view: LayoutVariant): void {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('view')) {
      url.searchParams.set('view', view);
      window.history.replaceState(null, '', url.toString());
    }
  } catch {
    // Ignore history API errors
  }
}
