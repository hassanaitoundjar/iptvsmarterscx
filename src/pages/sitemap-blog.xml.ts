import { getCollection } from 'astro:content';

const SITE_URL = 'https://iptvsmarters.cx';

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

// Get the current date for freshness signals
function getCurrentDate(): string {
  return formatDate(new Date());
}

// Calculate lastmod date - use modificationDate if available, otherwise use publishDate
function getLastModDate(publishDate: Date, modificationDate?: Date): string {
  if (modificationDate) {
    return formatDate(new Date(modificationDate));
  }
  return formatDate(new Date(publishDate));
}

export async function GET() {
  try {
    // Get content from both blog and post collections
    const blogPosts = await getCollection('blog');
    const postPosts = await getCollection('post');

    // Combine all posts
    const allPosts = [...blogPosts, ...postPosts];

    // Current date for the sitemap
    const currentDate = getCurrentDate();

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  <!-- Blog index page -->
  <url>
    <loc>${new URL('blog', SITE_URL).toString()}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  ${allPosts
        .map(
          (post) => {
            // Determine the collection type and construct the URL accordingly
            const collectionType = post.collection === 'blog' ? 'blog' : 'blog';
            const lastmod = getLastModDate(new Date(post.data.publishDate), post.data.updatedDate);

            return `
    <url>
      <loc>${new URL(`${collectionType}/${post.slug}`, SITE_URL).toString()}</loc>
      <lastmod>${lastmod}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.7</priority>
      ${post.data.image ? `
      <image:image>
        <image:loc>${new URL(post.data.image.toString().replace('~/', ''), SITE_URL).toString()}</image:loc>
        <image:title>${post.data.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</image:title>
      </image:image>` : ''}
    </url>`;
          }
        )
        .join('\n')}
</urlset>`.trim();

    return new Response(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600'
      },
    });
  } catch (error) {
    console.error('Error generating blog sitemap:', error);
    return new Response('Error generating blog sitemap', {
      status: 500,
      headers: {
        'Content-Type': 'text/plain'
      }
    });
  }
}
