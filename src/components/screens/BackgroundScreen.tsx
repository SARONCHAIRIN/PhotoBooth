import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { STRIP_BACKGROUNDS } from '../../data/backgrounds';
import type { Translations } from '../../i18n/translations';
import type { Member, StripBackground } from '../../types';
import { PhotoStrip } from '../PhotoStrip';

interface BackgroundScreenProps {
  member: Member;
  userShots: string[];
  selectedBackground: StripBackground;
  showCaption: boolean;
  dateLabel: string;
  t: Translations;
  onSelectBackground: (bg: StripBackground) => void;
  onToggleCaption: (show: boolean) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function BackgroundScreen({
  member,
  userShots,
  selectedBackground,
  showCaption,
  dateLabel,
  t,
  onSelectBackground,
  onToggleCaption,
  onBack,
  onContinue,
}: BackgroundScreenProps) {
  const solids = STRIP_BACKGROUNDS.filter((b) => b.category === 'solid');
  const patterns = STRIP_BACKGROUNDS.filter((b) => b.category === 'pattern');
  const poseLabels = t.poses[member.slug]?.map((p) => p.label);

  const renderSwatch = (bg: StripBackground) => {
    const isSelected = selectedBackground.id === bg.id;
    const label = t.background.names[bg.id] ?? bg.name;

    return (
      <button
        key={bg.id}
        type="button"
        onClick={() => onSelectBackground(bg)}
        aria-pressed={isSelected}
        className={`focus-ring group flex flex-col items-start gap-2 p-2 rounded-md border transition-all duration-150 cursor-pointer ${
          isSelected
            ? 'border-[#1a8a84] bg-white/85 dark:bg-white/12 shadow-sm'
            : 'border-[#0f1416]/12 dark:border-white/12 bg-white/40 dark:bg-white/[0.04] hover:bg-white/70 dark:hover:bg-white/[0.08] hover:border-[#0f1416]/30 dark:hover:border-white/30'
        }`}
      >
        <div
          className="relative w-full aspect-[16/10] rounded-[3px] border border-[#0f1416]/20 dark:border-white/20 overflow-hidden"
          style={bg.swatchStyle}
        >
          {bg.id === 'film-sprockets' && (
            <>
              <span className="absolute inset-y-1 left-1 w-1 rounded-[1px] bg-[#e2e9e9]" />
              <span className="absolute inset-y-1 right-1 w-1 rounded-[1px] bg-[#e2e9e9]" />
            </>
          )}
          {isSelected && (
            <span
              className={`absolute top-1 right-1 w-4 h-4 flex items-center justify-center rounded-[3px] ${
                bg.isDark ? 'bg-white text-[#0f1416]' : 'bg-[#0f1416] text-white'
              }`}
            >
              <Check className="w-3 h-3" strokeWidth={3} />
            </span>
          )}
        </div>
        <span className="text-xs font-medium text-[#152023] dark:text-[#e6efef] truncate w-full text-left">
          {label}
        </span>
      </button>
    );
  };

  return (
    <section className="animate-soft-rise">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold tracking-tight text-[#0f1416] dark:text-[#f2f7f7]">
            {t.background.title}
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] text-[#2e4145] dark:text-[#a8bcc0]">
            {t.background.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="focus-ring self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold text-[#0f1416] dark:text-[#eef4f4] border border-[#0f1416]/25 dark:border-white/20 bg-white/40 dark:bg-white/5 hover:border-[#0f1416] dark:hover:border-white/45 hover:bg-white/70 dark:hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.actions.back}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[420px]">
            <PhotoStrip
              member={member}
              userShots={userShots}
              background={selectedBackground}
              showCaption={showCaption}
              dateLabel={dateLabel}
              withLabel={t.strip.captionWith}
              yourShotLabel={t.strip.yourShotAlt}
              localizedPoseLabels={poseLabels}
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-7 p-6 sm:p-7 rounded-md bg-white/45 dark:bg-white/[0.04] border border-[#0f1416]/10 dark:border-white/10 backdrop-blur-sm">
          <div>
            <h2 className="font-display text-xs font-semibold tracking-wider text-[#1e2d30] dark:text-[#d5e4e6] mb-3.5">
              {t.background.solidsHeading}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {solids.map(renderSwatch)}
            </div>
          </div>

          <div>
            <h2 className="font-display text-xs font-semibold tracking-wider text-[#1e2d30] dark:text-[#d5e4e6] mb-3.5">
              {t.background.patternsHeading}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {patterns.map(renderSwatch)}
            </div>
          </div>

          <div className="pt-5 border-t border-[#0f1416]/10 dark:border-white/10 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#0f1416] dark:text-[#f0f6f6]">
                {t.background.captionTitle}
              </p>
              <p className="text-xs text-[#3b4f53] dark:text-[#9cb2b5] mt-0.5">
                {t.background.captionDesc}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showCaption}
              onClick={() => onToggleCaption(!showCaption)}
              className={`focus-ring relative w-12 h-7 rounded-md border transition-colors shrink-0 cursor-pointer ${
                showCaption
                  ? 'bg-[#0f6b66] dark:bg-[#1a8a84] border-[#0f6b66] dark:border-[#1a8a84]'
                  : 'bg-[#cfdadb] dark:bg-white/15 border-[#0f1416]/20 dark:border-white/20'
              }`}
            >
              <span
                className={`block w-5 h-5 rounded-[3px] bg-white shadow-sm transition-transform duration-150 ${
                  showCaption ? 'translate-x-[22px]' : 'translate-x-[3px]'
                }`}
              />
            </button>
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="focus-ring w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] bg-[#0f1416] dark:bg-[#1a8a84] hover:bg-[#0f6b66] dark:hover:bg-[#14746f] text-[#f2f6f6] font-display text-sm font-semibold rounded-md shadow-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>{t.actions.continueToSave}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
