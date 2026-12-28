export const languages = {
  en: { short: 'EN', name: 'English' },
  ko: { short: '한', name: '한국어' },
  fr: { short: 'FR', name: 'Français' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
export const otherLangs: Lang[] = ['ko', 'fr'];

const ui = {
  en: {
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.darkMode': 'Dark mode',
    'home.about': 'About',
    'home.education': 'Education',
    'home.experience': 'Experience',
    'home.languages': 'Languages',
    'home.outside': 'Outside work',
    'home.featured': 'Selected projects',
    'home.seeAll': 'All projects',
    'home.previous': 'Previous projects',
    'home.next': 'Next projects',
    'home.cv': 'Download CV (PDF)',
    'home.linkedin': 'Add me on LinkedIn',
    'network.title': 'How it all connects',
    'network.hint': 'Choose a cluster to zoom in. Drag to turn.',
    'network.open': 'Read about the project',
    'projects.title': 'Projects',
    'writing.title': 'Writing',
    'writing.subtitle': 'Articles on technology, power and society, grouped by theme.',
    'writing.original': 'First published by',
    'writing.open': 'See my articles',
    'projects.subtitle': 'Everything so far. Filter by theme.',
    'filter.all': 'All',
    'project.back': 'All projects',
    'project.related': 'Related projects',
    'project.notTranslated': 'This page is not translated yet, so it is shown in English.',
    'project.role': 'My role',
    'project.links': 'Links',
    'status.done': 'Completed',
    'status.ongoing': 'In progress',
    'status.planned': 'Planned',
    'footer.contact': 'Contact',
    'date.present': 'present',
  },
  ko: {
    'nav.home': '홈',
    'nav.projects': '프로젝트',
    'nav.darkMode': '다크 모드',
    'home.about': '소개',
    'home.education': '학력',
    'home.experience': '경력',
    'home.languages': '언어',
    'home.outside': '그 밖에',
    'home.featured': '주요 프로젝트',
    'home.seeAll': '전체 프로젝트',
    'home.previous': '이전 프로젝트',
    'home.next': '다음 프로젝트',
    'home.cv': '이력서 다운로드 (PDF)',
    'home.linkedin': 'LinkedIn에서 1촌 맺기',
    'network.title': '서로 이어진 것들',
    'network.hint': '점 무리를 누르면 확대되고, 끌면 돌아갑니다.',
    'network.open': '프로젝트 자세히 보기',
    'projects.title': '프로젝트',
    'writing.title': '글',
    'writing.subtitle': '기술과 권력, 사회에 관해 쓴 글을 주제별로 모았습니다.',
    'writing.original': '최초 게재:',
    'writing.open': '글 목록 보기',
    'projects.subtitle': '지금까지의 모든 프로젝트입니다. 주제별로 골라 볼 수 있습니다.',
    'filter.all': '전체',
    'project.back': '전체 프로젝트',
    'project.related': '관련 프로젝트',
    'project.notTranslated': '아직 번역되지 않은 페이지라 영어로 표시됩니다.',
    'project.role': '맡은 역할',
    'project.links': '링크',
    'status.done': '완료',
    'status.ongoing': '진행 중',
    'status.planned': '계획',
    'footer.contact': '연락처',
    'date.present': '현재',
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.projects': 'Projets',
    'nav.darkMode': 'Mode sombre',
    'home.about': 'À propos',
    'home.education': 'Formation',
    'home.experience': 'Expérience',
    'home.languages': 'Langues',
    'home.outside': 'En dehors du travail',
    'home.featured': 'Projets choisis',
    'home.seeAll': 'Tous les projets',
    'home.previous': 'Projets précédents',
    'home.next': 'Projets suivants',
    'home.cv': 'Télécharger le CV (PDF)',
    'home.linkedin': 'Ajoutez-moi sur LinkedIn',
    'network.title': 'Comment tout se relie',
    'network.hint': 'Choisissez un nuage pour zoomer. Faites glisser pour tourner.',
    'network.open': 'Lire la page du projet',
    'projects.title': 'Projets',
    'writing.title': 'Écrits',
    'writing.subtitle': 'Mes articles sur la technologie, le pouvoir et la société, classés par thème.',
    'writing.original': 'Publié d’abord par',
    'writing.open': 'Voir mes articles',
    'projects.subtitle': 'Tous mes projets à ce jour. Filtrez-les par thème.',
    'filter.all': 'Tous',
    'project.back': 'Tous les projets',
    'project.related': 'Projets liés',
    'project.notTranslated': 'Cette page n’est pas encore traduite ; elle s’affiche en anglais.',
    'project.role': 'Mon rôle',
    'project.links': 'Liens',
    'status.done': 'Terminé',
    'status.ongoing': 'En cours',
    'status.planned': 'Prévu',
    'footer.contact': 'Contact',
    'date.present': 'aujourd’hui',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui.en[key];
}

/** Prefix a site path with the base URL and language. `path` is language-free, e.g. '/projects/'. */
export function localizedHref(path: string, lang: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  return `${base}${prefix}${path}`;
}

export function assetHref(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

export function formatMonth(date: Date | undefined, lang: Lang): string {
  if (!date) return '';
  return new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'short', timeZone: 'UTC' }).format(date);
}

/** '2026-02-28' → 'February 28, 2026' in the page language. */
export function formatDay(date: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
}
