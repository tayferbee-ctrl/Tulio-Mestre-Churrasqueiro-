import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useMemo, useRef } from 'react';
import { FEEDBACKS } from '../data/siteConfig';
import { useAutoScroll } from '../hooks/useAutoScroll';
import type { LightboxSlide } from './Lightbox';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface FeedbackSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], index: number) => void;
  isPaused?: boolean;
}

export function FeedbackSection({ onOpenLightbox, isPaused = false }: FeedbackSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useAutoScroll(scrollRef, {
    intervalMs: 4600,
    paused: isPaused,
  });

  const slides: LightboxSlide[] = useMemo(
    () =>
      FEEDBACKS.map((fb) => ({
        photo: fb.photo,
        title: fb.author,
        subtitle: fb.context,
      })),
    []
  );

  const scrollByStep = (direction: 'prev' | 'next') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="depoimentos"
      aria-labelledby="depoimentos-heading"
      className="border-t border-[#F5F1E9]/10 bg-[#1D1D1D] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
                Mensagens reais
              </p>
              <h2
                id="depoimentos-heading"
                className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#F5F1E9] sm:text-5xl"
              >
                Quem contratou recomenda.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#B8B0A3] sm:text-[15px]">
                Capturas reais recebidas pelo WhatsApp após os eventos. Role para o lado ou toque
                na imagem para ampliar.
              </p>
            </div>

            <div className="hidden shrink-0 items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollByStep('prev')}
                aria-label="Rolar depoimentos para a esquerda"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/15 bg-[#242424] text-[#F5F1E9] transition-colors duration-200 hover:border-[#EF4444] hover:bg-[#B91C1C]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep('next')}
                aria-label="Rolar depoimentos para a direita"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/15 bg-[#242424] text-[#F5F1E9] transition-colors duration-200 hover:border-[#EF4444] hover:bg-[#B91C1C]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={scrollRef}
          className="scroll-strip -mx-5 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-5 sm:mx-0 sm:px-0"
          aria-label="Depoimentos em rolagem horizontal"
        >
          {FEEDBACKS.map((item, idx) => (
            <article
              key={item.id}
              className="flex w-[86vw] max-w-[460px] shrink-0 snap-start flex-col justify-between gap-6 border-t border-[#F5F1E9]/15 pt-6 sm:w-[440px] sm:flex-row sm:items-start"
            >
              <div className="flex flex-1 flex-col justify-between gap-4">
                <p className="font-serif text-xl italic leading-relaxed text-[#F5F1E9] sm:text-[22px]">
                  {item.excerpt}
                </p>
                <div className="text-xs text-[#B8B0A3]">
                  <span className="font-semibold text-[#F5F1E9]">{item.author}</span>
                  <span className="mx-2 text-[#EF4444]" aria-hidden="true">
                    ·
                  </span>
                  <span>{item.context}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenLightbox(slides, idx)}
                aria-label={`Ampliar captura de mensagem de ${item.author}`}
                className="group relative aspect-[9/16] w-28 shrink-0 overflow-hidden bg-[#171717] transition-transform duration-200 hover:-translate-y-0.5 sm:w-32"
              >
                <SmartImage photo={item.photo} objectPosition="object-center" />
                <div className="absolute inset-0 bg-[#171717]/25 transition-colors duration-200 group-hover:bg-[#171717]/10" />
                <span
                  className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center bg-[#171717]/85 text-[#F5F1E9] transition-colors duration-200 group-hover:bg-[#B91C1C]"
                  aria-hidden="true"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
