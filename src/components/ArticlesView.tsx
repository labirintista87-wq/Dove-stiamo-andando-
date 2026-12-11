import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Search } from 'lucide-react';
import {
  Article,
  CATEGORY_CONFIG,
  CATEGORY_ORDER,
  ThemeCategory,
} from '../data/content';
import { ArticleMedia } from './ArticleMedia';

interface ArticlesViewProps {
  articles: Article[];
  savedIds: string[];
  initialTheme?: ThemeCategory | 'Tutti';
  onSelectArticle: (articleId: string) => void;
}

export const ArticlesView: React.FC<ArticlesViewProps> = ({
  articles,
  savedIds,
  initialTheme = 'Tutti',
  onSelectArticle,
}) => {
  const [selectedTheme, setSelectedTheme] = useState<
    'Tutti' | 'Salvati' | ThemeCategory
  >(initialTheme);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedTheme(initialTheme);
  }, [initialTheme]);

  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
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
      if (!normalizedQuery) return true;
      return (
        article.title.toLowerCase().includes(normalizedQuery) ||
        article.subtitle.toLowerCase().includes(normalizedQuery) ||
        article.excerpt.toLowerCase().includes(normalizedQuery) ||
        article.theme.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [articles, query, savedIds, selectedTheme]);

  const filterTabs: ('Tutti' | ThemeCategory | 'Salvati')[] = [
    'Tutti',
    ...CATEGORY_ORDER,
    'Salvati',
  ];

  return (
    <div className="space-y-10 pt-10 sm:pt-14">
      <div className="max-w-3xl space-y-3 pb-8 border-b border-[#1D4936]">
        <p className="text-xs font-medium text-[#C1A16B]">
          Archivio · {articles.length} articoli pubblicati
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#F1EFE5] headline-balance">
          Articoli e saggi brevi
        </h1>
        <p className="text-base text-[#A7B9AE] leading-relaxed">
          Tutti i racconti e le analisi del portale, ordinati per data e
          filtrabili per categoria o parola chiave.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filtra archivio articoli"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#10291F] border border-[#1D4936] rounded-lg self-start"
        >
          {filterTabs.map((tab) => {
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
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedTheme(tab)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62] ${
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
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca tra gli articoli..."
            aria-label="Cerca tra gli articoli"
            className="w-full pl-9 pr-4 py-2 text-sm bg-[#10291F] border border-[#1D4936] rounded-lg text-[#F1EFE5] placeholder:text-[#89A193] focus:outline-none focus:border-[#527B62]"
          />
        </div>
      </div>

      {/* Results — Ivory scrolling reading cards on night-green backdrop */}
      {filteredArticles.length === 0 ? (
        <div className="bg-[#10291F] border border-[#1D4936] rounded-xl p-10 text-center space-y-3">
          <p className="font-serif text-xl text-[#F1EFE5]">
            {selectedTheme === 'Spazio e universo'
              ? 'Prossimamente in Spazio e universo'
              : 'Nessun articolo trovato'}
          </p>
          <p className="text-sm text-[#A7B9AE] max-w-md mx-auto leading-relaxed">
            {selectedTheme === 'Salvati'
              ? 'Non hai ancora salvato articoli da rileggere più tardi.'
              : selectedTheme === 'Spazio e universo'
              ? 'Stiamo preparando i primi approfondimenti dedicati all’universo e all’esplorazione spaziale. Intanto puoi consultare tutte le altre categorie.'
              : 'Prova a cambiare categoria o a cercare un altro termine.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTheme('Tutti');
              setQuery('');
            }}
            className="px-4 py-2 text-xs font-medium text-[#091A14] bg-[#F1EFE5] rounded-md hover:bg-[#FFFFFF] transition-colors cursor-pointer"
          >
            Mostra tutti gli articoli
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#D4D0C0] border border-[#D4D0C0] bg-[#F1EFE5] rounded-xl px-5 sm:px-8 shadow-xl shadow-black/20">
          {filteredArticles.map((article) => {
            const isSaved = savedIds.includes(article.id);
            return (
              <article key={article.id} className="py-7">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article.id)}
                  className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-6 items-center group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4936]"
                >
                  <div className="md:col-span-4 aspect-[4/3] rounded-lg overflow-hidden bg-[#E5E2D4] border border-[#D4D0C0]">
                    <ArticleMedia
                      src={article.image}
                      alt={article.title}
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
                      <span className="tabular-nums">{article.date}</span>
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
                      {article.title}
                    </h2>

                    <p className="text-sm text-[#263B31] leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="pt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4936]">
                      <span>Apri lettura</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
