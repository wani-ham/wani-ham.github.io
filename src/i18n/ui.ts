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
    'home.about': 'About',
    'home.experience': 'Experience',
    'home.languages': 'Languages',
    'home.outside': 'Outside work',
    'home.featured': 'Selected projects',
    'home.seeAll': 'All projects, as a map',
    'home.cv': 'Download CV (PDF)',
    'projects.title': 'Projects',
    'projects.subtitle': 'How my projects, themes and experiences connect. The map assembles itself in the order things happened.',
    'view.map': 'Map',
    'view.grid': 'Grid',
    'map.replay': 'Replay',
    'map.skip': 'Skip',
    'map.hint': 'Hover to see connections. Click a project to preview it, a theme to highlight its projects.',
    'kind.project': 'Project',
    'kind.theme': 'Theme',
    'kind.method': 'Method / tool',
    'kind.institution': 'Institution',
    'filter.all': 'All',
    'project.open': 'Open project',
    'project.back': 'All projects',
    'project.related': 'Related projects',
    'project.connected': 'Connected projects',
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
    'home.about': '소개',
    'home.experience': '경력',
    'home.languages': '언어',
    'home.outside': '그 밖에',
    'home.featured': '주요 프로젝트',
    'home.seeAll': '전체 프로젝트를 지도로 보기',
    'home.cv': '이력서 다운로드 (PDF)',
    'projects.title': '프로젝트',
    'projects.subtitle': '프로젝트, 주제, 경험이 어떻게 이어지는지 보여주는 지도입니다. 일이 일어난 순서대로 지도가 만들어집니다.',
    'view.map': '지도',
    'view.grid': '목록',
    'map.replay': '다시 보기',
    'map.skip': '건너뛰기',
    'map.hint': '마우스를 올리면 연결이 보입니다. 프로젝트를 클릭하면 미리보기가, 주제를 클릭하면 관련 프로젝트가 강조됩니다.',
    'kind.project': '프로젝트',
    'kind.theme': '주제',
    'kind.method': '방법 / 도구',
    'kind.institution': '기관',
    'filter.all': '전체',
    'project.open': '프로젝트 보기',
    'project.back': '전체 프로젝트',
    'project.related': '관련 프로젝트',
    'project.connected': '연결된 프로젝트',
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
    'home.about': 'À propos',
    'home.experience': 'Parcours',
    'home.languages': 'Langues',
    'home.outside': 'En dehors du travail',
    'home.featured': 'Projets choisis',
    'home.seeAll': 'Tous les projets, sous forme de carte',
    'home.cv': 'Télécharger le CV (PDF)',
    'projects.title': 'Projets',
    'projects.subtitle': 'Comment mes projets, thèmes et expériences se relient. La carte se construit dans l’ordre où les choses se sont passées.',
    'view.map': 'Carte',
    'view.grid': 'Grille',
    'map.replay': 'Rejouer',
    'map.skip': 'Passer',
    'map.hint': 'Survolez pour voir les liens. Cliquez sur un projet pour un aperçu, sur un thème pour mettre en avant ses projets.',
    'kind.project': 'Projet',
    'kind.theme': 'Thème',
    'kind.method': 'Méthode / outil',
    'kind.institution': 'Institution',
    'filter.all': 'Tous',
    'project.open': 'Voir le projet',
    'project.back': 'Tous les projets',
    'project.related': 'Projets liés',
    'project.connected': 'Projets liés',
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
