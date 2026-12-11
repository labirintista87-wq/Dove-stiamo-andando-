import { CATEGORY_ORDER, ThemeCategory } from '../data/content';

export type AppRoute =
  | { type: 'home'; theme: ThemeCategory | 'Tutti'; jumpToNotes?: boolean }
  | {
      type: 'articoli';
      theme: ThemeCategory | 'Tutti' | 'Salvati';
      query: string;
    }
  | { type: 'articolo'; slug: string }
  | { type: 'chi-scrive' };

export const CATEGORY_TO_SLUG: Record<ThemeCategory, string> = {
  'IA e robotica': 'ia-e-robotica',
  'Scienza e scoperta': 'scienza-e-scoperta',
  'Tecnologia e innovazione': 'tecnologia-e-innovazione',
  'Spazio e universo': 'spazio-e-universo',
  'Natura e evoluzione': 'natura-e-evoluzione',
};

export const SLUG_TO_CATEGORY: Record<string, ThemeCategory> =
  CATEGORY_ORDER.reduce(
    (acc, category) => {
      acc[CATEGORY_TO_SLUG[category]] = category;
      return acc;
    },
    {} as Record<string, ThemeCategory>
  );

export function buildHashUrl(route: AppRoute): string {
  switch (route.type) {
    case 'home': {
      if (route.jumpToNotes) return '#/spunti';
      if (route.theme !== 'Tutti') {
        return `#/categoria/${CATEGORY_TO_SLUG[route.theme]}`;
      }
      return '#/';
    }
    case 'articoli': {
      let base = '#/articoli';
      if (route.theme === 'Salvati') {
        base = '#/articoli/salvati';
      } else if (route.theme !== 'Tutti') {
        base = `#/articoli/categoria/${CATEGORY_TO_SLUG[route.theme]}`;
      }
      const trimmedQuery = route.query.trim();
      if (trimmedQuery) {
        const params = new URLSearchParams({ q: trimmedQuery });
        return `${base}?${params.toString()}`;
      }
      return base;
    }
    case 'articolo':
      return `#/articolo/${encodeURIComponent(route.slug)}`;
    case 'chi-scrive':
      return '#/chi-scrive';
  }
}

export function parseHashUrl(hash: string): AppRoute {
  const cleaned = hash.startsWith('#') ? hash.slice(1) : hash;
  const [rawPath, rawSearch = ''] = cleaned.split('?');
  const path = rawPath.replace(/\/+$/, '') || '/';
  const segments = path.split('/').filter(Boolean);

  const searchParams = new URLSearchParams(rawSearch);
  const query = searchParams.get('q') || '';

  if (segments.length === 0) {
    return { type: 'home', theme: 'Tutti' };
  }

  const [first, second, third] = segments;

  if (first === 'spunti') {
    return { type: 'home', theme: 'Tutti', jumpToNotes: true };
  }

  if (first === 'categoria' && second) {
    const category = SLUG_TO_CATEGORY[decodeURIComponent(second)];
    if (category) {
      return { type: 'home', theme: category };
    }
    return { type: 'home', theme: 'Tutti' };
  }

  if (first === 'articolo' && second) {
    return { type: 'articolo', slug: decodeURIComponent(second) };
  }

  if (first === 'articoli') {
    if (second === 'salvati') {
      return { type: 'articoli', theme: 'Salvati', query };
    }
    if (second === 'categoria' && third) {
      const category = SLUG_TO_CATEGORY[decodeURIComponent(third)];
      return {
        type: 'articoli',
        theme: category || 'Tutti',
        query,
      };
    }
    return { type: 'articoli', theme: 'Tutti', query };
  }

  if (first === 'chi-scrive') {
    return { type: 'chi-scrive' };
  }

  return { type: 'home', theme: 'Tutti' };
}
