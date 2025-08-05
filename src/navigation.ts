import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Home',
      href: getPermalink('/'),
    },
    {
      text: 'About us',
      href: getPermalink('/about'),
    },
    {
      text: 'Pricing',
      href: getPermalink('/pricing'),
    },
    {
      text: 'Blog',
      href: getBlogPermalink(),
    },
    {
      text: 'download',
      href: getPermalink('/download'),
    },
    {
      text: 'Renew',
      href: getPermalink('/renew'),
    },
    {
      text: 'Adult Content',
      href: getPermalink('/adult-content'),
    },
    {
      text: 'Contact',
      href: getPermalink('/contact'),
    },
  ],
  actions: [{ text: 'Subscription Now', href: '#', target: '_blank' }],
};

export const footerData = {
  links: [
    {
      title: 'IPTV Services',
      links: [
        { text: 'Channel List', href: '#channels' },
        { text: 'VOD Library', href: '#vod' },
        { text: 'Premium Sports', href: '#sports' },
        { text: 'Adult Content', href: '/adult-content' },
        { text: 'Multi-Screen', href: '#multiscreen' },
        { text: 'Customer Reviews', href: '#reviews' },
        { text: 'Pricing Plans', href: '#pricing' },
        { text: 'Service Status', href: '/status' },
      ],
    },
    {
      title: 'Applications',
      links: [
        { text: 'IPTV Smarters Pro App', href: '/app' },
        { text: 'Android TV Box', href: '/android-tv' },
        { text: 'Amazon Fire Stick', href: '/fire-stick' },
        { text: 'Smart TV Apps', href: '/smart-tv' },
        { text: 'Mobile Apps', href: '/mobile' },
      ],
    },
    {
      title: 'Support',
      links: [
        { text: 'Setup Guides', href: '/guides' },
        { text: 'Help Center', href: '/help' },
        { text: '24/7 Live Support', href: '/support' },
        { text: 'FAQ', href: '/faq' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About Us', href: '/about' },
        { text: 'Contact Us', href: '/contact' },
        { text: 'Reseller Program', href: '/reseller' },
        { text: 'Affiliate Program', href: '/affiliate' },
        { text: 'Payment Methods', href: '/payment' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms of Service', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Telegram', icon: 'tabler:brand-telegram', href: '#' },
    { ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: '#' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: '#' },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
  ],
  footNote: `
    <div class="relative overflow-hidden ">
      <div class="container mx-auto px-4 py-8">
        <div class="flex flex-col lg:flex-row items-center justify-between gap-8">
          <!-- Logo and Company Info -->
          <div class="flex items-center space-x-4 group">
            
            <div class="transform transition-transform duration-300 group-hover:translate-x-1">
              <h3 class="text-lg font-bold text-gray-800 dark:text-white">IPTV SMARTERS PRO</h3>
              <p class="text-sm text-gray-600 dark:text-gray-300">© ${new Date().getFullYear()} All rights reserved</p>
            </div>
          </div>

          <!-- Payment Methods -->
          <div class="flex flex-col items-center lg:items-end space-y-3">
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Secure Payment Methods</p>
            <div class="flex flex-wrap items-center gap-6 justify-center lg:justify-end">
              <!-- Visa -->
              <div class="transform hover:scale-110 transition-all duration-300">
                <div class="w-14 h-9 bg-blue-600 rounded-md flex items-center justify-center relative overflow-hidden shadow-md hover:shadow-lg">
                  <div class="text-white font-bold italic tracking-wider text-lg">VISA</div>
                </div>
              </div>
              <!-- PayPal -->
              <div class="transform hover:scale-110 transition-all duration-300">
                <div class="w-14 h-9 bg-blue-800 rounded-md flex items-center justify-center relative shadow-md hover:shadow-lg">
                  <span class="text-white font-bold text-sm tracking-tight">Pay<span class="text-blue-300">Pal</span></span>
                </div>
              </div>

              <!-- Bitcoin -->
              <div class="transform hover:scale-110 transition-all duration-300">
                <div class="w-9 h-9 bg-amber-500 rounded-md flex items-center justify-center relative shadow-md hover:shadow-lg">
                  <span class="text-white font-bold text-lg">₿</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
};
