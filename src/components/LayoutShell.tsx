import type { ReactNode } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { Language, Translations } from '../i18n/translations';
import type { Screen } from '../types';

export type Theme = 'light' | 'dark';

interface LayoutShellProps {
  currentScreen: Screen;
  hasBias: boolean;
  hasCompleteShots: boolean;
  language: Language;
  theme: Theme;
  t: Translations;
  onNavigate: (screen: Screen) => void;
  onChangeLanguage: (lang: Language) => void;
  onToggleTheme: () => void;
  children: ReactNode;
}

export function LayoutShell({
  currentScreen,
  hasBias,
  hasCompleteShots,
  language,
  theme,
  t,
  onNavigate,
  onChangeLanguage,
  onToggleTheme,
  children,
}: LayoutShellProps) {
  const navItems: { id: Screen; label: string; enabled: boolean }[] = [
    { id: 'home', label: t.nav.home, enabled: true },
    { id: 'bias', label: t.nav.bias, enabled: true },
    { id: 'camera', label: t.nav.camera, enabled: hasBias },
    { id: 'review', label: t.nav.review, enabled: hasCompleteShots },
    { id: 'background', label: t.nav.style, enabled: hasCompleteShots },
  ];

  const primaryAction =
    currentScreen === 'home'
      ? { label: t.actions.takePhoto, target: 'bias' as Screen }
      : { label: t.actions.startOver, target: 'home' as Screen };

  return (
    <div className="relative min-h-screen flex flex-col text-[#0f1416] dark:text-[#edf3f3] transition-colors duration-200">
      <div className="film-grain" aria-hidden="true" />

      <header className="sticky top-0 z-30 w-full border-b border-[#0f1416]/10 dark:border-white/10 bg-[#eef2f3]/80 dark:bg-[#0d1416]/80 backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8 h-16">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="focus-ring font-display text-sm sm:text-base font-bold tracking-tight text-[#0f1416] dark:text-[#f2f7f7] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.brand}
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Photobooth steps"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive =
                currentScreen === item.id ||
                (item.id === 'background' && currentScreen === 'save');
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!item.enabled}
                  onClick={() => onNavigate(item.id)}
                  className={`focus-ring whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0f6b66] dark:text-[#6fd1cb] border-b-2 border-[#0f6b66] dark:border-[#6fd1cb] font-semibold'
                      : item.enabled
                        ? 'text-[#2e3e42] dark:text-[#b0c2c5] hover:text-[#0f1416] dark:hover:text-white'
                        : 'text-[#6a7f83] dark:text-[#55696d] opacity-55 cursor-not-allowed'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language toggle, Theme toggle, Primary action */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Compact EN / ខ្មែរ segmented toggle */}
            <div
              role="group"
              aria-label={t.actions.languageLabel}
              className="inline-flex items-center rounded-md border border-[#0f1416]/15 dark:border-white/15 bg-white/60 dark:bg-white/5 p-0.5"
            >
              <button
                type="button"
                aria-pressed={language === 'en'}
                onClick={() => onChangeLanguage('en')}
                className={`focus-ring px-2.5 py-1 min-h-[30px] text-[11px] font-semibold rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#0f1416] text-white dark:bg-[#1a8a84] dark:text-white shadow-sm'
                    : 'text-[#314549] dark:text-[#a8bcc0] hover:text-[#0f1416] dark:hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                aria-pressed={language === 'km'}
                onClick={() => onChangeLanguage('km')}
                className={`focus-ring px-2.5 py-1 min-h-[30px] text-[11px] font-semibold rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === 'km'
                    ? 'bg-[#0f1416] text-white dark:bg-[#1a8a84] dark:text-white shadow-sm'
                    : 'text-[#314549] dark:text-[#a8bcc0] hover:text-[#0f1416] dark:hover:text-white'
                }`}
              >
                ខ្មែរ
              </button>
            </div>

            {/* Dark / Light theme toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? t.actions.switchToLight : t.actions.switchToDark
              }
              title={
                theme === 'dark' ? t.actions.switchToLight : t.actions.switchToDark
              }
              className="focus-ring inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#0f1416]/15 dark:border-white/15 bg-white/60 dark:bg-white/5 text-[#1b292c] dark:text-[#e5efef] hover:bg-white dark:hover:bg-white/12 transition-colors shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onNavigate(primaryAction.target)}
              className="focus-ring hidden sm:inline-flex items-center px-4 py-2 min-h-[36px] text-xs font-semibold tracking-wide text-[#f2f6f6] bg-[#0f1416] dark:bg-[#1a8a84] hover:bg-[#0f6b66] dark:hover:bg-[#157570] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              {primaryAction.label}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
          {children}
        </div>
      </main>

      <footer className="relative z-10 w-full border-t border-[#0f1416]/10 dark:border-white/10 bg-[#eef2f3]/40 dark:bg-[#0a1012]/50 backdrop-blur-sm">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#3b4e52] dark:text-[#8fa3a7]">
          <span className="font-medium">{t.footer.unofficial}</span>
          <span>{t.footer.privacy}</span>
        </div>
      </footer>
    </div>
  );
}
