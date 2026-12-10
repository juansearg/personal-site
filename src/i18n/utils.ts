import { ui, type UIKey } from './ui';

export type Lang = keyof typeof ui;
export const defaultLang: Lang = 'es';

export const routes = {
  home: { es: '/', en: '/en/' },
  projects: { es: '/proyectos/', en: '/en/projects/' },
  about: { es: '/sobre-mi/', en: '/en/about/' },
  notes: { es: '/notas/', en: '/en/notes/' },
  cv: { es: '/cv/', en: '/en/cv/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
} as const;

export type RouteKey = keyof typeof routes;

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first === 'en' ? 'en' : 'es';
}

export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}

export function route(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function projectPath(lang: Lang, slug: string): string {
  return lang === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`;
}

export function notePath(lang: Lang, slug: string): string {
  return lang === 'es' ? `/notas/${slug}/` : `/en/notes/${slug}/`;
}

export function alternatePath(lang: Lang, slug: string, type: 'project' | 'note'): string {
  const target = otherLang(lang);
  return type === 'project' ? projectPath(target, slug) : notePath(target, slug);
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-AR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
