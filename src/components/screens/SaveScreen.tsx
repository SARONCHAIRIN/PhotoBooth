import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Download, Home, RotateCcw, Share2, X } from 'lucide-react';
import type { Translations } from '../../i18n/translations';
import type { Member, StripBackground } from '../../types';
import { createStripFile, downloadStripFile } from '../../utils/exportStrip';
import { PhotoStrip } from '../PhotoStrip';

interface SaveScreenProps {
  member: Member;
  userShots: string[];
  background: StripBackground;
  showCaption: boolean;
  dateLabel: string;
  t: Translations;
  onChangeBackground: () => void;
  onRetake: () => void;
  onHome: () => void;
}

export function SaveScreen({
  member,
  userShots,
  background,
  showCaption,
  dateLabel,
  t,
  onChangeBackground,
  onRetake,
  onHome,
}: SaveScreenProps) {
  const [stripFile, setStripFile] = useState<File | null>(null);
  const [preparing, setPreparing] = useState(true);
  const [downloaded, setDownloaded] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const poseLabels = t.poses[member.slug]?.map((p) => p.label);
  const bgName = t.background.names[background.id] ?? background.name;
  const withLabel = t.strip.captionWith;

  // Pre-generate the PNG File so mobile Web Share can fire synchronously inside the tap gesture
  useEffect(() => {
    let cancelled = false;
    setPreparing(true);
    setStripFile(null);
    setDownloaded(false);
    setExportError(null);

    createStripFile({
      member,
      userShots,
      background,
      showCaption,
      dateLabel,
      withLabel,
    })
      .then((file) => {
        if (!cancelled) {
          setStripFile(file);
          setPreparing(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setExportError(t.save.exportError);
          setPreparing(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [member, userShots, background, showCaption, dateLabel, withLabel, t.save.exportError]);

  // Revoke full-screen fallback image URL when closed or replaced
  useEffect(() => {
    if (!previewUrl) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreviewUrl(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const openFullScreenFallback = (file: File) => {
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleDownload = () => {
    if (!stripFile) return;
    setExportError(null);
    downloadStripFile(stripFile);
    setDownloaded(true);
  };

  const handleSaveToPhotos = async () => {
    if (!stripFile) return;
    setExportError(null);

    const canShareFiles =
      typeof navigator !== 'undefined' &&
      typeof navigator.canShare === 'function' &&
      typeof navigator.share === 'function' &&
      navigator.canShare({ files: [stripFile] });

    if (canShareFiles) {
      try {
        await navigator.share({ files: [stripFile] });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        openFullScreenFallback(stripFile);
      }
      return;
    }

    openFullScreenFallback(stripFile);
  };

  return (
    <section className="animate-soft-rise flex flex-col items-center">
      <div className="w-full max-w-[780px] text-center">
        <h1 className="font-display text-[clamp(1.75rem,3.6vw,2.6rem)] font-bold tracking-tight text-[#0f1416] dark:text-[#f2f7f7] text-balance">
          {t.save.title}
        </h1>
        <p className="mt-2 text-sm sm:text-[15px] text-[#2e4145] dark:text-[#a8bcc0]">
          {t.save.subtitle}
        </p>
      </div>

      <div className="mt-8 w-full max-w-[420px]">
        <PhotoStrip
          member={member}
          userShots={userShots}
          background={background}
          showCaption={showCaption}
          dateLabel={dateLabel}
          withLabel={withLabel}
          yourShotLabel={t.strip.yourShotAlt}
          localizedPoseLabels={poseLabels}
        />
      </div>

      <div className="mt-8 w-full max-w-[460px] flex flex-col gap-3 p-5 rounded-md bg-white/45 dark:bg-white/[0.04] border border-[#0f1416]/10 dark:border-white/10 backdrop-blur-sm">
        <button
          type="button"
          disabled={preparing || !stripFile}
          onClick={() => void handleSaveToPhotos()}
          className="focus-ring w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[52px] bg-[#0f6b66] dark:bg-[#1a8a84] hover:bg-[#0c5652] dark:hover:bg-[#14746f] disabled:opacity-60 disabled:cursor-not-allowed text-white font-display text-sm font-semibold rounded-md shadow-lg transition-colors whitespace-nowrap cursor-pointer"
        >
          <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{preparing ? t.actions.preparingPng : t.actions.saveToPhotos}</span>
        </button>

        <button
          type="button"
          disabled={preparing || !stripFile}
          onClick={handleDownload}
          className="focus-ring w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] bg-[#0f1416] dark:bg-white/10 hover:bg-[#1e2a2e] dark:hover:bg-white/18 disabled:opacity-60 disabled:cursor-not-allowed text-[#f2f6f6] font-display text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer"
        >
          {downloaded ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.actions.downloadedPng}</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{preparing ? t.actions.preparingPng : t.actions.downloadPng}</span>
            </>
          )}
        </button>

        {exportError && (
          <p
            role="alert"
            className="text-xs font-medium text-[#8b2635] dark:text-[#f295a3] text-center"
          >
            {exportError}
          </p>
        )}

        <div className="grid grid-cols-3 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onChangeBackground}
            className="focus-ring inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-semibold text-[#0f1416] dark:text-[#eef4f4] border border-[#0f1416]/20 dark:border-white/20 bg-white/45 dark:bg-white/5 hover:border-[#0f1416] dark:hover:border-white/45 hover:bg-white/75 dark:hover:bg-white/10 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.actions.style}</span>
          </button>

          <button
            type="button"
            onClick={onRetake}
            className="focus-ring inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-semibold text-[#0f1416] dark:text-[#eef4f4] border border-[#0f1416]/20 dark:border-white/20 bg-white/45 dark:bg-white/5 hover:border-[#0f1416] dark:hover:border-white/45 hover:bg-white/75 dark:hover:bg-white/10 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.actions.retake}</span>
          </button>

          <button
            type="button"
            onClick={onHome}
            className="focus-ring inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[42px] text-xs font-semibold text-[#f2f6f6] bg-[#0f1416] dark:bg-white/15 hover:bg-[#1e2a2e] dark:hover:bg-white/25 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.actions.home}</span>
          </button>
        </div>

        <p className="mt-1 text-center text-xs text-[#3a4f53] dark:text-[#96adb0]">
          {t.save.metaLine} · {bgName}
        </p>
      </div>

      {/* Full-screen press-and-hold image fallback for mobile browsers without file sharing */}
      {previewUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.save.pressAndHoldHint}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#090d0e]/95 px-4 py-6"
        >
          <div className="w-full max-w-[520px] flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-[#eef4f4]">
              {t.save.pressAndHoldHint}
            </p>
            <button
              type="button"
              onClick={() => setPreviewUrl(null)}
              aria-label={t.actions.close}
              className="focus-ring inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-md bg-white/12 hover:bg-white/22 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>{t.actions.close}</span>
            </button>
          </div>

          <div className="flex-1 w-full flex items-center justify-center overflow-auto py-4">
            <img
              src={previewUrl}
              alt={`${t.brand} — ${member.name}`}
              className="max-h-[80vh] w-auto max-w-full object-contain rounded-sm shadow-2xl"
              style={{ WebkitTouchCallout: 'default' }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
