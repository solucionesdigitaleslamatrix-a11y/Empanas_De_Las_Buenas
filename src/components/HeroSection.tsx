import React from 'react';
import { Phone, ArrowDownRight } from 'lucide-react';
import { assetPath, BUSINESS_INFO } from '../data/restaurantData';
import {
  EmpanadaSteamIllustration,
  SkeletonImage,
  StarburstSeal,
} from './BrandMarkIllustrations';

interface HeroSectionProps {
  onExploreMenu: () => void;
}

export function HeroSection({ onExploreMenu }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-[#f3e330] text-[#100907] pt-10 pb-14 md:pt-14 md:pb-20"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna izquierda: Propuesta directa y horarios verificables */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-semibold tracking-wide uppercase text-[#100907]/80">
              {BUSINESS_INFO.neighborhood}
            </p>

            <h1
              id="hero-title"
              className="font-display font-black text-[clamp(2.35rem,4.7vw,4rem)] leading-[1.0] tracking-[-0.025em] text-[#100907] max-w-[16ch]"
            >
              Empanadas crocantes con el{' '}
              <em className="not-italic text-[#e23d1a]">ají</em> de la casa
            </h1>

            <p className="text-lg leading-relaxed text-[#100907]/90 max-w-[48ch]">
              Restaurante tranquilo y acogedor en la{' '}
              <strong className="font-semibold text-[#100907]">Cl. 37 Sur #78c-29</strong>.
              Empanadas colombianas de carne, pollo y mixta junto a parrilla, comidas rápidas y bebidas refrescantes.
            </p>

            {/* Horario concreto y modalidades de servicio */}
            <div className="border-t-2 border-b-2 border-[#100907] py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-0.5 text-sm text-[#100907]">
                <p className="font-semibold">{BUSINESS_INFO.scheduleWeek}</p>
                <p className="text-[#100907]/85">{BUSINESS_INFO.scheduleSunday}</p>
              </div>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wide text-[#e23d1a] shrink-0">
                Mesa · Llevar · Domicilio
              </span>
            </div>

            {/* Jerarquía de acción clara */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-[12px] bg-[#100907] text-[#f3e330] font-semibold text-base tracking-tight hover:bg-[#e23d1a] hover:text-[#100907] border-2 border-[#100907] transition-colors duration-150 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Llamar al {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={onExploreMenu}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-[12px] bg-[#fbf6e6] text-[#100907] border-2 border-[#100907] font-semibold text-base tracking-tight hover:bg-[#100907] hover:text-[#f3e330] transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Ver carta y armar consulta</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Columna derecha: Fotografía protagonista sin obstrucción + sello + viñeta editorial */}
          <div className="lg:col-span-6 relative space-y-4">
            <div className="relative">
              <div className="rounded-[24px] border-2 border-[#100907] overflow-hidden aspect-[4/3] bg-[#fbf6e6]">
                <SkeletonImage
                  src={assetPath('assets/aistudio/EMPANADA_-_BEBIDAS_f71a68a0.jpeg')}
                  alt="Empanadas artesanales doradas servidas con cascos de limón, ají de la casa y limonada fría"
                  priority={true}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Único sello starburst en la composición */}
              <div className="hidden sm:block absolute -top-5 -right-3 z-20">
                <StarburstSeal label="Ají de la casa" sublabel="Tradición local" />
              </div>
            </div>

            {/* Viñeta editorial integrada debajo de la foto para no tapar el plato */}
            <div className="bg-[#fbf6e6] border-2 border-[#100907] rounded-[20px] p-4 flex items-center gap-4">
              <EmpanadaSteamIllustration className="w-20 h-14 shrink-0" />
              <div className="space-y-0.5">
                <p className="font-semibold text-base leading-snug text-[#100907]">
                  Receta tradicional de mostrador
                </p>
                <p className="text-sm text-[#100907]/85 leading-snug">
                  Corteza dorada crocante por fuera, relleno sabroso de carne o pollo por dentro y nuestro ají de la casa para acompañar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
