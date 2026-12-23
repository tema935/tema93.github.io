import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PhotoItem } from '../data/portfolio';

interface LightboxProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ photos, activeIndex, onClose, onNavigate }: LightboxProps) {
  const [imageError, setImageError] = useState(false);

  const photo = activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    setImageError(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onNavigate]);

  if (!photo || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#060607]/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between px-6 py-4 md:px-10"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-[#F4F3EF] md:text-lg">
            {photo.title}
          </h2>
          <p className="mt-0.5 text-xs text-[#A1A1AA]">
            {photo.category} · {photo.dateLabel} · {photo.location}
            {photo.isLocalUpload ? ' · Локальный файл' : ''}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
            {activeIndex + 1} / {photos.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть просмотр"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F4F3EF] transition-colors hover:bg-white/15 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center px-4 md:px-16 min-h-0"
        onClick={(event) => event.stopPropagation()}
      >
        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
            aria-label="Предыдущее фото"
            className="absolute left-3 md:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0A0A0B]/70 text-[#F4F3EF] transition-colors hover:bg-white/15 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="flex max-h-[72vh] max-w-[1160px] items-center justify-center">
          {imageError ? (
            <div className="flex h-[50vh] w-[70vw] max-w-2xl items-center justify-center rounded-xl border border-white/10 bg-[#131316] p-8 text-center">
              <p className="text-sm text-[#A1A1AA]">{photo.title}</p>
            </div>
          ) : (
            <img
              src={photo.src}
              alt={photo.title}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            />
          )}
        </div>

        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % photos.length)}
            aria-label="Следующее фото"
            className="absolute right-3 md:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#0A0A0B]/70 text-[#F4F3EF] transition-colors hover:bg-white/15 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      <div
        className="border-t border-white/10 px-6 py-4 md:px-10"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs text-[#A1A1AA] tabular-nums">
          <span>{photo.camera}</span>
          <span>{photo.lens}</span>
          <span className="text-[#F4F3EF]">{photo.settings}</span>
          <span>{photo.profile}</span>
        </div>
      </div>
    </div>
  );
}
