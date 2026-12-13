import React from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/restaurantData';

export function GalleryAndStorySection() {
  return (
    <section
        aria-labelledby="faq-heading"
        className="bg-[#f3e330] text-[#100907] py-16 md:py-20 border-t-2 border-[#100907]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#e23d1a]">
                Preguntas frecuentes
              </p>
              <h2
                id="faq-heading"
                className="font-display font-black text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.06] tracking-[-0.02em]"
              >
                Horarios, pagos y ubicación antes de venir
              </h2>
              <p className="text-base text-[#100907]/80 max-w-[40ch]">
                Información práctica para visitarnos en la zona de Kennedy, Bogotá, o pedir por WhatsApp y teléfono.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y-2 divide-[#100907] border-t-2 border-b-2 border-[#100907]">
              {FAQ_ITEMS.map((faq) => (
                <details key={faq.id} className="group">
                  <summary className="list-none flex items-center justify-between gap-4 py-5 cursor-pointer font-semibold text-lg text-[#100907] hover:text-[#e23d1a] transition-colors duration-150">
                    <span>{faq.question}</span>
                    <ChevronDown
                      className="w-5 h-5 shrink-0 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pb-5 text-base leading-relaxed text-[#100907]/85 max-w-[60ch]">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}
