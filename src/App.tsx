import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  ARTICLES,
  getSortedArticles,
  QuickNote,
  ReaderThought,
  ThemeCategory,
} from './data/content';
import { Header, NavSection } from './components/Header';
import { HomeView } from './components/HomeView';
import { ArticlesView } from './components/ArticlesView';
import { AboutView } from './components/AboutView';
import { ArticleReaderView } from './components/ArticleReaderView';
import { Footer } from './components/Footer';
import {
  ShareSource,
  SocialShareStudioModal,
} from './components/SocialShareStudioModal';
import { AppRoute, buildHashUrl, parseHashUrl } from './lib/routing';
import { loadValidatedSavedIds, persistSavedIds } from './lib/storage';

const SAVED_STORAGE_KEY = 'dsa_saved_articles_v1';
const THOUGHTS_STORAGE_KEY = 'dsa_reader_thoughts_v1';

export default function App() {
  const orderedArticles = useMemo(() => getSortedArticles(ARTICLES), []);
  const validArticleIds = useMemo(
    () => new Set(orderedArticles.map((article) => article.id)),
    [orderedArticles]
  );

  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashUrl(window.location.hash)
  );
  const inAppHistoryRef = useRef(0);

  const [shareSource, setShareSource] = useState<ShareSource | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    loadValidatedSavedIds(SAVED_STORAGE_KEY, validArticleIds)
  );

  const [thoughtsByArticle, setThoughtsByArticle] = useState<
    Record<string, ReaderThought[]>
  >(() => {
    try {
      const raw = localStorage.getItem(THOUGHTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    persistSavedIds(SAVED_STORAGE_KEY, savedIds, validArticleIds);
  }, [savedIds, validArticleIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        THOUGHTS_STORAGE_KEY,
        JSON.stringify(thoughtsByArticle)
      );
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [thoughtsByArticle]);

  useEffect(() => {
    const syncFromUrl = () => {
      setRoute(parseHashUrl(window.location.hash));
    };

    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    if (route.type === 'home' && route.jumpToNotes) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById('spunti-brevi');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [route]);

  const navigateTo = useCallback(
    (nextRoute: AppRoute, options?: { replace?: boolean }) => {
      const targetHash = buildHashUrl(nextRoute);
      if (window.location.hash !== targetHash) {
        if (options?.replace) {
          window.history.replaceState(null, '', targetHash);
        } else {
          inAppHistoryRef.current += 1;
          window.history.pushState(null, '', targetHash);
        }
      }
      setRoute(nextRoute);
    },
    []
  );

  const handleNavigate = (section: NavSection) => {
    if (section === 'home') {
      navigateTo({ type: 'home', theme: 'Tutti' });
    } else if (section === 'articoli') {
      navigateTo({ type: 'articoli', theme: 'Tutti', query: '' });
    } else {
      navigateTo({ type: 'chi-scrive' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToNotes = () => {
    navigateTo({ type: 'home', theme: 'Tutti', jumpToNotes: true });
  };

  const handleSelectHomeTheme = (theme: ThemeCategory | 'Tutti') => {
    navigateTo({ type: 'home', theme });
  };

  const handleSelectArticle = (articleId: string) => {
    const target = orderedArticles.find((a) => a.id === articleId);
    if (!target) return;
    navigateTo({ type: 'articolo', slug: target.slug });
  };

  const handleViewAllArticles = (theme?: ThemeCategory) => {
    navigateTo({
      type: 'articoli',
      theme: theme || 'Tutti',
      query: '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleArchiveStateChange = (
    theme: ThemeCategory | 'Tutti' | 'Salvati',
    query: string,
    replaceUrl = false
  ) => {
    navigateTo(
      { type: 'articoli', theme, query },
      { replace: replaceUrl }
    );
  };

  const handleBackFromArticle = () => {
    if (inAppHistoryRef.current > 0) {
      inAppHistoryRef.current = Math.max(0, inAppHistoryRef.current - 1);
      window.history.back();
      return;
    }
    navigateTo({ type: 'home', theme: 'Tutti' });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleSave = (articleId: string) => {
    if (!validArticleIds.has(articleId)) return;
    setSavedIds((prev) => {
      const sanitized = prev.filter((id) => validArticleIds.has(id));
      return sanitized.includes(articleId)
        ? sanitized.filter((id) => id !== articleId)
        : [...sanitized, articleId];
    });
  };

  const handleAddThought = (
    articleId: string,
    thought: Omit<ReaderThought, 'id' | 'date'>
  ) => {
    const today = new Date().toLocaleDateString('it-IT', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    const newThought: ReaderThought = {
      id: `local-${Date.now()}`,
      date: today,
      ...thought,
    };
    setThoughtsByArticle((prev) => ({
      ...prev,
      [articleId]: [...(prev[articleId] || []), newThought],
    }));
  };

  const activeArticle =
    route.type === 'articolo'
      ? orderedArticles.find(
          (a) => a.slug === route.slug || a.id === route.slug
        ) || null
      : null;

  const activeSection: NavSection =
    route.type === 'articoli'
      ? 'articoli'
      : route.type === 'chi-scrive'
      ? 'chi-scrive'
      : 'home';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#091A14] text-[#F1EFE5]">
        <Header
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onJumpToNotes={handleJumpToNotes}
          onSelectCategory={handleViewAllArticles}
        />

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeArticle ? (
            <ArticleReaderView
              article={activeArticle}
              allArticles={orderedArticles}
              isSaved={savedIds.includes(activeArticle.id)}
              onToggleSave={handleToggleSave}
              onShareArticle={(article) =>
                setShareSource({ type: 'article', article })
              }
              onBack={handleBackFromArticle}
              onSelectArticle={handleSelectArticle}
              customThoughts={thoughtsByArticle[activeArticle.id] || []}
              onAddThought={handleAddThought}
            />
          ) : route.type === 'articoli' ? (
            <ArticlesView
              articles={orderedArticles}
              savedIds={savedIds}
              initialTheme={route.theme}
              initialQuery={route.query}
              onFilterChange={handleArchiveStateChange}
              onSelectArticle={handleSelectArticle}
            />
          ) : route.type === 'chi-scrive' ? (
            <AboutView />
          ) : (
            <HomeView
              articles={orderedArticles}
              savedIds={savedIds}
              selectedTheme={route.type === 'home' ? route.theme : 'Tutti'}
              onSelectTheme={handleSelectHomeTheme}
              onSelectArticle={handleSelectArticle}
              onViewAllArticles={handleViewAllArticles}
              onShareNote={(note: QuickNote) =>
                setShareSource({ type: 'note', note })
              }
            />
          )}
        </main>

        <Footer
          onNavigate={handleNavigate}
          onJumpToNotes={handleJumpToNotes}
          onSelectCategory={handleViewAllArticles}
        />

        <SocialShareStudioModal
          source={shareSource}
          onClose={() => setShareSource(null)}
        />
      </div>
    </MotionConfig>
  );
}
