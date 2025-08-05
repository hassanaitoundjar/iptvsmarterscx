export async function GET() {
  const sitemaps = [
    'sitemap.xml',
    'sitemap-blog.xml',
    'sitemap-products.xml'
  ];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
    <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${sitemaps
        .map(
          (sitemap) => `
        <sitemap>
          <loc>https://iptvsmartproviders.com/${sitemap}</loc>
          <lastmod>${new Date().toISOString()}</lastmod>
        </sitemap>`
        )
        .join('')}
    </sitemapindex>`.trim(),
    {
      headers: {
        'Content-Type': 'application/xml',
      },
    }
  );
}
