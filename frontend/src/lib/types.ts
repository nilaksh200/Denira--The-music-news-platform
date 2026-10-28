export interface ArticleCard {
  id?: number | string;
  url_hash: string;
  headline: string;
  summary: string;
  genre: string;
  source: string;
  link: string;
  image_url?: string | null;
  published_at: string;
  created_at?: string;
}

export type GenreFilter =
  | 'All'
  | 'Rock & Indie'
  | 'Hip-Hop'
  | 'Electronic'
  | 'Metal'
  | 'Pop'
  | 'Audio & Gear'
  | 'Discovery';

export const GENRE_FILTERS: GenreFilter[] = [
  'All',
  'Rock & Indie',
  'Hip-Hop',
  'Electronic',
  'Metal',
  'Pop',
  'Audio & Gear',
  'Discovery',
];
