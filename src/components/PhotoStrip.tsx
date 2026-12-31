import type { Member, StripBackground } from '../types';
import { MemberPoseImage } from './MemberImage';

interface PhotoStripProps {
  member: Member;
  userShots: (string | null)[];
  background: StripBackground;
  activeSlotIndex?: number | null;
  showCaption?: boolean;
  dateLabel?: string;
  compact?: boolean;
  currentLabel?: string;
  withLabel?: string;
  yourShotLabel?: string;
  localizedPoseLabels?: string[];
}

const SPROCKET_COUNT = 10;

export function PhotoStrip({
  member,
  userShots,
  background,
  activeSlotIndex = null,
  showCaption = true,
  dateLabel,
  compact = false,
  currentLabel = 'Current',
  withLabel = 'with',
  yourShotLabel = 'Your shot',
  localizedPoseLabels,
}: PhotoStripProps) {
  const isFilm = background.id === 'film-sprockets';
  const displayDate =
    dateLabel ||
    new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });

  return (
    <div
      className={`relative w-full border-2 rounded-sm shadow-[0_24px_60px_-16px_rgba(9,16,18,0.45)] dark:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.72)] transition-colors duration-200 ${
        compact ? 'p-2.5 sm:p-3' : 'p-4 sm:p-5'
      } ${isFilm ? (compact ? 'px-5 sm:px-6' : 'px-7 sm:px-9') : ''}`}
      style={{
        ...background.stripStyle,
        borderColor: background.frameBorderColor,
      }}
    >
      {/* 35mm film sprocket holes inside strip margins (never touching photo cells) */}
      {isFilm && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-3 left-1.5 sm:left-2 flex flex-col justify-between"
          >
            {Array.from({ length: SPROCKET_COUNT }).map((_, i) => (
              <span
                key={`l-${i}`}
                className={`block rounded-[2px] bg-[#dfe7e7] ${
                  compact ? 'w-2 h-3' : 'w-2.5 h-4'
                }`}
              />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-3 right-1.5 sm:right-2 flex flex-col justify-between"
          >
            {Array.from({ length: SPROCKET_COUNT }).map((_, i) => (
              <span
                key={`r-${i}`}
                className={`block rounded-[2px] bg-[#dfe7e7] ${
                  compact ? 'w-2 h-3' : 'w-2.5 h-4'
                }`}
              />
            ))}
          </div>
        </>
      )}

      {/* Four strictly separated rows: user cell (left) beside member pose cell (right) */}
      <div className={compact ? 'flex flex-col gap-2' : 'flex flex-col gap-3'}>
        {member.poses.map((pose, idx) => {
          const userPhoto = userShots[idx];
          const isCurrent = activeSlotIndex === idx;

          return (
            <div
              key={pose.index}
              className={`grid grid-cols-2 transition-transform duration-200 ${
                compact ? 'gap-2' : 'gap-3'
              } ${isCurrent ? 'scale-[1.015]' : ''}`}
            >
              {/* User slot cell */}
              <div
                className={`relative aspect-square overflow-hidden border-2 transition-colors duration-200 ${
                  isCurrent ? 'ring-2 ring-[#1a8a84] ring-offset-1 ring-offset-transparent' : ''
                }`}
                style={{
                  borderColor: isCurrent ? '#1a8a84' : background.cellBorderColor,
                  backgroundColor: userPhoto ? '#0f1416' : '#e6ecec',
                }}
              >
                {userPhoto ? (
                  <img
                    src={userPhoto}
                    alt={`${yourShotLabel} ${pose.index}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center select-none">
                    <span
                      className={`font-display font-bold tabular-nums leading-none ${
                        compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
                      } ${isCurrent ? 'text-[#0f6b66]' : 'text-[#3a4d52]'}`}
                    >
                      0{pose.index}
                    </span>
                    {isCurrent && (
                      <span className="mt-1 text-[10px] font-semibold tracking-wide text-[#0f6b66]">
                        {currentLabel}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Member pose cell */}
              <div
                className={`relative aspect-square overflow-hidden border-2 transition-colors duration-200 ${
                  isCurrent ? 'ring-2 ring-[#1a8a84] ring-offset-1 ring-offset-transparent' : ''
                }`}
                style={{
                  borderColor: isCurrent ? '#1a8a84' : background.cellBorderColor,
                  backgroundColor: '#dde7e8',
                }}
              >
                <MemberPoseImage
                  memberName={member.name}
                  pose={pose}
                  poseLabel={localizedPoseLabels?.[idx]}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Strip footer caption inside bottom margin only */}
      {showCaption && (
        <div
          className={`text-center select-none ${
            compact ? 'pt-3 pb-1' : 'pt-5 pb-1'
          }`}
        >
          <p
            className={`font-display font-bold tracking-wider leading-tight ${
              compact ? 'text-xs sm:text-sm' : 'text-base sm:text-lg'
            }`}
            style={{ color: background.textColor }}
          >
            BIAS FRAME
          </p>
          <p
            className={`font-medium mt-0.5 ${
              compact ? 'text-[10px]' : 'text-xs'
            }`}
            style={{ color: background.mutedTextColor }}
          >
            {withLabel} {member.name} · {displayDate}
          </p>
        </div>
      )}
    </div>
  );
}
