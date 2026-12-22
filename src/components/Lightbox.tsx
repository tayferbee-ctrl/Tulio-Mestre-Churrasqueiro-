import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { PhotoAsset } from '../data/siteConfig';
import { SmartImage } from './SmartImage';

export interface LightboxSlide {
  photo: PhotoAsset;
  title: string;
  subtitle?: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({ slides, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const isOpen = activeIndex !== null && slides.length > 0;
  const currentIndex = isOpen ? activeIndex : 0;
  const current = isOpen ? slides[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % slides.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, slides.length, onClose, onChangeIndex]);

  if (!isOpen || !current) return null;

  const goPrev = () => onChangeIndex((currentIndex - 1 + slides.length) % slides.length);
  const goNext = () => onChangeIndex((currentIndex + 1) % slides.length);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d0d0d]/95 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="flex w-full max-w-5xl items-center justify-between gap-4 pb-4 text-[#F5F1E9]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="truncate font-serif text-lg font-semibold leading-tight sm:text-xl">
            {current.title}
          </p>
          <p className="text-xs text-[#B8B0A3] tabular-nums">
            {currentIndex + 1} / {slides.length}
            {current.subtitle ? ` · ${current.subtitle}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#F5F1E9]/20 text-[#F5F1E9] transition-colors duration-200 hover:border-[#EF4444] hover:text-[#EF4444]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main stage */}
      <div
        className="relative flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {slides.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Imagem anterior"
            className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center bg-[#171717]/80 text-[#F5F1E9] transition-colors duration-200 hover:bg-[#B91C1C] sm:left-4 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        <div className="flex h-full max-h-[76vh] w-full items-center justify-center">
          <SmartImage
            photo={current.photo}
            loading="eager"
            className="!h-auto max-h-[76vh] !w-auto max-w-full !object-contain shadow-2xl"
          />
        </div>

        {slides.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Próxima imagem"
            className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center bg-[#171717]/80 text-[#F5F1E9] transition-colors duration-200 hover:bg-[#B91C1C] sm:right-4 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
