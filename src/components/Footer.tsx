import React from 'react';
import {
  CATEGORY_CONFIG,
  CATEGORY_ORDER,
  SITE_META,
  ThemeCategory,
} from '../data/content';
import { NavSection } from './Header';

interface FooterProps {
  onNavigate: (section: NavSection) => void;
  onJumpToNotes: () => void;
  onSelectCategory: (theme: ThemeCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onJumpToNotes,
  onSelectCategory,
}) => {
  return (
    <footer className="border-t border-[#1D4936] bg-[#06120D] mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-serif text-xl font-semibold text-[#F1EFE5]">
              {SITE_META.title}
            </p>
            <p className="text-sm text-[#C6D3CB] leading-relaxed max-w-md">
              {SITE_META.subtitle}
            </p>
            <p className="text-xs text-[#89A193] leading-relaxed max-w-sm pt-1">
              Pubblicazione editoriale indipendente curata da Chiara Ferri.
              Ricerca, osservazione e scrittura lenta.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs font-medium text-[#C1A16B] tracking-wide">
              Navigazione
            </p>
            <ul className="space-y-2.5 text-sm text-[#E3E1D4]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#C1A16B] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('articoli')}
                  className="hover:text-[#C1A16B] transition-colors cursor-pointer"
                >
                  Articoli
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onJumpToNotes}
                  className="hover:text-[#C1A16B] transition-colors cursor-pointer"
                >
                  Spunti e appunti brevi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('chi-scrive')}
                  className="hover:text-[#C1A16B] transition-colors cursor-pointer"
                >
                  Chi scrive
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-medium text-[#C1A16B] tracking-wide">
              Categorie editoriali
            </p>
            <ul className="space-y-2 text-sm text-[#E3E1D4]">
              {CATEGORY_ORDER.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="inline-flex items-center gap-2.5 hover:text-[#F1EFE5] transition-colors cursor-pointer group"
                  >
                    <span
                      className="w-2.5 h-[2px] transition-all group-hover:w-4"
                      style={{ backgroundColor: CATEGORY_CONFIG[category].hex }}
                      aria-hidden="true"
                    />
                    <span>{category}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#10291F] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#89A193]">
          <p>© 2026 Dove stiamo andando — Scienza, natura, spazio e futuro</p>
          <p>Aggiornato nel dicembre 2026</p>
        </div>
      </div>
    </footer>
  );
};
