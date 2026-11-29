import { BillLineItem, SiteContent } from '../types/studio';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  profile: {
    brandFirst: 'JPR',
    brandSecond: 'STUDIO',
    locationLabel: 'Dediapada, Gujarat · Photography · Films · Printing',
    heroHeadlinePrefix: 'Stories. Frames.',
    heroHeadlineAccent: 'Forever.',
    heroDescription:
      'Wedding films, candid photography, cinematic videography, custom photo framing and archival printing — crafted with care at JPR Studio.',
    heroImageUrl: '/src/assets/images/hero_wedding_cinema_1795966082605.jpg',
    heroImageCaption: 'Rohan & Priya · Rajpipla Courtyard Wedding',
    address: 'Nizami Complex, Birsa Munda Chowk, Char Rasta, Dediapada, Gujarat 393040',
    hours: 'Mon – Sat · 9:30 AM – 8:30 PM · Sunday by Appointment',
    phonePrimary: '8511982277',
    phoneSecondary: '6355858892',
    whatsappNumber: '918511982277',
    footerTagline: 'Capturing moments. Creating memories.',
  },
  services: [
    {
      id: 'srv-wedding-films',
      number: '01',
      title: 'Wedding Films',
      description:
        'Story-driven wedding cinematography, ceremonial edits, and timeless highlight reels filmed in 4K.',
      deliverable: '4K Cinema Edit · Teaser Reel',
    },
    {
      id: 'srv-candid',
      number: '02',
      title: 'Candid Photography',
      description:
        'Natural emotions, unscripted real moments, and editorial bridal and family portraits.',
      deliverable: 'Color-Graded Digital Archive',
    },
    {
      id: 'srv-photo-video',
      number: '03',
      title: 'Photo & Videography',
      description:
        'Complete multi-camera event coverage, traditional reels, drone vistas, and studio post-production.',
      deliverable: 'Full Event Master Coverage',
    },
    {
      id: 'srv-pre-post',
      number: '04',
      title: 'Pre / Post Wedding',
      description:
        'Curated couple sessions across Saputara, Statue of Unity, and heritage venues with bespoke styling.',
      deliverable: 'Location Direction · Album',
    },
    {
      id: 'srv-framing-led',
      number: '05',
      title: 'Photo Framing & LED Print',
      description:
        'Custom wooden and matte gallery photo frames with luminous backlit LED display finishing.',
      deliverable: '6×8 to 20×30 · Ready to Hang',
    },
    {
      id: 'srv-cards-id',
      number: '06',
      title: 'Cards & ID Photos',
      description:
        'Designer wedding invitation cards, passport and visa identity portraits, and express print runs.',
      deliverable: 'Same-Day Studio Print Desk',
    },
  ],
  portfolio: [
    {
      id: 'port-wedding',
      title: 'Mandap Twilight',
      category: 'Wedding Stories',
      client: 'Rohan & Priya Vasava',
      location: 'Rajpipla, Gujarat',
      date: 'November 2026',
      caption:
        'Intimate ceremonial rituals under marigold canopies, warm diya glow, and heirloom wedding storytelling.',
      specs: '35mm f/1.4 · Natural & Ambient Light',
      artworkKind: 'wedding',
      imageUrl: '/src/assets/images/portfolio_wedding_story_1795966083129.jpg',
    },
    {
      id: 'port-candid',
      title: 'Haldi & Mehendi Laughter',
      category: 'Candid Moments',
      client: 'Aarav & Meera Desai',
      location: 'Bharuch, Gujarat',
      date: 'October 2026',
      caption:
        'Quiet glances, joyful laughter with family, and genuine daytime expressions captured without intrusion.',
      specs: '85mm f/1.4 · Documentary Portrait',
      artworkKind: 'candid',
      imageUrl: '/src/assets/images/portfolio_candid_portrait_1795966084239.jpg',
    },
    {
      id: 'port-cinema',
      title: 'Saputara Hilltop Film',
      category: 'Cinematic Films',
      client: 'Kabir & Diya Patel',
      location: 'Saputara, Gujarat',
      date: 'September 2026',
      caption:
        'Stabilized gimbal sequences at golden hour overlooking misty Sahyadri ridges with warm film grading.',
      specs: '24fps · 4K Cinema Raw',
      artworkKind: 'cinema',
      imageUrl: '/src/assets/images/portfolio_cinema_film_1795966084282.jpg',
    },
    {
      id: 'port-frames',
      title: 'Gallery Framing & LED Prints',
      category: 'Frames & Prints',
      client: 'JPR In-House Craft',
      location: 'Dediapada Studio',
      date: 'Custom Orders',
      caption:
        'Precision-cut wooden and matte gallery frames, archival lustre prints, and warm backlit LED displays.',
      specs: '6×8 to 20×30 · Archival Finish',
      artworkKind: 'frames',
      imageUrl: '/src/assets/images/portfolio_frames_prints_1795966084324.jpg',
    },
  ],
  packages: [
    {
      id: 'pkg-silver',
      name: 'Silver',
      subtitle: 'Essential wedding photography & traditional film coverage',
      price: 50000,
      deliverables: [
        'Traditional photography & full HD event videography',
        '40-sheet Karizma ceremonial photo album',
        'Full edited wedding video on USB & cloud link',
        'One 12×18 custom framed couple portrait',
      ],
    },
    {
      id: 'pkg-gold',
      name: 'Gold',
      subtitle: 'Candid photography & 4K cinematic wedding film',
      price: 70000,
      featured: true,
      deliverables: [
        'Candid photographer + traditional photo & 4K cinema team',
        '3–4 minute cinematic highlight film & teaser reel',
        '50-sheet luxury flush-mount layflat album',
        'One 16×24 backlit LED wooden couple frame',
      ],
    },
    {
      id: 'pkg-platinum',
      name: 'Platinum',
      subtitle: 'Complete multi-day luxury wedding, pre-wedding & drone cinema',
      price: 100000,
      deliverables: [
        'Pre-wedding outdoor shoot + full multi-day candid & 4K cinema crew',
        'Aerial drone coverage, gimbal cinematography & full feature edit',
        '60-sheet heirloom layflat album + parent mini-albums',
        'One 20×30 gallery frame & 12×18 backlit LED display frame',
      ],
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      quote:
        'JPR Studio captured every ritual of our two-day wedding without making anyone feel posed. The 4K highlight film still brings tears to our family.',
      clientName: 'Rohan & Priya Vasava',
      eventAndLocation: 'Wedding Film & Candid · Rajpipla',
    },
    {
      id: 'test-2',
      quote:
        'We ordered five 16×24 family frames and an LED anniversary gift frame. The print clarity and wooden finishing were delivered on time and packed neatly.',
      clientName: 'Harshadbhai Patel',
      eventAndLocation: 'Custom Framing · Dediapada',
    },
    {
      id: 'test-3',
      quote:
        'Our Saputara pre-wedding shoot felt effortless. The team guided every frame with patience and delivered all edited portraits within five days.',
      clientName: 'Aarav & Meera Desai',
      eventAndLocation: 'Pre-Wedding Shoot · Bharuch',
    },
  ],
  catalog: [
    { id: 'cat-6x8', name: '6×8 Photo Frame', price: 140, category: 'Frames', subtitle: 'Tabletop & wall mount' },
    { id: 'cat-8x12', name: '8×12 Photo Frame', price: 240, category: 'Frames', subtitle: 'Portrait matte finish' },
    { id: 'cat-10x12', name: '10×12 Photo Frame', price: 280, category: 'Frames', subtitle: 'Classic wooden border' },
    { id: 'cat-12x15', name: '12×15 Photo Frame', price: 400, category: 'Frames', subtitle: 'Family portrait size' },
    { id: 'cat-12x18', name: '12×18 Photo Frame', price: 450, category: 'Frames', subtitle: 'Best-selling wall frame' },
    { id: 'cat-16x24', name: '16×24 Photo Frame', price: 670, category: 'Frames', subtitle: 'Large gallery statement' },
    { id: 'cat-20x30', name: '20×30 Photo Frame', price: 1100, category: 'Frames', subtitle: 'Grand wedding display' },
    { id: 'cat-led-12x18', name: '12×18 Backlit LED Frame', price: 1250, category: 'Prints', subtitle: 'Warm glow acrylic display' },
    { id: 'cat-passport-id', name: 'Express Passport & Visa Photos (12 pcs)', price: 120, category: 'Prints', subtitle: 'Ready in 15 minutes' },
    { id: 'cat-silver-pkg', name: 'Silver Package', price: 50000, category: 'Packages', subtitle: 'Photo + video + 40-sheet album' },
    { id: 'cat-gold-pkg', name: 'Gold Package', price: 70000, category: 'Packages', subtitle: 'Candid + 4K cinema + LED frame' },
    { id: 'cat-platinum-pkg', name: 'Platinum Package', price: 100000, category: 'Packages', subtitle: 'Pre-wedding + drone + luxury album' },
  ],
};

export const INITIAL_SAMPLE_BILL: BillLineItem[] = [
  { id: 'sample-1', name: '12×18 Photo Frame', qty: 2, rate: 450 },
  { id: 'sample-2', name: '12×18 Backlit LED Frame', qty: 1, rate: 1250 },
];

export const STORAGE_KEYS = {
  INVOICE_HISTORY: 'jpr_studio_invoice_history_v1',
} as const;

export function formatINR(value: number): string {
  return Number(value || 0).toLocaleString('en-IN');
}
