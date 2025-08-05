export const seoKeywords = {
  primary: [
    'IPTV Smarters Pro',
    'iptv smarters',
    'iptv smarter pro',
    'best iptv',
    'iptv box',
    'iptv subscription',
    'iptv stream',
    'smart iptv',
    'iptv service',
    'iptv providers',
    'IPTV subscription',
    'IPTV service',
    'IPTV Smarters subscription',
    'Internet Protocol television',
    'IPTV Smart Player Pro',
    'IPTV player',
    'IPTV app',
    'streaming app',
    'smarters iptv pro',
    'iptv pro',
    'best iptv subscription',
    'premium iptv service',
    'iptv smart subscription',
    'iptv channels subscription',
    'buy iptv subscription',
    'iptv provider',
    'iptv streaming service',
    'iptv box subscription',
    'iptv monthly subscription',
    'iptv smart tv subscription',
    'iptv subscription service',
    'iptv subscription packages',
    'iptv subscription provider',
    'best IPTV Smarters Pro subscription',
    'IPTV Smarters Pro premium channels',
    'IPTV Smarters subscription plans',
    'iptv adult'
  ],
  secondary: [
    'live TV channels',
    'VOD content',
    'streaming app',
    'IPTV player',
    'HD channels',
    '4K streaming',
    'live sports channels',
    'movies on demand',
    'tv series streaming',
    'android tv box',
    'smart tv app',
    'streaming device',
    'television streaming',
    'online tv subscription',
    'digital tv service'
  ],
  features: [
    'HD channels',
    '4K content',
    'live sports',
    'movies and shows',
    'TV series'
  ],
  locations: [
    'worldwide',
    'global',
    'international'
  ],
  benefits: [
    '24/7 support',
    'multi-device',
    'high quality',
    'stable connection'
  ]
};

export const pageSeoConfig = {
  home: {
    title: 'IPTV Smarters Pro | 15,000+ HD Channels | Best IPTV Service & Providers',
    description: 'Access 15,000+ channels & VOD in HD/4K with IPTV Smarters Pro. Best IPTV subscription with Smart IPTV, IPTV Box, and IPTV Stream support. Compatible with all devices, 24/7 support, and free trial available.',
    keywords: ['IPTV Smarters Pro', 'iptv smarters', 'iptv smarter pro', 'best iptv', 'iptv box', 'iptv subscription', 'iptv stream', 'smart iptv', 'iptv service', 'iptv providers']
  },
  pricing: {
    title: 'IPTV Smarters Pro Subscription Plans | Best IPTV Service & Providers 2025',
    description: 'Compare IPTV Smarters Pro subscription plans from $18.95/month. Access 15,000+ channels & VOD with the best IPTV service. Smart IPTV integration and IPTV Box support included.',
    keywords: ['IPTV Smarters Pro', 'iptv smarters', 'best iptv', 'iptv subscription plans', 'IPTV pricing', 'streaming packages', 'IPTV service cost', 'iptv providers', 'smart iptv', 'iptv box']
  },
  download: {
    title: 'Download IPTV Smarters Pro App | Best IPTV Player for All Devices',
    description: 'Download IPTV Smarters Pro for Android, iOS, Smart TV & Firestick. Easy setup guide with 24/7 support for the best IPTV streaming experience. Works with IPTV Box and Smart IPTV.',
    keywords: ['IPTV Smarters Pro', 'iptv smarters', 'best iptv', 'IPTV app download', 'streaming app', 'IPTV player', 'multi-device support', 'iptv box', 'smart iptv']
  },
  about: {
    title: 'About IPTV Smarters Pro | Best IPTV Service & Providers',
    description: 'IPTV Smarters Pro delivers 15,000+ channels in HD/4K. Trusted by 500,000+ users for reliable streaming and premium content. Best IPTV service with Smart IPTV integration and IPTV Box support.',
    keywords: ['IPTV Smarters Pro', 'iptv smarters', 'best iptv', 'about IPTV Smarters', 'IPTV provider', 'streaming service', 'company info', 'iptv providers', 'iptv service', 'smart iptv', 'iptv box']
  },
  contact: {
    title: 'Contact IPTV Smarters Pro Support | Best IPTV Service Assistance',
    description: 'Get instant support for IPTV Smarters Pro via live chat, email or phone. Our team is available 24/7 to solve your streaming issues. Best IPTV subscription support with Smart IPTV and IPTV Box assistance.',
    keywords: ['IPTV Smarters Pro', 'iptv smarters', 'best iptv', 'IPTV support', 'customer service', 'technical help', 'contact us', 'iptv providers', 'iptv subscription', 'smart iptv', 'iptv box']
  }
};

// Export the type for use in other components
export type PageConfigKey = keyof typeof pageSeoConfig;

export const blogSeoConfig = {
  categories: [
    'Guides',
    'Tutorials',
    'Reviews',
    'Updates',
    'Tips & Tricks'
  ],
  tags: [
    'installation',
    'streaming',
    'troubleshooting',
    'features',
    'devices',
    'optimization',
    'comparison',
    'setup'
  ]
};

export const generateMetaTags = (page: keyof typeof pageSeoConfig) => {
  const config = pageSeoConfig[page];
  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords.join(', '),
    openGraph: {
      title: config.title,
      description: config.description,
      type: 'website',
      url: `https://iptvsmartproviders.com/${page === 'home' ? '' : page}`,
    }
  };
};
