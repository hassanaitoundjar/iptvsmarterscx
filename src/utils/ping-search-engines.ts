export async function pingSearchEngines() {
  const sitemapUrl = 'https://iptvsmartproviders.com/sitemap-index.xml';
  const searchEngines = [
    `http://www.google.com/ping?sitemap=${sitemapUrl}`,
    `http://www.bing.com/ping?sitemap=${sitemapUrl}`,
  ];

  try {
    await Promise.all(
      searchEngines.map(async (engine) => {
        const response = await fetch(engine);
        console.log(`Pinged ${engine} - Status: ${response.status}`);
      })
    );
  } catch (error) {
    console.error('Error pinging search engines:', error);
  }
}
