export type Lang = 'zh-CN' | 'ja-JP' | 'en-US';

export interface TranslationDict {
  backHome: string;
  viewA: string;
  viewB: string;
  viewC: string;
  layoutAria: string;
  langAria: string;
  statusLive: string;
  statusFinal: string;
  statusDone: string;
  headingCountdown: string;
  leadCountdown: string;
  leadDone: string;
  unitH: string;
  unitM: string;
  unitS: string;
  progressLabel: string;
  soundOff: string;
  soundOn: string;
  fullscreen: string;
  exitFullscreen: string;
  switchToLocal: string;
  switchToUtc8: string;
  glowSite: string;
  glowWarm: string;
  glowPure: string;
  termLabel: string;
  kTarget: string;
  kState: string;
  kNote: string;
  noteCopy: string;
  statTz: string;
  statRemain: string;
  statUptime: string;
  statYear: string;
  sparkBtn: string;
  matrixHint: string;
  matrixDoneHint: string;
  logArchive: string;
  logClockReady: string;
  stateWaiting: string;
  stateFinal: string;
  stateDeployed: string;
}

export const I18N: Record<Lang, TranslationDict> = {
  'zh-CN': {
    backHome: '返回主站',
    viewA: '双栏',
    viewB: '巨幕',
    viewC: '终端',
    layoutAria: '切换布局',
    langAria: '切换语言',
    statusLive: '倒计时同步中',
    statusFinal: '最后 10 秒冲刺',
    statusDone: '2027 已开启',
    headingCountdown: '迎接 2027',
    leadCountdown: '距离 2027 年零点还有：',
    leadDone: '2027 年已正式开启，新年快乐。',
    unitH: '时',
    unitM: '分',
    unitS: '秒',
    progressLabel: '2026 年度进度',
    soundOff: '音效：关',
    soundOn: '音效：开',
    fullscreen: '全屏显示',
    exitFullscreen: '退出全屏',
    switchToLocal: '切换本地时区',
    switchToUtc8: '切回 UTC+8',
    glowSite: '氛围：蓝橙',
    glowWarm: '氛围：暖橙',
    glowPure: '氛围：纯黑',
    termLabel: '跨年状态',
    kTarget: '目标',
    kState: '阶段',
    kNote: '寄语',
    noteCopy: '写 Linux 工具，也做 Web 和 AI 实验 — 2027 继续。',
    statTz: '时区',
    statRemain: '剩余秒数',
    statUptime: '已运行秒数',
    statYear: '年份',
    sparkBtn: '点亮星火',
    matrixHint: '最后一格点亮后即进入 2027',
    matrixDoneHint: '2026 已全部归档，2027 运行中',
    logArchive: '2026.12.31 — 归档年度提交与开源记录',
    logClockReady: '时钟校准完成',
    stateWaiting: '等待零点信号 · 2026 即将收官',
    stateFinal: '倒计时冲刺 · 即将进入 2027',
    stateDeployed: 'v2027.0.0 已上线 · Happy New Year',
  },
  'ja-JP': {
    backHome: 'ホームへ',
    viewA: '2カラム',
    viewB: '大時計',
    viewC: '端末',
    layoutAria: 'レイアウト切替',
    langAria: '言語切替',
    statusLive: 'カウントダウン同期中',
    statusFinal: '残り 10 秒',
    statusDone: '2027 開始',
    headingCountdown: '2027 へ',
    leadCountdown: '2027 年まであと：',
    leadDone: 'あけましておめでとうございます。2027 年が始まりました。',
    unitH: '時',
    unitM: '分',
    unitS: '秒',
    progressLabel: '2026 年の進捗',
    soundOff: 'サウンド：OFF',
    soundOn: 'サウンド：ON',
    fullscreen: '全画面表示',
    exitFullscreen: '全画面終了',
    switchToLocal: 'ローカル時刻へ',
    switchToUtc8: 'UTC+8 に戻す',
    glowSite: '光：青橙',
    glowWarm: '光：暖橙',
    glowPure: '光：純黒',
    termLabel: 'ステータス',
    kTarget: '目標',
    kState: '状態',
    kNote: 'メモ',
    noteCopy: 'Linux ツールと Web・AI 実験 — 2027 年も続ける。',
    statTz: 'タイムゾーン',
    statRemain: '残り秒数',
    statUptime: '経過秒数',
    statYear: '年',
    sparkBtn: '火花を灯す',
    matrixHint: '最後のドットが灯ると 2027 年へ',
    matrixDoneHint: '2026 年アーカイブ完了 · 2027 年稼働中',
    logArchive: '2026.12.31 — 年次コミットと OSS 記録をアーカイブ',
    logClockReady: 'クロック同期完了',
    stateWaiting: '年越しシグナル待機中',
    stateFinal: 'カウントダウン最終局面',
    stateDeployed: 'v2027.0.0 稼働開始 · Happy 2027',
  },
  'en-US': {
    backHome: 'Main site',
    viewA: 'Split',
    viewB: 'Clock',
    viewC: 'Terminal',
    layoutAria: 'Switch layout',
    langAria: 'Switch language',
    statusLive: 'Countdown live',
    statusFinal: 'Final 10 seconds',
    statusDone: '2027 is live',
    headingCountdown: 'Counting to 2027',
    leadCountdown: 'Time remaining until 2027:',
    leadDone: 'Welcome to 2027. Wishing you a great year ahead.',
    unitH: 'HR',
    unitM: 'MIN',
    unitS: 'SEC',
    progressLabel: '2026 Progress',
    soundOff: 'Sound: Off',
    soundOn: 'Sound: On',
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit fullscreen',
    switchToLocal: 'Use local time',
    switchToUtc8: 'Use UTC+8',
    glowSite: 'Glow: Site',
    glowWarm: 'Glow: Warm',
    glowPure: 'Glow: Pure',
    termLabel: 'Status',
    kTarget: 'Target',
    kState: 'Phase',
    kNote: 'Note',
    noteCopy: 'Building Linux tools, web apps, and AI experiments — onward into 2027.',
    statTz: 'Timezone',
    statRemain: 'Seconds left',
    statUptime: 'Uptime (s)',
    statYear: 'Year',
    sparkBtn: 'Launch sparks',
    matrixHint: 'Final dot lights up as 2027 begins',
    matrixDoneHint: '2026 archived · 2027 running live',
    logArchive: '2026.12.31 — archived annual commits & OSS records',
    logClockReady: 'clock synchronized',
    stateWaiting: 'Awaiting midnight signal · closing 2026',
    stateFinal: 'Final sequence · entering 2027',
    stateDeployed: 'v2027.0.0 deployed · Happy New Year',
  },
};
