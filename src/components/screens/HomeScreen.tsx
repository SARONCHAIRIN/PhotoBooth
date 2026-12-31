import { ArrowRight, Camera, Download, ShieldCheck } from 'lucide-react';
import { GROUP_IMAGE_PATH } from '../../data/members';
import type { Translations } from '../../i18n/translations';
import { GroupImage } from '../MemberImage';

interface HomeScreenProps {
  t: Translations;
  onTakePhoto: () => void;
}

const FEATURE_ICONS = [ShieldCheck, Camera, Download];

export function HomeScreen({ t, onTakePhoto }: HomeScreenProps) {
  return (
    <section className="animate-soft-rise flex flex-col gap-12 lg:gap-16">
      {/* Modern editorial split hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col items-start text-left order-2 lg:order-1">
          <h1 className="font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-[#0f1416] dark:text-[#f2f7f7] text-balance">
            {t.home.title}
          </h1>

          <p className="mt-4 max-w-[46ch] text-[15px] sm:text-base text-[#2b3c40] dark:text-[#b2c4c7] leading-relaxed">
            {t.home.subtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={onTakePhoto}
              className="focus-ring group inline-flex items-center justify-center gap-3 px-8 py-4 min-h-[52px] bg-[#0f1416] dark:bg-[#1a8a84] hover:bg-[#0f6b66] dark:hover:bg-[#14746f] text-[#f2f6f6] font-display text-sm font-semibold tracking-wide rounded-md shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <span>{t.actions.takePhoto}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <p className="mt-5 text-xs sm:text-[13px] font-medium text-[#32464a] dark:text-[#8fa5a9] tracking-wide">
            {t.home.highlights}
          </p>
        </div>

        {/* Near-black framed 4:3 group hero photograph */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="w-full max-w-[660px] bg-[#0f1416] dark:bg-[#11191c] p-3 sm:p-4 rounded-md shadow-[0_28px_70px_-20px_rgba(9,16,18,0.45)] dark:shadow-[0_28px_70px_-14px_rgba(0,0,0,0.75)] border border-[#0f1416]/10 dark:border-white/10">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#1a2427]">
              <GroupImage
                src={GROUP_IMAGE_PATH}
                alt={t.home.groupAlt}
                placeholderTitle={t.home.groupPlaceholderTitle}
                placeholderHint={t.home.groupPlaceholderHint}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-width quiet 3-column feature row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[#0f1416]/10 dark:border-white/10">
        {t.home.features.map((feat, idx) => {
          const Icon = FEATURE_ICONS[idx] ?? Camera;
          return (
            <div
              key={feat.title}
              className="flex flex-col gap-2.5 p-5 rounded-md bg-white/45 dark:bg-white/[0.035] border border-[#0f1416]/8 dark:border-white/10"
            >
              <Icon
                className="w-5 h-5 text-[#0f6b66] dark:text-[#6fd1cb]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <h2 className="font-display text-sm font-semibold text-[#0f1416] dark:text-[#f0f6f6]">
                {feat.title}
              </h2>
              <p className="text-xs sm:text-[13px] text-[#33484c] dark:text-[#9cb2b5] leading-relaxed">
                {feat.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
