import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ExternalLink,
  MessageSquare,
  Send,
  Share2,
} from 'lucide-react';
import {
  Article,
  getArticleDisplayMeta,
  isValidExternalSourceUrl,
  ReaderThought,
  SOURCE_TYPE_LABELS,
} from '../data/content';
import { ArticleMedia } from './ArticleMedia';

interface ArticleReaderViewProps {
  article: Article;
  allArticles: Article[];
  isSaved: boolean;
  onToggleSave: (articleId: string) => void;
  onShareArticle: (article: Article) => void;
  onBack: () => void;
  onSelectArticle: (articleId: string) => void;
  customThoughts: ReaderThought[];
  onAddThought: (
    articleId: string,
    thought: Omit<ReaderThought, 'id' | 'date'>
  ) => void;
}

export const ArticleReaderView: React.FC<ArticleReaderViewProps> = ({
  article,
  allArticles,
  isSaved,
  onToggleSave,
  onShareArticle,
  onBack,
  onSelectArticle,
  customThoughts,
  onAddThought,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [authorName, setAuthorName] = useState('');
  const [city, setCity] = useState('');
  const [thoughtText, setThoughtText] = useState('');
  const [justPosted, setJustPosted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setScrollProgress(0);
    setJustPosted(false);
  }, [article.id]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = Math.min(
        100,
        Math.max(0, Math.round((window.scrollY / docHeight) * 100))
      );
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.id]);

  const currentIndex = allArticles.findIndex((a) => a.id === article.id);
  const prevArticle =
    currentIndex > 0 ? allArticles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < allArticles.length - 1 ? allArticles[currentIndex + 1] : null;

  const combinedThoughts = [
    ...article.openQuestion.starterResponses,
    ...customThoughts,
  ];

  const validSources = (article.sources || []).filter((source) =>
    isValidExternalSourceUrl(source.url)
  );

  const handleThoughtSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!thoughtText.trim()) return;
    onAddThought(article.id, {
      author: authorName.trim() || 'Lettore curioso',
      city: city.trim() || undefined,
      text: thoughtText.trim(),
    });
    setThoughtText('');
    setAuthorName('');
    setCity('');
    setJustPosted(true);
  };

  return (
    <>
      {/* Subtle botanical green reading progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-[3px] z-20 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#527B62] transition-transform duration-150 origin-left"
          style={{
            transform: `scaleX(${scrollProgress / 100})`,
          }}
        />
      </div>

      <motion.article
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="pt-8 sm:pt-10 max-w-4xl mx-auto"
      >
        {/* Top Navigation & Actions on Deep Night Green */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 min-h-[44px] pr-2 text-sm font-medium text-[#C6D3CB] hover:text-[#F1EFE5] transition-colors cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527B62]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Torna al portale</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onShareArticle(article)}
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-md border border-[#1D4936] bg-[#10291F] text-[#E3E1D4] hover:border-[#527B62] hover:text-[#F1EFE5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62]"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Scheda social</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              aria-pressed={isSaved}
              title="Salvataggio locale su questo browser e dispositivo"
              className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62] ${
                isSaved
                  ? 'bg-[#F1EFE5] text-[#091A14] border-[#F1EFE5]'
                  : 'bg-[#10291F] text-[#E3E1D4] border-[#1D4936] hover:border-[#527B62] hover:text-[#F1EFE5]'
              }`}
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{isSaved ? 'Salvato in locale' : 'Salva articolo'}</span>
            </button>
          </div>
        </div>

        {isSaved && (
          <p className="pb-4 text-right text-xs text-[#A7B9AE]">
            I salvataggi sono locali e disponibili solo su questo browser e dispositivo.
          </p>
        )}

        {/* Dedicated Ivory Reading Surface (#F1EFE5) with Dark Text & Green Details */}
        <div
          className="bg-[#F1EFE5] text-[#091A14] border border-[#D4D0C0] rounded-2xl overflow-hidden shadow-2xl"
          style={{ '--dropcap-color': '#1D4936' } as React.CSSProperties}
        >
          {/* Dark emerald signature stripe */}
          <div aria-hidden="true" className="h-1 w-full bg-[#1D4936]" />

          <div className="px-4 py-7 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            {/* Article Header */}
            <header className="max-w-3xl mx-auto space-y-5 pb-8 border-b border-[#D6D2C2]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#42594C]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4936]">
                  <span
                    className="w-2 h-2 rounded-xs bg-[#527B62] shrink-0"
                    aria-hidden="true"
                  />
                  {article.theme}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{getArticleDisplayMeta(article)}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{article.readingTime}</span>
                {article.author && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Di {article.author}</span>
                  </>
                )}
                {article.editorialStatus === 'demo' && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#1D4936]">
                      Bozza dimostrativa provvisoria
                    </span>
                  </>
                )}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#091A14] leading-[1.15] headline-balance">
                {article.title}
              </h1>

              <p className="font-serif text-lg sm:text-xl text-[#253D31] leading-relaxed">
                {article.subtitle}
              </p>
            </header>

            {/* Cover Visual & Caption */}
            <figure className="max-w-3xl mx-auto my-8 sm:my-10">
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#D4D0C0] bg-[#E5E2D4]">
                <ArticleMedia
                  src={article.image}
                  alt={article.imageCaption}
                  title={article.title}
                  theme={article.theme}
                  plateVariant={article.plateVariant}
                />
              </div>
              <figcaption className="mt-3 text-xs font-serif italic text-[#42594C]">
                {article.imageCaption}
              </figcaption>
            </figure>

            {/* Long-form Reading Column */}
            <div className="max-w-[66ch] mx-auto space-y-8 py-2">
              {article.sections.map((section, sectionIndex) => (
                <section key={sectionIndex} className="space-y-6">
                  {section.heading && (
                    <h2 className="font-serif text-2xl font-medium text-[#091A14] pt-4 leading-snug">
                      {section.heading}
                    </h2>
                  )}

                  {section.paragraphs.map((paragraph, pIndex) => {
                    const isOpening = sectionIndex === 0 && pIndex === 0;
                    return (
                      <p
                        key={pIndex}
                        className={`text-base sm:text-[17px] text-[#10291F] leading-[1.8] sm:leading-[1.85] ${
                          isOpening ? 'editorial-dropcap' : ''
                        }`}
                      >
                        {paragraph}
                      </p>
                    );
                  })}

                  {section.pullQuote && (
                    <blockquote className="my-8 py-6 border-y border-[#527B62]/35 text-center">
                      <p className="font-serif italic text-xl sm:text-2xl leading-relaxed px-2 sm:px-6 text-[#1D4936]">
                        “{section.pullQuote}”
                      </p>
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            {/* Fonti e riferimenti verificabili — visibile solo se presenti fonti reali */}
            {validSources.length > 0 && (
              <section
                aria-labelledby="sources-heading"
                className="max-w-[66ch] mx-auto mt-12 pt-8 border-t border-[#D6D2C2] space-y-4"
              >
                <h2
                  id="sources-heading"
                  className="font-serif text-xl sm:text-2xl font-medium text-[#091A14]"
                >
                  Fonti e riferimenti
                </h2>
                <ol className="space-y-3">
                  {validSources.map((source, idx) => (
                    <li
                      key={source.id}
                      className="p-4 rounded-lg bg-[#E8E5D7] border border-[#D4D0C0] space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#42594C]">
                        <span className="font-mono font-semibold text-[#1D4936] tabular-nums">
                          [{idx + 1}]
                        </span>
                        <span className="font-medium text-[#1D4936]">
                          {SOURCE_TYPE_LABELS[source.sourceType]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{source.year}</span>
                      </div>

                      <p className="font-serif text-base font-medium text-[#091A14] leading-snug">
                        {source.title}
                      </p>

                      <p className="text-xs sm:text-sm text-[#253D31]">
                        {source.authors ? `${source.authors} — ` : ''}
                        {source.institutionOrJournal}
                        {source.doi ? ` · DOI: ${source.doi}` : ''}
                      </p>

                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-[#1D4936] hover:text-[#091A14] underline underline-offset-4"
                      >
                        <span>Consulta la fonte originale</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Spazio finale: una domanda aperta ai lettori */}
            <section
              aria-labelledby="open-question-heading"
              className="max-w-[66ch] mx-auto mt-14 pt-10 border-t border-[#D6D2C2]"
            >
              <div className="bg-[#E8E5D7] border border-[#D0CCB9] rounded-xl p-6 sm:p-8 space-y-6">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D4936]">
                    <MessageSquare className="w-3.5 h-3.5 text-[#527B62]" aria-hidden="true" />
                    <span>Una domanda aperta ai lettori</span>
                  </div>
                  <h2
                    id="open-question-heading"
                    className="font-serif text-xl sm:text-2xl font-medium text-[#091A14] leading-snug headline-balance"
                  >
                    {article.openQuestion.question}
                  </h2>
                  <p className="text-sm text-[#42594C] leading-relaxed">
                    {article.openQuestion.context}
                  </p>
                </div>

                {/* Existing Reader Reflections */}
                {combinedThoughts.length > 0 && (
                  <div className="pt-4 border-t border-[#D4D0C0] space-y-4">
                    <p className="text-xs font-medium text-[#42594C]">
                      Note dei lettori ({combinedThoughts.length})
                    </p>
                    <div className="space-y-4">
                      {combinedThoughts.map((item) => (
                        <div
                          key={item.id}
                          className="p-4 rounded-lg bg-[#F1EFE5] border border-[#D4D0C0] space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#42594C]">
                            <span className="font-semibold text-[#091A14]">
                              {item.author}
                            </span>
                            {item.city && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{item.city}</span>
                              </>
                            )}
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{item.date}</span>
                          </div>
                          <p className="text-sm text-[#10291F] leading-relaxed">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Add a Reader Reflection */}
                <form
                  onSubmit={handleThoughtSubmit}
                  className="pt-4 border-t border-[#D4D0C0] space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="reader-name"
                        className="block text-xs font-medium text-[#42594C] mb-1"
                      >
                        Nome o firma (facoltativo)
                      </label>
                      <input
                        id="reader-name"
                        type="text"
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        placeholder="Es. Giulia R."
                        className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F1EFE5] border border-[#C8C3B2] rounded-md text-[#091A14] placeholder:text-[#65796D] focus:outline-none focus:border-[#1D4936]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="reader-city"
                        className="block text-xs font-medium text-[#42594C] mb-1"
                      >
                        Città o luogo (facoltativo)
                      </label>
                      <input
                        id="reader-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Es. Firenze"
                        className="w-full min-h-[44px] px-3 py-2 text-sm bg-[#F1EFE5] border border-[#C8C3B2] rounded-md text-[#091A14] placeholder:text-[#65796D] focus:outline-none focus:border-[#1D4936]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reader-thought"
                      className="block text-xs font-medium text-[#42594C] mb-1"
                    >
                      La tua riflessione
                    </label>
                    <textarea
                      id="reader-thought"
                      rows={3}
                      required
                      value={thoughtText}
                      onChange={(e) => {
                        setThoughtText(e.target.value);
                        if (justPosted) setJustPosted(false);
                      }}
                      placeholder="Scrivi cosa ne pensi o condividi un'osservazione..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F1EFE5] border border-[#C8C3B2] rounded-md text-[#091A14] placeholder:text-[#65796D] focus:outline-none focus:border-[#1D4936]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#F1EFE5] bg-[#10291F] rounded-md hover:bg-[#1D4936] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10291F]"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Aggiungi al taccuino</span>
                    </button>
                    {justPosted && (
                      <span className="text-xs font-semibold text-[#1D4936]">
                        Riflessione salvata qui sotto.
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </section>
          </div>
        </div>

        {/* Next / Previous Article Navigation on Deep Night Green */}
        <nav
          aria-label="Articoli successivi o precedenti"
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {prevArticle ? (
            <button
              type="button"
              onClick={() => onSelectArticle(prevArticle.id)}
              className="text-left p-5 rounded-xl border border-[#1D4936] bg-[#10291F] hover:border-[#527B62] transition-colors space-y-2 cursor-pointer group"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-[#89A193]">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Articolo precedente
              </span>
              <p className="font-serif text-base font-medium text-[#F1EFE5] group-hover:text-[#C1A16B] line-clamp-2 transition-colors">
                {prevArticle.title}
              </p>
            </button>
          ) : (
            <div />
          )}

          {nextArticle && (
            <button
              type="button"
              onClick={() => onSelectArticle(nextArticle.id)}
              className="text-left sm:text-right p-5 rounded-xl border border-[#1D4936] bg-[#10291F] hover:border-[#527B62] transition-colors space-y-2 cursor-pointer group"
            >
              <span className="inline-flex sm:justify-end items-center gap-1.5 text-xs text-[#89A193] w-full">
                Articolo successivo
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <p className="font-serif text-base font-medium text-[#F1EFE5] group-hover:text-[#C1A16B] line-clamp-2 transition-colors">
                {nextArticle.title}
              </p>
            </button>
          )}
        </nav>
      </motion.article>
    </>
  );
};
