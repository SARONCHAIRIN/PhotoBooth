import { ArrowRight, RotateCcw } from 'lucide-react';
import { STRIP_BACKGROUNDS } from '../../data/backgrounds';
import type { Translations } from '../../i18n/translations';
import type { Member } from '../../types';
import { PhotoStrip } from '../PhotoStrip';

interface ReviewScreenProps {
  member: Member;
  userShots: string[];
  t: Translations;
  onRetake: () => void;
  onView: () => void;
  onChangeBias: () => void;
}

export function ReviewScreen({
  member,
  userShots,
  t,
  onRetake,
  onView,
  onChangeBias,
}: ReviewScreenProps) {
  const defaultStripBg = STRIP_BACKGROUNDS[0];
  const poseLabels = t.poses[member.slug]?.map((p) => p.label);

  return (
    <section className="animate-soft-rise flex flex-col items-center">
      <div className="w-full max-w-[780px] text-center">
        <h1 className="font-display text-[clamp(1.75rem,3.6vw,2.6rem)] font-bold tracking-tight text-[#0f1416] dark:text-[#f2f7f7] text-balance">
          {t.review.title}
        </h1>
        <p className="mt-2 text-sm sm:text-[15px] text-[#2e4145] dark:text-[#a8bcc0]">
          {t.review.subtitle}
        </p>
      </div>

      <div className="mt-8 w-full max-w-[440px]">
        <PhotoStrip
          member={member}
          userShots={userShots}
          background={defaultStripBg}
          showCaption
          withLabel={t.strip.captionWith}
          yourShotLabel={t.strip.yourShotAlt}
          localizedPoseLabels={poseLabels}
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onRetake}
          className="focus-ring inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-[#0f1416] dark:text-[#eef4f4] border border-[#0f1416]/25 dark:border-white/20 bg-white/40 dark:bg-white/5 hover:border-[#0f1416] dark:hover:border-white/45 hover:bg-white/70 dark:hover:bg-white/10 rounded-md transition-colors whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{t.actions.retake}</span>
        </button>

        <button
          type="button"
          onClick={onView}
          className="focus-ring inline-flex items-center justify-center gap-2 px-8 py-3 min-h-[46px] bg-[#0f1416] dark:bg-[#1a8a84] hover:bg-[#0f6b66] dark:hover:bg-[#14746f] text-[#f2f6f6] font-display text-sm font-semibold rounded-md shadow-md transition-colors whitespace-nowrap cursor-pointer"
        >
          <span>{t.actions.view}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        onClick={onChangeBias}
        className="focus-ring mt-5 text-xs font-medium text-[#324a4e] dark:text-[#9cb2b5] hover:text-[#0f1416] dark:hover:text-white underline underline-offset-4 cursor-pointer"
      >
        {t.actions.changeBias}
      </button>
    </section>
  );
}
