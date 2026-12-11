import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  ARTICLES,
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

const SAVED_STORAGE_KEY = 'dsa_saved_articles_v1';
const THOUGHTS_STORAGE_KEY = 'dsa_reader_thoughts_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(
    null
  );
  const [archiveThemeFilter, setArchiveThemeFilter] = useState<
    ThemeCategory | 'Tutti'
  >('Tutti');
  const [shareSource, setShareSource] = useState<ShareSource | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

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
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [savedIds]);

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

  const handleNavigate = (section: NavSection) => {
    setSelectedArticleId(null);
    setActiveSection(section);
    if (section === 'articoli') {
      setArchiveThemeFilter('Tutti');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToNotes = () => {
    setSelectedArticleId(null);
    setActiveSection('home');
    setTimeout(() => {
      const el = document.getElementById('spunti-brevi');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const handleSelectArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
  };

  const handleViewAllArticles = (theme?: ThemeCategory) => {
    setSelectedArticleId(null);
    setArchiveThemeFilter(theme || 'Tutti');
    setActiveSection('articoli');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (articleId: string) => {
    setSavedIds((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId]
    );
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

  const activeArticle = selectedArticleId
    ? ARTICLES.find((a) => a.id === selectedArticleId) || null
    : null;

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
              allArticles={ARTICLES}
              isSaved={savedIds.includes(activeArticle.id)}
              onToggleSave={handleToggleSave}
              onShareArticle={(article) =>
                setShareSource({ type: 'article', article })
              }
              onBack={() => {
                setSelectedArticleId(null);
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              onSelectArticle={handleSelectArticle}
              customThoughts={thoughtsByArticle[activeArticle.id] || []}
              onAddThought={handleAddThought}
            />
          ) : activeSection === 'home' ? (
            <HomeView
              articles={ARTICLES}
              savedIds={savedIds}
              onSelectArticle={handleSelectArticle}
              onViewAllArticles={handleViewAllArticles}
              onShareNote={(note: QuickNote) =>
                setShareSource({ type: 'note', note })
              }
            />
          ) : activeSection === 'articoli' ? (
            <ArticlesView
              articles={ARTICLES}
              savedIds={savedIds}
              initialTheme={archiveThemeFilter}
              onSelectArticle={handleSelectArticle}
            />
          ) : (
            <AboutView />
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
