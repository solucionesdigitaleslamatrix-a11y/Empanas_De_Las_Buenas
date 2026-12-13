import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/restaurantData';

interface HeaderProps {
  selectedCount: number;
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export function Header({ selectedCount, currentPath, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (hash: string) => {
    setMobileMenuOpen(false);
    if (currentPath !== '/') {
      onNavigate('/', hash);
      return;
    }
    const target = document.getElementById(hash.replace('#', ''));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#f3e330] border-b-2 border-[#100907]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-5 lg:gap-8">
        {/* Zona 1: Marca (1 línea limpia) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 group min-w-0"
        >
          <img
            src={BUSINESS_INFO.logoSrc}
            alt="Logo Empanadas de las buenas"
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-display font-black text-base sm:text-xl tracking-tight text-[#100907] whitespace-nowrap shrink-0">
            {BUSINESS_INFO.name}
          </span>
        </a>

        {/* Zona 2: Enlaces de navegación (4 enlaces cortos) */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-base font-medium text-[#100907]"
        >
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#menu');
            }}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#100907] transition-colors"
          >
            Menú
          </a>
          <a
            href="#ubicacion"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#ubicacion');
            }}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#100907] transition-colors"
          >
            Ubicación
          </a>
        </nav>

        {/* Zona 3: Acción principal única */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('#contacto')}
            className="hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 min-h-[42px] rounded-[14px] bg-[#100907] text-[#f3e330] text-sm font-semibold tracking-tight whitespace-nowrap shrink-0 hover:bg-[#e23d1a] hover:text-[#100907] border-2 border-[#100907] transition-colors cursor-pointer"
          >
            {selectedCount > 0 ? `Tu consulta (${selectedCount})` : 'Pedir ahora'}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[14px] border-2 border-[#100907] bg-[#f3e330] text-[#100907] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil y tablet accesible */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menú móvil"
          className="lg:hidden border-t-2 border-[#100907] bg-[#f3e330] px-4 py-4 flex flex-col gap-2"
        >
          {[
            { label: 'Menú completo', hash: '#menu' },
            { label: 'Ubicación en Kennedy', hash: '#ubicacion' },
          ].map((item) => (
            <a
              key={item.hash}
              href={item.hash}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.hash);
              }}
              className="py-3 px-3 rounded-[14px] font-medium text-base text-[#100907] hover:bg-[#e23d1a] hover:text-[#100907] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick('#contacto')}
            className="mt-2 w-full py-3.5 px-4 rounded-[14px] bg-[#100907] text-[#f3e330] font-semibold text-base text-center cursor-pointer"
          >
            {selectedCount > 0 ? `Enviar consulta (${selectedCount})` : 'Pedir ahora'}
          </button>
        </nav>
      )}
    </header>
  );
}
