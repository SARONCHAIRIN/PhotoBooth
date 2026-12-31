import type { CSSProperties } from 'react';
import { ArrowLeft } from 'lucide-react';
import { MEMBERS } from '../../data/members';
import type { Translations } from '../../i18n/translations';
import type { Member } from '../../types';
import { MemberCardImage } from '../MemberImage';


interface BiasScreenProps {
  selectedMember: Member | null;
  t: Translations;
  onSelect: (member: Member) => void;
  onBack: () => void;
}

interface HeartSpec {
  className: string;
  size: number;
  color: string;
  outlined?: boolean;
  rotate: string;
  duration: string;
  delay: string;
  opacity?: number;
}

const DUO_HEARTS: HeartSpec[] = [
  // Left edge (beside Juhoon)
  { className: '-left-7 top-6', size: 22, color: '#e05a74', rotate: '-14deg', duration: '3.4s', delay: '0s' },
  { className: '-left-10 top-1/3', size: 15, color: '#1a8a84', outlined: true, rotate: '12deg', duration: '4.1s', delay: '0.4s' },
  { className: '-left-6 top-[60%]', size: 24, color: '#ea7a91', rotate: '-8deg', duration: '3.8s', delay: '0.8s' },
  { className: '-left-9 bottom-10', size: 16, color: '#e05a74', outlined: true, rotate: '16deg', duration: '3.5s', delay: '0.2s' },
  { className: '-left-3 -bottom-5', size: 18, color: '#e88b9d', rotate: '-18deg', duration: '4.2s', delay: '0.6s' },

  // Top edge above Juhoon & Mak Rin
  { className: 'left-10 -top-6', size: 18, color: '#e05a74', rotate: '-12deg', duration: '3.7s', delay: '0.3s' },
  { className: 'left-[28%] -top-7', size: 14, color: '#1a8a84', outlined: true, rotate: '15deg', duration: '4.4s', delay: '0.9s' },
  { className: 'left-1/2 -translate-x-1/2 -top-8', size: 26, color: '#d94d6b', rotate: '0deg', duration: '3.3s', delay: '0.1s' },
  { className: 'right-[28%] -top-6', size: 15, color: '#ea7a91', rotate: '-10deg', duration: '4.0s', delay: '0.5s' },
  { className: 'right-10 -top-6', size: 20, color: '#e05a74', rotate: '14deg', duration: '3.6s', delay: '0.7s' },

  // Between Juhoon and Mak Rin (above and below the center text)
  { className: 'left-1/2 -translate-x-1/2 top-[14%]', size: 18, color: '#e05a74', rotate: '10deg', duration: '3.2s', delay: '0.2s' },
  { className: 'left-1/2 -translate-x-1/2 bottom-[16%]', size: 18, color: '#d94d6b', rotate: '-8deg', duration: '3.9s', delay: '0.6s' },

  // Right edge (beside Mak Rin)
  { className: '-right-7 top-8', size: 20, color: '#ea7a91', rotate: '15deg', duration: '3.6s', delay: '0.3s' },
  { className: '-right-10 top-[38%]', size: 16, color: '#e05a74', outlined: true, rotate: '-14deg', duration: '4.2s', delay: '0.8s' },
  { className: '-right-6 top-[64%]', size: 24, color: '#d94d6b', rotate: '10deg', duration: '3.5s', delay: '0.1s' },
  { className: '-right-9 bottom-8', size: 15, color: '#1a8a84', rotate: '-12deg', duration: '4.0s', delay: '0.5s' },
  { className: '-right-3 -bottom-5', size: 18, color: '#e05a74', rotate: '18deg', duration: '3.8s', delay: '0.7s' },

  // Bottom edge below Juhoon & Mak Rin
  { className: 'left-[16%] -bottom-6', size: 16, color: '#e05a74', outlined: true, rotate: '10deg', duration: '4.1s', delay: '0.2s' },
  { className: 'left-[36%] -bottom-7', size: 20, color: '#ea7a91', rotate: '-10deg', duration: '3.4s', delay: '0.6s' },
  { className: 'left-1/2 -translate-x-1/2 -bottom-7', size: 22, color: '#e05a74', rotate: '4deg', duration: '3.7s', delay: '0.4s' },
  { className: 'right-[34%] -bottom-6', size: 15, color: '#1a8a84', outlined: true, rotate: '14deg', duration: '4.3s', delay: '0.8s' },
  { className: 'right-[15%] -bottom-7', size: 20, color: '#d94d6b', rotate: '-12deg', duration: '3.5s', delay: '0.3s' },
];

const CARD_ACCENT_HEARTS: HeartSpec[] = [
  { className: '-left-2.5 -top-2.5', size: 18, color: '#e05a74', rotate: '-16deg', duration: '3.4s', delay: '0s' },
  { className: '-right-2.5 -top-2', size: 16, color: '#ea7a91', rotate: '14deg', duration: '3.9s', delay: '0.5s' },
  { className: '-right-2.5 top-1/2', size: 14, color: '#d94d6b', rotate: '12deg', duration: '4.2s', delay: '0.2s' },
  { className: '-left-2 bottom-10', size: 14, color: '#1a8a84', outlined: true, rotate: '-12deg', duration: '3.8s', delay: '0.7s' },
  { className: 'left-1/2 -translate-x-1/2 -bottom-2.5', size: 17, color: '#e05a74', rotate: '0deg', duration: '3.6s', delay: '0.4s' },
];

function HeartShape({ spec }: { spec: HeartSpec }) {
  const style = {
    width: spec.size,
    height: spec.size,
    '--heart-rot': spec.rotate,
    '--heart-dur': spec.duration,
    '--heart-delay': spec.delay,
    opacity: spec.opacity ?? 0.92,
  } as CSSProperties;

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 animate-heart-float drop-shadow-[0_2px_6px_rgba(224,90,116,0.28)] ${spec.className}`}
      style={style}
      fill={spec.outlined ? 'none' : spec.color}
      stroke={spec.color}
      strokeWidth={spec.outlined ? 2.2 : 0}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20.6C11.7 20.6 11.4 20.5 11.1 20.3C6.8 16.9 3 13.7 3 9.2C3 6.2 5.3 3.9 8.2 3.9C9.8 3.9 11.2 4.7 12 5.9C12.8 4.7 14.2 3.9 15.8 3.9C18.7 3.9 21 6.2 21 9.2C21 13.7 17.2 16.9 12.9 20.3C12.6 20.5 12.3 20.6 12 20.6Z" />
    </svg>
  );
}

function CenterHeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="w-7 h-7 text-[#d94d6b] drop-shadow-[0_2px_8px_rgba(217,77,107,0.3)]"
      fill="currentColor"
    >
      <path d="M12 20.6C11.7 20.6 11.4 20.5 11.1 20.3C6.8 16.9 3 13.7 3 9.2C3 6.2 5.3 3.9 8.2 3.9C9.8 3.9 11.2 4.7 12 5.9C12.8 4.7 14.2 3.9 15.8 3.9C18.7 3.9 21 6.2 21 9.2C21 13.7 17.2 16.9 12.9 20.3C12.6 20.5 12.3 20.6 12 20.6Z" />
    </svg>
  );
}

function BiasCard({
  member,
  isSelected,
  selectLabel,
  onSelect,
  showCardHearts = false,
}: {
  member: Member;
  isSelected: boolean;
  selectLabel: string;
  onSelect: (member: Member) => void;
  showCardHearts?: boolean;
}) {
  return (
    <div className="relative">
      {showCardHearts &&
        CARD_ACCENT_HEARTS.map((heart, idx) => (
          <HeartShape key={`${member.slug}-h-${idx}`} spec={heart} />
        ))}
      <button
        type="button"
        onClick={() => onSelect(member)}
        className={`focus-ring group relative flex flex-col w-full bg-[#0f1416] dark:bg-[#131c1f] border border-[#0f1416]/10 dark:border-white/10 p-2.5 sm:p-3 rounded-md shadow-md transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl text-left cursor-pointer ${
          isSelected
            ? 'ring-2 ring-[#1a8a84] ring-offset-2 ring-offset-[#d6e4e6] dark:ring-offset-[#0e1719]'
            : ''
        }`}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#1a2427]">
          <MemberCardImage
            src={member.cardImage}
            name={member.name}
            slug={member.slug}
            objectClassName={member.cardObjectClass}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0f766e]/0 group-hover:bg-[#0f766e]/24 transition-colors duration-200"
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 px-0.5 pb-0.5">
          <span className="font-display text-sm sm:text-base font-semibold text-[#f1f5f5] group-hover:text-[#7ed2cc] transition-colors duration-200 truncate">
            {member.name}
          </span>
          <span className="text-xs font-medium text-[#95abaf] group-hover:text-[#d7f0ee] transition-colors duration-200 shrink-0">
            {selectLabel}
          </span>
        </div>
      </button>
    </div>
  );
}

export function BiasScreen({ selectedMember, t, onSelect, onBack }: BiasScreenProps) {
  const topRow = MEMBERS.slice(0, 3);
  const bottomRow = MEMBERS.slice(3, 5);

  return (
    <section className="animate-soft-rise pb-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold tracking-tight text-[#0f1416] dark:text-[#f2f7f7] text-balance">
            {t.bias.title}
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] text-[#2f4246] dark:text-[#a8bcc0]">
            {t.bias.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="focus-ring self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold text-[#0f1416] dark:text-[#eef4f4] border border-[#0f1416]/25 dark:border-white/20 hover:border-[#0f1416] dark:hover:border-white/45 bg-white/40 dark:bg-white/5 hover:bg-white/70 dark:hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.actions.back}</span>
        </button>
      </div>

      {/* Desktop & tablet: 3 on top, 2 centered below with hearts & "relationship with" in center */}
      <div className="hidden sm:flex flex-col items-center gap-12 lg:gap-14">
        <div className="grid grid-cols-3 gap-5 lg:gap-7 w-full max-w-[960px]">
          {topRow.map((member) => (
            <BiasCard
              key={member.slug}
              member={member}
              isSelected={selectedMember?.slug === member.slug}
              selectLabel={t.actions.select}
              onSelect={onSelect}
            />
          ))}
        </div>

        <div className="relative w-full max-w-[820px]">
          {DUO_HEARTS.map((heart, idx) => (
            <HeartShape key={`duo-heart-${idx}`} spec={heart} />
          ))}
          <div className="relative z-10 flex items-center justify-center gap-4 md:gap-7 lg:gap-10 w-full">
            <div className="flex-1 max-w-[304px]">
              <BiasCard
                member={bottomRow[0]}
                isSelected={selectedMember?.slug === bottomRow[0].slug}
                selectLabel={t.actions.select}
                onSelect={onSelect}
              />
            </div>

            <div className="pointer-events-none select-none shrink-0 flex flex-col items-center justify-center text-center px-1 sm:w-[116px] md:w-[136px] lg:w-[152px]">
              <CenterHeartIcon />
              <p className="mt-2 font-display text-xs md:text-sm font-bold leading-snug tracking-tight text-[#0f1416] dark:text-[#f2f7f7]">
                {t.bias.relationshipLine1}
                <br />
                {t.bias.relationshipLine2}
              </p>
              <span className="mt-2 block w-8 h-[2px] bg-[#d94d6b]/70" aria-hidden="true" />
            </div>

            <div className="flex-1 max-w-[304px]">
              <BiasCard
                member={bottomRow[1]}
                isSelected={selectedMember?.slug === bottomRow[1].slug}
                selectLabel={t.actions.select}
                onSelect={onSelect}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: clean 2-column grid with "relationship with" between Juhoon and Mak Rin */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:hidden">
        {MEMBERS.slice(0, 4).map((member) => (
          <BiasCard
            key={member.slug}
            member={member}
            isSelected={selectedMember?.slug === member.slug}
            selectLabel={t.actions.select}
            onSelect={onSelect}
            showCardHearts={member.slug === 'juhoon'}
          />
        ))}

        <div className="col-span-2 flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3 text-[#0f1416] dark:text-[#f2f7f7]">
            <CenterHeartIcon />
            <span className="font-display text-xs font-bold tracking-tight">
              {t.bias.relationshipInline}
            </span>
          </div>
          <div className="w-[calc(50%-0.5rem)]">
            <BiasCard
              member={MEMBERS[4]}
              isSelected={selectedMember?.slug === MEMBERS[4].slug}
              selectLabel={t.actions.select}
              onSelect={onSelect}
              showCardHearts
            />
          </div>
        </div>
      </div>
    </section>
  );
}
