import type { TranslationDict, Lang } from '../core/i18n';
import type { LayoutVariant } from '../core/store';

export function renderHeader(dict: TranslationDict, currentView: LayoutVariant, currentLang: Lang): string {
  const views: { id: LayoutVariant; label: string }[] = [
    { id: 'A', label: dict.viewA },
    { id: 'B', label: dict.viewB },
    { id: 'C', label: dict.viewC },
  ];

  const langs: { id: Lang; label: string }[] = [
    { id: 'zh-CN', label: '中文' },
    { id: 'ja-JP', label: '日本語' },
    { id: 'en-US', label: 'English' },
  ];

  return `
    <header class="relative z-10 border-b border-white/[0.08] bg-[#070707]/90 backdrop-blur-md">
      <div class="mx-auto flex min-h-16 w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-2.5 md:px-8 lg:px-10">
        <a
          class="text-sm font-semibold tracking-tight text-zinc-100 transition hover:text-white"
          href="https://liuxiaozhen.dev"
          target="_blank"
          rel="noopener noreferrer"
        >
          刘小圳/Oliver Lin
        </a>

        <div class="flex flex-wrap items-center gap-2.5 sm:gap-4">
          <div
            class="inline-flex h-8 items-center rounded-full border border-white/10 bg-zinc-950 px-1.5 text-xs font-medium"
            role="group"
            aria-label="${dict.layoutAria}"
          >
            ${views
              .map(
                (v) => `
              <button
                type="button"
                data-view-btn="${v.id}"
                aria-pressed="${v.id === currentView}"
                class="cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
                  v.id === currentView
                    ? 'bg-orange-300/15 text-orange-200 ring-1 ring-orange-300/30'
                    : 'text-zinc-400 hover:text-zinc-100'
                }"
              >${v.label}</button>
            `,
              )
              .join('')}
          </div>

          <a
            class="hidden text-sm text-zinc-400 transition hover:text-zinc-100 md:inline"
            href="https://liuxiaozhen.dev"
            target="_blank"
            rel="noopener noreferrer"
            data-i18n="backHome"
          >${dict.backHome}</a>

          <div
            class="inline-flex h-8 items-center rounded-full border border-white/10 bg-zinc-950 px-3 text-xs font-medium text-zinc-300"
            role="group"
            aria-label="${dict.langAria}"
          >
            ${langs
              .map(
                (l, idx) => `
              ${idx > 0 ? '<span class="mx-1.5 text-zinc-600 select-none">/</span>' : ''}
              <button
                type="button"
                data-lang-btn="${l.id}"
                aria-current="${l.id === currentLang ? 'true' : 'false'}"
                class="cursor-pointer transition-colors ${
                  l.id === currentLang ? 'text-white' : 'text-zinc-400 hover:text-white'
                }"
              >${l.label}</button>
            `,
              )
              .join('')}
          </div>
        </div>
      </div>
    </header>
  `;
}
