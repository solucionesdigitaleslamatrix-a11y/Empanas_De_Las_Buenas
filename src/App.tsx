import React, { useEffect, useState } from 'react';
import type { MenuCategory, MenuItem } from './data/restaurantData';
import {
  addDishToSelection,
  countSelectedDishes,
  updateDishQuantity,
  type SelectedDish,
} from './utils/orderLogic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { GalleryAndStorySection } from './components/GalleryAndStorySection';
import { ContactAndLocationSection } from './components/ContactAndLocationSection';
import { Footer } from './components/Footer';
import { LegalPageView, NotFoundView } from './components/LegalAndNotFoundViews';

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

function normalizePath(pathname: string): string {
  const withoutBase =
    BASE_PATH && pathname.startsWith(BASE_PATH)
      ? pathname.slice(BASE_PATH.length)
      : pathname;
  if (!withoutBase || withoutBase === '/') return '/';
  return withoutBase.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('todas');
  const [selectedDishes, setSelectedDishes] = useState<SelectedDish[]>([]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll reveal suave mediante IntersectionObserver sin bloquear accesibilidad
  useEffect(() => {
    if (currentPath !== '/') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const elements = document.querySelectorAll<HTMLElement>('.scroll-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add('reveal-pending');
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [currentPath]);

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Empanadas de las buenas | Empanadas tradicionales, parrilla y comidas rápidas en Kennedy, Bogotá',
      '/privacidad': 'Política de privacidad | Empanadas de las buenas',
      '/cookies': 'Política de cookies | Empanadas de las buenas',
      '/terminos': 'Términos y condiciones | Empanadas de las buenas',
    };
    document.title = titles[currentPath] ?? 'Página no encontrada | Empanadas de las buenas';
  }, [currentPath]);

  const navigate = (path: string, hash?: string) => {
    const normalized = normalizePath(path);
    if (normalized !== currentPath) {
      const targetUrl = `${BASE_PATH}${normalized === '/' ? '/' : normalized}${hash || ''}`;
      window.history.pushState({}, '', targetUrl);
      setCurrentPath(normalized);
      if (!hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash.replace('#', ''));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    }
  };

  const handleAddDish = (item: Pick<MenuItem, 'id' | 'name'>) => {
    setSelectedDishes((prev) => addDishToSelection(prev, item));
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setSelectedDishes((prev) => updateDishQuantity(prev, id, delta));
  };

  const selectedCount = countSelectedDishes(selectedDishes);

  const renderBody = () => {
    if (currentPath === '/privacidad') {
      return <LegalPageView type="privacidad" onBackHome={() => navigate('/')} />;
    }
    if (currentPath === '/cookies') {
      return <LegalPageView type="cookies" onBackHome={() => navigate('/')} />;
    }
    if (currentPath === '/terminos') {
      return <LegalPageView type="terminos" onBackHome={() => navigate('/')} />;
    }
    if (currentPath !== '/') {
      return <NotFoundView onBackHome={() => navigate('/')} />;
    }

    return (
      <main>
        <HeroSection
          onExploreMenu={() => {
            const el = document.getElementById('menu');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <div className="scroll-reveal">
          <MenuSection
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            selectedDishes={selectedDishes}
            onAddDish={handleAddDish}
            onUpdateQuantity={handleUpdateQuantity}
            onGoToInquiry={() => {
              const el = document.getElementById('contacto');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>

        <div className="scroll-reveal">
          <GalleryAndStorySection />
        </div>

        <div className="scroll-reveal">
          <ContactAndLocationSection
            selectedDishes={selectedDishes}
            onUpdateQuantity={handleUpdateQuantity}
            onClearDishes={() => setSelectedDishes([])}
          />
        </div>
      </main>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f3e330] text-[#100907]">
      <Header
        selectedCount={selectedCount}
        currentPath={currentPath}
        onNavigate={navigate}
      />
      <div className="flex-1">{renderBody()}</div>
      <Footer onNavigate={navigate} />
    </div>
  );
}
