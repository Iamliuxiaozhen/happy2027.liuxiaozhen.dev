import type { ClockSnapshot } from '../core/clock';
import type { TranslationDict } from '../core/i18n';
import type { GlowMode, LayoutVariant } from '../core/store';

function buildDayMatrixHtml(dayOfYear: number): string {
  const dots: string[] = [];
  for (let i = 1; i <= 365; i++) {
    const cls = i < dayOfYear ? 'day-dot past' : i === dayOfYear ? 'day-dot today' : 'day-dot';
    dots.push(`<span class="${cls}"></span>`);
  }
  return dots.join('');
}

export function renderStageMarkup(dict: TranslationDict, currentView: LayoutVariant, dayOfYear: number): string {
  return `
    <main class="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-12 md:px-8 md:py-16 lg:px-10 lg:py-20">
      <!-- Variant A · 主站双栏 -->
      <section data-view-panel="A" class="w-full ${currentView === 'A' ? 'block' : 'hidden'}" aria-label="${dict.viewA}">
        <div class="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div class="space-y-6">
            <div class="flex flex-wrap items-center gap-2">
              <span data-part="tzBadge" class="inline-flex border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-400">2026 → 2027 · UTC+8</span>
              <span class="inline-flex items-center gap-2 border border-emerald-300/25 bg-emerald-300/[0.08] px-3 py-1.5 font-mono text-xs text-emerald-200">
                <span class="status-dot"></span>
                <span data-part="statusLabel">${dict.statusLive}</span>
              </span>
            </div>

            <h1 data-part="aHeading" class="text-5xl font-semibold leading-[0.96] tracking-tight text-white sm:text-6xl lg:text-7xl">${dict.headingCountdown}</h1>
            <p data-part="leadText" class="max-w-xl text-lg leading-relaxed text-zinc-200 sm:text-xl">${dict.leadCountdown}</p>

            <div class="countdown-digits tabular-clock flex items-baseline gap-3 py-1 font-mono text-5xl font-semibold leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
              <div class="inline-flex flex-col items-start">
                <span data-part="hh">00</span>
                <span data-i18n="unitH" class="mt-2 text-xs font-normal tracking-wider text-zinc-500">${dict.unitH}</span>
              </div>
              <span class="text-white/25 -translate-y-2">:</span>
              <div class="inline-flex flex-col items-start">
                <span data-part="mm">00</span>
                <span data-i18n="unitM" class="mt-2 text-xs font-normal tracking-wider text-zinc-500">${dict.unitM}</span>
              </div>
              <span class="text-white/25 -translate-y-2">:</span>
              <div class="inline-flex flex-col items-start">
                <span data-part="ss">00</span>
                <span data-i18n="unitS" class="mt-2 text-xs font-normal tracking-wider text-zinc-500">${dict.unitS}</span>
              </div>
            </div>

            <div class="max-w-md space-y-2">
              <div class="flex items-center justify-between font-mono text-xs text-zinc-500">
                <span data-i18n="progressLabel">${dict.progressLabel}</span>
                <span data-part="pct" class="tabular-clock">99.990%</span>
              </div>
              <div class="h-[3px] w-full overflow-hidden bg-white/[0.08]">
                <div data-part="bar" class="progress-fill h-full w-0"></div>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-3 pt-1">
              <button type="button" data-action="toggle-sound" class="inline-flex h-11 cursor-pointer items-center justify-center border border-white/[0.14] bg-zinc-950 px-5 text-sm font-medium text-zinc-100 transition hover:-translate-y-0.5 hover:border-white/[0.24] hover:bg-zinc-900 hover:text-white">${dict.soundOff}</button>
              <button type="button" data-action="fullscreen" class="inline-flex h-11 cursor-pointer items-center justify-center border border-white/[0.12] bg-white/[0.04] px-5 text-sm font-medium text-zinc-200 transition hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-zinc-950">${dict.fullscreen}</button>
              <button type="button" data-action="toggle-tz" class="inline-flex h-11 cursor-pointer items-center justify-center px-3 text-sm font-medium text-zinc-400 transition hover:text-zinc-100">${dict.switchToLocal}</button>
              <button type="button" data-action="cycle-glow" class="inline-flex h-11 cursor-pointer items-center justify-center px-3 text-sm font-medium text-zinc-500 transition hover:text-zinc-200">${dict.glowSite}</button>
            </div>
          </div>

          <div class="w-full bg-zinc-950/45 p-4 shadow-2xl shadow-black/30 ring-1 ring-white/[0.07] lg:max-w-[520px] lg:justify-self-end">
            <div class="bg-[#0b0b0b] p-6 ring-1 ring-white/[0.06]">
              <div class="mb-6 flex items-center justify-between text-xs text-zinc-500">
                <span class="font-mono">~/2027/countdown</span>
                <span data-i18n="termLabel">${dict.termLabel}</span>
              </div>
              <div class="space-y-4 font-mono text-sm">
                <p class="flex gap-3">
                  <span data-i18n="kTarget" class="w-14 shrink-0 text-orange-300">${dict.kTarget}</span>
                  <span data-part="targetStr" class="text-zinc-300">2027-01-01 00:00:00 (UTC+8)</span>
                </p>
                <p class="flex gap-3">
                  <span data-i18n="kState" class="w-14 shrink-0 text-blue-300">${dict.kState}</span>
                  <span data-part="stateDesc" class="text-zinc-300">${dict.stateWaiting}</span>
                </p>
                <p class="flex gap-3">
                  <span data-i18n="kNote" class="w-14 shrink-0 text-emerald-300">${dict.kNote}</span>
                  <span data-i18n="noteCopy" class="text-zinc-300">${dict.noteCopy}</span>
                </p>
              </div>
            </div>

            <div class="mt-4 grid grid-cols-3 gap-3">
              <div class="bg-white/[0.035] p-4 ring-1 ring-white/[0.06]">
                <div data-i18n="statTz" class="font-mono text-[11px] text-zinc-500">${dict.statTz}</div>
                <div data-part="tzShort" class="tabular-clock mt-1 font-mono text-sm font-medium text-zinc-100">UTC+8</div>
              </div>
              <div class="bg-white/[0.035] p-4 ring-1 ring-white/[0.06]">
                <div data-part="remainLabel" class="font-mono text-[11px] text-zinc-500">${dict.statRemain}</div>
                <div data-part="totalSec" class="tabular-clock mt-1 font-mono text-sm font-medium text-zinc-100">0</div>
              </div>
              <div class="bg-white/[0.035] p-4 ring-1 ring-white/[0.06]">
                <div data-i18n="statYear" class="font-mono text-[11px] text-zinc-500">${dict.statYear}</div>
                <div data-part="curYear" class="tabular-clock mt-1 font-mono text-sm font-medium text-zinc-100">2026</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Variant B · 巨幕时钟 -->
      <section data-view-panel="B" class="w-full ${currentView === 'B' ? 'block' : 'hidden'}" aria-label="${dict.viewB}">
        <div class="mx-auto flex max-w-5xl flex-col items-center gap-7 text-center">
          <div class="flex flex-wrap items-center justify-center gap-2">
            <span class="inline-flex border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-400">2026 → 2027</span>
            <span data-part="tzShort" class="inline-flex border border-orange-300/25 bg-orange-300/[0.08] px-3 py-1.5 font-mono text-xs text-orange-200">UTC+8</span>
            <span class="inline-flex items-center gap-2 border border-emerald-300/25 bg-emerald-300/[0.08] px-3 py-1.5 font-mono text-xs text-emerald-200">
              <span class="status-dot"></span>
              <span data-part="statusLabel">${dict.statusLive}</span>
            </span>
          </div>

          <p data-part="leadText" class="text-base text-zinc-400 sm:text-lg">${dict.leadCountdown}</p>

          <div class="countdown-digits tabular-clock flex items-baseline justify-center gap-2 font-mono text-[clamp(3.25rem,12vw,8.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:gap-4">
            <span data-part="hh">00</span>
            <span class="text-white/20 -translate-y-1 sm:-translate-y-2">:</span>
            <span data-part="mm">00</span>
            <span class="text-white/20 -translate-y-1 sm:-translate-y-2">:</span>
            <span data-part="ss">00</span>
            <span data-part="ds" class="text-[0.34em] font-medium tracking-tight text-orange-300">.0</span>
          </div>

          <div class="flex justify-center gap-12 font-mono text-xs text-zinc-500 sm:gap-24 -mt-3">
            <span data-i18n="unitH">${dict.unitH}</span>
            <span data-i18n="unitM">${dict.unitM}</span>
            <span data-i18n="unitS">${dict.unitS}</span>
          </div>

          <div class="w-full max-w-3xl space-y-2">
            <div class="flex items-center justify-between font-mono text-xs text-zinc-500">
              <span data-i18n="progressLabel">${dict.progressLabel}</span>
              <span data-part="pct" class="tabular-clock">99.990%</span>
            </div>
            <div class="h-[3px] w-full overflow-hidden bg-white/[0.08]">
              <div data-part="bar" class="progress-fill h-full w-0"></div>
            </div>
          </div>

          <div class="grid w-full max-w-3xl items-center gap-4 border border-white/[0.08] bg-[#0b0b0b] px-5 py-4 text-left sm:grid-cols-[1fr_auto]">
            <p class="font-mono text-xs leading-relaxed text-zinc-400 sm:text-sm">
              <span class="font-medium text-zinc-100">~/2027/countdown</span>
              <span class="mx-2 text-zinc-600">·</span>
              <span data-i18n="noteCopy">${dict.noteCopy}</span>
            </p>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" data-action="toggle-sound" class="inline-flex h-10 cursor-pointer items-center justify-center border border-white/[0.12] bg-white/[0.04] px-4 text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-950">${dict.soundOff}</button>
              <button type="button" data-action="fullscreen" class="inline-flex h-10 cursor-pointer items-center justify-center border border-white/[0.14] bg-zinc-950 px-4 text-xs font-medium text-zinc-100 transition hover:border-white/[0.24] hover:bg-zinc-900">${dict.fullscreen}</button>
              <button type="button" data-action="toggle-tz" class="inline-flex h-10 cursor-pointer items-center justify-center px-2.5 text-xs font-medium text-zinc-400 transition hover:text-zinc-100">${dict.switchToLocal}</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Variant C · 发布终端 -->
      <section data-view-panel="C" class="w-full ${currentView === 'C' ? 'block' : 'hidden'}" aria-label="${dict.viewC}">
        <div class="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div class="flex flex-col justify-between gap-8 border border-white/[0.08] bg-[#0b0b0b] p-6 sm:p-8">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4 font-mono text-xs text-zinc-500">
              <span>oliver@liuxiaozhen.dev:~/releases/2027</span>
              <span data-part="releaseTag" class="text-orange-300">v2027.0.0-rc</span>
            </div>

            <div>
              <p data-part="leadText" class="mb-3 text-sm text-zinc-400 sm:text-base">${dict.leadCountdown}</p>
              <div class="countdown-digits tabular-clock font-mono text-5xl font-semibold leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
                <span data-part="hh">00</span>:<span data-part="mm">00</span>:<span data-part="ss">00</span>
              </div>
            </div>

            <div class="space-y-2.5 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-400 sm:text-sm">
              <div class="flex items-baseline gap-3">
                <span class="w-6 shrink-0 text-emerald-300">[✓]</span>
                <span data-i18n="logArchive">${dict.logArchive}</span>
              </div>
              <div class="flex items-baseline gap-3">
                <span class="w-6 shrink-0 text-blue-300">[✓]</span>
                <span><span data-part="targetStr">2027-01-01 00:00:00 (UTC+8)</span> — <span data-i18n="logClockReady">${dict.logClockReady}</span></span>
              </div>
              <div class="flex items-baseline gap-3">
                <span data-part="step3Mark" class="w-6 shrink-0 text-orange-300">[→]</span>
                <span data-part="stateDesc" class="text-zinc-200">${dict.stateWaiting}</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <button type="button" data-action="spark" class="inline-flex h-10 cursor-pointer items-center justify-center border border-orange-300/30 bg-orange-300/[0.08] px-4 text-xs font-medium text-orange-200 transition hover:border-orange-300/50 hover:bg-orange-300/[0.15]">${dict.sparkBtn}</button>
              <button type="button" data-action="toggle-sound" class="inline-flex h-10 cursor-pointer items-center justify-center border border-white/[0.12] bg-white/[0.04] px-4 text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-950">${dict.soundOff}</button>
              <button type="button" data-action="fullscreen" class="inline-flex h-10 cursor-pointer items-center justify-center px-3 text-xs font-medium text-zinc-400 transition hover:text-zinc-100">${dict.fullscreen}</button>
              <button type="button" data-action="toggle-tz" class="inline-flex h-10 cursor-pointer items-center justify-center px-3 text-xs font-medium text-zinc-500 transition hover:text-zinc-200">${dict.switchToLocal}</button>
            </div>
          </div>

          <aside class="flex flex-col justify-between gap-5 border border-white/[0.08] bg-zinc-950/45 p-6 sm:p-7">
            <div class="flex items-baseline justify-between font-mono text-xs text-zinc-500">
              <span>2026 · 365 DAYS</span>
              <span data-part="pct" class="tabular-clock text-orange-300">99.990%</span>
            </div>
            <div class="day-matrix" aria-label="2026 365 days matrix">${buildDayMatrixHtml(dayOfYear)}</div>
            <p class="font-mono text-xs leading-relaxed text-zinc-500">
              <span class="text-orange-300">■</span>
              <span class="ml-1.5" data-part="dayLabel">Day ${dayOfYear} / 365</span>
              <span class="mx-2 text-zinc-700">·</span>
              <span data-part="matrixHint">${dict.matrixHint}</span>
            </p>
          </aside>
        </div>
      </section>
    </main>

    <footer class="relative z-10 border-t border-white/10 py-7">
      <div class="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between md:px-8 lg:px-10">
        <p>© <span data-part="footerYear">2026</span> 刘小圳/Oliver Lin.</p>
        <p class="font-mono">happy2027.liuxiaozhen.dev</p>
      </div>
    </footer>
  `;
}

export function updateClockDom(
  root: HTMLElement,
  snapshot: ClockSnapshot,
  dict: TranslationDict,
  soundEnabled: boolean,
  isFullscreen: boolean,
  tzMode: 'utc8' | 'local',
  glowMode: GlowMode,
): void {
  const setPart = (name: string, value: string): void => {
    root.querySelectorAll<HTMLElement>(`[data-part="${name}"]`).forEach((el) => {
      if (el.textContent !== value) {
        el.textContent = value;
      }
    });
  };

  setPart('hh', snapshot.hours);
  setPart('mm', snapshot.minutes);
  setPart('ss', snapshot.seconds);
  setPart('ds', snapshot.deciseconds);
  setPart('tzShort', snapshot.tzLabel);
  setPart('tzBadge', `2026 → 2027 · ${snapshot.tzLabel}`);
  setPart('targetStr', `2027-01-01 00:00:00 (${snapshot.tzLabel})`);
  setPart('pct', `${snapshot.yearProgressPct.toFixed(3)}%`);
  setPart('totalSec', snapshot.totalSeconds.toLocaleString());
  setPart('curYear', snapshot.yearLabel);
  setPart('footerYear', snapshot.yearLabel);
  setPart('dayLabel', `Day ${snapshot.dayOfYear} / 365`);

  root.querySelectorAll<HTMLElement>('[data-part="bar"]').forEach((el) => {
    el.style.width = `${snapshot.yearProgressPct}%`;
  });

  const isDone = snapshot.phase === 'celebration';
  const isFinal = snapshot.phase === 'final10';

  const statusText = isDone ? dict.statusDone : isFinal ? dict.statusFinal : dict.statusLive;
  const leadText = isDone ? dict.leadDone : dict.leadCountdown;
  const stateDesc = isDone ? dict.stateDeployed : isFinal ? dict.stateFinal : dict.stateWaiting;
  const releaseTag = isDone ? 'v2027.0.0 · LIVE' : isFinal ? 'v2027.0.0 · FINAL' : 'v2027.0.0-rc';

  setPart('statusLabel', statusText);
  setPart('leadText', leadText);
  setPart('stateDesc', stateDesc);
  setPart('releaseTag', releaseTag);
  setPart('remainLabel', isDone ? dict.statUptime : dict.statRemain);
  setPart('matrixHint', isDone ? dict.matrixDoneHint : dict.matrixHint);
  setPart('step3Mark', isDone ? '[✓]' : '[→]');

  const aHeading = root.querySelector<HTMLElement>('[data-part="aHeading"]');
  if (aHeading) {
    const desiredHtml = isDone
      ? `Happy <span class="text-orange-300">2027</span>`
      : dict.headingCountdown;
    if (aHeading.innerHTML !== desiredHtml) {
      aHeading.innerHTML = desiredHtml;
    }
  }

  root.querySelectorAll<HTMLButtonElement>('[data-action="toggle-sound"]').forEach((btn) => {
    const label = soundEnabled ? dict.soundOn : dict.soundOff;
    if (btn.textContent !== label) btn.textContent = label;
  });

  root.querySelectorAll<HTMLButtonElement>('[data-action="fullscreen"]').forEach((btn) => {
    const label = isFullscreen ? dict.exitFullscreen : dict.fullscreen;
    if (btn.textContent !== label) btn.textContent = label;
  });

  root.querySelectorAll<HTMLButtonElement>('[data-action="toggle-tz"]').forEach((btn) => {
    const label = tzMode === 'utc8' ? dict.switchToLocal : dict.switchToUtc8;
    if (btn.textContent !== label) btn.textContent = label;
  });

  root.querySelectorAll<HTMLButtonElement>('[data-action="cycle-glow"]').forEach((btn) => {
    const label =
      glowMode === 'site' ? dict.glowSite : glowMode === 'warm' ? dict.glowWarm : dict.glowPure;
    if (btn.textContent !== label) btn.textContent = label;
  });
}
