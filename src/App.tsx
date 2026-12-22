/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { useAutoScroll } from './hooks/useAutoScroll';
import { FaqSection } from './components/FaqSection';
import { FeedbackSection } from './components/FeedbackSection';
import { GallerySection } from './components/GallerySection';
import { Lightbox, type LightboxSlide } from './components/Lightbox';
import { Reveal } from './components/Reveal';
import { SmartImage } from './components/SmartImage';
import { InstagramIcon, WhatsAppIcon } from './components/SocialIcons';
import { WhatsAppButton } from './components/WhatsAppButton';
import {
  ABOUT_HIGHLIGHTS,
  BENEFITS,
  buildWhatsAppUrl,
  EXPERIENCE_SHOWCASE,
  OCCASIONS,
  PHOTOS,
  PROCESS_STEPS,
  SERVICES,
  SITE_CONFIG,
  type BenefitIconKey,
} from './data/siteConfig';

function BenefitIcon({ iconKey }: { iconKey: BenefitIconKey }) {
  const cls = 'h-5 w-5 text-[#EF4444]';
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'clock':
      return <Clock className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'flame':
      return <Flame className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'check':
      return <Check className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={cls} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export default function App() {
  const [lightboxState, setLightboxState] = useState<{
    slides: LightboxSlide[];
    index: number | null;
  }>({ slides: [], index: null });

  const experienceScrollRef = useRef<HTMLDivElement | null>(null);
  const occasionsScrollRef = useRef<HTMLDivElement | null>(null);
  const isLightboxOpen = lightboxState.index !== null;

  useAutoScroll(experienceScrollRef, {
    intervalMs: 3800,
    paused: isLightboxOpen,
  });

  useAutoScroll(occasionsScrollRef, {
    intervalMs: 4200,
    paused: isLightboxOpen,
  });

  const openLightbox = useCallback((slides: LightboxSlide[], index: number) => {
    setLightboxState({ slides, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  }, []);

  const changeLightboxIndex = useCallback((index: number) => {
    setLightboxState((prev) => ({ ...prev, index }));
  }, []);

  const scrollContainer = (
    el: HTMLDivElement | null,
    direction: 'prev' | 'next'
  ) => {
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.78));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#171717] text-[#F5F1E9]">
      {/* Minimal top strip — intentionally no traditional navigation menu */}
      <header className="sticky top-0 z-40 border-b border-[#F5F1E9]/10 bg-[#171717]/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:h-16 sm:px-8">
          <a
            href="#topo"
            className="whitespace-nowrap font-serif text-xl font-semibold tracking-wide text-[#F5F1E9] sm:text-2xl"
          >
            {SITE_CONFIG.brandName}
          </a>

          <WhatsAppButton label="Orçamento" variant="compact" />
        </div>
      </header>

      <main id="topo">
        {/* SEÇÃO 01 — HERO */}
        <section className="relative overflow-hidden bg-[#171717] editorial-grain">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 px-5 pt-8 pb-16 sm:px-8 sm:pt-12 sm:pb-24 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:gap-12 lg:py-16">
            {/* Hero portrait — prioritized above the fold on mobile too */}
            <div className="relative order-1 aspect-[4/5] w-full overflow-hidden bg-[#242424] sm:aspect-[5/4] lg:order-2 lg:col-span-5 lg:aspect-auto lg:h-full">
              <SmartImage
                photo={PHOTOS.hero}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                objectPosition="object-[center_18%]"
                imgClassName="scale-[1.06]"
              />
              {/* Bottom scrim smoothly frames portrait & hides photo edge dots */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171717] via-[#171717]/45 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-4 text-xs text-[#F5F1E9]/90">
                <span className="font-medium tracking-[0.06em]">{SITE_CONFIG.displayTitle}</span>
                <span className="text-[#EF4444] tabular-nums">{SITE_CONFIG.clientsServed} clientes</span>
              </div>
            </div>

            {/* Editorial copy & primary conversion CTA */}
            <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
                {SITE_CONFIG.displayTitle} · {SITE_CONFIG.region}
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.4vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.01em] text-[#F5F1E9]">
                Eu cuido do churrasco. Você aproveita o momento.
              </h1>

              <p className="mt-5 font-serif text-xl italic text-[#EF4444] sm:text-2xl tabular-nums">
                Mais de 1.700 clientes atendidos!
              </p>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#B8B0A3] sm:text-base">
                Churrasco profissional para aniversários, confraternizações e eventos especiais. Uma
                experiência gastronômica preparada com cuidado, qualidade e atenção a cada detalhe.
              </p>

              <div className="mt-8 flex flex-col items-start gap-3">
                <WhatsAppButton
                  label="Solicitar orçamento pelo WhatsApp"
                  className="w-full sm:w-auto"
                />
                <p className="text-xs tracking-[0.01em] text-[#B8B0A3]">
                  Atendimento personalizado em {SITE_CONFIG.region}.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 02 — QUEM SOU EU */}
        <section
          id="quem-sou"
          aria-labelledby="quem-sou-heading"
          className="border-t border-[#F5F1E9]/10 bg-[#1D1D1D] py-20 sm:py-28"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#242424]">
                <SmartImage
                  photo={PHOTOS.about}
                  objectPosition="object-[center_22%]"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#F5F1E9]/10" />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delayMs={80}>
              <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
                Quem conduz a brasa
              </p>
              <h2
                id="quem-sou-heading"
                className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#F5F1E9] sm:text-5xl"
              >
                Prazer, eu sou Túlio Martins.
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#B8B0A3]">
                <p>
                  Sou churrasqueiro profissional e atuo em {SITE_CONFIG.region} levando experiência
                  prática, organização e respeito ao fogo para eventos particulares e corporativos.
                </p>
                <p>
                  Para mim, assumir a churrasqueira vai muito além de assar carne. É cuidar do
                  tempo, do ponto, da limpeza do espaço e do ritmo de serviço — para que você não
                  precise se preocupar com nada e aproveite cada momento ao lado dos seus
                  convidados.
                </p>
              </div>

              <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-[#F5F1E9]/12 pt-6 sm:grid-cols-2">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-snug text-[#F5F1E9]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* SEÇÃO 03 — UMA EXPERIÊNCIA QUE VAI ALÉM DO CHURRASCO */}
        <section
          id="experiencia"
          aria-labelledby="experiencia-heading"
          className="border-t border-[#F5F1E9]/10 bg-[#171717] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
                    Brasa, tempo e sabor
                  </p>
                  <h2
                    id="experiencia-heading"
                    className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#F5F1E9] sm:text-5xl"
                  >
                    Mais do que servir carne, é proporcionar bons momentos.
                  </h2>
                </div>

                <div className="flex flex-col gap-4 lg:items-end">
                  <p className="max-w-sm text-[15px] leading-relaxed text-[#B8B0A3] lg:text-right">
                    Um bom churrasco reúne pessoas, cria memórias e transforma qualquer encontro em
                    uma ocasião especial.
                  </p>
                  <div className="hidden items-center gap-2 sm:flex">
                    <button
                      type="button"
                      onClick={() => scrollContainer(experienceScrollRef.current, 'prev')}
                      aria-label="Rolar experiências para a esquerda"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/15 bg-[#242424] text-[#F5F1E9] transition-colors duration-200 hover:border-[#EF4444] hover:bg-[#B91C1C]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollContainer(experienceScrollRef.current, 'next')}
                      aria-label="Rolar experiências para a direita"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/15 bg-[#242424] text-[#F5F1E9] transition-colors duration-200 hover:border-[#EF4444] hover:bg-[#B91C1C]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>

            <div
              ref={experienceScrollRef}
              className="scroll-strip -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-5 sm:mx-0 sm:px-0"
              aria-label="Fotos da experiência em rolagem horizontal"
            >
              {EXPERIENCE_SHOWCASE.map((item) => (
                <figure
                  key={item.id}
                  className="group relative aspect-[4/5] w-[82vw] max-w-[420px] shrink-0 snap-start overflow-hidden bg-[#242424] sm:w-[380px] lg:w-[420px]"
                >
                  <SmartImage
                    photo={item.photo}
                    objectPosition={item.objectPosition}
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/25 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-serif text-2xl font-semibold leading-tight text-[#F5F1E9] sm:text-[26px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-[#F5F1E9]/85 sm:text-sm">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 04 — PARA QUAL OCASIÃO? */}
        <section
          id="ocasioes"
          aria-labelledby="ocasioes-heading"
          className="border-t border-[#F5F1E9]/10 bg-[#1D1D1D] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
                    Eventos atendidos
                  </p>
                  <h2
                    id="ocasioes-heading"
                    className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#F5F1E9] sm:text-5xl"
                  >
                    Seu evento merece um churrasco à altura.
                  </h2>
                </div>

                <div className="hidden shrink-0 items-center gap-2 sm:flex">
                  <button
                    type="button"
                    onClick={() => scrollContainer(occasionsScrollRef.current, 'prev')}
                    aria-label="Rolar ocasiões para a esquerda"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/15 bg-[#242424] text-[#F5F1E9] transition-colors duration-200 hover:border-[#EF4444] hover:bg-[#B91C1C]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollContainer(occasionsScrollRef.current, 'next')}
                    aria-label="Rolar ocasiões para a direita"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F1E9]/15 bg-[#242424] text-[#F5F1E9] transition-colors duration-200 hover:border-[#EF4444] hover:bg-[#B91C1C]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>

            <div
              ref={occasionsScrollRef}
              className="scroll-strip -mx-5 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-5 sm:mx-0 sm:px-0"
              aria-label="Ocasiões atendidas em rolagem horizontal"
            >
              {OCCASIONS.map((occasion) => (
                <article
                  key={occasion.id}
                  className="group flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col sm:w-[320px] lg:w-[340px]"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#242424]">
                    <SmartImage
                      photo={occasion.photo}
                      objectPosition={occasion.objectPosition}
                      imgClassName={`transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                        occasion.imgClassName || ''
                      }`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col pt-5">
                    <h3 className="font-serif text-2xl font-semibold text-[#F5F1E9]">
                      {occasion.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#B8B0A3]">
                      {occasion.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 04b — SERVIÇOS */}
        <section
          id="servicos"
          aria-labelledby="servicos-heading"
          className="border-t border-[#F5F1E9]/10 bg-[#171717] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
                    Modalidades na brasa
                  </p>
                  <h2
                    id="servicos-heading"
                    className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#F5F1E9] sm:text-5xl"
                  >
                    Serviços para compor o seu evento.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#B8B0A3] sm:text-[15px] lg:text-right">
                  Formatos combináveis de acordo com o espaço, o público e o estilo da sua
                  comemoração.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#F5F1E9]/12 pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service, idx) => (
                <Reveal key={service.number} delayMs={idx * 40}>
                  <article className="flex h-full flex-col gap-2.5 border-b border-[#F5F1E9]/10 pb-6">
                    <span className="font-serif text-2xl font-semibold text-[#EF4444] tabular-nums">
                      {service.number}.
                    </span>
                    <h3 className="font-serif text-2xl font-semibold leading-snug text-[#F5F1E9]">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#B8B0A3]">
                      {service.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 05 — POR QUE CONTRATAR UM CHURRASQUEIRO PROFISSIONAL? */}
        <section
          id="beneficios"
          aria-labelledby="beneficios-heading"
          className="border-t border-[#F5F1E9]/10 bg-[#242424] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
                  O valor do profissional
                </p>
                <h2
                  id="beneficios-heading"
                  className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#F5F1E9] sm:text-5xl"
                >
                  Você aproveita o evento. Eu cuido do churrasco.
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-[#F5F1E9]/12 pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((benefit, idx) => (
                <Reveal key={benefit.id} delayMs={idx * 45}>
                  <div className="flex flex-col gap-3">
                    <BenefitIcon iconKey={benefit.icon} />
                    <h3 className="font-serif text-2xl font-semibold text-[#F5F1E9]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#B8B0A3]">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 06 — GALERIA DE EVENTOS E TRABALHOS */}
        <GallerySection onOpenLightbox={openLightbox} isPaused={isLightboxOpen} />

        {/* SEÇÃO 06b — FEEDBACKS REAIS DE CLIENTES */}
        <FeedbackSection onOpenLightbox={openLightbox} isPaused={isLightboxOpen} />

        {/* SEÇÃO 07 — COMO FUNCIONA A CONTRATAÇÃO? */}
        <section
          id="como-funciona"
          aria-labelledby="como-funciona-heading"
          className="border-t border-[#F5F1E9]/10 bg-[#242424] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="max-w-xl">
                <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
                  Passo a passo
                </p>
                <h2
                  id="como-funciona-heading"
                  className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#F5F1E9] sm:text-5xl"
                >
                  Contratar é simples.
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.number} delayMs={idx * 70}>
                  <div className="border-t border-[#EF4444]/60 pt-6">
                    <span className="font-serif text-4xl font-semibold text-[#EF4444] tabular-nums">
                      {step.number}.
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F5F1E9]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B8B0A3]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-12">
              <WhatsAppButton label="Quero solicitar meu orçamento" />
            </div>
          </div>
        </section>

        {/* SEÇÃO 08 — PERGUNTAS FREQUENTES */}
        <FaqSection />

        {/* SEÇÃO 09 — CTA FINAL */}
        <section
          aria-labelledby="cta-final-heading"
          className="relative overflow-hidden border-t border-[#F5F1E9]/10 py-24 sm:py-32"
        >
          <div className="absolute inset-0">
            <SmartImage photo={PHOTOS.emberClose} objectPosition="object-center" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/95 via-[#111111]/82 to-[#111111]/78" />
          </div>

          <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
                Agenda aberta para consulta
              </p>
              <h2
                id="cta-final-heading"
                className="mt-4 font-serif text-[clamp(2.3rem,5vw,4rem)] font-semibold leading-[1.06] text-[#F5F1E9]"
              >
                Seu próximo evento merece um bom churrasco.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#E3DDD2] sm:text-base">
                Conte um pouco sobre sua comemoração e vamos conversar sobre a melhor maneira de
                realizar seu evento.
              </p>
              <div className="mt-9 flex flex-col items-center gap-3">
                <WhatsAppButton
                  label="Solicitar orçamento pelo WhatsApp"
                  className="w-full sm:w-auto"
                />
                <p className="text-xs text-[#D1C9BC]">
                  Atendimento direto pelo WhatsApp.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* SEÇÃO 10 — RODAPÉ */}
      <footer className="border-t border-[#F5F1E9]/10 bg-[#141414] py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="font-serif text-3xl font-semibold text-[#F5F1E9]">
                {SITE_CONFIG.brandName}
              </p>
              <p className="mt-1.5 text-sm text-[#B8B0A3]">
                {SITE_CONFIG.profession} · {SITE_CONFIG.region}
              </p>
              <p className="mt-4 max-w-sm font-serif text-lg italic text-[#EF4444]">
                “Feito para reunir pessoas em volta de uma boa experiência.”
              </p>
            </div>

            <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-6">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-[#F5F1E9] transition-colors duration-200 hover:text-[#EF4444]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#EF4444]" />
                <span className="tabular-nums">{SITE_CONFIG.whatsappDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 text-[#F5F1E9] transition-colors duration-200 hover:text-[#EF4444]"
              >
                <InstagramIcon className="h-4 w-4 text-[#EF4444]" />
                <span>{SITE_CONFIG.handle}</span>
              </a>
            </div>
          </div>

          <div className="mt-10 border-t border-[#F5F1E9]/10 pt-6 text-xs text-[#B8B0A3]">
            © {currentYear} {SITE_CONFIG.displayTitle}. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button on mobile */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Solicitar orçamento pelo WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#1F7A4D] text-[#F5F1E9] shadow-[0_10px_28px_-4px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:scale-105 hover:bg-[#258E5A] active:scale-95 md:hidden"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>

      {/* Shared fullscreen Lightbox */}
      <Lightbox
        slides={lightboxState.slides}
        activeIndex={lightboxState.index}
        onClose={closeLightbox}
        onChangeIndex={changeLightboxIndex}
      />
    </div>
  );
}
