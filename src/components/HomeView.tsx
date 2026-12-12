import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Share2,
} from 'lucide-react';
import {
  Article,
  CATEGORY_CONFIG,
  CATEGORY_ORDER,
  getArticleDisplayMeta,
  getNoteDisplayMeta,
  QUICK_NOTES,
  QuickNote,
  SITE_META,
  ThemeCategory,
} from '../data/content';
import { ArticleMedia } from './ArticleMedia';

interface HomeViewProps {
  articles: Article[];
  savedIds: string[];
  selectedTheme?: 'Tutti' | ThemeCategory;
  onSelectTheme?: (theme: 'Tutti' | ThemeCategory) => void;
  onSelectArticle: (articleId: string) => void;
  onViewAllArticles: (theme?: ThemeCategory) => void;
  onShareNote: (note: QuickNote) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  articles,
  savedIds,
  selectedTheme: controlledTheme,
  onSelectTheme,
  onSelectArticle,
  onViewAllArticles,
  onShareNote,
}) => {
  const [internalTheme, setInternalTheme] = useState<'Tutti' | ThemeCategory>(
    'Tutti'
  );
  const selectedTheme = controlledTheme ?? internalTheme;
  const setSelectedTheme = (theme: 'Tutti' | ThemeCategory) => {
    setInternalTheme(theme);
    onSelectTheme?.(theme);
  };

  const [expandedNoteId, setExpandedNoteId] = useState<string | null>(
    QUICK_NOTES[0].id
  );
  const [heroImgError, setHeroImgError] = useState(false);

  const tablistRef = useRef<HTMLDivElement | null>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const didInitScrollRef = useRef(false);
  const [scrollEdges, setScrollEdges] = useState({ left: false, right: false });

  const allCategoryTabs: ('Tutti' | ThemeCategory)[] = [
    'Tutti',
    ...CATEGORY_ORDER,
  ];

  const updateScrollEdges = useCallback(() => {
    const el = tablistRef.current;
    if (!el) return;
    const hasOverflow = el.scrollWidth > el.clientWidth + 2;
    setScrollEdges({
      left: hasOverflow && el.scrollLeft > 12,
      right: hasOverflow && el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = tablistRef.current;
    if (!didInitScrollRef.current) {
      didInitScrollRef.current = true;
      if (el && selectedTheme === 'Tutti') {
        el.scrollLeft = 0;
      }
    }
    updateScrollEdges();
    window.addEventListener('resize', updateScrollEdges);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && el) {
      observer = new ResizeObserver(updateScrollEdges);
      observer.observe(el);
    }

    return () => {
      window.removeEventListener('resize', updateScrollEdges);
      observer?.disconnect();
    };
  }, [updateScrollEdges, selectedTheme]);

  const featuredArticle = articles.find((a) => a.featured) || articles[0];
  const catalogArticles = articles.filter((a) => a.id !== featuredArticle.id);
  const isFeaturedSaved = savedIds.includes(featuredArticle.id);

  const categoryFilteredArticles =
    selectedTheme === 'Tutti'
      ? catalogArticles
      : articles.filter((a) => a.theme === selectedTheme);

  const handleSelectCategoryTab = (
    theme: 'Tutti' | ThemeCategory,
    buttonEl?: HTMLButtonElement | null
  ) => {
    setSelectedTheme(theme);
    if (theme === 'Tutti' && tablistRef.current) {
      tablistRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    if (buttonEl) {
      buttonEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'nearest',
        block: 'nearest',
      });
    }
  };

  const handleCategoryTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % allCategoryTabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex =
        (currentIndex - 1 + allCategoryTabs.length) % allCategoryTabs.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = allCategoryTabs.length - 1;
    }

    if (nextIndex === null) return;
    e.preventDefault();
    const nextTheme = allCategoryTabs[nextIndex];
    const nextButton = tabButtonRefs.current[nextIndex];
    handleSelectCategoryTab(nextTheme, nextButton);
    nextButton?.focus();
  };

  /* Scrolling Articles Cards — Avorio (#F1EFE5) background with dark text and green details */
  const renderCompactArticleCard = (article: Article, index: number) => {
    const isSaved = savedIds.includes(article.id);

    return (
      <motion.article
        key={article.id}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.3,
          delay: Math.min(index * 0.04, 0.2),
          ease: [0.16, 1, 0.3, 1],
        }}
        className="group relative bg-[#F1EFE5] border border-[#D4D0C0] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:border-[#527B62] hover:-translate-y-0.5 shadow-lg shadow-black/25"
      >
        <div aria-hidden="true" className="h-[3px] w-full bg-[#1D4936]" />

        <div className="flex flex-col flex-1">
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5E2D4]">
            <ArticleMedia
              src={article.image}
              alt=""
              title={article.title}
              theme={article.theme}
              plateVariant={article.plateVariant}
              className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>

          <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3.5">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs text-[#4B6356]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4936] truncate">
                  <span
                    className="w-1.5 h-1.5 rounded-xs bg-[#527B62] shrink-0"
                    aria-hidden="true"
                  />
                  {article.theme}
                </span>
                <span className="tabular-nums shrink-0">{article.readingTime}</span>
              </div>

              <h3 className="font-serif text-lg sm:text-[1.15rem] font-medium text-[#091A14] leading-snug headline-balance group-hover:text-[#1D4936] transition-colors">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article.id)}
                  className="text-left cursor-pointer focus-visible:outline-none after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#1D4936]"
                >
                  {article.title}
                </button>
              </h3>

              <p className="text-[13px] text-[#263B31] leading-relaxed line-clamp-2">
                {article.excerpt}
              </p>
            </div>

            <div className="pt-3 border-t border-[#DCD7C7] flex items-center justify-between text-xs font-medium">
              <span className="tabular-nums text-[#4B6356]">
                {isSaved ? (
                  <span className="inline-flex items-center gap-1 text-[#1D4936] font-semibold">
                    <Bookmark className="w-3 h-3 fill-current" aria-hidden="true" />
                    Salvato
                  </span>
                ) : (
                  getArticleDisplayMeta(article)
                )}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1.5 text-[#1D4936] font-semibold shrink-0"
              >
                <span>Leggi</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </div>
      </motion.article>
    );
  };

  /* Featured Article Card — Full-bleed cover with translucent emerald veil & gold details */
  const renderSpotlightArticle = (article: Article, label?: string) => {
    const isSaved = savedIds.includes(article.id);

    return (
      <article className="group relative rounded-2xl overflow-hidden border border-[#1D4936] hover:border-[#C1A16B]/65 bg-[#091A14] transition-all duration-300 shadow-2xl shadow-black/40">
        <div
          aria-hidden="true"
          className="relative z-20 h-[3px] w-full bg-gradient-to-r from-[#527B62] via-[#C1A16B] to-[#1D4936]"
        />

        <div className="relative block w-full">
          {/* Full-bleed background photography */}
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[#091A14]">
            <ArticleMedia
              src={article.image}
              alt=""
              title={article.title}
              theme={article.theme}
              plateVariant={article.plateVariant}
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>

          {/* Translucent emerald gradient veil for cinematic contrast & crisp readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#091A14] via-[#091A14]/88 to-[#10291F]/30 sm:bg-gradient-to-r sm:from-[#091A14]/96 sm:via-[#10291F]/84 sm:to-[#1D4936]/15"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#091A14]/75 via-transparent to-transparent"
          />

          {/* Editorial overlay content */}
          <div className="relative z-10 min-h-[380px] sm:min-h-[430px] lg:min-h-[460px] p-6 sm:p-9 lg:p-12 flex flex-col justify-between gap-8">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#C6D3CB]">
              {label && (
                <>
                  <span className="text-[#C1A16B] font-semibold">{label}</span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#9EC7AE]">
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
                  <span className="inline-flex items-center gap-1 text-[#C1A16B] font-medium">
                    <Bookmark className="w-3 h-3 fill-current" aria-hidden="true" />
                    Salvato
                  </span>
                </>
              )}
            </div>

            <div className="max-w-2xl space-y-3.5 my-auto">
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-medium text-[#F1EFE5] leading-[1.15] headline-balance group-hover:text-[#FFFFFF] transition-colors">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article.id)}
                  className="text-left cursor-pointer focus-visible:outline-none after:absolute after:inset-0 after:z-20 after:rounded-2xl after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#F1EFE5]"
                >
                  {article.title}
                </button>
              </h3>

              <p className="text-sm sm:text-base text-[#E3E1D4] leading-relaxed max-w-xl">
                {article.subtitle}
              </p>

              <p className="text-sm text-[#B7C7BE] leading-relaxed max-w-xl hidden sm:block">
                {article.excerpt}
              </p>
            </div>

            <div className="max-w-2xl pt-4 border-t border-[#527B62]/35 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#B7C7BE]">
                {article.author
                  ? `Di ${article.author}`
                  : 'Contenuto dimostrativo'}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-[#091A14] bg-[#F1EFE5] rounded-md group-hover:bg-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Leggi l’articolo</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-10 sm:space-y-12 pt-5 sm:pt-7">
      {/* Cinematic Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-2xl overflow-hidden border border-[#1D4936] bg-[#091A14]"
      >
        <div className="relative min-h-[320px] sm:min-h-[400px] lg:min-h-[440px] flex items-end">
          {!heroImgError ? (
            <img
              src={SITE_META.heroImage}
              alt={SITE_META.heroImageAlt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#091A14] via-[#10291F] to-[#1D4936]"
            />
          )}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#091A14] via-[#091A14]/65 to-transparent sm:bg-gradient-to-r sm:from-[#091A14]/90 sm:via-[#091A14]/50 sm:to-transparent"
          />

          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12 max-w-2xl space-y-3.5">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-[#F1EFE5] leading-[1.06] headline-balance">
              {SITE_META.title}
            </h1>

            <p className="font-serif text-lg sm:text-2xl text-[#E3E1D4] leading-snug headline-balance">
              {SITE_META.subtitle}
            </p>
          </div>
        </div>
      </motion.section>

      {/* Compact Horizontal Category Navigation Bar — Preserving the exact colored buttons */}
      <section aria-label="Esplora per categoria" className="space-y-4">
        <p className="text-xs sm:text-sm text-[#A7B9AE] leading-relaxed text-center max-w-2xl mx-auto">
          {SITE_META.intro}
        </p>

        {/* Horizontal scroll strip on mobile, compact centered bar on desktop */}
        <div className="space-y-1.5">
          <div className="flex items-center lg:justify-center">
            <div className="relative flex-1 min-w-0 lg:flex-none lg:w-fit">
              {scrollEdges.left && (
                <div
                  aria-hidden="true"
                  className="lg:hidden pointer-events-none absolute inset-y-0 left-0 w-2 z-10 bg-gradient-to-r from-[#091A14]/70 to-transparent"
                />
              )}

              {scrollEdges.right && (
                <div
                  aria-hidden="true"
                  className="lg:hidden pointer-events-none absolute inset-y-0 right-0 w-2 z-10 bg-gradient-to-l from-[#091A14]/70 to-transparent"
                />
              )}

              <div
                ref={tablistRef}
                role="tablist"
                aria-label="Categorie del portale"
                onScroll={updateScrollEdges}
                className="w-full px-2 py-1 flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar touch-pan-x lg:w-fit lg:overflow-visible lg:p-1.5 lg:bg-[#10291F] lg:border lg:border-[#1D4936] lg:rounded-xl"
              >
                <button
                  ref={(el) => {
                    tabButtonRefs.current[0] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selectedTheme === 'Tutti'}
                  tabIndex={selectedTheme === 'Tutti' ? 0 : -1}
                  onKeyDown={(e) => handleCategoryTabKeyDown(e, 0)}
                  onClick={(e) => handleSelectCategoryTab('Tutti', e.currentTarget)}
                  className={`inline-flex items-center justify-center px-3.5 py-2 min-h-[44px] text-xs font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27AEB4] ${
                    selectedTheme === 'Tutti'
                      ? 'bg-[#F3EFE6] border-[#F3EFE6] text-[#171B20] font-semibold'
                      : 'bg-[#222830] lg:bg-[#2A313B]/60 border-[#303943] text-[#E7E4DC] hover:bg-[#303943] hover:text-[#F8F7F2]'
                  }`}
                >
                  Tutte
                </button>

              {CATEGORY_ORDER.map((category, idx) => {
                const tabIndexPosition = idx + 1;
                const style = CATEGORY_CONFIG[category];
                const isSelected = selectedTheme === category;
                const activeBackgroundColor =
                  category === 'Spazio e universo' ? '#34659E' : style.hex;
                const selectedTextColor =
                  category === 'Spazio e universo' ? '#F8F7F2' : '#171B20';

                return (
                  <button
                    key={category}
                    ref={(el) => {
                      tabButtonRefs.current[tabIndexPosition] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onKeyDown={(e) =>
                      handleCategoryTabKeyDown(e, tabIndexPosition)
                    }
                    onClick={(e) =>
                      handleSelectCategoryTab(category, e.currentTarget)
                    }
                    style={{
                      backgroundColor: isSelected
                        ? activeBackgroundColor
                        : `${style.hex}33`,
                      borderColor: isSelected ? '#F8F7F2' : `${style.hex}99`,
                      color: isSelected ? selectedTextColor : '#F8F7F2',
                    }}
                    className={`inline-flex items-center justify-center px-3.5 py-2 min-h-[44px] text-xs rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F7F2] ${
                      isSelected
                        ? 'font-semibold shadow-sm'
                        : 'font-medium hover:brightness-110'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
              </div>
            </div>

            {scrollEdges.right && (
              <span
                aria-hidden="true"
                className="lg:hidden shrink-0 pl-1.5 text-[#C1A16B] flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </span>
            )}
          </div>

          {(scrollEdges.left || scrollEdges.right) && (
            <p className="lg:hidden text-[11px] text-[#89A193] text-center">
              Scorri orizzontalmente per vedere tutte le categorie
            </p>
          )}
        </div>
      </section>

      {/* Main Content Area: Either Full Homepage Flow or Category Filtered View */}
      {selectedTheme === 'Tutti' ? (
        <>
          {/* 1. Articolo in primo piano — Verde foresta */}
          <section aria-labelledby="featured-heading" className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-4 h-[2px] rounded-full bg-[#C1A16B] shrink-0"
                  aria-hidden="true"
                />
                <h2
                  id="featured-heading"
                  className="font-serif text-xl sm:text-2xl font-medium text-[#F1EFE5]"
                >
                  In primo piano
                </h2>
              </div>
              {isFeaturedSaved && (
                <span className="text-xs text-[#C1A16B] font-medium hidden sm:inline">
                  Salvato nei tuoi segnalibri
                </span>
              )}
            </div>

            {renderSpotlightArticle(featuredArticle)}
          </section>

          {/* 2. Ultimi articoli — schede avorio compatte e ordinate */}
          <section
            id="ultimi-articoli"
            aria-labelledby="latest-articles-heading"
            className="space-y-5 scroll-mt-24"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-[#1D4936]">
              <div className="space-y-0.5">
                <h2
                  id="latest-articles-heading"
                  className="font-serif text-2xl sm:text-3xl font-medium text-[#F1EFE5]"
                >
                  Ultimi articoli
                </h2>
                <p className="text-xs sm:text-sm text-[#A7B9AE]">
                  Saggi brevi e osservazioni recenti ordinati dal più nuovo.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onViewAllArticles()}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-2 -mx-2 text-xs font-medium text-[#C1A16B] hover:text-[#F1EFE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62] rounded-md"
              >
                <span>Vedi tutti ({articles.length})</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {catalogArticles.map((article, idx) =>
                renderCompactArticleCard(article, idx)
              )}
            </div>
          </section>
        </>
      ) : (
        /* Filtered Category Results View */
        <section
          id="categoria-selezionata"
          aria-labelledby="selected-category-heading"
          className="space-y-6 scroll-mt-24"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#1D4936]">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-[3px] rounded-full bg-[#C1A16B] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-[#8CB89C]">
                  Categoria selezionata · {categoryFilteredArticles.length}{' '}
                  {categoryFilteredArticles.length === 1 ? 'articolo' : 'articoli'}
                </span>
              </div>
              <h2
                id="selected-category-heading"
                className="font-serif text-2xl sm:text-3xl font-medium text-[#F1EFE5]"
              >
                {selectedTheme}
              </h2>
              <p className="text-sm text-[#A7B9AE]">
                {CATEGORY_CONFIG[selectedTheme].description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => onViewAllArticles(selectedTheme)}
                className="min-h-[44px] px-2 -mx-2 inline-flex items-center text-xs font-medium text-[#C1A16B] hover:text-[#F1EFE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62]"
              >
                Apri in Archivio →
              </button>
              <button
                type="button"
                onClick={() => setSelectedTheme('Tutti')}
                className="min-h-[44px] px-3.5 py-2 text-xs font-medium text-[#F1EFE5] bg-[#10291F] border border-[#1D4936] rounded-md hover:border-[#527B62] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62]"
              >
                Mostra tutte
              </button>
            </div>
          </div>

          {categoryFilteredArticles.length === 0 ? (
            <div className="bg-[#10291F] border border-[#1D4936] rounded-xl p-8 sm:p-10 text-center space-y-3">
              <div
                className="h-[3px] w-12 mx-auto rounded-full bg-[#C1A16B]"
                aria-hidden="true"
              />
              <h3 className="font-serif text-xl text-[#F1EFE5]">
                {selectedTheme === 'Spazio e universo'
                  ? 'Prossimamente in Spazio e universo'
                  : 'Nessun articolo disponibile in questa categoria'}
              </h3>
              <p className="text-sm text-[#A7B9AE] max-w-md mx-auto leading-relaxed">
                {selectedTheme === 'Spazio e universo'
                  ? 'I primi articoli dedicati all’esplorazione spaziale e all’osservazione del cosmo sono in preparazione. Intanto puoi esplorare le altre categorie.'
                  : 'Torna alla vista completa per consultare tutti gli articoli pubblicati.'}
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedTheme('Tutti')}
                  className="min-h-[44px] px-4 py-2.5 text-xs font-medium text-[#091A14] bg-[#F1EFE5] rounded-md hover:bg-[#FFFFFF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1EFE5]"
                >
                  Mostra tutti gli articoli
                </button>
              </div>
            </div>
          ) : categoryFilteredArticles.length === 1 ? (
            renderSpotlightArticle(
              categoryFilteredArticles[0],
              categoryFilteredArticles[0].featured ? 'In primo piano' : undefined
            )
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {categoryFilteredArticles.map((article, idx) =>
                renderCompactArticleCard(article, idx)
              )}
            </div>
          )}
        </section>
      )}

      {/* 3. Altre sezioni editoriali: Spunti e appunti brevi */}
      <section
        id="spunti-brevi"
        aria-labelledby="notes-heading"
        className="pt-10 border-t border-[#1D4936] scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <h2
              id="notes-heading"
              className="font-serif text-2xl sm:text-3xl font-medium text-[#F1EFE5] headline-balance"
            >
              Spunti e appunti brevi
            </h2>
            <p className="text-sm text-[#A7B9AE] leading-relaxed">
              Note rapide raccolte tra una lettura e un’uscita sul campo: piccoli
              segnali che meritano attenzione prima di diventare saggi completi.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#1D4936] border border-[#1D4936] bg-[#10291F] rounded-xl px-5 sm:px-7">
            {QUICK_NOTES.map((note) => {
              const isOpen = expandedNoteId === note.id;
              return (
                <div key={note.id} className="py-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#89A193]">
                        <span className="font-mono tabular-nums text-[#C1A16B] font-medium">
                          {note.number}.
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#8CB89C]">
                          <span
                            className="w-1.5 h-1.5 rounded-xs bg-[#527B62] shrink-0"
                            aria-hidden="true"
                          />
                          {note.theme}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{getNoteDisplayMeta(note)}</span>
                      </div>

                      <h3 className="font-serif text-lg sm:text-[1.15rem] font-medium text-[#F1EFE5] leading-snug">
                        {note.title}
                      </h3>

                      <p className="text-sm text-[#C6D3CB] leading-relaxed">
                        {note.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedNoteId(isOpen ? null : note.id)}
                      aria-expanded={isOpen}
                      aria-label={
                        isOpen
                          ? `Chiudi dettaglio appunto: ${note.title}`
                          : `Espandi dettaglio appunto: ${note.title}`
                      }
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md text-[#A7B9AE] hover:text-[#F1EFE5] hover:bg-[#1D4936] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62]"
                    >
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-3.5 pt-3.5 border-t border-[#1D4936] space-y-3">
                      <p className="text-sm text-[#E3E1D4] leading-relaxed">
                        {note.detail}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-[#89A193]">
                          {note.sourceLabel}
                        </p>
                        <button
                          type="button"
                          onClick={() => onShareNote(note)}
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-2 -mx-2 text-xs font-medium text-[#C1A16B] hover:text-[#F1EFE5] transition-colors cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62]"
                        >
                          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Crea scheda social</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
