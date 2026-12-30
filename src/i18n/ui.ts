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
    'home.cv': 'View my CV (PDF)',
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
    'meta.homeTitle': 'Taewan HAM · Engineer in technology and global affairs',
    'meta.homeDescription': 'Engineer and Sciences Po master’s student working on how AI and quantum technologies grow, reach new markets and earn public trust.',
    'meta.projectsDescription': 'Projects by Taewan HAM in AI, quantum computing, fact-checking and technology policy: research, hackathon builds and released tools.',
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
    'home.cv': '이력서 보기 (PDF)',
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
    'meta.homeTitle': '함태완 Taewan HAM · 기술과 국제관계',
    'meta.homeDescription': '전기전자공학을 전공하고 시앙스포에서 기술과 국제관계를 공부하는 함태완입니다. 인공지능과 양자 기술이 시장을 만들고 사회의 신뢰를 얻는 과정을 탐구합니다.',
    'meta.projectsDescription': '함태완의 프로젝트: 인공지능, 양자컴퓨팅, 팩트체크, 기술 정책 분야의 연구와 해커톤 결과물, 직접 출시한 도구를 모았습니다.',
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
    'home.cv': 'Voir mon CV (PDF)',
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
    'meta.homeTitle': 'Taewan HAM · Ingénieur, technologie et affaires mondiales',
    'meta.homeDescription': 'Ingénieur et étudiant à Sciences Po, je travaille sur la façon dont l’IA et le quantique se développent, trouvent leurs marchés et gagnent la confiance.',
    'meta.projectsDescription': 'Les projets de Taewan HAM en IA, informatique quantique, vérification des faits et politique technologique : recherche, hackathons et outils publiés.',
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
