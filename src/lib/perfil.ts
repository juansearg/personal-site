import es from '../data/perfil.publico.json';
import en from '../data/perfil.publico.en.json';
import type { Lang } from '../i18n/utils';

export interface Perfil {
  name: string;
  role: string;
  roles: string[];
  tagline: string;
  location: string;
  availability: string;
  contact: { email: string; linkedin: string; github: string };
  summary: string;
  stats: { value: string; label: string }[];
  experience: {
    role: string;
    company: string;
    period: string;
    current: boolean;
    location?: string;
    highlights: string[];
  }[];
  education: {
    title: string;
    institution: string;
    period: string;
    detail?: string;
    link?: string;
  }[];
  skills: { group: string; items: string[] }[];
  talks: {
    title: string;
    event: string;
    organizer: string;
    place: string;
    role: string;
    link: string;
    detail: string;
  }[];
  languages: { language: string; level: string }[];
}

export function getPerfil(lang: Lang): Perfil {
  return (lang === 'en' ? en : es) as Perfil;
}
