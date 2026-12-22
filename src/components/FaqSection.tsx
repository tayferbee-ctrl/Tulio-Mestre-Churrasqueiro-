import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#F5F1E9]/10 bg-[#171717] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.14em] text-[#EF4444] uppercase">
              Dúvidas comuns
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#F5F1E9] sm:text-5xl"
            >
              Perguntas frequentes.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 divide-y divide-[#F5F1E9]/12 border-y border-[#F5F1E9]/12">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-[#EF4444]"
                  >
                    <span className="font-serif text-2xl font-semibold leading-snug text-[#F5F1E9] sm:text-[26px]">
                      {item.question}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center transition-colors duration-200 ${
                        isOpen ? 'text-[#EF4444]' : 'text-[#B8B0A3]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-6 pr-10 text-sm leading-relaxed text-[#B8B0A3] sm:text-[15px]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
