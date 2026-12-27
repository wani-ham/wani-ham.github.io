import type { Lang } from '../i18n/ui';

type T = Record<Lang, string>;

/* ------------------------------------------------------------------ *
 * The Writing page (/projects/writing/): articles grouped by theme.
 * Add an article to a section below, or add a section for a new theme.
 * The full text goes in src/content/writing/<slug>.md.
 * Articles do not appear one by one in the dust network.
 * ------------------------------------------------------------------ */

export type Article = {
  slug: string; // file name of the text, and the page address
  title: string; // as published
  lang: Lang; // language the article is written in
  date: string; // 'YYYY-MM-DD'
  publisher: string;
  url: string;
  summary: T;
};

const apdi = { publisher: 'Asia-Pacific Democracy Incubator', url: 'https://www.democracyincubator.org/' };

export const writing: { theme: T; articles: Article[] }[] = [
  {
    theme: { en: 'AI and security', ko: 'AI와 안보', fr: 'IA et sécurité' },
    articles: [
      {
        ...apdi,
        slug: 'ai-non-proliferation',
        title: 'Do We Need AI Non-Proliferation?',
        lang: 'en',
        date: '2026-02-28',
        summary: {
          en: 'AI is often compared to nuclear weapons. I look at where the comparison holds, where it breaks down, and why the world needs an international agency for AI.',
          ko: 'AI는 흔히 핵무기에 비유됩니다. 이 비유가 어디까지 맞고 어디서 어긋나는지, 그리고 왜 AI를 위한 국제기구가 필요한지 살펴봅니다.',
          fr: 'On compare souvent l’IA aux armes nucléaires. J’examine où la comparaison tient, où elle s’effondre, et pourquoi il faut une agence internationale de l’IA.',
        },
      },
    ],
  },
  {
    theme: { en: 'Technology governance', ko: '기술 거버넌스', fr: 'Gouvernance des technologies' },
    articles: [
      {
        ...apdi,
        slug: 'strategic-pivot',
        title: 'The Strategic Pivot: How U.S. Realism in Tech-Governance Redefines South Korea’s Role',
        lang: 'en',
        date: '2026-01-24',
        summary: {
          en: 'The US is leaving dozens of international organisations while keeping its hold on those that set technology standards. I argue that South Korea should help write those rules, as a middle power between the US, the EU and China.',
          ko: '미국은 수십 개의 국제기구에서 탈퇴하면서도 기술 표준을 정하는 기구에서는 영향력을 지키고 있습니다. 한국이 미국, EU, 중국 사이의 중견국으로서 이 규칙을 만드는 데 적극 참여해야 한다고 주장합니다.',
          fr: 'Les États-Unis quittent des dizaines d’organisations internationales, mais gardent la main sur celles qui fixent les normes technologiques. Je défends l’idée que la Corée du Sud doit participer à l’écriture de ces règles, en puissance moyenne entre les États-Unis, l’UE et la Chine.',
        },
      },
    ],
  },
];
