import type { MetadataRoute } from 'next';

const origin = 'https://www.utaraska.co.jp';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/about',
    '/games',
    '/odd',
    '/odd/basketball-t-shirts',
    '/odd/tiger-t-shirts',
    '/odd/wallpaper',
    '/odd/about',
    '/odd/calavera-kanji',
    '/odd/contact',
    '/odd/picks',
    '/odd/tools',
    '/odd/rakugaki',
    '/odd/en',
    '/odd-growth',
    '/odd-growth/privacy',
    '/odd-growth/terms',
    '/odd-growth/data-deletion',
  ].map((path) => ({ url: new URL(path, origin).href }));
}
