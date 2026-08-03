// Concert image helper mapping for high-definition live concert imagery

export const CONCERT_IMAGE_MAP = {
  coldplay: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=80',
  sheila: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
  blackpink: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
  twice: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
  hindia: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
  'bruno mars': 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
  dewa: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=80',
  noah: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=80',
  raisa: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
  'ed sheeran': 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80',
  taylor: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
  tulus: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
  pamungkas: 'https://images.unsplash.com/photo-1442504028989-ab58b5f29a4a?auto=format&fit=crop&w=1200&q=80',
};

export const GENRE_IMAGE_MAP = {
  rock: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=80',
  'k-pop': 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
  pop: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
  indie: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
  edm: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
  jazz: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200&q=80',
};

export const DEFAULT_CONCERT_IMAGE = 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=80';

export function getConcertImageUrl(concert) {
  if (!concert) return DEFAULT_CONCERT_IMAGE;

  // If banner_url is a valid direct http/https URL or base64 data URI, return it
  if (typeof concert.banner_url === 'string' && concert.banner_url.trim().length > 0) {
    const url = concert.banner_url.trim();
    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:image/') || url.startsWith('/')) {
      return url;
    }
  }

  // Match title keyword
  const titleLower = (concert.title || '').toLowerCase();
  for (const [key, url] of Object.entries(CONCERT_IMAGE_MAP)) {
    if (titleLower.includes(key)) {
      return url;
    }
  }

  // Match genre keyword
  const genreLower = (concert.genre || '').toLowerCase();
  if (GENRE_IMAGE_MAP[genreLower]) {
    return GENRE_IMAGE_MAP[genreLower];
  }

  return DEFAULT_CONCERT_IMAGE;
}
