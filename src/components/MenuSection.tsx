import React from 'react';
import { Plus, Minus, Check } from 'lucide-react';
import {
  FEATURED_SCENES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../data/restaurantData';
import { filterMenuItems, type SelectedDish } from '../utils/orderLogic';
import { SkeletonImage } from './BrandMarkIllustrations';

interface MenuSectionProps {
  activeCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
  selectedDishes: SelectedDish[];
  onAddDish: (item: Pick<MenuItem, 'id' | 'name'>) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onGoToInquiry: () => void;
}

const CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'todas', label: 'Todo el menú' },
  { id: 'empanadas', label: 'Empanadas estrella' },
  { id: 'parrilla', label: 'Parrilla y rápidas' },
  { id: 'bebidas', label: 'Bebidas' },
];

export function MenuSection({
  activeCategory,
  onSelectCategory,
  selectedDishes,
  onAddDish,
  onUpdateQuantity,
  onGoToInquiry,
}: MenuSectionProps) {
  const visibleItems = filterMenuItems(MENU_ITEMS, activeCategory);
  const totalSelected = selectedDishes.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#fbf6e6] text-[#100907] py-16 md:py-24 border-t-2 border-[#100907]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Cabecera editorial de la carta */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b-2 border-[#100907]">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#e23d1a]">
              Carta del local · Mesa, para llevar y domicilio
            </p>
            <h2
              id="menu-heading"
              className="font-display font-black text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.03] tracking-[-0.025em]"
            >
              Empanadas artesanales, parrilla y comidas rápidas
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:items-end justify-end gap-3">
            <p className="text-base text-[#100907]/85 sm:text-right max-w-[44ch]">
              Selecciona los productos que te interesan para armar tu consulta y confirmar valores vigentes llamando al{' '}
              <strong className="font-semibold tabular-nums">(601) 2643513</strong>.
            </p>
            {totalSelected > 0 && (
              <button
                type="button"
                onClick={onGoToInquiry}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-[12px] bg-[#e23d1a] text-[#100907] border-2 border-[#100907] font-semibold text-sm cursor-pointer hover:bg-[#100907] hover:text-[#f3e330] transition-colors duration-150"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Ver mi selección ({totalSelected}) e ir a pedir</span>
              </button>
            )}
          </div>
        </div>

        {/* Bloque 1: Fotografías de platos del menú (solo en vista general para no atribuir escenas grupales a un plato suelto) */}
        {activeCategory === 'todas' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="font-semibold text-lg text-[#100907]">
                Platos y combos de nuestra carta
              </h3>
              <span className="text-sm text-[#100907]/75">
                Selección visual de empanadas, parrilla, comidas rápidas y bebidas
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {FEATURED_SCENES.map((scene) => (
                <article
                  key={scene.id}
                  className="rounded-[20px] border-[1.5px] border-[#100907] bg-[#f3e330] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] border-b-[1.5px] border-[#100907] overflow-hidden">
                      <SkeletonImage
                        src={scene.image}
                        alt={scene.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 space-y-2">
                      <span className="block text-xs font-bold uppercase tracking-wide text-[#e23d1a]">
                        {scene.tag}
                      </span>
                      <h4 className="font-bold text-base leading-snug text-[#100907]">
                        {scene.title}
                      </h4>
                      <p className="text-sm text-[#100907]/85 leading-relaxed">
                        {scene.caption}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 pt-2 border-t border-[#100907]/15 text-xs font-medium text-[#100907]/80">
                    Incluye: {scene.dishesShown.join(' · ')}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Bloque 2: Carta interactiva abierta con filtros y filas editoriales */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filtrar platos del menú"
              className="flex flex-wrap items-center gap-2.5"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => onSelectCategory(category.id)}
                    className={`px-4 py-2.5 min-h-[44px] rounded-[12px] border-2 border-[#100907] text-sm font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#100907] text-[#f3e330]'
                        : 'bg-[#f3e330] text-[#100907] hover:bg-[#e23d1a]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <span className="text-sm font-medium text-[#100907]/75 tabular-nums">
              {visibleItems.length} {visibleItems.length === 1 ? 'opción' : 'opciones'} disponibles
            </span>
          </div>

          {/* Listado editorial abierto en 2 columnas desktop / 1 columna móvil */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 border-t-2 border-[#100907]">
            {visibleItems.map((item) => {
              const selectedEntry = selectedDishes.find((entry) => entry.id === item.id);

              return (
                <article
                  key={item.id}
                  className={`py-6 border-b border-[#100907]/25 flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                    item.isStar ? 'bg-[#f3e330]/45 px-4' : ''
                  }`}
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#e23d1a]">
                      <span>{item.categoryLabel}</span>
                      {item.isStar && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#100907]">Especialidad de la casa</span>
                        </>
                      )}
                    </div>

                    <h3 className="font-bold text-xl leading-snug text-[#100907]">
                      {item.name}
                    </h3>

                    <p className="text-sm sm:text-base leading-relaxed text-[#100907]/85 max-w-[46ch]">
                      {item.description}
                    </p>

                    <p className="text-xs sm:text-sm font-medium text-[#100907]/70">
                      {item.pairingNote}
                    </p>
                  </div>

                  {/* Control compacto de selección o cantidad inline */}
                  <div className="shrink-0 sm:pt-1">
                    {!selectedEntry ? (
                      <button
                        type="button"
                        onClick={() => onAddDish({ id: item.id, name: item.name })}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-[12px] bg-[#100907] text-[#f3e330] font-semibold text-sm tracking-tight hover:bg-[#e23d1a] hover:text-[#100907] border-2 border-[#100907] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                      >
                        <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Agregar</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 rounded-[12px] border-2 border-[#100907] bg-[#f3e330] p-1">
                        <button
                          type="button"
                          aria-label={`Quitar una unidad de ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="w-9 h-9 inline-flex items-center justify-center rounded-[8px] hover:bg-[#100907] hover:text-[#f3e330] transition-colors duration-150 cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-7 text-center text-sm font-bold tabular-nums text-[#100907]">
                          {selectedEntry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Agregar una unidad de ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="w-9 h-9 inline-flex items-center justify-center rounded-[8px] hover:bg-[#100907] hover:text-[#f3e330] transition-colors duration-150 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
