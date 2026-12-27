import type { Lang } from '../i18n/ui';

type T = Record<Lang, string>;
const same = (s: string): T => ({ en: s, ko: s, fr: s });

/* ------------------------------------------------------------------ *
 * The dust network at the end of the main page.
 *
 * Projects join by themselves: a node with `match` is linked to every
 * project whose themes, methods or institutions include one of those ids.
 * ------------------------------------------------------------------ */

export type NetworkNode = {
  id: string;
  label: T;
  note?: T; // one sentence, shown once the node is open
  main?: boolean; // shown around Taewan in the first view
  match?: string[]; // project themes, methods or institutions
  page?: string; // choosing the node goes straight to this page instead of zooming in
};

export const me = {
  label: { en: 'Me', ko: '나', fr: 'Moi' } satisfies T,
};

export const nodes: NetworkNode[] = [
  // Order matters a little: neighbours in this list sit apart in the first view.
  { id: 'paris', label: { en: 'Paris', ko: '파리', fr: 'Paris' },
    note: { en: 'Where I live and study now.', ko: '지금 살면서 공부하는 도시입니다.', fr: 'La ville où je vis et étudie aujourd’hui.' } },
  { id: 'quantum', main: true, match: ['quantum'], label: { en: 'Quantum', ko: '양자 기술', fr: 'Quantique' },
    note: { en: 'From running circuits on real hardware to the politics of who gets to build it.', ko: '실제 양자컴퓨터에서 회로를 돌리는 일부터, 누가 이 기술을 갖게 되는가의 정치까지.', fr: 'Des circuits exécutés sur de vraies machines à la question politique de qui les construit.' } },
  { id: 'education', main: true, label: { en: 'Education', ko: '학력', fr: 'Formation' },
    note: { en: 'Engineering in Seoul, then technology and global affairs in Paris.', ko: '서울에서 공학을, 파리에서 기술과 국제관계를 공부합니다.', fr: 'L’ingénierie à Séoul, puis la technologie et les affaires internationales à Paris.' } },
  { id: 'hobbies', main: true, label: { en: 'Hobbies', ko: '취미', fr: 'Loisirs' },
    note: { en: 'What I do away from the desk.', ko: '책상을 떠나서 하는 일들입니다.', fr: 'Ce que je fais loin du bureau.' } },
  { id: 'photography', label: { en: 'Photography', ko: '사진', fr: 'Photographie' },
    note: { en: 'Something I do outside work.', ko: '일 밖에서 꾸준히 하는 취미입니다.', fr: 'Une passion en dehors du travail.' } },
  { id: 'yonsei', match: ['yonsei'], label: { en: 'Yonsei', ko: '연세대', fr: 'Yonsei' },
    note: { en: 'Electrical and electronics engineering, with a minor in political science and international studies.', ko: '전기전자공학을 전공하고 정치외교학을 부전공했습니다.', fr: 'Génie électrique et électronique, avec une mineure en science politique et études internationales.' } },
  { id: 'disinformation', main: true, match: ['disinformation'], label: { en: 'Disinformation', ko: '허위정보', fr: 'Désinformation' },
    note: { en: 'How false claims spread, and what citizens can do about them.', ko: '거짓 주장이 어떻게 퍼지고, 시민이 무엇을 할 수 있는지를 다룹니다.', fr: 'Comment les fausses affirmations circulent, et ce que les citoyens peuvent y faire.' } },
  { id: 'osint', match: ['osint'], label: same('OSINT'),
    note: { en: 'Open-source investigation: working from evidence anyone can check.', ko: '공개출처정보 조사. 누구나 확인할 수 있는 근거로 작업합니다.', fr: 'L’enquête en sources ouvertes : partir de preuves que chacun peut vérifier.' } },
  { id: 'cinema', label: { en: 'Cinema', ko: '영화', fr: 'Cinéma' },
    note: { en: 'I joined Yonsei’s cinema club, Prometheus, in 2020.', ko: '2020년부터 연세대 영화 동아리 Prometheus와 함께했습니다.', fr: 'J’ai rejoint Prometheus, le ciné-club de Yonsei, en 2020.' } },
  { id: 'sciences-po', match: ['sciences-po'], label: { en: 'Sciences Po', ko: '시앙스포', fr: 'Sciences Po' },
    note: { en: 'Master’s in Technology & Global Affairs at PSIA, concentrating on Global Risk and European Studies.', ko: 'PSIA에서 기술과 국제관계 석사 과정을 밟으며 글로벌 리스크와 유럽학을 공부합니다.', fr: 'Master Technology & Global Affairs à PSIA, concentration Global Risk et études européennes.' } },
  { id: 'tech-policy', main: true, label: { en: 'Tech policy', ko: '기술 정책', fr: 'Politique tech' },
    note: { en: 'How governments, standards and trade decide which technologies get to grow.', ko: '정부와 표준, 무역이 어떤 기술의 성장을 좌우하는지 살펴봅니다.', fr: 'Comment les États, les normes et le commerce décident des technologies qui peuvent grandir.' } },
  { id: 'geopolitics', match: ['geoeconomics'], label: { en: 'Geopolitics', ko: '지정학', fr: 'Géopolitique' },
    note: { en: 'Technology and trade as instruments of state power.', ko: '국가 권력의 수단이 된 기술과 무역을 봅니다.', fr: 'La technologie et le commerce comme instruments de puissance.' } },
  { id: 'qiskit', match: ['qiskit'], label: same('Qiskit'),
    note: { en: 'The toolkit I use to write and run quantum circuits.', ko: '양자 회로를 짜고 실행할 때 쓰는 도구입니다.', fr: 'L’outil avec lequel j’écris et j’exécute des circuits quantiques.' } },
  { id: 'clarinet', label: { en: 'Clarinet', ko: '클라리넷', fr: 'Clarinette' },
    note: { en: 'I play classical clarinet.', ko: '클래식 클라리넷을 연주합니다.', fr: 'Je joue de la clarinette classique.' } },
  { id: 'ai', main: true, match: ['ai', 'deep-rl'], label: { en: 'AI', ko: '인공지능', fr: 'IA' },
    note: { en: 'From training agents to how the news covers data centres.', ko: '에이전트를 학습시키는 일부터 데이터센터를 다루는 언론 보도까지.', fr: 'De l’entraînement d’agents à la façon dont la presse parle des centres de données.' } },
  { id: 'seoul', label: { en: 'Seoul', ko: '서울', fr: 'Séoul' },
    note: { en: 'Where I studied engineering and interned before Paris.', ko: '파리에 오기 전 공학을 공부하고 인턴으로 일한 도시입니다.', fr: 'La ville où j’ai étudié l’ingénierie et fait un stage avant Paris.' } },
  { id: 'writing', main: true, page: '/projects/writing/', match: ['policy-analysis', 'media-analysis'], label: { en: 'Writing', ko: '글쓰기', fr: 'Écriture' },
    note: { en: 'Research and policy analysis on technology and power.', ko: '기술과 권력에 관한 연구와 정책 분석을 씁니다.', fr: 'Recherche et analyse de politiques publiques sur la technologie et le pouvoir.' } },
  { id: 'swimming', label: { en: 'Swimming', ko: '수영', fr: 'Natation' },
    note: { en: 'One of the two sports I keep up, with table tennis.', ko: '탁구와 함께 즐기는 운동입니다.', fr: 'L’un de mes deux sports, avec le tennis de table.' } },

  // Smaller nodes that appear only after zooming in. Entries from profile.ts take their text from there.
  { id: 'tifa', label: { en: 'Tokyo Foto Awards', ko: '도쿄 국제 사진상', fr: 'Tokyo Foto Awards' },
    note: { en: 'Honorable Mention, Tokyo International Foto Awards 2024.', ko: '2024 도쿄 국제 사진상(TIFA) 가작.', fr: 'Mention honorable, Tokyo International Foto Awards 2024.' } },
  { id: 'french', label: { en: 'French', ko: '프랑스어', fr: 'Français' },
    note: { en: 'Intermediate, B1–B2.', ko: '중급, B1–B2.', fr: 'Niveau intermédiaire, B1–B2.' } },
  { id: 'table-tennis', label: { en: 'Table tennis', ko: '탁구', fr: 'Tennis de table' },
    note: { en: 'My other sport, next to swimming.', ko: '수영과 함께 즐기는 운동입니다.', fr: 'Mon autre sport, avec la natation.' } },
  { id: 'security', match: ['security'], label: { en: 'Security', ko: '안보', fr: 'Sécurité' },
    note: { en: 'Conflict, hybrid threats and wargaming.', ko: '분쟁, 하이브리드 위협, 워게임을 다룹니다.', fr: 'Conflits, menaces hybrides et wargames.' } },
  { id: 'unesco', label: same('UNESCO') },
  { id: 'ibm-qgss', label: { en: 'IBM Summer School', ko: 'IBM 여름학교', fr: 'École d’été IBM' } },
  { id: 'qiya', label: same('QIYA') },
  { id: 'qisca', label: same('QISCA') },
  { id: 'prometheus', label: same('Prometheus') },
  { id: 'cyber-assoc', label: { en: 'Cybersecurity Association', ko: '사이버보안 학회', fr: 'Association cybersécurité' } },
];

/** Links that project data does not already give. */
export const links: [string, string][] = [
  ['education', 'yonsei'], ['education', 'sciences-po'], ['education', 'paris'], ['education', 'seoul'],
  ['tech-policy', 'geopolitics'], ['tech-policy', 'security'], ['tech-policy', 'unesco'], ['tech-policy', 'quantum-diplomacy'],
  ['hobbies', 'photography'], ['hobbies', 'cinema'], ['hobbies', 'swimming'], ['hobbies', 'clarinet'],
  ['paris', 'sciences-po'], ['paris', 'french'],
  ['seoul', 'yonsei'], ['seoul', 'unesco'],
  ['yonsei', 'quantum'], ['yonsei', 'qiya'], ['yonsei', 'qisca'], ['yonsei', 'prometheus'],
  ['sciences-po', 'cyber-assoc'], ['sciences-po', 'owl-extension'], ['sciences-po', 'disinformation'], ['sciences-po', 'geopolitics'],
  ['quantum', 'qiskit'], ['quantum', 'qiya'], ['quantum', 'qisca'], ['quantum', 'ibm-qgss'], ['qiskit', 'ibm-qgss'],
  ['qiya', 'qaoa-research'], ['cyber-assoc', 'wargame'],
  ['disinformation', 'osint'],
  ['cinema', 'prometheus'], ['photography', 'tifa'], ['swimming', 'table-tennis'],
  ['photography', 'cinema'],
];

/** Short names for projects, because full titles do not fit in the dust. Without one, the title is used. */
export const projectLabels: Record<string, T> = {
  'capstone-drl': { en: 'DDPG capstone', ko: 'DDPG 졸업 프로젝트', fr: 'Projet DDPG' },
  'qaoa-research': { en: 'QAOA on 127 qubits', ko: '127큐비트 QAOA', fr: 'QAOA sur 127 qubits' },
  'qaoa-portfolio': { en: 'Quantum portfolio', ko: '양자 포트폴리오', fr: 'Portefeuille quantique' },
  'quantum-diplomacy': { en: 'Quantum diplomacy', ko: '양자 외교', fr: 'Diplomatie quantique' },
  vigie: same('Vigie'),
  'owl-extension': same('Vigie-O'),
  'disinfo-hackathon': { en: 'Flagging short videos', ko: '숏폼 영상 신고', fr: 'Signaler des vidéos' },
  'narrative-factory': same('Narrative Factory'),
  groundtruth: same('GroundTruth'),
  'chips-geoeconomics': { en: 'Chips as a weapon', ko: '무기가 된 반도체', fr: 'Les puces comme arme' },
  'heatwave-ai-media': { en: 'Heatwaves and AI', ko: '폭염과 AI', fr: 'Canicules et IA' },
  wargame: { en: 'Wargame', ko: '워게임', fr: 'Wargame' },
};
