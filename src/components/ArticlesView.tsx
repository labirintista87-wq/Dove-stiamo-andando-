import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Bookmark, Search, X } from 'lucide-react';
import {
  Article,
  CATEGORY_CONFIG,
  CATEGORY_ORDER,
  getArticleDisplayMeta,
  ThemeCategory,
} from '../data/content';
import { matchesArticleSearch } from '../lib/search';
import { ArticleMedia } from './ArticleMedia';

interface ArticlesViewProps {
  articles: Article[];
  savedIds: string[];
  initialTheme?: ThemeCategory | 'Tutti' | 'Salvati';
  initialQuery?: string;
  onFilterChange?: (
    theme: ThemeCategory | 'Tutti' | 'Salvati',
    query: string,
    replaceUrl?: boolean
  ) => void;
  onSelectArticle: (articleId: string) => void;
}

export const ArticlesView: React.FC<ArticlesViewProps> = ({
  articles,
  savedIds,
  initialTheme = 'Tutti',
  initialQuery = '',
  onFilterChange,
  onSelectArticle,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<
    'Tutti' | 'Salvati' | ThemeCategory
  >(initialTheme);
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setSelectedTheme(initialTheme);
  }, [initialTheme]);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const handleSelectTheme = (tab: 'Tutti' | 'Salvati' | ThemeCategory) => {
    setSelectedTheme(tab);
    onFilterChange?.(tab, query, false);
  };

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    onFilterChange?.(selectedTheme, nextQuery, true);
  };

  const handleClearQuery = () => {
    setQuery('');
    onFilterChange?.(selectedTheme, '', true);
  };

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      if (selectedTheme === 'Salvati' && !savedIds.includes(article.id)) {
        return false;
      }
      if (
        selectedTheme !== 'Tutti' &&
        selectedTheme !== 'Salvati' &&
        article.theme !== selectedTheme
      ) {
        return false;
      }
      return matchesArticleSearch(article, query);
    });
  }, [articles, query, savedIds, selectedTheme]);

  const filterTabs: ('Tutti' | ThemeCategory | 'Salvati')[] = [
    'Tutti',
    ...CATEGORY_ORDER,
    'Salvati',
  ];

  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % filterTabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex =
        (currentIndex - 1 + filterTabs.length) % filterTabs.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = filterTabs.length - 1;
    }

    if (nextIndex === null) return;
    e.preventDefault();
    const nextTab = filterTabs[nextIndex];
    handleSelectTheme(nextTab);
    tabButtonRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="space-y-10 pt-10 sm:pt-14">
      <div className="max-w-3xl space-y-3 pb-8 border-b border-[#1D4936]">
        <p className="text-xs font-medium text-[#C1A16B]">
          Archivio · {articles.length} articoli disponibili
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#F1EFE5] headline-balance">
          Articoli e saggi brevi
        </h1>
        <p className="text-base text-[#A7B9AE] leading-relaxed">
          Tutti i racconti e le analisi del portale, ordinati per stato
          editoriale e filtrabili per categoria o ricerca testuale completa.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filtra archivio articoli"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#10291F] border border-[#1D4936] rounded-lg self-start"
        >
          {filterTabs.map((tab, idx) => {
            const isActive = selectedTheme === tab;
            const style =
              tab !== 'Tutti' && tab !== 'Salvati'
                ? CATEGORY_CONFIG[tab]
                : null;
            const label =
              tab === 'Tutti'
                ? 'Tutti'
                : tab === 'Salvati'
                ? `Salvati (${savedIds.length})`
                : style?.shortLabel || tab;

            return (
              <button
                key={tab}
                ref={(el) => {
                  tabButtonRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                onClick={() => handleSelectTheme(tab)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62] ${
                  isActive
                    ? 'bg-[#1D4936] text-[#F1EFE5]'
                    : 'text-[#A7B9AE] hover:text-[#F1EFE5]'
                }`}
              >
                {style && (
                  <span
                    className="w-1.5 h-1.5 rounded-xs shrink-0"
                    style={{ backgroundColor: style.hex }}
                    aria-hidden="true"
                  />
                )}
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="w-4 h-4 text-[#89A193] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            role="searchbox"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && query) {
                e.preventDefault();
                handleClearQuery();
              }
            }}
            placeholder="Cerca nel testo o nei titoli..."
            aria-label="Cerca tra gli articoli"
            className="w-full min-h-[44px] pl-9 pr-11 py-2.5 text-sm bg-[#10291F] border border-[#1D4936] rounded-lg text-[#F1EFE5] placeholder:text-[#89A193] focus:outline-none focus:border-[#527B62]"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={handleClearQuery}
              aria-label="Cancella ricerca"
              className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-md text-[#89A193] hover:text-[#F1EFE5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Explicit local-only notice when viewing Saved articles */}
      {selectedTheme === 'Salvati' && (
        <p className="text-xs text-[#A7B9AE] bg-[#10291F] border border-[#1D4936] rounded-lg px-4 py-2.5">
          I salvataggi sono locali: restano memorizzati soltanto su questo
          browser e su questo dispositivo.
        </p>
      )}

      {/* Results — Ivory scrolling reading cards on night-green backdrop */}
      {filteredArticles.length === 0 ? (
        <div className="bg-[#10291F] border border-[#1D4936] rounded-xl p-10 text-center space-y-3">
          <p className="font-serif text-xl text-[#F1EFE5]">
            {selectedTheme === 'Spazio e universo'
              ? 'Prossimamente in Spazio e universo'
              : 'Nessun articolo trovato'}
          </p>
          <p className="text-sm text-[#A7B9AE] max-w-md mx-auto leading-relaxed">
            {selectedTheme === 'Salvati' && !query.trim()
              ? 'Non hai ancora salvato articoli da rileggere più tardi su questo browser.'
              : selectedTheme === 'Spazio e universo'
              ? 'Stiamo preparando i primi approfondimenti dedicati all’universo e all’esplorazione spaziale. Intanto puoi consultare tutte le altre categorie.'
              : 'Prova a cambiare categoria o a cercare un altro termine.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTheme('Tutti');
              setQuery('');
              onFilterChange?.('Tutti', '', false);
            }}
            className="min-h-[44px] px-4 py-2.5 text-xs font-medium text-[#091A14] bg-[#F1EFE5] rounded-md hover:bg-[#FFFFFF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1EFE5]"
          >
            Mostra tutti gli articoli
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#D4D0C0] border border-[#D4D0C0] bg-[#F1EFE5] rounded-xl px-4 sm:px-8 shadow-xl shadow-black/20">
          {filteredArticles.map((article) => {
            const isSaved = savedIds.includes(article.id);
            return (
              <article key={article.id} className="relative py-7 group">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-4 aspect-[4/3] rounded-lg overflow-hidden bg-[#E5E2D4] border border-[#D4D0C0]">
                    <ArticleMedia
                      src={article.image}
                      alt=""
                      title={article.title}
                      theme={article.theme}
                      plateVariant={article.plateVariant}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="md:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#42594C]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4936]">
                        <span
                          className="w-1.5 h-1.5 rounded-xs bg-[#527B62] shrink-0"
                          aria-hidden="true"
                        />
                        {article.theme}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{getArticleDisplayMeta(article)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.readingTime}</span>
                      {isSaved && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#1D4936] font-semibold">
                            <Bookmark className="w-3 h-3 fill-current" aria-hidden="true" />
                            Salvato
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="font-serif text-2xl font-medium text-[#091A14] leading-snug headline-balance group-hover:text-[#1D4936] transition-colors">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article.id)}
                        className="text-left cursor-pointer focus-visible:outline-none after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#1D4936]"
                      >
                        {article.title}
                      </button>
                    </h2>

                    <p className="text-sm text-[#263B31] leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div
                      aria-hidden="true"
                      className="pt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4936]"
                    >
                      <span>Apri lettura</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
