export const SITE_CONFIG = {
  brandName: 'WealthAI 3D',
  siteUrl: 'https://businesswalaravindraprajapat-del.github.io/wealthai-3d',
  taglineEn: 'Master Money, Investing & AI Automation Through Interactive 3D',
  taglineHi: 'पैसा, निवेश (SIP) और AI ऑटोमेशन को इंटरैक्टिव 3D मॉडल से आसान भाषा में समझें',
  githubOwner: 'businesswalaravindraprajapat-del',
  githubRepo: 'wealthai-3d',
  branch: 'main',
  dailyPublishTimeIST: '12:30 PM IST (07:00 UTC)',

  // Cross-linked Media Empire Network
  networkSites: [
    {
      name: 'TheoryVerse 3D',
      descEn: 'Science, Quantum Physics, Human Biology & Core AI',
      descHi: 'विज्ञान, क्वांटम फ़िज़िक्स, बायोलॉजी और AI मॉडल',
      url: 'https://businesswalaravindraprajapat-del.github.io/theoryverse-3d/'
    }
  ],

  // Business contact & client proposals (real WhatsApp connected from Empire setup)
  business: {
    contactEmail: '',
    formEndpoint: '',
    whatsappNumber: '917014208275'
  },

  // Analytics & Google Search Console
  analytics: {
    ga4MeasurementId: '',
    googleSiteVerification: ''
  },

  // Google AdSense — activates cleanly once Publisher ID is added after approval
  ads: {
    enabled: false,
    adsenseClientId: '',
    slots: {
      inArticle: '',
      homeFeed: ''
    }
  },

  // Live direct UPI connected; add Razorpay/Stripe/BMC anytime
  support: {
    enabled: true,
    upiId: '7014208275@axl',
    razorpayLink: '',
    stripeLink: '',
    buyMeACoffeeUrl: ''
  },

  // Higher FinTech & AI B2B sponsorship tiers
  sponsorTiers: [
    {
      id: 'article-sponsor',
      nameEn: 'Sponsored 3D Guide',
      nameHi: 'प्रायोजित 3D गाइड',
      priceLabel: '₹9,999 / post',
      descEn: 'Feature your FinTech app, brokerage, or AI SaaS inside 1 bilingual interactive 3D explainer.',
      descHi: 'अपने FinTech ऐप, इन्वेस्टिंग या AI टूल को हिंदी + इंग्लिश 3D गाइड में प्रमुखता से दिखाएँ।'
    },
    {
      id: 'custom-3d-calc',
      nameEn: 'Custom 3D Calculator Build',
      nameHi: 'कस्टम 3D कैलकुलेटर',
      priceLabel: '₹24,999 / project',
      descEn: 'Bespoke Three.js interactive financial or SaaS ROI simulator built for your brand.',
      descHi: 'आपके ब्रांड के लिए खास इंटरैक्टिव 3D कैलकुलेटर और विज़ुअल एक्सप्लेनर।'
    },
    {
      id: 'monthly-partner',
      nameEn: 'Monthly Empire Partner',
      nameHi: 'मासिक एम्पायर पार्टनर',
      priceLabel: '₹39,999 / month',
      descEn: 'Featured across BOTH WealthAI 3D & TheoryVerse 3D homepages, daily posts, and RSS feeds.',
      descHi: 'WealthAI 3D और TheoryVerse 3D दोनों वेबसाइटों पर पूरे महीने प्रीमियम स्थान।'
    }
  ]
};

export const CATEGORIES = {
  all: {
    id: 'all',
    labelEn: 'All Guides',
    labelHi: 'सभी गाइड',
    color: '#10b981',
    accent: '#f59e0b'
  },
  investing: {
    id: 'investing',
    labelEn: 'SIP & Wealth',
    labelHi: 'SIP और निवेश',
    color: '#10b981',
    accent: '#f59e0b'
  },
  ai_income: {
    id: 'ai_income',
    labelEn: 'AI & Automation',
    labelHi: 'AI और ऑटोमेशन',
    color: '#38bdf8',
    accent: '#a78bfa'
  },
  money_smart: {
    id: 'money_smart',
    labelEn: 'Tax, Debt & Inflation',
    labelHi: 'टैक्स, कर्ज़ और महंगाई',
    color: '#f59e0b',
    accent: '#fb7185'
  }
};

export const MODEL_TYPES = [
  { id: 'compound', labelEn: '3D Compounding Mountain', labelHi: '3D कंपाउंडिंग पहाड़' },
  { id: 'sip_race', labelEn: '3D Early vs Late SIP Race', labelHi: '3D SIP तुलना रेस' },
  { id: 'inflation', labelEn: '3D Inflation Erosion', labelHi: '3D महंगाई असर' },
  { id: 'portfolio', labelEn: '3D Asset Allocation Solar System', labelHi: '3D पोर्टफोलियो सौरमंडल' },
  { id: 'ai_funnel', labelEn: '3D AI Revenue Funnel', labelHi: '3D AI इनकम फ़नल' },
  { id: 'debt', labelEn: '3D Debt Avalanche Crusher', labelHi: '3D कर्ज़ मुक्ति मॉडल' }
];
