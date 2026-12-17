export type {
  About,
  Achievement,
  Award,
  Contact,
  ContactIcon,
  ContactIconKey,
  Education,
  LocalizedText,
  Locale,
  ProfileSummary,
  Publication,
  SectionLink,
  SiteMeta,
  WorkExperience,
} from './types';

import type { LocalizedText, Locale, ContactIcon, ContactIconKey, SiteMeta, SectionLink, ProfileSummary, About, Publication, Award, Achievement, Education, WorkExperience, Contact } from './types';

export const resolveLocalizedText = (text: LocalizedText, locale: Locale) =>
  locale === 'en' ? text.en ?? text.ja : text.ja;

// 'ja' exactly when resolveLocalizedText falls back to Japanese on the English page (same `??` condition).
export const fallbackLang = (text: LocalizedText, locale: Locale) =>
  locale === 'en' && text.en == null ? 'ja' : undefined;

export const contactIcons: Record<ContactIconKey, ContactIcon> = {
  mail: {
    type: 'stroke',
    d: 'M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75',
    strokeWidth: 1.5,
  },
  x: {
    type: 'fill',
    d: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  // Simple Icons (CC0 1.0), viewBox 0 0 24 24
  github: {
    type: 'fill',
    d: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  // Heroicons "code-bracket" (MIT): Simple Icons has no AtCoder logo
  atcoder: {
    type: 'stroke',
    d: 'M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5',
    strokeWidth: 1.5,
  },
  // Heroicons "chart-bar" (MIT): the Simple Icons Kaggle logo is a wordmark, unreadable at icon size
  kaggle: {
    type: 'stroke',
    d: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z',
    strokeWidth: 1.5,
  },
};

export const siteUrl = 'https://reo-kambayashi.github.io';

export const siteMeta: SiteMeta = {
  title: {
    ja: '神林励旺 (Reo Kambayashi) | 東北大学 自然言語処理',
    en: 'Reo Kambayashi (神林励旺) | NLP, Tohoku University',
  },
  description: {
    ja: '神林励旺の研究テーマ、発表、経歴、連絡先をまとめた研究者プロフィールページ',
    en: "Research profile page summarizing Reo Kambayashi's research interests, presentations, background, and contact information",
  },
};

export const layoutContent = {
  navAriaLabel: {
    ja: 'ページ内ナビゲーション',
    en: 'Page navigation',
  },
  languageSwitcherLabel: {
    ja: '言語切替',
    en: 'Language switcher',
  },
  japaneseLabel: {
    ja: '日本語',
    en: '日本語',
  },
  englishLabel: {
    ja: 'English',
    en: 'English',
  },
};

export const sectionLinks: SectionLink[] = [
  { href: '#about', label: { ja: 'プロフィール', en: 'Profile' } },
  { href: '#research', label: { ja: '研究発表', en: 'Presentations' } },
  { href: '#awards', label: { ja: '受賞', en: 'Awards' } },
  { href: '#achievements', label: { ja: '実績', en: 'Achievements' } },
  { href: '#education', label: { ja: '経歴', en: 'Background' } },
  { href: '#contact', label: { ja: '連絡先', en: 'Contact' } },
];

export const profileSummary: ProfileSummary = {
  name: {
    ja: '神林励旺',
    en: 'Reo Kambayashi',
  },
  selfName: '神林 励旺',
  heroKicker: {
    ja: 'プロフィール',
    en: 'Profile',
  },
  heroMarkLabel: {
    ja: '坂口・乾研究室',
    en: 'Natural Language Processing Laboratory',
  },
  heroLogoAlt: {
    ja: 'Tohoku NLP Group',
    en: 'Tohoku NLP Group',
  },
  affiliationLabel: {
    ja: '所属',
    en: 'Affiliation',
  },
  affiliationValue: {
    ja: '東北大学大学院情報科学研究科 修士課程1年',
    en: 'First-year master\'s student, Department of System Information Sciences, Graduate School of Information Sciences, Tohoku University',
  },
  researchAreaLabel: {
    ja: '研究分野',
    en: 'Research Area',
  },
  researchAreaValue: {
    ja: '自然言語処理',
    en: 'Natural Language Processing',
  },
  basicInfoLabel: {
    ja: '基本情報',
    en: 'Basic information',
  },
};

export const about: About = {
  heading: {
    ja: 'プロフィール',
    en: 'Profile',
  },
  description: {
    ja: '東北大学大学院情報科学研究科の修士課程1年です。',
    en: 'I am a first-year master\'s student in the Department of System Information Sciences, Graduate School of Information Sciences, Tohoku University.',
  },
  membershipPrefix: {
    ja: '',
    en: 'I am a member of ',
  },
  membershipSuffix: {
    ja: 'に所属しています。',
    en: '.',
  },
  group: {
    name: 'Tohoku NLP Group',
    href: 'https://www.nlp.ecei.tohoku.ac.jp/',
  },
};

export const publicationSectionContent = {
  heading: {
    ja: '研究発表',
    en: 'Presentations',
  },
  empty: {
    ja: '発表情報は現在準備中です。',
    en: 'Presentation information is currently being prepared.',
  },
  linksLabel: {
    ja: '関連リンク',
    en: 'Related links',
  },
  authorSeparator: {
    ja: '、',
    en: ', ',
  },
  otherHeading: {
    ja: 'その他の発表',
    en: 'Other presentations',
  },
};

export const publications: Publication[] = [
  {
    title: {
      ja: '画像生成学習が視覚理解能力へ与える影響の分析',
    },
    authors: ['神林 励旺', '稲葉 達郎', 'Benjamin Heinzerling', '坂口 慶祐', '乾 健太郎', '磯沼 大'],
    venue: {
      ja: '言語処理学会第32回年次大会（NLP 2026） / C3-12',
      en: 'The Thirty-second Annual Meeting of the Association for Natural Language Processing (NLP2026) / C3-12',
    },
    type: {
      ja: 'ポスター発表',
      en: 'Poster presentation',
    },
    links: [
      {
        label: {
          ja: '大会プログラム',
          en: 'Conference program',
        },
        href: 'https://www.anlp.jp/proceedings/annual_meeting/2026/#C3',
      },
    ],
  },
  {
    title: {
      ja: 'マルチモーダルLLMのモダリティ間共有表現の解明',
    },
    authors: ['神林 励旺', '稲葉 達郎', 'Benjamin Heinzerling', '坂口 慶祐', '磯沼 大'],
    venue: {
      ja: '第20回言語処理若手シンポジウム（YANS 2025）',
    },
    type: {
      ja: 'ポスター発表',
      en: 'Poster presentation',
    },
  },
];

export const otherPresentations: Publication[] = [
  {
    title: {
      ja: 'LLM は違うモダリティの同じ概念をどのように扱っているのか',
      en: 'How Do LLMs Represent the Same Concept Across Different Modalities?',
    },
    authors: ['神林 励旺'],
    venue: {
      ja: '東北大学電気・情報技術連携フォーラム2026（東北大学 電気通信研究所、2026年10月22日）',
      en: 'Tohoku University Electrical and Information Technology Collaboration Forum 2026 (Research Institute of Electrical Communication, Tohoku University, October 22, 2026)',
    },
    type: {
      ja: 'ポスター発表',
      en: 'Poster presentation',
    },
    note: {
      ja: '人工知能エレクトロニクス卓越大学院プログラム（AIE）学生ポスター発表',
      en: 'Student poster presentation, WISE Program for AI Electronics (AIE)',
    },
    links: [
      {
        label: {
          ja: 'ポスター・デモ展示',
          en: 'Poster and demo exhibits',
        },
        href: 'https://www.forum.riec.tohoku.ac.jp/2026/event_poster/',
      },
    ],
  },
];

export const awardSectionContent = {
  heading: {
    ja: '受賞',
    en: 'Awards',
  },
  targetLabel: {
    ja: '対象発表',
    en: 'Presentation',
  },
  empty: {
    ja: '受賞情報は現在準備中です。',
    en: 'Award information is currently being prepared.',
  },
  defaultCertificateAlt: {
    ja: '受賞賞状',
    en: 'Award certificate',
  },
};

export const awards: Award[] = [
  {
    title: {
      ja: '情報処理学会東北支部 令和7年度学生奨励賞',
      en: 'Student Encouragement Award from the Tohoku Branch of Information Processing Society of Japan',
    },
    certificateImage: 'ipsj',
    certificateAlt: {
      ja: '情報処理学会東北支部学生奨励賞の賞状',
      en: 'Student Encouragement Award certificate from the Tohoku Branch of Information Processing Society of Japan',
    },
  },
  {
    title: {
      ja: '第20回言語処理若手シンポジウム（YANS 2025）奨励賞',
    },
    targetTitle: {
      ja: 'マルチモーダルLLMのモダリティ間共有表現の解明',
    },
    result: {
      ja: '対象246件中24件（受賞率9.76%）',
      en: '24 out of 246 presentations (award rate: 9.76%)',
    },
    certificateImage: 'yans',
    certificateAlt: {
      ja: 'YANS 2025 奨励賞の賞状',
    },
  },
];

export const achievementSectionContent = {
  heading: {
    ja: '実績',
    en: 'Achievements',
  },
  empty: {
    ja: '実績情報は現在準備中です。',
    en: 'Achievement information is currently being prepared.',
  },
};

export const achievements: Achievement[] = [
  {
    title: {
      ja: 'Kaggle 銀メダル：Biohub - Cell Tracking During Development',
      en: 'Kaggle Silver Medal: Biohub - Cell Tracking During Development',
    },
    period: {
      ja: '2026年',
      en: '2026',
    },
    detail: {
      ja: '82位 / 3,947チーム（上位約2.1%）',
      en: '82nd of 3,947 teams (top 2.1%)',
    },
    href: 'https://www.kaggle.com/competitions/biohub-cell-tracking-during-development',
    certificateImage: 'kaggleBiohub',
    certificateAlt: {
      ja: 'Kaggle 銀メダルの証明書（Biohub - Cell Tracking During Development）',
      en: 'Kaggle silver medal certificate (Biohub - Cell Tracking During Development)',
    },
  },
  {
    title: {
      ja: 'Kaggle 銀メダル：The Pokémon Company - PTCG AI Battle Challenge Simulation',
      en: 'Kaggle Silver Medal: The Pokémon Company - PTCG AI Battle Challenge Simulation',
    },
    period: {
      ja: '2026年',
      en: '2026',
    },
    detail: {
      ja: '190位 / 6,807チーム（上位約2.8%）、チームで参加',
      en: '190th of 6,807 teams (top 2.8%), as a team',
    },
    href: 'https://www.kaggle.com/competitions/pokemon-tcg-ai-battle',
    certificateImage: 'kagglePtcg',
    certificateAlt: {
      ja: 'Kaggle 銀メダルの証明書（The Pokémon Company - PTCG AI Battle Challenge Simulation）',
      en: 'Kaggle silver medal certificate (The Pokémon Company - PTCG AI Battle Challenge Simulation)',
    },
  },
  {
    title: {
      ja: '東北大学 人工知能エレクトロニクス卓越大学院プログラム（AIE） 採択',
      en: 'Admitted to Tohoku University WISE Program for AI Electronics (AIE)',
    },
    detail: {
      ja: '2026年度 M1採択者9名',
      en: '9 M1 students admitted in AY2026',
    },
    href: 'https://www.aie.tohoku.ac.jp/',
    logoImage: 'aie',
    logoAlt: {
      ja: 'AIE プログラムロゴ',
      en: 'AIE Program logo',
    },
  },
];

export const educationSectionContent = {
  heading: {
    ja: '経歴',
    en: 'Background',
  },
  educationHeading: {
    ja: '学歴',
    en: 'Education',
  },
  workHeading: {
    ja: '職歴',
    en: 'Work Experience',
  },
};

export const educationHistory: Education[] = [
  {
    period: {
      ja: '2026年4月-現在',
      en: 'Apr 2026-Present',
    },
    current: true,
    description: {
      ja: '東北大学大学院情報科学研究科 システム情報科学専攻 修士課程',
      en: "Master's Program, Department of System Information Sciences, Graduate School of Information Sciences, Tohoku University",
    },
  },
  {
    period: {
      ja: '2022年4月-2026年3月',
      en: 'Apr 2022-Mar 2026',
    },
    description: {
      ja: '東北大学 工学部 電気情報物理工学科 学士課程',
      en: 'Undergraduate Program, Department of Electrical, Information and Physics Engineering, School of Engineering, Tohoku University',
    },
  },
  {
    period: {
      ja: '2019年4月-2022年3月',
      en: 'Apr 2019-Mar 2022',
    },
    description: {
      ja: '長野県長野高等学校',
      en: 'Nagano Prefecture Nagano Senior High School',
    },
  },
];

// Newest first, like educationHistory.
export const workHistory: WorkExperience[] = [
  {
    period: {
      ja: '2026年11月-現在',
      en: 'Nov 2026-Present',
    },
    current: true,
    organization: {
      ja: 'フューチャー株式会社',
      en: 'Future Corporation',
    },
    role: {
      ja: 'AI戦略推進グループ アルバイト',
      en: 'Part-time, AIXG (AI strategy group)',
    },
  },
  {
    period: {
      ja: '2026年8月-2026年9月',
      en: 'Aug 2026-Sep 2026',
    },
    organization: {
      ja: 'フューチャー株式会社',
      en: 'Future Corporation',
    },
    role: {
      ja: 'FUTURE SUMMER INTERNSHIP 2026 Engineer Camp',
      en: 'FUTURE SUMMER INTERNSHIP 2026 Engineer Camp',
    },
  },
  {
    period: {
      ja: '2025年4月-現在',
      en: 'Apr 2025-Present',
    },
    current: true,
    organization: {
      ja: 'マシンラーニング・ソリューションズ株式会社',
      en: 'Machine Learning Solutions Inc.',
    },
    role: {
      ja: 'アルバイト（Web アプリケーション開発）',
      en: 'Part-time (Web application development)',
    },
  },
];

export const contactSectionContent = {
  heading: {
    ja: '連絡先',
    en: 'Contact',
  },
};

export const contacts: Contact[] = [
  {
    label: {
      ja: 'メール',
      en: 'Email',
    },
    value: 'kambayashi.reo.t6@dc.tohoku.ac.jp',
    href: 'mailto:kambayashi.reo.t6@dc.tohoku.ac.jp',
    newTab: false,
    icon: 'mail',
    showLabel: false,
  },
  {
    label: {
      ja: 'X',
      en: 'X',
    },
    value: 'https://x.com/Kambayashi_NLP',
    displayValue: '@Kambayashi_NLP',
    href: 'https://x.com/Kambayashi_NLP',
    newTab: true,
    icon: 'x',
    showLabel: false,
  },
  {
    label: {
      ja: 'GitHub',
      en: 'GitHub',
    },
    value: 'https://github.com/reo-kambayashi',
    displayValue: 'reo-kambayashi',
    href: 'https://github.com/reo-kambayashi',
    newTab: true,
    icon: 'github',
    showLabel: false,
  },
  {
    label: {
      ja: 'AtCoder',
      en: 'AtCoder',
    },
    value: 'https://atcoder.jp/users/oreomori',
    displayValue: 'oreomori',
    href: 'https://atcoder.jp/users/oreomori',
    newTab: true,
    icon: 'atcoder',
    showLabel: true,
  },
  {
    label: {
      ja: 'Kaggle',
      en: 'Kaggle',
    },
    value: 'https://www.kaggle.com/reokambayashi',
    displayValue: 'reokambayashi',
    href: 'https://www.kaggle.com/reokambayashi',
    newTab: true,
    icon: 'kaggle',
    showLabel: true,
  },
];
