import './styles/main.css';

import {
  computeDemoOffsetMs,
  computeSnapshot,
  type ClockPhase,
} from './core/clock';
import { I18N, type Lang } from './core/i18n';
import {
  getDemoModeFromUrl,
  loadPreferences,
  savePreferences,
  syncViewToUrl,
  type GlowMode,
  type LayoutVariant,
} from './core/store';
import { AudioSynth } from './effects/audio';
import { SparkEngine } from './effects/sparks';
import { renderHeader } from './ui/header';
import { renderStageMarkup, updateClockDom } from './ui/views';

const appRoot = document.getElementById('app');
if (!appRoot) {
  throw new Error('Root element #app not found');
}

const prefs = loadPreferences();
const demoMode = getDemoModeFromUrl();
let simOffsetMs = computeDemoOffsetMs(demoMode, prefs.tz);
let prevPhase: ClockPhase | null = null;
let lastTickSecond = -1;

const audio = new AudioSynth();

function buildAppShell(): { shell: HTMLElement; sparks: SparkEngine } {
  const initialSnapshot = computeSnapshot(Date.now() + simOffsetMs, prefs.tz);
  const dict = I18N[prefs.lang];

  appRoot!.innerHTML = `
    <div id="shell" class="page-shell relative flex min-h-screen flex-col overflow-x-hidden" data-phase="${initialSnapshot.phase}" data-glow="${prefs.glow}">
      <canvas id="spark-canvas" class="pointer-events-none fixed inset-0 z-0 h-full w-full" aria-hidden="true"></canvas>
      <div id="header-slot">${renderHeader(dict, prefs.view, prefs.lang)}</div>
      <div id="stage-slot" class="flex flex-1 flex-col">${renderStageMarkup(dict, prefs.view, initialSnapshot.dayOfYear)}</div>
    </div>
  `;

  const shell = document.getElementById('shell')!;
  const canvas = document.getElementById('spark-canvas') as HTMLCanvasElement;
  const sparks = new SparkEngine(canvas);

  return { shell, sparks };
}

const { shell, sparks } = buildAppShell();

function refreshStaticUi(): void {
  const dict = I18N[prefs.lang];
  document.documentElement.lang = prefs.lang;
  shell.dataset.glow = prefs.glow;

  const headerSlot = document.getElementById('header-slot');
  if (headerSlot) {
    headerSlot.innerHTML = renderHeader(dict, prefs.view, prefs.lang);
  }

  (['A', 'B', 'C'] as const).forEach((v) => {
    const panel = shell.querySelector<HTMLElement>(`[data-view-panel="${v}"]`);
    if (panel) {
      panel.classList.toggle('hidden', v !== prefs.view);
      panel.classList.toggle('block', v === prefs.view);
    }
  });

  shell.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n as keyof typeof dict;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}

function setView(view: LayoutVariant): void {
  if (prefs.view === view) return;
  prefs.view = view;
  savePreferences(prefs);
  syncViewToUrl(view);
  refreshStaticUi();
}

function setLang(lang: Lang): void {
  if (prefs.lang === lang) return;
  prefs.lang = lang;
  savePreferences(prefs);
  refreshStaticUi();
}

function toggleTimezone(): void {
  prefs.tz = prefs.tz === 'utc8' ? 'local' : 'utc8';
  savePreferences(prefs);
  if (demoMode !== 'none') {
    simOffsetMs = computeDemoOffsetMs(demoMode, prefs.tz);
  }
}

function cycleGlow(): void {
  const order: GlowMode[] = ['site', 'warm', 'pure'];
  const next = order[(order.indexOf(prefs.glow) + 1) % order.length];
  prefs.glow = next;
  savePreferences(prefs);
  shell.dataset.glow = next;
}

function toggleFullscreen(): void {
  if (!document.fullscreenElement) {
    void document.documentElement.requestFullscreen?.();
  } else {
    void document.exitFullscreen?.();
  }
}

// Delegated click handler
shell.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  const viewBtn = target.closest<HTMLButtonElement>('[data-view-btn]');
  if (viewBtn?.dataset.viewBtn) {
    setView(viewBtn.dataset.viewBtn as LayoutVariant);
    return;
  }

  const langBtn = target.closest<HTMLButtonElement>('[data-lang-btn]');
  if (langBtn?.dataset.langBtn) {
    setLang(langBtn.dataset.langBtn as Lang);
    return;
  }

  const actionBtn = target.closest<HTMLButtonElement>('[data-action]');
  if (actionBtn) {
    switch (actionBtn.dataset.action) {
      case 'toggle-sound':
        audio.toggle();
        break;
      case 'fullscreen':
        toggleFullscreen();
        break;
      case 'toggle-tz':
        toggleTimezone();
        break;
      case 'cycle-glow':
        cycleGlow();
        break;
      case 'spark':
        sparks.triggerCelebration();
        break;
    }
    return;
  }

  // Click empty area during celebration to spawn sparks
  if (!target.closest('a, button') && shell.dataset.phase === 'celebration') {
    sparks.spawnBurst(event.clientX, event.clientY, 34);
  }
});

// Keyboard shortcuts: 1/2/3 layout, F fullscreen, M sound
window.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === '1') setView('A');
  else if (event.key === '2') setView('B');
  else if (event.key === '3') setView('C');
  else if (event.key.toLowerCase() === 'f') toggleFullscreen();
  else if (event.key.toLowerCase() === 'm') audio.toggle();
});

function tick(): void {
  const snapshot = computeSnapshot(Date.now() + simOffsetMs, prefs.tz);
  const dict = I18N[prefs.lang];

  shell.dataset.phase = snapshot.phase;
  updateClockDom(
    shell,
    snapshot,
    dict,
    audio.isEnabled(),
    Boolean(document.fullscreenElement),
    prefs.tz,
    prefs.glow,
  );

  if (snapshot.phase === 'celebration') {
    if (prevPhase !== 'celebration') {
      sparks.triggerCelebration();
      audio.playMidnightChime();
    }
  } else if (snapshot.rawSecond !== lastTickSecond) {
    lastTickSecond = snapshot.rawSecond;
    audio.playTick(snapshot.phase === 'final10');
  }

  prevPhase = snapshot.phase;
  window.requestAnimationFrame(tick);
}

refreshStaticUi();
window.requestAnimationFrame(tick);
