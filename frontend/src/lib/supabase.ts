import { createClient } from '@supabase/supabase-js';
import { ArticleCard } from './types';

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseUrl = rawUrl.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');
const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();

const isPlaceholder =
  !supabaseUrl ||
  !supabaseAnonKey ||
  supabaseUrl.includes('your-project') ||
  supabaseAnonKey.includes('your_supabase_anon');

export const supabase = !isPlaceholder
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export const FALLBACK_ARTICLES: ArticleCard[] = [
  {
    id: 1,
    url_hash: 'fb_electronic_01',
    headline: 'Aphex Twin Reveals Groundbreaking Modular Synthesizer Rig for European Tour',
    summary:
      'Richard D. James has unveiled a bespoke analog synthesizer apparatus ahead of his upcoming European tour. Engineered in collaboration with boutique synth designers, the system incorporates real-time algorithmic sequencing, generative microtonality, and immersive quadraphonic spatialization. The breakthrough setup marks his first significant hardware overhaul in over six years.',
    genre: 'Electronic',
    source: 'Resident Advisor',
    link: 'https://ra.co',
    image_url:
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80',
    published_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    id: 2,
    url_hash: 'fb_rock_02',
    headline: 'Radiohead Confirms Massive Retrospective Archive Documenting Historic Studio Era',
    summary:
      'Radiohead have officially confirmed an expansive archival compilation revisiting their seminal turn-of-the-century studio sessions. The multi-format release features forty unreleased demo sketches, rare alternate stereo mixes, and original typography created by Thom Yorke and Stanley Donwood. Curators describe the collection as the most exhaustive historical chronicle in the bands catalog.',
    genre: 'Rock & Indie',
    source: 'Pitchfork',
    link: 'https://pitchfork.com',
    image_url:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    published_at: new Date(Date.now() - 1000 * 60 * 110).toISOString(),
  },
  {
    id: 3,
    url_hash: 'fb_hiphop_03',
    headline: 'Kendrick Lamar and Madlib Announce Long-Awaited Full Collaborative Album',
    summary:
      'Kendrick Lamar and underground production legend Madlib have officially announced a joint studio LP set for late autumn release. Produced exclusively using vintage SP-1200 samplers and obscure international soul pressings, the project features guest appearances from Andre 3000 and Black Thought. Early listening previews highlight an uncompromising return to sample-dense lyrical precision.',
    genre: 'Hip-Hop',
    source: 'XXL Mag',
    link: 'https://www.xxlmag.com',
    image_url:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80',
    published_at: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
  },
  {
    id: 4,
    url_hash: 'fb_metal_04',
    headline: 'Deftones Complete Recording Ninth Studio Album Alongside Renowned Producer',
    summary:
      'Sacramento alternative metal pioneers Deftones have completed principal tracking for their highly anticipated tenth studio album. Recording in secluded Pacific Northwest studios with veteran engineer Nick Raskulinecz, the band integrated eight-string baritone textures and expansive shoegaze dynamics. Frontman Chino Moreno emphasized the record pushes their sonic heaviness into unprecedented emotional territory.',
    genre: 'Metal',
    source: 'Metal Injection',
    link: 'https://metalinjection.net',
    image_url:
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
    published_at: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
  },
  {
    id: 5,
    url_hash: 'fb_pop_05',
    headline: 'Rosalía Breaks Global Streaming Records With Unannounced Avant-Pop Double Single',
    summary:
      'Spanish visionary Rosalía shattered global single-day streaming records with the surprise midnight arrival of two interconnected compositions. The tracks blend traditional flamenco hand claps with subterranean Miami bass rhythms and distorted synth chords. Industry analysts cite the sudden drop as proof of the growing international appetite for non-traditional multilingual pop experimentation.',
    genre: 'Pop',
    source: 'Billboard',
    link: 'https://www.billboard.com',
    image_url:
      'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=1200&q=80',
    published_at: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
  },
  {
    id: 6,
    url_hash: 'fb_gear_06',
    headline: 'Moog Introduces Flagship Semi-Modular Polyphonic Synthesizer With Analog Filters',
    summary:
      'Moog Music has introduced its latest flagship semi-modular synthesizer, uniting genuine discrete ladder filters with modern digital modulation capabilities. Featuring full CV integration and an eight-voice analog signal path, the instrument allows sound designers to route complex patch points without menu diving. Audio engineers praise the unit as a landmark convergence of vintage architecture and modern speed.',
    genre: 'Audio & Gear',
    source: 'MusicRadar',
    link: 'https://www.musicradar.com',
    image_url:
      'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=1200&q=80',
    published_at: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
  },
  {
    id: 7,
    url_hash: 'fb_discovery_07',
    headline: 'Bandcamp Daily Spotlights Burgeoning Underground Japanese Ambient Scene',
    summary:
      'Bandcamp Dailys latest investigative feature explores an emerging collective of DIY cassette composers situated in regional Tokyo suburbs. Utilizing field recordings from rural cedar forests paired with restored 1980s FM synthesis, the movement represents a meditative counterpoint to modern hyper-connected culture. Independent tape editions from the featured artists sold out within minutes of publication.',
    genre: 'Discovery',
    source: 'Bandcamp Daily',
    link: 'https://daily.bandcamp.com',
    image_url:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
    published_at: new Date(Date.now() - 1000 * 60 * 420).toISOString(),
  },
  {
    id: 8,
    url_hash: 'fb_electronic_08',
    headline: 'Overmono Announce Landmark Three-Hour Headline Set at Printworks Revival',
    summary:
      'Welsh electronic duo Overmono have announced an exclusive extended three-hour performance marking the anticipated reopening of Londons Printworks venue space. The show will feature custom lighting structures designed by Studio Ziggy alongside completely unreleased club weapons and dubplates. Tickets for the monumental electronic gathering sold out instantaneously across global pre-sale tiers.',
    genre: 'Electronic',
    source: 'Mixmag',
    link: 'https://mixmag.net',
    image_url:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    published_at: new Date(Date.now() - 1000 * 60 * 480).toISOString(),
  },
];

export async function fetchArticles(limit: number = 150): Promise<ArticleCard[]> {
  console.log('[Denira Supabase Debug] supabaseUrl:', supabaseUrl ? 'FOUND' : 'MISSING');
  console.log('[Denira Supabase Debug] supabaseAnonKey:', supabaseAnonKey ? 'FOUND' : 'MISSING');
  console.log('[Denira Supabase Debug] isPlaceholder:', isPlaceholder);
  console.log('[Denira Supabase Debug] supabase instance:', Boolean(supabase));

  if (!supabase) {
    console.warn('[Denira Supabase Debug] Exiting: supabase client is null. Returning FALLBACK_ARTICLES.');
    return FALLBACK_ARTICLES;
  }

  try {
    const { data, error } = await supabase
      .from('articles')
      .select('id, url_hash, headline, summary, genre, source, link, image_url, published_at')
      .order('published_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('[Denira Supabase Debug] Supabase Query Error:', error);
      return FALLBACK_ARTICLES;
    }

    if (!data || data.length === 0) {
      console.warn('[Denira Supabase Debug] Supabase query returned 0 rows!');
      return FALLBACK_ARTICLES;
    }

    console.log('[Denira Supabase Debug] Successfully fetched live cards from Supabase:', data.length);
    return data as ArticleCard[];
  } catch (err) {
    console.error('[Denira Supabase Debug] Exception thrown during fetch:', err);
    return FALLBACK_ARTICLES;
  }
}

