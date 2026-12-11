import { Article } from '../data/content';

/**
 * Normalizza testo per la ricerca editoriale:
 * - converte in minuscolo
 * - rimuove accenti e segni diacritici (es. "più" -> "piu", "perché" -> "perche")
 * - uniforma tutte le varianti tipografiche dell'apostrofo all'apostrofo ASCII (')
 * - uniforma spazi multipli
 */
export function normalizeSearchText(value: string): string {
  return value
    .toLocaleLowerCase('it-IT')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u2018\u2019\u201A\u201B\u02BC\u2032\u0060\u00B4]/g, "'")
    .replace(/[\u2013\u2014]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildArticleSearchCorpus(article: Article): string {
  const parts: string[] = [
    article.title,
    article.subtitle,
    article.excerpt,
    article.theme,
    article.imageCaption,
  ];

  if (article.author) {
    parts.push(article.author);
  }

  for (const section of article.sections) {
    if (section.heading) parts.push(section.heading);
    for (const paragraph of section.paragraphs) {
      parts.push(paragraph);
    }
    if (section.pullQuote) parts.push(section.pullQuote);
  }

  parts.push(article.openQuestion.question);
  parts.push(article.openQuestion.context);

  if (article.sources) {
    for (const source of article.sources) {
      parts.push(source.title);
      if (source.authors) parts.push(source.authors);
      parts.push(source.institutionOrJournal);
      if (source.doi) parts.push(source.doi);
    }
  }

  return normalizeSearchText(parts.join(' '));
}

export function matchesArticleSearch(
  article: Article,
  rawQuery: string
): boolean {
  const normalizedQuery = normalizeSearchText(rawQuery);
  if (!normalizedQuery) return true;

  const corpus = buildArticleSearchCorpus(article);
  const tokens = normalizedQuery.split(' ').filter(Boolean);
  return tokens.every((token) => corpus.includes(token));
}
