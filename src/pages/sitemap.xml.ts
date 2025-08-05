import { getCollection } from 'astro:content';

const SITE_URL = 'https://iptvsmartproviders.com';

interface SitemapItem {
  url: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

const pages: SitemapItem[] = [
  { url: '/', priority: 1.0, changefreq: 'daily' },
  { url: '/about', priority: 0.8, changefreq: 'monthly' },
  { url: '/contact', priority: 0.8, changefreq: 'monthly' },
  { url: '/pricing', priority: 0.9, changefreq: 'weekly' },
  { url: '/download', priority: 0.9, changefreq: 'weekly' },
  { url: '/services', priority: 0.8, changefreq: 'weekly' },
  { url: '/adult-content', priority: 0.9, changefreq: 'daily' },
  { url: '/reseller', priority: 0.8, changefreq: 'weekly' },
  { url: '/renew', priority: 0.8, changefreq: 'weekly' },
  { url: '/blackfriday', priority: 0.8, changefreq: 'daily' },
  { url: '/terms', priority: 0.5, changefreq: 'monthly' },
  { url: '/privacy', priority: 0.5, changefreq: 'monthly' }
];

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

function generateSitemapItem(item: SitemapItem): string {
  const loc = new URL(item.url.replace(/^\/+/, ''), SITE_URL).toString();
  const lastmod = item.lastmod || formatDate(new Date());
  
  return `
    <url>
      <loc>${loc}</loc>
      <lastmod>${lastmod}</lastmod>
      ${item.changefreq ? `<changefreq>${item.changefreq}</changefreq>` : ''}
      ${item.priority ? `<priority>${item.priority.toFixed(1)}</priority>` : ''}
    </url>`.trim();
}

export async function GET() {
  try {
    // Get blog posts
    const posts = await getCollection('post');
    const blogItems: SitemapItem[] = posts.map((post) => ({
      url: `/blog/${post.slug}`,
      lastmod: formatDate(new Date(post.data.updateDate || post.data.publishDate || new Date())),
      changefreq: 'weekly',
      priority: 0.7
    }));

    // Combine all items
    const allItems = [...pages, ...blogItems];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  ${allItems.map(generateSitemapItem).join('\n  ')}
</urlset>`;

    return new Response(sitemap.trim(), {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600'
      },
    });
  } catch (error) {
    console.error('Error generating sitemap:', error);
    return new Response('Error generating sitemap', {
      status: 500,
      headers: {
        'Content-Type': 'text/plain'
      }
    });
  }
}
