import React from 'react';
import { BUSINESS_INFO } from '../data/restaurantData';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#100907] text-[#f3e330] border-t-2 border-[#100907] py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#f3e330]/25">
          {/* Marca y descripción real */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={BUSINESS_INFO.logoSrc}
                alt="Emblema Empanadas de las buenas"
                className="w-12 h-12 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <span className="font-display font-black text-xl text-[#f3e330]">
                {BUSINESS_INFO.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#f3e330]/85 max-w-[42ch]">
              Restaurante tranquilo y acogedor especializado en empanadas colombianas tradicionales, parrilla, comidas rápidas y bebidas refrescantes en Kennedy, Bogotá.
            </p>
          </div>

          {/* Navegación */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display font-bold text-base text-[#f3e330]">
              Explorar
            </h3>
            <ul className="space-y-2 text-sm text-[#f3e330]/85">
              <li>
                <a
                  href="#menu"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', '#menu');
                  }}
                  className="hover:underline"
                >
                  Menú y especialidades
                </a>
              </li>
              <li>
                <a
                  href="#ubicacion"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', '#ubicacion');
                  }}
                  className="hover:underline"
                >
                  Ubicación y pedidos
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto y redes */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display font-bold text-base text-[#f3e330]">
              Contacto directo
            </h3>
            <ul className="space-y-2 text-sm text-[#f3e330]/85">
              <li>{BUSINESS_INFO.address}</li>
              <li>{BUSINESS_INFO.neighborhood}</li>
              <li>
                Teléfono:{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-[#f3e330] hover:underline tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                WhatsApp:{' '}
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#f3e330] hover:underline tabular-nums"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </li>
              <li>
                Facebook:{' '}
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#f3e330] hover:underline"
                >
                  {BUSINESS_INFO.facebookReference}
                </a>
              </li>
              <li>
                Instagram:{' '}
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#f3e330] hover:underline"
                >
                  {BUSINESS_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#f3e330]/75">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. Kennedy, Bogotá, Colombia.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacidad"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacidad');
              }}
              className="hover:text-[#f3e330] hover:underline"
            >
              Política de privacidad
            </a>
            <a
              href="/cookies"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/cookies');
              }}
              className="hover:text-[#f3e330] hover:underline"
            >
              Cookies
            </a>
            <a
              href="/terminos"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terminos');
              }}
              className="hover:text-[#f3e330] hover:underline"
            >
              Términos y condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
