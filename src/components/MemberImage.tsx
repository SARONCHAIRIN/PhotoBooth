import { useState, useEffect } from 'react';
import { Camera } from 'lucide-react';
import type { PoseInfo } from '../types';

interface GroupImageProps {
  src: string;
  alt: string;
  placeholderTitle?: string;
  placeholderHint?: string;
  className?: string;
}

export function GroupImage({
  src,
  alt,
  placeholderTitle = 'Group Photo',
  placeholderHint = 'Place your photo at /public/group.jpg',
  className = '',
}: GroupImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#dce6e7] via-[#c7dbdd] to-[#a7c4c7] dark:from-[#162326] dark:via-[#122023] dark:to-[#0f1c1e] text-[#112426] dark:text-[#e6f0f0] p-8 text-center ${className}`}
      >
        <Camera className="w-10 h-10 mb-4 text-[#0f6b66] dark:text-[#6fd1cb]" strokeWidth={1.5} />
        <p className="font-display text-lg sm:text-xl font-bold tracking-tight">
          {placeholderTitle}
        </p>
        <p className="mt-2 text-sm text-[#324e52] dark:text-[#98b2b6]">
          {placeholderHint}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

interface MemberCardImageProps {
  src: string;
  name: string;
  slug: string;
  objectClassName?: string;
  className?: string;
}

export function MemberCardImage({
  src,
  name,
  slug,
  objectClassName = 'object-top',
  className = '',
}: MemberCardImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${name} portrait placeholder`}
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#dfe8e9] to-[#b5ced0] dark:from-[#18272b] dark:to-[#101c1f] text-[#0f2426] dark:text-[#e6f0f0] p-6 text-center ${className}`}
      >
        <span className="font-display text-5xl font-bold tracking-tight text-[#0f6b66]/85 dark:text-[#6fd1cb]">
          {name.slice(0, 1)}
        </span>
        <span className="mt-3 text-xs text-[#314c50] dark:text-[#95b0b4]">
          /members/{slug}/card.jpg
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${name} portrait`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${objectClassName} ${className}`}
    />
  );
}

interface MemberPoseImageProps {
  memberName: string;
  pose: PoseInfo;
  poseLabel?: string;
  className?: string;
}

function PoseIllustration({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      aria-hidden="true"
      className="w-16 h-12 sm:w-20 sm:h-14"
    >
      <circle cx="60" cy="30" r="14" stroke="#0f3f3d" strokeWidth="2.4" />
      <path
        d="M32 68C40 50 80 50 88 68"
        stroke="#0f3f3d"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {index === 1 && (
        <path
          d="M84 44L79 26M84 44L93 28"
          stroke="#0f6b66"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
      {index === 2 && (
        <path
          d="M76 28C88 18 92 34 78 40"
          stroke="#0f6b66"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
      {index === 3 && (
        <path
          d="M87 38C81 32 81 24 87 29C93 24 93 32 87 38Z"
          fill="#0f6b66"
        />
      )}
      {index === 4 && (
        <path
          d="M36 16H44M36 16V24M84 16H76M84 16V24"
          stroke="#0f6b66"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function MemberPoseImage({
  memberName,
  pose,
  poseLabel,
  className = '',
}: MemberPoseImageProps) {
  const [stripFailed, setStripFailed] = useState(false);
  const [singleFailed, setSingleFailed] = useState(false);

  useEffect(() => {
    setStripFailed(false);
    setSingleFailed(false);
  }, [pose.stripImage, pose.imagePath]);

  const resolvedLabel = poseLabel ?? pose.label;

  if (pose.stripImage && pose.stripCrop && !stripFailed) {
    const { stripWidth, stripHeight, sx, sy, sw, sh } = pose.stripCrop;
    return (
      <div
        role="img"
        aria-label={`${memberName} pose ${pose.index}: ${resolvedLabel}`}
        className={`relative w-full h-full overflow-hidden bg-[#1a2224] ${className}`}
      >
        <img
          src={pose.stripImage}
          alt={`${memberName} pose ${pose.index}`}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setStripFailed(true)}
          className="pointer-events-none absolute max-w-none select-none"
          style={{
            width: `${(stripWidth / sw) * 100}%`,
            height: `${(stripHeight / sh) * 100}%`,
            left: `${-(sx / sw) * 100}%`,
            top: `${-(sy / sh) * 100}%`,
          }}
        />
      </div>
    );
  }

  if (singleFailed) {
    return (
      <div
        role="img"
        aria-label={`${memberName} pose ${pose.index}: ${resolvedLabel}`}
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#e0e9ea] to-[#bdd2d4] px-2 py-2 text-center select-none ${className}`}
      >
        <PoseIllustration index={pose.index} />
        <p className="mt-1 font-display text-[10px] sm:text-xs font-bold tracking-tight text-[#0f181a] leading-tight">
          {memberName}
        </p>
        <p className="text-[10px] sm:text-[11px] font-medium text-[#2c4a4e] leading-tight mt-0.5 truncate max-w-full">
          0{pose.index} · {resolvedLabel}
        </p>
      </div>
    );
  }

  return (
    <img
      src={pose.imagePath}
      alt={`${memberName} pose ${pose.index}`}
      referrerPolicy="no-referrer"
      onError={() => setSingleFailed(true)}
      className={`w-full h-full object-cover ${pose.objectClassName ?? 'object-top'} ${className}`}
    />
  );
}
