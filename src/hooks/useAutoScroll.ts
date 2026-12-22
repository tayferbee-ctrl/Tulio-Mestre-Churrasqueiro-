import { useEffect, useRef, type RefObject } from 'react';

interface UseAutoScrollOptions {
  /** Tempo em milissegundos entre cada avanço automático. */
  intervalMs?: number;
  /** Pausa externamente (ex.: quando o Lightbox está aberto). */
  paused?: boolean;
  /** Chave que reinicia o temporizador ao mudar (ex.: filtro da galeria). */
  resetKey?: string | number;
}

/**
 * Faz um contêiner de rolagem horizontal avançar automaticamente com snap suave.
 * Pausa durante hover, toque ou foco do usuário e respeita prefers-reduced-motion.
 */
export function useAutoScroll(
  ref: RefObject<HTMLDivElement | null>,
  { intervalMs = 3600, paused = false, resetKey }: UseAutoScrollOptions = {}
) {
  const isInteractingRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || paused) return;

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const pauseInteraction = () => {
      isInteractingRef.current = true;
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = null;
      }
    };

    const scheduleResume = (delayMs = 2800) => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
      resumeTimerRef.current = window.setTimeout(() => {
        isInteractingRef.current = false;
        resumeTimerRef.current = null;
      }, delayMs);
    };

    const handlePointerEnter = () => pauseInteraction();
    const handlePointerLeave = () => scheduleResume(1200);
    const handleTouchStart = () => pauseInteraction();
    const handleTouchEnd = () => scheduleResume(3200);
    const handlePointerDown = () => pauseInteraction();
    const handlePointerUp = () => scheduleResume(3200);
    const handleFocusIn = () => pauseInteraction();
    const handleFocusOut = () => scheduleResume(1500);

    el.addEventListener('pointerenter', handlePointerEnter);
    el.addEventListener('pointerleave', handlePointerLeave);
    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchend', handleTouchEnd, { passive: true });
    el.addEventListener('pointerdown', handlePointerDown, { passive: true });
    el.addEventListener('pointerup', handlePointerUp, { passive: true });
    el.addEventListener('focusin', handleFocusIn);
    el.addEventListener('focusout', handleFocusOut);

    const advance = () => {
      if (isInteractingRef.current || document.hidden) return;
      const maxScrollLeft = el.scrollWidth - el.clientWidth;
      if (maxScrollLeft <= 8) return;

      // Calcula a largura real do primeiro card + gap para avançar exatamente um slide
      const firstCard = el.firstElementChild as HTMLElement | null;
      const styles = window.getComputedStyle(el);
      const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
      const step = firstCard ? firstCard.getBoundingClientRect().width + gap : el.clientWidth * 0.8;

      if (el.scrollLeft + step >= maxScrollLeft - 4) {
        if (el.scrollLeft >= maxScrollLeft - 12) {
          el.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          el.scrollTo({ left: maxScrollLeft, behavior: 'smooth' });
        }
      } else {
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    };

    const timerId = window.setInterval(advance, intervalMs);

    return () => {
      window.clearInterval(timerId);
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
      el.removeEventListener('pointerenter', handlePointerEnter);
      el.removeEventListener('pointerleave', handlePointerLeave);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchend', handleTouchEnd);
      el.removeEventListener('pointerdown', handlePointerDown);
      el.removeEventListener('pointerup', handlePointerUp);
      el.removeEventListener('focusin', handleFocusIn);
      el.removeEventListener('focusout', handleFocusOut);
    };
  }, [ref, intervalMs, paused, resetKey]);
}
