export type TimezoneMode = 'utc8' | 'local';
export type ClockPhase = 'countdown' | 'final10' | 'celebration';
export type DemoMode = 'none' | 'final10' | '2027';

export interface ClockSnapshot {
  phase: ClockPhase;
  hours: string;
  minutes: string;
  seconds: string;
  deciseconds: string;
  totalSeconds: number;
  yearProgressPct: number;
  yearLabel: '2026' | '2027';
  tzLabel: string;
  dayOfYear: number;
  rawSecond: number;
}

const TARGET_UTC8_MS = Date.parse('2027-01-01T00:00:00+08:00');
const YEAR_START_UTC8_MS = Date.parse('2026-01-01T00:00:00+08:00');
const FINAL_10_THRESHOLD_MS = 10_500;

export function pad2(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

export function getTargetTimestamp(tz: TimezoneMode): number {
  if (tz === 'utc8') {
    return TARGET_UTC8_MS;
  }
  return new Date(2027, 0, 1, 0, 0, 0, 0).getTime();
}

export function getYearStartTimestamp(tz: TimezoneMode): number {
  if (tz === 'utc8') {
    return YEAR_START_UTC8_MS;
  }
  return new Date(2026, 0, 1, 0, 0, 0, 0).getTime();
}

export function getTimezoneLabel(tz: TimezoneMode): string {
  if (tz === 'utc8') {
    return 'UTC+8';
  }
  const offsetMin = -new Date().getTimezoneOffset();
  const sign = offsetMin >= 0 ? '+' : '-';
  const absMin = Math.abs(offsetMin);
  const h = Math.floor(absMin / 60);
  const m = absMin % 60;
  return m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${pad2(m)}`;
}

export function computeDemoOffsetMs(demo: DemoMode, tz: TimezoneMode, nowMs: number = Date.now()): number {
  const target = getTargetTimestamp(tz);
  if (demo === 'final10') {
    return target - 10_200 - nowMs;
  }
  if (demo === '2027') {
    return target + 3_000 - nowMs;
  }
  return 0;
}

export function computeSnapshot(nowMs: number, tz: TimezoneMode): ClockSnapshot {
  const target = getTargetTimestamp(tz);
  const yearStart = getYearStartTimestamp(tz);
  const diff = target - nowMs;
  const tzLabel = getTimezoneLabel(tz);

  if (diff <= 0) {
    const elapsed = Math.max(0, -diff);
    const totalSeconds = Math.floor(elapsed / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const deciseconds = Math.floor((elapsed % 1000) / 100);

    return {
      phase: 'celebration',
      hours: pad2(hours),
      minutes: pad2(minutes),
      seconds: pad2(seconds),
      deciseconds: `.${deciseconds}`,
      totalSeconds,
      yearProgressPct: 100,
      yearLabel: '2027',
      tzLabel,
      dayOfYear: 365,
      rawSecond: seconds,
    };
  }

  const phase: ClockPhase = diff <= FINAL_10_THRESHOLD_MS ? 'final10' : 'countdown';
  const totalSeconds = Math.ceil(diff / 1000);
  const hours = Math.floor(diff / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  const deciseconds = Math.floor((diff % 1000) / 100);

  const ratio = (nowMs - yearStart) / (target - yearStart);
  const yearProgressPct = Math.min(99.999, Math.max(0, ratio * 100));
  const dayOfYear = Math.min(365, Math.max(1, Math.floor((nowMs - yearStart) / 86_400_000) + 1));

  return {
    phase,
    hours: pad2(hours),
    minutes: pad2(minutes),
    seconds: pad2(seconds),
    deciseconds: `.${deciseconds}`,
    totalSeconds,
    yearProgressPct,
    yearLabel: '2026',
    tzLabel,
    dayOfYear,
    rawSecond: seconds,
  };
}
