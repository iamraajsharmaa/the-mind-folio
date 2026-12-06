export type PageId = 'home' | 'articles' | 'about' | 'feedback' | 'contact';

export type ArticleCategory =
  | 'Cognitive Health'
  | 'Relationships'
  | 'Mindfulness'
  | 'Stress & Burnout';

export type FilterCategory = 'All' | ArticleCategory;

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  id: string;
  slug: string;
  issueNumber: string;
  title: string;
  subtitle: string;
  category: ArticleCategory;
  publishedDate: string;
  readingTimeMinutes: number;
  featured?: boolean;
  image?: string;
  imageAlt: string;
  imageCaption: string;
  motifVariant: 'prism' | 'vessels' | 'ripples' | 'hourglass' | 'dialogue' | 'compass';
  excerpt: string;
  pullQuote: string;
  sections: ArticleSection[];
  keyReflections: string[];
  citations: string[];
}

export interface ReaderReflection {
  id: string;
  name: string;
  articleTitle: string;
  rating: number;
  message: string;
  createdAt: string;
}
