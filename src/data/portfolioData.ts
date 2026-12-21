export type ProjectCategory =
  | 'All'
  | 'Graphic Design'
  | 'Social Media'
  | 'Branding'
  | 'Video Editing'
  | 'Photography'
  | 'Advertising'
  | 'Motion Graphics';

export interface ProjectAsset {
  src: string;
  alt: string;
  title: string;
  caption?: string;
  aspect?: 'square' | 'portrait' | 'landscape' | 'wide';
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  categoryLabel: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  shortDescription: string;
  typeNote: string; // e.g. "Campaign Work" | "Redesign Concept" | "Editorial Showcase"
  coverImage: string;
  coverAlt: string;
  heroImage: string;
  overview: string;
  objective: string;
  approach: string;
  highlights: string[];
  tools: string[];
  palette?: ColorSwatch[];
  typography?: string[];
  assets: ProjectAsset[];
  relatedIds: string[];
  inquiryType: string;
}

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Fashion' | 'Perfume' | 'Food & Beverage' | 'Portrait' | 'Product';
  note: string;
  aspectClass: string;
}

export interface ReelSlot {
  id: string;
  title: string;
  category:
    | 'Cinematic Reels'
    | 'Promotional Videos'
    | 'Social Media Content'
    | 'Product Videos'
    | 'Creative Storytelling'
    | 'Video Editing'
    | 'Motion Graphics';
  description: string;
  posterImage?: string;
  videoUrl?: string;
  instagramUrl?: string;
}

export const SITE_CONFIG = {
  name: 'Riya Meshram',
  initials: 'RM',
  role: 'Creative Visual Designer & Digital Content Creator',
  heroRoleLine1: 'CREATIVE DESIGNER &',
  heroRoleLine2: 'VISUAL STORYTELLER',
  tagline: 'Turning Ideas into Visual Stories.',
  altTagline: 'Designing Movements. Creating Impact.',
  location: 'Nagpur, Maharashtra, India',
  email: 'riyameshram342002@gmail.com',
  phone: '7666631658',
  phoneHref: 'tel:+917666631658',
  whatsappHref:
    'https://wa.me/917666631658?text=Hello%20Riya%2C%20I%20saw%20your%20creative%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.',
  instagramHandle: '@ar_production203',
  instagramUrl: 'https://www.instagram.com/ar_production203/',
  brandReference: "Scholar's Point",
  // Set this to e.g. '/resume.pdf' once a real resume file is placed in /public/resume.pdf
  resumeUrl: null as string | null,
  portraits: {
    hero: '/assets/aistudio/IMG_9646_b719b517.jpg',
    heroAlt:
      'Riya Meshram photographed in the studio behind a telephoto camera lens with softbox lighting',
    about: '/assets/aistudio/IMG_20260430_124444_ea043568.jpg',
    aboutAlt: 'Portrait of Riya Meshram smiling beside gallery artwork',
  },
};

export const FILTER_CATEGORIES: ProjectCategory[] = [
  'All',
  'Graphic Design',
  'Social Media',
  'Branding',
  'Video Editing',
  'Photography',
  'Advertising',
  'Motion Graphics',
];

export const ABOUT_QUALITIES = [
  {
    title: 'Creative Thinking',
    description:
      'Approaching every brief with fresh visual directions tailored to the message and audience.',
  },
  {
    title: 'Visual Storytelling',
    description:
      'Structuring frames, typography, and pacing so brands communicate clearly and memorably.',
  },
  {
    title: 'Attention to Detail',
    description:
      'Refining hierarchy, spacing, color balance, and retouching across digital and print formats.',
  },
  {
    title: 'Timely Delivery',
    description:
      'Managing concepts, revisions, and final exports responsibly so campaigns launch on schedule.',
  },
  {
    title: 'Brand Communication',
    description:
      'Aligning every creative asset with a consistent visual voice across social, print, and packaging.',
  },
  {
    title: 'Continuous Learning',
    description:
      'Regularly exploring new editing rhythms, visual techniques, and design workflows to keep work sharp.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'scholars-point',
    number: '01',
    title: "Scholar's Point – Social Media Campaign",
    categoryLabel: 'Social Media Design',
    categories: ['Social Media', 'Graphic Design', 'Advertising'],
    shortDescription:
      "A collection of educational, promotional, festive and event-based social media designs created for Scholar's Point.",
    typeNote: 'Campaign Design',
    coverImage: '/assets/aistudio/IMG-20261220-WA0002_03af50db.jpg',
    coverAlt: "Scholar's Point social media campaign board featuring festive and event creatives",
    heroImage: '/assets/aistudio/IMG-20261220-WA0002_03af50db.jpg',
    overview:
      "A cohesive suite of social media posts, admission promotions, event invitations, and festival greetings designed for Scholar's Point in Nagpur. Each creative balances clear academic messaging with culturally resonant visual themes.",
    objective:
      'Maintain a consistent, recognizable visual presence across seasonal celebrations, student milestones, and admission cycles while keeping event dates and contact information immediately readable on mobile feeds.',
    approach:
      'Each graphic pairs the Scholar’s Point brand mark with expressive focal imagery, clean typographic hierarchy, and balanced whitespace tailored to the mood of each occasion—ranging from warm celebratory palettes to crisp formal event layouts.',
    highlights: [
      'Admission promotion posters (square & vertical formats)',
      'Cultural & festival greetings: Holi, Ram Navami, Mahavir Jayanti',
      'Commemorative tributes: Shivaji Maharaj Jayanti, Ambedkar Jayanti, Maharashtra Din',
      'Event & milestone invitations: Farewell Celebration 2026 & Students Felicitation Program',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
    assets: [
      {
        src: '/assets/portfolio/sp_shivaji.jpg',
        alt: "Scholar's Point Shivaji Maharaj Jayanti social media poster",
        title: 'Chhatrapati Shivaji Maharaj Jayanti',
        caption: 'Commemorative tribute visual with dramatic monument framing.',
        aspect: 'square',
      },
      {
        src: '/assets/portfolio/sp_maharashtra.jpg',
        alt: "Scholar's Point Maharashtra Day social media graphic",
        title: 'Maharashtra Din Greeting',
        caption: 'Warm saffron silhouette composition celebrating Maharashtra Day.',
        aspect: 'square',
      },
      {
        src: '/assets/portfolio/sp_ambedkar.jpg',
        alt: "Scholar's Point Ambedkar Jayanti social media post",
        title: 'Ambedkar Jayanti Tribute',
        caption: 'Clean commemorative layout honoring Dr. B.R. Ambedkar.',
        aspect: 'square',
      },
      {
        src: '/assets/portfolio/sp_holi.jpg',
        alt: "Scholar's Point Happy Holi festive social post",
        title: 'Happy Holi Festive Post',
        caption: 'Vibrant splash composition with playful typographic center.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/sp_mahavir.jpg',
        alt: "Scholar's Point Mahavir Jayanti greeting design",
        title: 'Mahavir Jayanti',
        caption: 'Serene, symmetrical gold-and-white devotional visual.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/sp_ramnavami.jpg',
        alt: "Scholar's Point Ram Navami social post",
        title: 'Ram Navami',
        caption: 'Soft sky-toned devotional greeting framed for social feeds.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/sp_farewell.jpg',
        alt: "Scholar's Point Farewell Celebration 2026 invitation",
        title: 'Farewell Celebration 2026',
        caption: 'Minimal floral-bordered event invitation with structured schedule.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/sp_felicitation.jpg',
        alt: "Scholar's Point Students Felicitation Program poster",
        title: 'Students Felicitation Program',
        caption: 'Gold-and-white celebratory event invitation highlighting student achievement.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/sp_admission_sq.jpg',
        alt: "Scholar's Point square admission promotion poster",
        title: 'Admissions Open 2026 (Feed)',
        caption: 'High-clarity promotional ad outlining batches, features, and contact details.',
        aspect: 'square',
      },
      {
        src: '/assets/portfolio/sp_admission_tall.jpg',
        alt: "Scholar's Point vertical admission promotion flyer",
        title: 'Admissions Open 2026 (Vertical)',
        caption: 'Vertical print/story adaptation preserving structured information hierarchy.',
        aspect: 'portrait',
      },
    ],
    relatedIds: ['creative-posters-billboards', 'magazine-ads'],
    inquiryType: 'Social Media Content',
  },
  {
    id: 'magazine-ads',
    number: '02',
    title: 'Magazine & Advertisement Design',
    categoryLabel: 'Editorial Design & Advertising',
    categories: ['Advertising', 'Graphic Design'],
    shortDescription:
      'Golden Glamour beauty magazine cover, Lumiere perfume campaign, SanDisk speed ad concepts, and Bali Springs luxury print ad.',
    typeNote: 'Editorial & Print Concepts',
    coverImage:
      '/assets/aistudio/DocScanner_Mar_8__2026_12-11_PM-1_1806725676577706__75e91469.jpg',
    coverAlt: 'Golden Glamour The Beauty Issue magazine cover designed by Riya Meshram',
    heroImage: '/assets/aistudio/IMG-20261220-WA0007_75acc830.jpg',
    overview:
      'An editorial and print advertising showcase exploring magazine masthead design, luxury beauty styling, dramatic product art direction, and high-contrast tech ad concepts.',
    objective:
      'Practice and demonstrate strong visual hierarchy, subject retouching, lighting integration, and persuasive headline placement across beauty, fragrance, storage hardware, and real estate.',
    approach:
      'Balanced display serif mastheads for Golden Glamour and Lumiere against sharp modern sans-serif copy for the SanDisk speed series and script-led hospitality warmth for Bali Springs.',
    highlights: [
      'Golden Glamour — Beauty magazine cover with product cut-outs & masthead styling',
      'Lumiere — Gold Leaf Edit luxury Eau de Parfum print advertisement',
      'SanDisk — Two "Tiny in Size, Massive in Speed" advertising concepts',
      'Bali Springs — Luxury farmhouse print ad (Ramtek, Nagpur)',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    assets: [
      {
        src: '/assets/aistudio/DocScanner_Mar_8__2026_12-11_PM-1_1806725676577706__75e91469.jpg',
        alt: 'Golden Glamour beauty magazine cover',
        title: 'Golden Glamour — The Beauty Issue',
        caption: 'Editorial beauty cover integrating studio portraiture, cosmetics composition, and warm metallic masthead.',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/DocScanner_Mar_8__2026_12-11_PM-1_1806800180564032__f76edb7e.jpg',
        alt: 'Lumiere Gold Leaf Edit perfume advertisement',
        title: 'Lumiere — Eau de Parfum Ad',
        caption: 'Midnight-blue and gold luxury fragrance layout highlighting the Gold Leaf bottle.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/sandisk_lightning.jpg',
        alt: 'SanDisk high-speed lightning concept advertisement',
        title: 'SanDisk — Lightning Speed Concept',
        caption: 'Dark high-contrast concept emphasizing ultra-fast transfer energy.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/sandisk_hummingbird.jpg',
        alt: 'SanDisk hummingbird precision speed advertisement',
        title: 'SanDisk — Hummingbird Concept',
        caption: 'Visual metaphor linking silent agility and flight-speed performance.',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/DocScanner_Dec_29__2025_5-16_PM-1_23654473787536__d76fab97.jpg',
        alt: 'Bali Springs Farm Houses advertisement design',
        title: 'Bali Springs — Farmhouse Ad',
        caption: 'Earthy dark-chocolate and gold print creative for Ramtek, Nagpur.',
        aspect: 'square',
      },
    ],
    relatedIds: ['photography-portfolio', 'creative-posters-billboards'],
    inquiryType: 'Advertisement Design',
  },
  {
    id: 'dabur-honey',
    number: '03',
    title: 'Dabur Honey – Packaging Redesign',
    categoryLabel: 'Branding & Packaging',
    categories: ['Branding', 'Graphic Design'],
    shortDescription:
      'A modern packaging redesign concept for a honey product, including visual identity, wrap label layout, and physical jar presentation.',
    typeNote: 'Redesign Concept',
    coverImage: '/assets/portfolio/dabur_jar.jpg',
    coverAlt: 'Dabur Organic Honey redesigned jar packaging concept mockup',
    heroImage: '/assets/aistudio/IMG-20261220-WA0010_799164dd.jpg',
    overview:
      'An independent packaging redesign concept created for portfolio exploration—not an official commissioned project. Reimagines a classic organic honey jar with cleaner label organization, warm golden honeycomb warmth, and an updated shelf-ready presentation.',
    objective:
      'Create an approachable, warm, and immediately legible honey packaging system that balances nutritional clarity, natural product cues, and shelf visibility.',
    approach:
      'Built around saturated honey-amber and botanical green tones, pairing the central honey-dipper hero graphic with distinct nutritional table and health-benefits panels on a wrap-around label.',
    highlights: [
      'Presented explicitly as a redesign concept for portfolio study',
      'Clean brand mark placement & organic hierarchy',
      'Full wrap-around label featuring nutritional table & product details',
      'Applied physical jar packaging presentation',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    palette: [
      { name: 'Honey Amber', hex: '#F39C12' },
      { name: 'Golden Yellow', hex: '#F9D423' },
      { name: 'Botanical Green', hex: '#145A32' },
      { name: 'Raw Terracotta', hex: '#B44F2E' },
    ],
    assets: [
      {
        src: '/assets/portfolio/dabur_jar.jpg',
        alt: 'Dabur Organic Honey redesigned packaging jar held in hand',
        title: 'Jar Packaging Presentation',
        caption: 'Physical jar mockup displaying the redesigned label in natural light.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/dabur_label.jpg',
        alt: 'Flat wrap-around label layout for Dabur Organic Honey concept',
        title: 'Full Wrap Label Design',
        caption: 'Unfolded label layout showing nutrition grid, hero front panel, and benefits panel.',
        aspect: 'wide',
      },
      {
        src: '/assets/portfolio/dabur_logo.jpg',
        alt: 'Dabur Honey concept logo exploration',
        title: 'Logo Treatment',
        caption: 'Simplified emblem presentation used across the redesign concept.',
        aspect: 'square',
      },
      {
        src: '/assets/aistudio/IMG-20261220-WA0010_799164dd.jpg',
        alt: 'Dabur Honey complete brand redesign board',
        title: 'Complete Redesign Board',
        caption: 'Summary overview slide presenting logo, flat label, and jar application together.',
        aspect: 'landscape',
      },
    ],
    relatedIds: ['ivory-house-cafe', 'magazine-ads'],
    inquiryType: 'Packaging Design',
  },
  {
    id: 'ivory-house-cafe',
    number: '04',
    title: 'Ivory House Cafe – Corporate Identity',
    categoryLabel: 'Brand Identity Design',
    categories: ['Branding', 'Graphic Design'],
    shortDescription:
      'A corporate identity concept for a cafe blending warmth, elegance, comfort, and music-inspired visual elements in chocolate brown and amber.',
    typeNote: 'Brand Identity Concept',
    coverImage: '/assets/portfolio/ivory_uniform.jpg',
    coverAlt: 'Ivory House Cafe uniform aprons and white shirts brand mockup',
    heroImage: '/assets/portfolio/ivory_board.jpg',
    overview:
      "Ivory House Cafe represents warmth, elegance, and refined comfort—an inviting, softly lit space to enjoy coffee, pastries, and gentle acoustic atmosphere. The visual identity merges a coffee cup silhouette with musical notes to communicate hospitality and rhythm.",
    objective:
      'Develop a timeless yet approachable corporate identity system adaptable to both color applications and monochrome print/embroidery.',
    approach:
      'Started from a written creative brief and visual mood board combining coffee art and music motifs, refined curve studies into the final cup-and-note monogram, and tested legibility across Chocolate/Amber, Black & White, Grayscale, and staff apparel.',
    highlights: [
      'Creative brief & music-inspired mood board',
      'Vector work study showing cup-and-note mark construction',
      'Primary palette: Chocolate (#3C2415) & Amber (#FBB040)',
      'Typography pairing featuring Birds of Paradise',
      'Black & white, grayscale, and uniform apron/shirt applications',
    ],
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    palette: [
      { name: 'Chocolate', hex: '#3C2415' },
      { name: 'Amber', hex: '#FBB040' },
      { name: 'Ivory White', hex: '#FFFFFF' },
      { name: 'Charcoal Gray', hex: '#555555' },
    ],
    typography: ['Birds of Paradise (Display Script)'],
    assets: [
      {
        src: '/assets/portfolio/ivory_board.jpg',
        alt: 'Ivory House Cafe complete corporate identity presentation board by Riya Meshram',
        title: 'Identity Presentation Board',
        caption: 'Full brief, mood board, vector work study, color system, monochrome versions, and uniform mockup.',
        aspect: 'wide',
      },
      {
        src: '/assets/portfolio/ivory_logo.jpg',
        alt: 'Ivory House Cafe final color logo mark',
        title: 'Primary Cafe Logo',
        caption: 'Coffee cup integrated with musical note steam lines in Chocolate and Amber.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/ivory_uniform.jpg',
        alt: 'Ivory House Cafe staff shirts and brown aprons mockup',
        title: 'Apparel & Uniform Mockup',
        caption: 'Logo placement across white barista shirts and chocolate-brown aprons.',
        aspect: 'landscape',
      },
    ],
    relatedIds: ['dabur-honey', 'scholars-point'],
    inquiryType: 'Brand Identity',
  },
  {
    id: 'creative-posters-billboards',
    number: '05',
    title: 'Creative Posters & Billboard Designs',
    categoryLabel: 'Advertising & Graphic Design',
    categories: ['Advertising', 'Graphic Design'],
    shortDescription:
      'Ray-Ban billboard concept, Silent Fury movie poster, COLOUR ink typography, photo manipulations, exhibition invite, and social awareness posters.',
    typeNote: 'Poster & OOH Series',
    coverImage: '/assets/portfolio/billboard_rayban.jpg',
    coverAlt: 'Ray-Ban Never Hide outdoor billboard design mockup',
    heroImage: '/assets/aistudio/IMG-20261220-WA0008_03216143.jpg',
    overview:
      'A wide-ranging visual design series spanning out-of-home billboard advertising, cinema poster art, vibrant typographic composites, selective-color portrait editing, and public awareness campaigns.',
    objective:
      'Demonstrate versatility across distinct visual moods—commercial outdoor impact, cinematic drama, playful digital advertising, and socially meaningful messaging.',
    approach:
      'Used strong focal contrast for instant readability from a distance (Ray-Ban billboard, Screen Break poster), layered masking and color blending for editorial visuals (COLOUR, fashion pop-out), and restrained monochrome tension for Silent Fury and portrait retouching.',
    highlights: [
      'Ray-Ban "NEVER HIDE" outdoor billboard concept & mockup',
      'Silent Fury monochrome movie poster concept',
      'COLOUR liquid-ink typography artwork',
      'Fashion smartphone pop-out digital ad & portrait color-pop retouching',
      'AAJADChaavi Photography Exhibition poster',
      'Social awareness posters: Take a Screen Break, Organ Donation, Breast Cancer Awareness & Self-Actualization',
    ],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
    assets: [
      {
        src: '/assets/portfolio/billboard_rayban.jpg',
        alt: 'Ray-Ban Never Hide outdoor billboard mockup',
        title: 'Ray-Ban Billboard Mockup',
        caption: 'Outdoor hoarding concept contrasting hazy road conditions with crisp sunglass clarity.',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/DocScanner_Dec_29__2025_5-17_PM-1_23632488271086__3c114ab1.jpg',
        alt: 'Ray-Ban Never Hide flat billboard artwork',
        title: 'Ray-Ban Billboard Artwork',
        caption: 'Full-width print artwork highlighting lens contrast against overcast scenery.',
        aspect: 'wide',
      },
      {
        src: '/assets/portfolio/poster_silent_fury.jpg',
        alt: 'Silent Fury monochrome movie poster concept',
        title: 'Silent Fury — Movie Poster',
        caption: 'Dramatic dark-toned ensemble poster concept exploring moody cinema typography.',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/DocScanner_Jan_2__2026_11-40_PM-1_23598561824797__6213051a.jpg',
        alt: 'COLOUR vibrant ink typography graphic',
        title: 'COLOUR Typography Study',
        caption: 'Masked liquid-ink clouds weaving through bold geometric letterforms.',
        aspect: 'wide',
      },
      {
        src: '/assets/aistudio/DocScanner_Dec_29__2025_5-17_PM-1_23620197800413__4ec0f234.jpg',
        alt: 'E-commerce fashion model breaking out of smartphone frame',
        title: 'Mobile Fashion Pop-Out Ad',
        caption: 'Playful perspective composite for retail and app-shopping promotion.',
        aspect: 'square',
      },
      {
        src: '/assets/portfolio/poster_bw_gold.jpg',
        alt: 'Selective-color portrait highlighting gold jewelry against monochrome background',
        title: 'Selective Color Jewelry Edit',
        caption: 'Black-and-white portrait retouch isolating rich gold bridal jewelry.',
        aspect: 'square',
      },
      {
        src: '/assets/aistudio/DocScanner_Dec_29__2025_5-18_PM-1_23612332721875__5423549d.jpg',
        alt: 'Sunburst orange portrait composite graphic',
        title: 'Sunburst Studio Composite',
        caption: 'High-energy portrait cutout set against radiating pop-art stripes.',
        aspect: 'landscape',
      },
      {
        src: '/assets/portfolio/poster_photography_ex.jpg',
        alt: 'AAJADChaavi Photography Exhibition 2026 invitation poster',
        title: 'AAJADChaavi Exhibition Poster',
        caption: 'Dark monochrome photography exhibition poster with segmented aperture collage.',
        aspect: 'portrait',
      },
      {
        src: '/assets/aistudio/DocScanner_Jan_2__2026_11-40_PM-1_23606166267450__08110218.jpg',
        alt: 'Take a Screen Break digital social awareness poster by Riya Komalchand Meshram',
        title: 'Take a Screen Break',
        caption: 'Applied Art social awareness poster addressing digital eye fatigue.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/poster_organ_donation.jpg',
        alt: 'Organ donation awareness poster concept',
        title: 'Organ Donation Awareness',
        caption: 'Conceptual visual poster encouraging life-saving organ donation.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/poster_breast_cancer.jpg',
        alt: 'Breast cancer awareness social poster',
        title: 'Breast Cancer Awareness',
        caption: 'Minimalist pink ribbon visual advocating health over pressure.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/poster_self_actual.jpg',
        alt: 'Self-Actualization informational graphic poster',
        title: 'Self-Actualization Infographic',
        caption: 'Structured educational poster summarizing Maslow’s characteristics of self-actualization.',
        aspect: 'portrait',
      },
    ],
    relatedIds: ['magazine-ads', 'jbl-storytelling'],
    inquiryType: 'Graphic Design',
  },
  {
    id: 'photography-portfolio',
    number: '06',
    title: 'Photography Portfolio',
    categoryLabel: 'Photography',
    categories: ['Photography'],
    shortDescription:
      'Editorial fashion portraits, luxury perfume lighting, moody Indian dessert styling, beverage shoots, and studio product photography.',
    typeNote: 'Photography Collection',
    coverImage: '/assets/aistudio/DocScanner_Mar_8__2026_9-57_PM-1_34613806919917__9b0da0ea.jpg',
    coverAlt: "Overhead moody food photography of Dinshaw's Badam-Pista Shrikhand in a brass bowl",
    heroImage: '/assets/aistudio/DocScanner_Mar_8__2026_9-57_PM-1_34613806919917__9b0da0ea.jpg',
    overview:
      'A curated photography series covering studio fashion portraiture, fragrance product direction, rich low-key food styling, and bright commercial beverage setups.',
    objective:
      'Capture textures, lighting mood, and subject personality in-camera while preparing clean compositions suitable for editorial covers, social campaigns, and brand catalogs.',
    approach:
      'Adapted lighting ratios to the story of each subject—warm brass highlights over dark slate for Shrikhand, deep cool blue key lighting for fragrance mystery, crisp high-key studio light for minimal perfume portraits, and fresh sunlit contrast for beverage shots.',
    highlights: [
      'Fashion & editorial model portraiture',
      'Fragrance & luxury perfume studio lighting (white & moody blue)',
      "Dinshaw's Badam-Pista Shrikhand dark-slate food styling",
      'Commercial beverage photography (Fanta) & chocolate dessert styling',
    ],
    tools: ['Studio Photography', 'Adobe Photoshop'],
    assets: [
      {
        src: '/assets/aistudio/DocScanner_Mar_8__2026_9-57_PM-1_34613806919917__9b0da0ea.jpg',
        alt: "Overhead food photography of Dinshaw's Badam-Pista Shrikhand with almonds and pistachios",
        title: "Dinshaw's Shrikhand — Overhead Food Shoot",
        caption: 'Warm brass thali, crushed rose petals, and directional lighting on dark slate.',
        aspect: 'landscape',
      },
      {
        src: '/assets/portfolio/photo_perfume_blue.jpg',
        alt: 'Moody blue studio perfume photography with model',
        title: 'Gold Leaf Perfume — Moody Studio',
        caption: 'Close-up editorial fragrance shot lit with cool blue atmosphere.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/photo_fashion_black.jpg',
        alt: 'Editorial fashion portrait in black against soft gray studio backdrop',
        title: 'Studio Fashion Portrait',
        caption: 'Minimal high-contrast posture study framed against neutral gray.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/photo_perfume_white.jpg',
        alt: 'High-key white background perfume portrait',
        title: 'Perfume Portrait — High Key',
        caption: 'Clean minimalist fragrance frame designed for beauty campaigns.',
        aspect: 'portrait',
      },
      {
        src: '/assets/portfolio/photo_fanta.jpg',
        alt: 'Commercial orange Fanta beverage studio photography with fresh orange slice',
        title: 'Fanta Beverage Shoot',
        caption: 'Vibrant backlit commercial composition pairing citrus props with foliage.',
        aspect: 'square',
      },
      {
        src: '/assets/portfolio/photo_brownie.jpg',
        alt: 'Chocolate brownie cake dessert photography with strawberries and pink rose',
        title: 'Chocolate Cake — Food Styling',
        caption: 'Rich crimson backdrop framing textured cocoa layers and fresh strawberries.',
        aspect: 'portrait',
      },
    ],
    relatedIds: ['magazine-ads', 'jbl-storytelling'],
    inquiryType: 'Product Photography',
  },
  {
    id: 'jbl-storytelling',
    number: '07',
    title: 'JBL – Visual Storytelling Advertisement',
    categoryLabel: 'Content Storytelling',
    categories: ['Advertising', 'Video Editing', 'Motion Graphics'],
    shortDescription:
      'An 8-scene advertising storyboard exploring friendship, music, and spontaneous connection through a headphone campaign concept.',
    typeNote: 'Concept Storyboard',
    coverImage: '/assets/portfolio/jbl_full_slide.jpg',
    coverAlt: 'JBL Dare to Listen visual storytelling advertisement concept and storyboard',
    heroImage: '/assets/portfolio/jbl_full_slide.jpg',
    overview:
      'A narrative advertising concept developed for portfolio storytelling—not an official commissioned campaign. Follows two strangers sharing a spontaneous moment over music in an elevator, leading from a quiet commute to a warm friendship at a cafe.',
    objective:
      'Show how narrative pacing, shot progression, and conversational copy ("Kabhi kabhi dosti… bina plan ke mil jaati hai") can turn a consumer audio product into an emotional story.',
    approach:
      'Mapped out an 8-beat visual storyboard covering close-up listening shots, prop cues (lift button 7), shared singing reactions, handshake beat, street walk transition, and final café sync frame under the tagline "Find your sync. Dare to Listen."',
    highlights: [
      'Presented explicitly as a creative advertising concept',
      '8-frame storyboard sequence detailing narrative progression',
      'Bilingual conversational storytelling hook',
      'Final key-visual advertisement spread with brand message',
    ],
    tools: ['Visual Storytelling', 'Adobe Photoshop', 'Adobe Premiere Pro'],
    assets: [
      {
        src: '/assets/portfolio/jbl_full_slide.jpg',
        alt: 'JBL Dare to Listen campaign frames displayed on tablet beside storyboard booklet',
        title: 'Campaign Frames & Concept Spread',
        caption: 'Key emotional beats connecting elevator encounter to final cafe friendship scene.',
        aspect: 'wide',
      },
      {
        src: '/assets/portfolio/jbl_storyboard_grid.jpg',
        alt: 'Eight-frame storyboard grid detailing JBL headphone advertisement sequence',
        title: '8-Scene Storyboard Grid',
        caption: '1. Girl Listening · 2. Lift Button · 3. Second Girl Enters · 4. Singing Together · 5. Handshake Moment · 6. Walking to Cafe · 7. Brown Bean Café · 8. Laughing in Cafe.',
        aspect: 'landscape',
      },
    ],
    relatedIds: ['magazine-ads', 'creative-posters-billboards'],
    inquiryType: 'Video Editing',
  },
];

export const PHOTOGRAPHY_GALLERY: PhotoItem[] = [
  {
    id: 'ph-shrikhand',
    src: '/assets/aistudio/DocScanner_Mar_8__2026_9-57_PM-1_34613806919917__9b0da0ea.jpg',
    alt: "Overhead food photography of Dinshaw's Shrikhand Badam-Pista with nuts and rose petals",
    title: "Dinshaw's Badam-Pista Shrikhand",
    category: 'Food & Beverage',
    note: 'Low-key overhead food styling with brass accents',
    aspectClass: 'md:col-span-2 aspect-[4/3]',
  },
  {
    id: 'ph-perfume-blue',
    src: '/assets/portfolio/photo_perfume_blue.jpg',
    alt: 'Editorial perfume close-up with deep blue studio lighting',
    title: 'Gold Leaf — Moody Fragrance',
    category: 'Perfume',
    note: 'Directional cool-blue studio rim light',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'ph-fashion',
    src: '/assets/portfolio/photo_fashion_black.jpg',
    alt: 'Fashion model portrait in black against clean light gray background',
    title: 'Editorial Fashion Study',
    category: 'Fashion',
    note: 'Minimal studio portrait composition',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'ph-perfume-white',
    src: '/assets/portfolio/photo_perfume_white.jpg',
    alt: 'Clean white-background beauty portrait holding perfume bottle',
    title: 'High-Key Perfume Portrait',
    category: 'Perfume',
    note: 'Clean beauty framing for ad layouts',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'ph-fanta',
    src: '/assets/portfolio/photo_fanta.jpg',
    alt: 'Commercial Fanta orange bottle shoot with fresh orange slices and greenery',
    title: 'Citrus Beverage Shoot',
    category: 'Food & Beverage',
    note: 'Backlit commercial product composition',
    aspectClass: 'aspect-[4/4]',
  },
  {
    id: 'ph-brownie',
    src: '/assets/portfolio/photo_brownie.jpg',
    alt: 'Chocolate cake brownie slices styled with strawberries on vivid crimson background',
    title: 'Chocolate Cake & Berries',
    category: 'Food & Beverage',
    note: 'Vibrant crimson backdrop dessert shoot',
    aspectClass: 'aspect-[3/4]',
  },
];

export const REEL_CATEGORIES = [
  'All',
  'Cinematic Reels',
  'Promotional Videos',
  'Social Media Content',
  'Product Videos',
  'Creative Storytelling',
  'Video Editing',
  'Motion Graphics',
] as const;

export const INITIAL_REEL_SLOTS: ReelSlot[] = [
  {
    id: 'reel-1',
    title: 'Cinematic Edit Slot',
    category: 'Cinematic Reels',
    description: 'Upload a vertical 9:16 reel or add a real @ar_production203 link to showcase here.',
    posterImage: '/assets/aistudio/IMG_9646_b719b517.jpg',
    instagramUrl: 'https://www.instagram.com/ar_production203/',
  },
  {
    id: 'reel-2',
    title: 'Product Film Slot',
    category: 'Product Videos',
    description: 'Designed for perfume, food, or commercial tabletop motion reels.',
    posterImage: '/assets/portfolio/photo_perfume_blue.jpg',
    instagramUrl: 'https://www.instagram.com/ar_production203/',
  },
  {
    id: 'reel-3',
    title: 'Brand Storyboard Reel',
    category: 'Creative Storytelling',
    description: 'Preview slot for narrative commercial cuts inspired by the JBL concept.',
    posterImage: '/assets/portfolio/jbl_full_slide.jpg',
    instagramUrl: 'https://www.instagram.com/ar_production203/',
  },
  {
    id: 'reel-4',
    title: 'Motion & Social Promo',
    category: 'Motion Graphics',
    description: 'Upload animated title promos, festival reels, or client campaign edits.',
    posterImage: '/assets/aistudio/DocScanner_Mar_8__2026_12-11_PM-1_1806725676577706__75e91469.jpg',
    instagramUrl: 'https://www.instagram.com/ar_production203/',
  },
];

export const SERVICES = [
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description:
      'Social media creatives, posters, banners, certificates and promotional materials.',
    icon: 'Layers',
  },
  {
    id: 'social-media',
    title: 'Social Media Content',
    description:
      'Creative posts, campaign designs, reels and visual content tailored for feeds.',
    icon: 'Share2',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description:
      'Cinematic edits, promotional videos, reels and storytelling content.',
    icon: 'Film',
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    description:
      'Animated titles, visual effects and motion-based advertisements.',
    icon: 'Sparkles',
  },
  {
    id: 'brand-identity',
    title: 'Brand Identity',
    description:
      'Logo design, visual identity, typography and brand guidelines.',
    icon: 'PenTool',
  },
  {
    id: 'product-photography',
    title: 'Product Photography',
    description:
      'Creative product, perfume, food and commercial photography.',
    icon: 'Camera',
  },
  {
    id: 'packaging-design',
    title: 'Packaging Design',
    description:
      'Product labels, packaging concepts and shelf-ready brand presentation.',
    icon: 'Package',
  },
  {
    id: 'advertisement-design',
    title: 'Advertisement Design',
    description:
      'Digital advertisements, magazine designs and billboard concepts.',
    icon: 'Megaphone',
  },
] as const;

export const SOFTWARE_TOOLS = [
  {
    code: 'Ps',
    name: 'Adobe Photoshop',
    focus: 'Photo Retouching & Composite Art',
    accentBg: 'bg-[#001E36]',
    accentText: 'text-[#31A8FF]',
    border: 'border-[#31A8FF]/30',
  },
  {
    code: 'Ai',
    name: 'Adobe Illustrator',
    focus: 'Vector Marks & Brand Identity',
    accentBg: 'bg-[#330000]',
    accentText: 'text-[#FF9A00]',
    border: 'border-[#FF9A00]/30',
  },
  {
    code: 'Ae',
    name: 'Adobe After Effects',
    focus: 'Motion Graphics & Titles',
    accentBg: 'bg-[#1D1236]',
    accentText: 'text-[#9999FF]',
    border: 'border-[#9999FF]/30',
  },
  {
    code: 'Pr',
    name: 'Adobe Premiere Pro',
    focus: 'Video Editing & Pacing',
    accentBg: 'bg-[#1D1236]',
    accentText: 'text-[#EA77FF]',
    border: 'border-[#EA77FF]/30',
  },
  {
    code: 'Cv',
    name: 'Canva',
    focus: 'Rapid Social Campaigns & Layouts',
    accentBg: 'bg-[#082B36]',
    accentText: 'text-[#00C4CC]',
    border: 'border-[#00C4CC]/30',
  },
];

export const CREATIVE_SKILLS = [
  'Graphic Design',
  'Video Editing',
  'Motion Graphics',
  'Social Media Design',
  'Photography',
  'Visual Storytelling',
  'Brand Identity',
  'Packaging Design',
  'Typography',
  'Color Theory',
  'Advertising Design',
  'Creative Concept Development',
];

export const DESIGN_PROCESS = [
  {
    step: '01',
    title: 'Research',
    summary: 'Understanding the client, audience and project requirements.',
    detail:
      'Clarifying the brand voice, target audience, platform specifications, and visual goals before sketching a single concept.',
    icon: 'Search',
  },
  {
    step: '02',
    title: 'Ideation',
    summary: 'Brainstorming, inspiration gathering and concept development.',
    detail:
      'Building mood boards, exploring references, mapping storyboard beats, and narrowing down the strongest creative direction.',
    icon: 'Lightbulb',
  },
  {
    step: '03',
    title: 'Design',
    summary: 'Creating visual concepts and bringing ideas to life.',
    detail:
      'Crafting layouts, typography systems, photo composites, packaging wraps, or edited video sequences with consistent polish.',
    icon: 'PenTool',
  },
  {
    step: '04',
    title: 'Refine',
    summary: 'Reviewing feedback and improving the design.',
    detail:
      'Tightening alignment, contrast, pacing, and color balance based on constructive feedback until every element feels intentional.',
    icon: 'SlidersHorizontal',
  },
  {
    step: '05',
    title: 'Deliver',
    summary: 'Providing polished final creative assets.',
    detail:
      'Exporting ready-to-publish digital, print, and social deliverables formatted accurately for every required channel.',
    icon: 'Send',
  },
];

export const ROLES_OF_INTEREST = [
  'Graphic Designer',
  'Video Editor',
  'Social Media Designer',
  'Content Creator',
  'Motion Graphics Designer',
  'Visual Designer',
  'Creative Designer',
  'Photography Assistant',
];

export const INQUIRY_PROJECT_TYPES = [
  'Graphic Design',
  'Social Media Content',
  'Video Editing',
  'Motion Graphics',
  'Brand Identity',
  'Product Photography',
  'Packaging Design',
  'Advertisement Design',
  'Full-Time / Job Opportunity',
  'Other Creative Project',
];
