// Function to format date consistently for sitemap
function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

// Define interfaces for product types
interface BaseProduct {
  url: string;
  title: string;
  description: string;
  lastmod: string;
  priority: string;
}

interface MainProduct extends BaseProduct {
  image: string;
}

interface ProductVariant extends BaseProduct {
  parentUrl: string;
  image?: string; // Make image optional for variants
}

type Product = MainProduct | ProductVariant;

// Get current date for freshness signals
const currentDate = formatDate(new Date());

export async function GET() {
  // Enhanced product data with more information for search engines
  const products: MainProduct[] = [
    {
      url: '/pricing',
      title: 'IPTV Subscription Plans & Pricing',
      description: 'Affordable IPTV subscription plans with 15,000+ channels, VOD content, and premium sports packages.',
      image: '/images/pricing-plans.jpg',
      lastmod: currentDate,
      priority: '0.9',
    },
    {
      url: '/download',
      title: 'Download IPTV Smarters Pro App',
      description: 'Download the IPTV Smarters Pro app for Android, iOS, Fire TV, Smart TV and other devices.',
      image: '/images/app-download.jpg',
      lastmod: currentDate,
      priority: '0.9',
    },
    {
      url: '/services',
      title: 'Premium IPTV Services & Features',
      description: 'Explore our premium IPTV services including live TV, VOD, series, EPG, catch-up, and multi-device support.',
      image: '/images/iptv-services.jpg',
      lastmod: currentDate,
      priority: '0.8',
    },
    {
      url: '/reseller',
      title: 'IPTV Reseller Program',
      description: 'Join our IPTV reseller program with competitive pricing, white-label options, and dedicated support.',
      image: '/images/reseller-program.jpg',
      lastmod: currentDate,
      priority: '0.8',
    },
    {
      url: '/adult-content',
      title: 'Adult IPTV Content with Parental Controls',
      description: 'Premium adult IPTV content with secure access and comprehensive parental control features.',
      image: '/images/adult-content.jpg',
      lastmod: currentDate,
      priority: '0.7',
    },
    {
      url: '/sports',
      title: 'Sports IPTV Packages & PPV Events',
      description: 'Premium sports IPTV packages with live events, PPV access, and international sports coverage.',
      image: '/images/sports-packages.jpg',
      lastmod: currentDate,
      priority: '0.8',
    },
    {
      url: '/support',
      title: 'IPTV Customer Support & Troubleshooting',
      description: '24/7 customer support, troubleshooting guides, and technical assistance for IPTV services.',
      image: '/images/customer-support.jpg',
      lastmod: currentDate,
      priority: '0.7',
    },
  ];

  // Additional product variants and specific offerings
  const productVariants: ProductVariant[] = [
    {
      url: '/pricing/monthly-subscription',
      title: 'Monthly IPTV Subscription Plan',
      description: 'Flexible monthly IPTV subscription with no long-term commitment.',
      parentUrl: '/pricing',
      lastmod: currentDate,
      priority: '0.7',
    },
    {
      url: '/pricing/quarterly-subscription',
      title: '3-Month IPTV Subscription Plan',
      description: 'Save with our quarterly IPTV subscription plan.',
      parentUrl: '/pricing',
      lastmod: currentDate,
      priority: '0.7',
    },
    {
      url: '/pricing/annual-subscription',
      title: 'Annual IPTV Subscription Plan',
      description: 'Best value annual IPTV subscription with maximum savings.',
      parentUrl: '/pricing',
      lastmod: currentDate,
      priority: '0.7',
    },
    {
      url: '/download/android',
      title: 'IPTV Smarters Pro for Android',
      description: 'Download IPTV Smarters Pro for Android phones and tablets.',
      parentUrl: '/download',
      lastmod: currentDate,
      priority: '0.7',
    },
    {
      url: '/download/ios',
      title: 'IPTV Smarters Pro for iOS',
      description: 'Download IPTV Smarters Pro for iPhone and iPad.',
      parentUrl: '/download',
      lastmod: currentDate,
      priority: '0.7',
    },
    {
      url: '/download/firetv',
      title: 'IPTV Smarters Pro for Fire TV',
      description: 'Download IPTV Smarters Pro for Amazon Fire TV and Fire Stick.',
      parentUrl: '/download',
      lastmod: currentDate,
      priority: '0.7',
    },
  ];

  // Combine all products for the sitemap
  const allProducts: Product[] = [...products, ...productVariants];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  ${allProducts
        .map(
          (product) => `
  <url>
    <loc>https://iptvsmarters.cx${product.url}</loc>
    <lastmod>${product.lastmod}</lastmod>
    <changefreq>${product.url.includes('pricing') ? 'weekly' : 'daily'}</changefreq>
    <priority>${product.priority}</priority>
    ${product.image ? `
    <image:image>
      <image:loc>https://iptvsmarters.cx${product.image}</image:loc>
      <image:title>${product.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</image:title>
      <image:caption>${product.description.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</image:caption>
    </image:image>` : ''}
  </url>`
        )
        .join('')}
</urlset>`.trim(),
    {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 'public, max-age=3600'
      },
    }
  );
}
