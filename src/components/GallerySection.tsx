import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/siteConfig';
import { useAutoScroll } from '../hooks/useAutoScroll';
import type { LightboxSlide } from './Lightbox';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface GallerySectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number) => void;
  isPaused?: boolean;
}

export function GallerySection({ onOpenLightbox, isPaused = false }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('Todos');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Todos') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const slides: LightboxSlide[] = useMemo(
    () =>
      filteredItems.map((item) => ({
        photo: item.photo,
        title: item.title,
        subtitle: item.category,
      })),
    [filteredItems]
  );

  // Return to the first photo when switching category filter
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory]);

  useAutoScroll(scrollRef, {
    intervalMs: 3400,
    paused: isPaused,
    resetKey: activeCategory,
  });

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-heading"
      className="border-t border-[#F5F1E9]/10 bg-[#171717] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
                Portfólio real
              </p>
              <h2
                id="galeria-heading"
                className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#F5F1E9] sm:text-5xl"
              >
                Um pouco do meu trabalho.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#B8B0A3] sm:text-[15px]">
              Registros reais de cortes, preparo na brasa e eventos realizados. Role para o lado ou
              toque em qualquer fotografia para ver em tela cheia.
            </p>
          </div>
        </Reveal>

        {/* Functional filter tabs + scroll controls */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
            role="tablist"
            aria-label="Filtrar fotos por categoria"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[42px] shrink-0 whitespace-nowrap px-4 py-2 text-xs font-medium tracking-[0.02em] transition-colors duration-200 sm:text-sm ${
                    isActive
                      ? 'bg-[#B91C1C] text-[#F5F1E9]'
                      : 'bg-[#242424] text-[#B8B0A3] hover:bg-[#2E2E2E] hover:text-[#F5F1E9]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollByStep('prev')}
              aria-label="Rolar fotos para a esquerda"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/15 bg-[#242424] text-[#F5F1E9] transition-colors duration-200 hover:border-[#EF4444] hover:bg-[#B91C1C]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep('next')}
              aria-label="Rolar fotos para a direita"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/15 bg-[#242424] text-[#F5F1E9] transition-colors duration-200 hover:border-[#EF4444] hover:bg-[#B91C1C]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal snap-scroll photo gallery */}
        <div
          ref={scrollRef}
          className="scroll-strip -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-5 sm:mx-0 sm:px-0"
          aria-label="Galeria de fotos em rolagem horizontal"
        >
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(slides, idx)}
              className="group relative aspect-[4/5] w-[80vw] max-w-[340px] shrink-0 snap-start overflow-hidden bg-[#242424] text-left focus-visible:outline-2 focus-visible:outline-[#EF4444] sm:w-[320px] lg:w-[340px]"
            >
              <SmartImage
                photo={item.photo}
                objectPosition={item.objectPosition || 'object-center'}
                imgClassName={`transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                  item.imgClassName || ''
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.06em] text-[#EF4444]">
                    {item.category}
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold leading-snug text-[#F5F1E9]">
                    {item.title}
                  </p>
                </div>
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-[#171717]/75 text-[#F5F1E9] transition-colors duration-200 group-hover:bg-[#B91C1C]"
                  aria-hidden="true"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-2 text-xs text-[#B8B0A3] tabular-nums">
          {filteredItems.length} {filteredItems.length === 1 ? 'foto' : 'fotos'} · Deslize para o
          lado para explorar
        </p>
      </div>
    </section>
  );
}
