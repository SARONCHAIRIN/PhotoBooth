import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Camera, CameraOff, RefreshCw } from 'lucide-react';
import { STRIP_BACKGROUNDS } from '../../data/backgrounds';
import type { Translations } from '../../i18n/translations';
import type { Member } from '../../types';
import { PhotoStrip } from '../PhotoStrip';

type CameraErrorKind = 'denied' | 'missing' | 'unsupported' | 'unknown';

interface CameraScreenProps {
  member: Member;
  t: Translations;
  onBack: () => void;
  onComplete: (shots: string[]) => void;
}

const TOTAL_SHOTS = 4;
const COUNTDOWN_SECONDS = 3;

export function CameraScreen({ member, t, onBack, onComplete }: CameraScreenProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mountedRef = useRef(true);
  const cancelledRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  const [cameraReady, setCameraReady] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(true);
  const [errorKind, setErrorKind] = useState<CameraErrorKind | null>(null);

  const [shots, setShots] = useState<(string | null)[]>([null, null, null, null]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [activeShotIndex, setActiveShotIndex] = useState<number>(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [flashKey, setFlashKey] = useState<number>(0);

  const localizedPoses = t.poses[member.slug];
  const poseLabels = localizedPoses?.map((p) => p.label);

  const clearScheduledTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stopCamera = useCallback(() => {
    const stream = streamRef.current;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    const video = videoRef.current;
    if (video) {
      video.srcObject = null;
    }
    setCameraReady(false);
  }, []);

  const startCamera = useCallback(async () => {
    stopCamera();
    setCameraLoading(true);
    setErrorKind(null);
    setCameraReady(false);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (mountedRef.current) {
        setCameraLoading(false);
        setErrorKind('unsupported');
      }
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });

      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        try {
          await video.play();
        } catch {
          // Some browsers resolve play once metadata arrives
        }
      }
    } catch (err) {
      if (!mountedRef.current) return;
      setCameraLoading(false);
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setErrorKind('denied');
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        setErrorKind('missing');
      } else {
        setErrorKind('unknown');
      }
    }
  }, [stopCamera]);

  useEffect(() => {
    mountedRef.current = true;
    cancelledRef.current = false;
    void startCamera();

    return () => {
      mountedRef.current = false;
      cancelledRef.current = true;
      clearScheduledTimer();
      stopCamera();
    };
  }, [startCamera, stopCamera, clearScheduledTimer]);

  const handleVideoReady = () => {
    const video = videoRef.current;
    if (video && video.videoWidth > 0 && mountedRef.current) {
      setCameraReady(true);
      setCameraLoading(false);
      setErrorKind(null);
    }
  };

  const waitMs = (ms: number) =>
    new Promise<boolean>((resolve) => {
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        resolve(mountedRef.current && !cancelledRef.current);
      }, ms);
    });

  const captureMirroredFrame = (): string | null => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) {
      return null;
    }

    const targetW = 960;
    const targetH = 960;
    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const videoRatio = vw / vh;
    const targetRatio = targetW / targetH;

    let sx = 0;
    let sy = 0;
    let sw = vw;
    let sh = vh;

    if (videoRatio > targetRatio) {
      sw = vh * targetRatio;
      sx = (vw - sw) / 2;
    } else {
      sh = vw / targetRatio;
      sy = (vh - sh) / 2;
    }

    ctx.save();
    ctx.translate(targetW, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, targetW, targetH);
    ctx.restore();

    return canvas.toDataURL('image/jpeg', 0.94);
  };

  const handleStartSequence = async () => {
    if (!cameraReady || isCapturing) return;

    cancelledRef.current = false;
    setIsCapturing(true);
    setShots([null, null, null, null]);

    const captured: string[] = [];

    for (let i = 0; i < TOTAL_SHOTS; i++) {
      if (!mountedRef.current || cancelledRef.current) return;
      setActiveShotIndex(i);

      for (let sec = COUNTDOWN_SECONDS; sec >= 1; sec--) {
        if (!mountedRef.current || cancelledRef.current) return;
        setCountdown(sec);
        const ok = await waitMs(1000);
        if (!ok) return;
      }

      if (!mountedRef.current || cancelledRef.current) return;
      setCountdown(null);
      setFlashKey((k) => k + 1);

      const frame = captureMirroredFrame();
      if (!frame) {
        setIsCapturing(false);
        setErrorKind('unknown');
        return;
      }

      captured.push(frame);
      setShots((prev) => {
        const next = [...prev];
        next[i] = frame;
        return next;
      });

      const ok = await waitMs(i === TOTAL_SHOTS - 1 ? 520 : 680);
      if (!ok) return;
    }

    if (!mountedRef.current || cancelledRef.current) return;
    setIsCapturing(false);
    stopCamera();
    onComplete(captured);
  };

  const handleBack = () => {
    cancelledRef.current = true;
    clearScheduledTimer();
    stopCamera();
    onBack();
  };

  const currentPose = member.poses[activeShotIndex] ?? member.poses[0];
  const currentPoseText = localizedPoses?.[activeShotIndex] ?? {
    label: currentPose.label,
    cue: currentPose.cue,
  };
  const neutralStripBg = STRIP_BACKGROUNDS[0];

  const getCameraError = (kind: CameraErrorKind) => {
    switch (kind) {
      case 'denied':
        return { title: t.camera.errors.deniedTitle, body: t.camera.errors.deniedBody };
      case 'missing':
        return { title: t.camera.errors.missingTitle, body: t.camera.errors.missingBody };
      case 'unsupported':
        return { title: t.camera.errors.unsupportedTitle, body: t.camera.errors.unsupportedBody };
      default:
        return { title: t.camera.errors.unknownTitle, body: t.camera.errors.unknownBody };
    }
  };

  const errorInfo = errorKind ? getCameraError(errorKind) : null;

  return (
    <section className="animate-soft-rise">
      <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-tight text-[#0f1416] dark:text-[#f2f7f7]">
            {t.camera.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#2e4145] dark:text-[#a8bcc0]">
            {t.camera.withMember} {member.name} · {t.camera.poseProgress} 0{currentPose.index}/04: {currentPoseText.cue}
          </p>
        </div>

        <p className="text-xs font-medium text-[#3b4f53] dark:text-[#8fa5a9] tabular-nums">
          {isCapturing
            ? `${t.camera.takingShot} ${Math.min(activeShotIndex + 1, TOTAL_SHOTS)}/${TOTAL_SHOTS}`
            : cameraReady
              ? t.camera.readyLine
              : cameraLoading
                ? t.camera.startingLine
                : t.camera.unavailableLine}
        </p>
      </div>

      {/* Main split: Left mirrored preview + buttons, Right 4-row strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="relative bg-[#0f1416] dark:bg-[#111a1d] border border-[#0f1416]/10 dark:border-white/10 p-3 sm:p-4 rounded-md shadow-[0_24px_60px_-16px_rgba(9,16,18,0.45)] dark:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.75)] max-w-[560px] w-full mx-auto lg:mx-0">
            <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#171f22]">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                onLoadedMetadata={handleVideoReady}
                onCanPlay={handleVideoReady}
                className={`w-full h-full object-cover -scale-x-100 transition-opacity duration-200 ${
                  cameraReady ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {cameraReady && !errorKind && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-4">
                  <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-white/60" />
                  <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-white/60" />
                  <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-white/60" />
                  <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-white/60" />
                </div>
              )}

              {countdown !== null && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#0f1416]/30">
                  <span className="font-display text-7xl sm:text-8xl font-bold text-white tabular-nums drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
                    {countdown}
                  </span>
                  <span className="mt-2 text-xs sm:text-sm font-semibold text-white/95 tracking-wide drop-shadow">
                    {t.camera.poseProgress} 0{currentPose.index} · {currentPoseText.label}
                  </span>
                </div>
              )}

              {flashKey > 0 && (
                <div
                  key={flashKey}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-white animate-shutter"
                />
              )}

              {cameraLoading && !errorKind && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-[#dce6e7] p-6 text-center">
                  <Camera className="w-9 h-9 mb-3 text-[#6bc2bd]" strokeWidth={1.6} />
                  <p className="font-display text-sm font-semibold">
                    {t.camera.openingTitle}
                  </p>
                  <p className="mt-1.5 text-xs text-[#9fb2b5] max-w-[34ch]">
                    {t.camera.openingBody}
                  </p>
                </div>
              )}

              {errorInfo && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#141c1f] text-[#eef4f4] p-6 text-center">
                  <CameraOff
                    className="w-10 h-10 mb-3 text-[#7dc9c4]"
                    strokeWidth={1.6}
                  />
                  <h2 className="font-display text-base sm:text-lg font-semibold">
                    {errorInfo.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#a6b8bb] max-w-[40ch] leading-relaxed">
                    {errorInfo.body}
                  </p>
                  <button
                    type="button"
                    onClick={() => void startCamera()}
                    className="focus-ring mt-5 inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] bg-[#1a8a84] hover:bg-[#14746f] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.actions.retryCamera}</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="max-w-[560px] w-full mx-auto lg:mx-0 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="focus-ring inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-[#0f1416] dark:text-[#eef4f4] border border-[#0f1416]/25 dark:border-white/20 bg-white/40 dark:bg-white/5 hover:border-[#0f1416] dark:hover:border-white/45 hover:bg-white/70 dark:hover:bg-white/10 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.actions.back}</span>
            </button>

            <button
              type="button"
              disabled={!cameraReady || isCapturing}
              onClick={() => void handleStartSequence()}
              className={`focus-ring inline-flex items-center justify-center gap-2.5 px-8 py-3 min-h-[46px] font-display text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                !cameraReady || isCapturing
                  ? 'bg-[#0f1416]/30 dark:bg-white/15 text-[#f2f6f6]/80 dark:text-white/50 cursor-not-allowed'
                  : 'bg-[#0f6b66] dark:bg-[#1a8a84] hover:bg-[#0c5652] dark:hover:bg-[#14746f] text-white shadow-md cursor-pointer'
              }`}
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>{isCapturing ? t.actions.capturing : t.actions.start}</span>
            </button>
          </div>

          <p className="max-w-[560px] w-full mx-auto lg:mx-0 text-xs text-[#3a4f53] dark:text-[#8fa5a9] leading-relaxed">
            {t.camera.helperNote}
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          <div className="w-full max-w-[330px]">
            <div className="mb-2.5 flex items-center justify-between text-xs font-medium text-[#2d4044] dark:text-[#a8bcc0]">
              <span>{t.camera.liveStrip}</span>
              <span>
                {t.camera.youLabel} · {member.name}
              </span>
            </div>
            <PhotoStrip
              member={member}
              userShots={shots}
              background={neutralStripBg}
              activeSlotIndex={activeShotIndex}
              showCaption={false}
              compact
              currentLabel={t.camera.currentSlot}
              withLabel={t.strip.captionWith}
              yourShotLabel={t.strip.yourShotAlt}
              localizedPoseLabels={poseLabels}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
