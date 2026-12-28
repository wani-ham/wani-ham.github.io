import type { Lang } from '../i18n/ui';

type T = Record<Lang, string>;

/* ------------------------------------------------------------------ *
 * Everything about you that is not a project lives in this file.
 * ------------------------------------------------------------------ */

export const person = {
  // The same in every language; the home page shows the other two below it.
  name: { en: 'Taewan HAM', ko: 'Taewan HAM', fr: 'Taewan HAM' } satisfies T,
  nameHangul: '함태완',
  nameHanja: '咸泰完',
  // \n starts a new line. *Stars* underline a key phrase.
  tagline: {
    en: 'I was trained as an engineer.\nNow I work in the space between emerging technologies and the societies they land in. I want to answer the question of how technologies like quantum and AI can *grow, reach new markets, and earn the trust to stay there*.\nI believe that is how *innovation becomes progress*.',
    ko: '제 출발은 엔지니어였습니다.\n하지만 지금 제 관심은 과학기술 자체보다 그 기술이 우리 사회와 만나는 과정에 있습니다. 인공지능이나 양자 기술이 어떻게 성장해 *새로운 시장을 만들고, 공동체의 신뢰를 얻어* 지속 가능한 변화를 만들 수 있을지 그 답을 찾고 있습니다.\n*혁신이 세상의 진보가 되는* 가능성에 이바지하고 싶습니다.',
    fr: 'J’ai une formation d’ingénieur.\nAujourd’hui, je travaille à la rencontre des technologies émergentes et des sociétés qui les accueillent. Je veux comprendre comment des technologies comme le quantique et l’IA peuvent *se développer, atteindre de nouveaux marchés et gagner la confiance nécessaire pour y rester*.\nJe crois que c’est ainsi que *l’innovation devient progrès*.',
  } satisfies T,
  // Small line under the tagline. Leave a language empty ('') to hide it.
  nameMeaning: {
    en: 'My parents gave me a Korean name that means peace, generosity, and completeness. I try to live up to it.',
    ko: '',
    fr: 'Mes parents m’ont donné un prénom coréen qui signifie paix, générosité et plénitude. J’essaie d’en être digne.',
  } satisfies T,
  // [text](project-file-name) links to that project's page, or stays plain text until the project has one.
  about: {
    en: [
      'I studied Electrical and Electronics Engineering at Yonsei University, with a minor in Political Science and International Studies. There I specialized in [telecommunications](capstone-drl), AI and [Quantum Informatics](qaoa-research). It taught me what these technologies can do, and how far they still have to go.',
      'At the Korean National Commission for UNESCO, I saw emerging issues from the policy side. I am now in Paris for a master’s in Technology & Global Affairs at Sciences Po Paris.',
      'I like taking ideas out of the classroom. I built and released a [browser extension](owl-extension) that gives viewers context on political videos. I also co-founded [Vigie](vigie), a citizen fact-checking platform that won a challenge at the Adopt AI summit hackathon.',
      'I want to bring these together: understanding a technology, finding who needs it, and working with the institutions that shape its future.',
    ],
    ko: [
      '연세대학교에서 전기전자공학을 전공하고 정치외교학을 부전공했습니다. 그중에서도 [통신](capstone-drl), 인공지능, [양자정보](qaoa-research)를 중점적으로 공부했습니다. 이 기술들이 무엇을 할 수 있는지, 그리고 아직 얼마나 더 나아가야 하는지를 배웠습니다.',
      '유네스코한국위원회에서는 새롭게 떠오르는 의제들을 정책의 관점에서 접했습니다. 지금은 파리 시앙스포에서 기술과 국제관계(Technology & Global Affairs) 석사 과정을 밟고 있습니다.',
      '저는 아이디어를 강의실 밖으로 꺼내는 일을 좋아합니다. 정치 영상을 보는 사람에게 맥락을 제공하는 [브라우저 확장 프로그램](owl-extension)을 직접 만들어 출시했습니다. Adopt AI 서밋 해커톤의 한 챌린지에서 우승한 시민 참여형 팩트체크 플랫폼 [Vigie](vigie)도 공동 창립했습니다.',
      '기술을 이해하고, 그 기술이 필요한 사람을 찾고, 기술의 미래를 만들어 가는 기관들과 협력하는 일. 이 모두를 하나로 잇고 싶습니다.',
    ],
    fr: [
      'J’ai étudié le génie électrique et électronique à l’université Yonsei, avec une mineure en science politique et études internationales. Je m’y suis spécialisé en [télécommunications](capstone-drl), en IA et en [informatique quantique](qaoa-research). J’y ai appris ce que ces technologies savent faire, et le chemin qui leur reste à parcourir.',
      'À la Commission nationale coréenne pour l’UNESCO, j’ai abordé des enjeux émergents sous l’angle des politiques publiques. Je suis aujourd’hui à Paris, en master Technology & Global Affairs à Sciences Po Paris.',
      'J’aime faire sortir les idées de la salle de cours. J’ai conçu et publié une [extension de navigateur](owl-extension) qui apporte du contexte aux vidéos politiques. J’ai aussi cofondé [Vigie](vigie), une plateforme citoyenne de vérification des faits, lauréate d’un défi au hackathon du sommet Adopt AI.',
      'Je veux réunir tout cela : comprendre une technologie, trouver ceux qui en ont besoin et travailler avec les institutions qui façonnent son avenir.',
    ],
  } satisfies Record<Lang, string[]>,
  languages: {
    en: 'Korean (native) · English (fluent, C2) · French (intermediate, B1) · Japanese (elementary, A2)',
    ko: '한국어 (모국어) · 영어 (유창, C2) · 프랑스어 (중급, B1) · 일본어 (초급, A2)',
    fr: 'Coréen (langue maternelle) · anglais (courant, C2) · français (intermédiaire, B1) · japonais (élémentaire, A2)',
  } satisfies T,
  outside: {
    en: 'Photography (Honorable Mention, Tokyo International Foto Awards 2024), cinema, classical clarinet, swimming and table tennis.',
    ko: '사진 (2024 도쿄 국제 사진상 가작), 영화, 클래식 클라리넷, 수영, 탁구.',
    fr: 'Photographie (mention honorable aux Tokyo International Foto Awards 2024), cinéma, clarinette classique, natation et tennis de table.',
  } satisfies T,
  // Leave a field empty ('') to hide it.
  contact: {
    email: 'taewan.ham@sciencespo.fr',
    linkedin: 'https://www.linkedin.com/in/taewan-ham',
    github: '',
  },
};

/* Experience: shown on Home and on project pages. --- */
export type Experience = {
  id: string; // also the node id used in project frontmatter `institutions:`
  kind: 'education' | 'work' | 'association';
  org: T;
  role: T;
  start: string; // 'YYYY-MM'
  end?: string; // 'YYYY-MM', omit if ongoing
  showOnHome?: boolean;
};

export const experiences: Experience[] = [
  {
    id: 'sciences-po',
    kind: 'education',
    org: { en: 'Sciences Po, Paris', ko: '시앙스포 (파리)', fr: 'Sciences Po, Paris' },
    role: {
      en: 'Master in Technology & Global Affairs, PSIA · Global Risk and European Studies',
      ko: '기술과 국제관계 석사, PSIA · 글로벌 리스크 및 유럽학',
      fr: 'Master Technology & Global Affairs, PSIA · Global Risk et études européennes',
    },
    start: '2026-09',
    showOnHome: true,
  },
  {
    id: 'ibm-qgss',
    kind: 'education',
    org: { en: 'IBM Quantum Global Summer School', ko: 'IBM 퀀텀 글로벌 여름학교', fr: 'IBM Quantum Global Summer School' },
    role: {
      en: 'Circuits, algorithms and noise mitigation in Qiskit · Quantum Fundamentals badge',
      ko: 'Qiskit 기반 회로·알고리즘·노이즈 완화 · Quantum Fundamentals 인증',
      fr: 'Circuits, algorithmes et atténuation du bruit avec Qiskit · badge Quantum Fundamentals',
    },
    start: '2026-07',
    end: '2026-08',
    showOnHome: true,
  },
  {
    id: 'unesco',
    kind: 'work',
    org: {
      en: 'Korean National Commission for UNESCO',
      ko: '유네스코한국위원회',
      fr: 'Commission nationale coréenne pour l’UNESCO',
    },
    role: {
      en: 'Intern, UNESCO Policy and Agenda Center',
      ko: '인턴, 유네스코 정책·의제 센터',
      fr: 'Stagiaire, UNESCO Policy and Agenda Center',
    },
    start: '2024-09',
    end: '2024-12',
    showOnHome: true,
  },
  {
    id: 'rok-army',
    kind: 'work',
    org: { en: 'Republic of Korea Army', ko: '대한민국 육군', fr: 'Armée de la République de Corée' },
    role: {
      en: 'Sergeant, 37th Infantry Division · English translator and logistics coordinator',
      ko: '병장, 제37보병사단 · 영어 통역 및 군수 담당',
      fr: 'Sergent, 37e division d’infanterie · traducteur anglais et coordinateur logistique',
    },
    start: '2021-02',
    end: '2022-08',
    showOnHome: true,
  },
  {
    id: 'yonsei',
    kind: 'education',
    org: { en: 'Yonsei University, Seoul', ko: '연세대학교', fr: 'Université Yonsei, Séoul' },
    role: {
      en: 'B.S. Electrical & Electronics Engineering, minor in Political Science and International Studies',
      ko: '전기전자공학 학사, 정치외교학 부전공',
      fr: 'Licence en génie électrique et électronique, mineure en science politique et études internationales',
    },
    start: '2020-03',
    end: '2026-08',
    showOnHome: true,
  },
  {
    id: 'qiya',
    kind: 'association',
    org: { en: 'QIYA', ko: 'QIYA', fr: 'QIYA' },
    role: {
      en: 'Quantum Informatics at Yonsei Academy',
      ko: '연세대 양자정보학회',
      fr: 'Association d’informatique quantique, Yonsei',
    },
    start: '2025-08',
    end: '2026-08',
    showOnHome: true,
  },
  {
    id: 'qisca',
    kind: 'association',
    org: { en: 'QISCA', ko: 'QISCA', fr: 'QISCA' },
    role: {
      en: 'Korean inter-university quantum student network',
      ko: '전국 대학생 양자 연합',
      fr: 'Réseau inter-universitaire coréen d’étudiants en quantique',
    },
    start: '2025-09',
    showOnHome: true,
  },
  {
    id: 'prometheus',
    kind: 'association',
    org: { en: 'Prometheus', ko: 'Prometheus', fr: 'Prometheus' },
    role: {
      en: 'Cinema club, Yonsei University',
      ko: '연세대학교 영화 동아리',
      fr: 'Ciné-club, université Yonsei',
    },
    start: '2020-03',
    showOnHome: true,
  },
  {
    id: 'cyber-assoc',
    kind: 'association',
    org: {
      en: 'Sciences Po Cybersecurity Association',
      ko: '시앙스포 사이버보안 학회',
      fr: 'Association cybersécurité de Sciences Po',
    },
    role: { en: 'Wargame Team Officer', ko: '워게임 팀 임원', fr: 'Responsable de l’équipe wargame' },
    start: '2026-10',
    showOnHome: true,
  },
];

/* Themes: tags and filters. Methods: tags on project pages. --------- */
export const themes: Record<string, T> = {
  quantum: { en: 'Quantum technology', ko: '양자 기술', fr: 'Technologies quantiques' },
  disinformation: {
    en: 'Disinformation and Democratic Sovereignty',
    ko: '허위정보와 민주적 주권',
    fr: 'Désinformation et souveraineté démocratique',
  },
  geoeconomics: { en: 'Geopolitics', ko: '지정학', fr: 'Géopolitique' },
  security: { en: 'Security & conflict', ko: '안보와 분쟁', fr: 'Sécurité et conflits' },
  'east-asia': { en: 'East Asia', ko: '동아시아', fr: 'Asie de l’Est' },
  ai: { en: 'AI', ko: '인공지능', fr: 'Intelligence artificielle' },
};

export const methods: Record<string, T> = {
  qiskit: { en: 'Qiskit', ko: 'Qiskit', fr: 'Qiskit' },
  'deep-rl': { en: 'Deep reinforcement learning', ko: '심층 강화학습', fr: 'Apprentissage par renforcement profond' },
  'quantum-optimization': { en: 'Quantum optimisation', ko: '양자 최적화', fr: 'Optimisation quantique' },
  'browser-extension': { en: 'Browser extension', ko: '브라우저 확장 프로그램', fr: 'Extension de navigateur' },
  'market-research': { en: 'Market research', ko: '시장 조사', fr: 'Étude de marché' },
  'fact-checking': { en: 'Fact-checking', ko: '팩트체크', fr: 'Vérification des faits' },
  osint: { en: 'OSINT', ko: 'OSINT', fr: 'OSINT' },
  'game-design': { en: 'Game design', ko: '게임 디자인', fr: 'Game design' },
  'media-analysis': { en: 'Media analysis', ko: '미디어 분석', fr: 'Analyse des médias' },
  'policy-analysis': { en: 'Policy analysis', ko: '정책 분석', fr: 'Analyse de politiques publiques' },
  wargaming: { en: 'Wargaming', ko: '워게임', fr: 'Wargaming' },
  'topic-modeling': { en: 'Topic modelling', ko: '토픽 모델링', fr: 'Modélisation thématique' },
  'discourse-analysis': { en: 'Discourse analysis', ko: '담론 분석', fr: 'Analyse du discours' },
};
