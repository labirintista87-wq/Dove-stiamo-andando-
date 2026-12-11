import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CATEGORY_CONFIG, CATEGORY_ORDER, ThemeCategory } from '../data/content';

export type NavSection = 'home' | 'articoli' | 'chi-scrive';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onJumpToNotes: () => void;
  onSelectCategory?: (theme: ThemeCategory) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onJumpToNotes,
  onSelectCategory,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavSection; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'articoli', label: 'Articoli' },
    { id: 'chi-scrive', label: 'Chi scrive' },
  ];

  const handleMobileNav = (fn: () => void) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <header className="sticky top-0 z-30 bg-[#091A14]/92 backdrop-blur-md border-b border-[#1D4936]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleMobileNav(() => onNavigate('home'))}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#F1EFE5] hover:text-[#C1A16B] transition-colors whitespace-nowrap shrink-0 text-left min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527B62] cursor-pointer"
        >
          Dove stiamo andando
        </button>

        {/* Zone 2: Clean single-line text navigation (Desktop & Tablet) */}
        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2.5 min-h-[44px] inline-flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527B62] cursor-pointer ${
                  isActive
                    ? 'text-[#F1EFE5]'
                    : 'text-[#A7B9AE] hover:text-[#F1EFE5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-1 h-[2px] bg-[#C1A16B]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button (Desktop) / Menu Toggle (Mobile) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onJumpToNotes}
            className="hidden md:inline-flex items-center min-h-[44px] px-4 py-2 text-xs font-medium text-[#F1EFE5] bg-[#10291F] border border-[#1D4936] rounded-md hover:border-[#527B62] hover:bg-[#1D4936]/55 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62] cursor-pointer"
          >
            Spunti brevi
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md text-[#C6D3CB] hover:text-[#F1EFE5] hover:bg-[#10291F] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#1D4936] bg-[#10291F] px-4 py-5 space-y-5">
          <nav aria-label="Menu mobile" className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMobileNav(() => onNavigate(item.id))}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-3 py-2.5 min-h-[44px] flex items-center rounded-lg text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62] ${
                    isActive
                      ? 'bg-[#1D4936] text-[#C1A16B]'
                      : 'text-[#E3E1D4] hover:bg-[#1D4936]/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleMobileNav(onJumpToNotes)}
              className="w-full text-left px-3 py-2.5 min-h-[44px] flex items-center rounded-lg text-sm font-medium text-[#E3E1D4] hover:bg-[#1D4936]/50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62]"
            >
              Spunti e appunti brevi
            </button>
          </nav>

          {onSelectCategory && (
            <div className="pt-4 border-t border-[#1D4936] space-y-2.5">
              <p className="px-3 text-xs font-medium text-[#89A193]">
                Esplora le categorie
              </p>
              <div className="grid grid-cols-1 gap-1">
                {CATEGORY_ORDER.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() =>
                      handleMobileNav(() => onSelectCategory(category))
                    }
                    className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-medium text-[#E3E1D4] hover:bg-[#1D4936]/50 flex items-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62]"
                  >
                    <span
                      className="w-2 h-2 rounded-xs shrink-0"
                      style={{ backgroundColor: CATEGORY_CONFIG[category].hex }}
                      aria-hidden="true"
                    />
                    <span>{category}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
