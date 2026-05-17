import {
  getAirportHubPath,
  getAirportRoutePath,
  getLocationPath,
  getRoutePath,
  getServicePath,
  siteUrl,
} from './localSeo';
import { blogTranslations, type BlogLocale, type BlogTranslationEntry } from './blogTranslations';

export interface BlogPageLink {
  href: string;
  label: string;
  description: string;
}

export interface BlogPost {
  locale: BlogLocale;
  direction: 'ltr' | 'rtl';
  title: string;
  order: number;
  slug: string;
  baseSlug: string;
  path: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  targetAudience: string;
  articleType: string;
  internalLinkSuggestions: string[];
  featuredImageIdea: string;
  body: string;
  excerpt: string;
  wordCount: number;
  readingTimeMinutes: number;
  relatedPostSlugs: string[];
  pageLinks: BlogPageLink[];
  alternateLinks: Array<{ hrefLang: string; href: string }>;
}

interface BlogFrontmatter {
  title: string;
  order: number;
  slug: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  targetAudience: string;
  articleType: string;
  internalLinkSuggestions: string[];
  featuredImageIdea: string;
}

const rawBlogFiles = import.meta.glob('../content/blogs/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const localeRootPaths: Record<BlogLocale, string> = {
  fr: '/blog',
  en: '/en/blog',
  ar: '/ar/blog',
};

const localeLabels = {
  fr: {
    blog: 'Blog',
    article: 'Article',
    related: 'Articles lies',
    continue: 'Suite logique',
    readMore: 'Aller plus loin',
    turnIntoPage: 'Transformer cette lecture en page utile ou en demande de trajet',
    turnIntoPageCopy:
      'Cet article soutient une intention editoriale precise. Pour passer du conseil a une page commerciale plus concrete, vous pouvez continuer vers les destinations, services ou trajets deja publies sur le site.',
    backToBlog: 'Retour au blog',
    bookRide: 'Reserver un trajet',
  },
  en: {
    blog: 'Blog',
    article: 'Article',
    related: 'Related articles',
    continue: 'Next step',
    readMore: 'Continue reading',
    turnIntoPage: 'Turn this reading into a useful page or a booking request',
    turnIntoPageCopy:
      'This article supports a specific search intent. To move from advice to a more commercial page, continue to the destinations, services or transfer routes already published on the site.',
    backToBlog: 'Back to blog',
    bookRide: 'Book a ride',
  },
  ar: {
    blog: 'المدونة',
    article: 'المقال',
    related: 'مقالات مرتبطة',
    continue: 'الخطوة التالية',
    readMore: 'متابعة القراءة',
    turnIntoPage: 'حوّل هذه القراءة إلى صفحة مفيدة أو طلب حجز',
    turnIntoPageCopy:
      'يدعم هذا المقال نية بحث واضحة. وإذا أردت الانتقال من المحتوى الإرشادي إلى صفحة أكثر عملية، يمكنك متابعة صفحات الوجهات أو الخدمات أو المسارات المنشورة على الموقع.',
    backToBlog: 'العودة إلى المدونة',
    bookRide: 'احجز رحلة',
  },
} as const;

const relatedPostMap: Record<string, string[]> = {
  'chauffeur-prive-nice-course-improvisee': [
    'uber-taxi-chauffeur-prive-nice-quelle-option-choisir',
    'reserver-chauffeur-prive-cote-azur-criteres-avant-choisir',
  ],
  'transfert-aeroport-nice-monaco-organiser-arrivee': [
    'chauffeur-prive-monaco-anticiper-deplacements',
    'hotel-villa-gare-aeroport-transferts-prives-riviera',
  ],
  'transfert-aeroport-nice-cannes-ce-quil-faut-prevoir': [
    'chauffeur-prive-cannes-sejours-hotels-evenements',
    'evenement-cannes-organiser-trajets-chauffeur',
  ],
  'chauffeur-prive-cannes-sejours-hotels-evenements': [
    'transfert-aeroport-nice-cannes-ce-quil-faut-prevoir',
    'evenement-cannes-organiser-trajets-chauffeur',
  ],
  'chauffeur-prive-monaco-anticiper-deplacements': [
    'transfert-aeroport-nice-monaco-organiser-arrivee',
    'deplacement-professionnel-monaco-nice-transport-prive-organise',
  ],
  'uber-taxi-chauffeur-prive-nice-quelle-option-choisir': [
    'chauffeur-prive-nice-course-improvisee',
    'reserver-chauffeur-prive-cote-azur-criteres-avant-choisir',
  ],
  'reserver-chauffeur-prive-cote-azur-criteres-avant-choisir': [
    'uber-taxi-chauffeur-prive-nice-quelle-option-choisir',
    'voyageur-premium-cote-azur-choisir-transport-confortable-discret',
  ],
  'deplacement-professionnel-monaco-nice-transport-prive-organise': [
    'chauffeur-prive-monaco-anticiper-deplacements',
    'evenement-cannes-organiser-trajets-chauffeur',
  ],
  'hotel-villa-gare-aeroport-transferts-prives-riviera': [
    'transfert-aeroport-nice-monaco-organiser-arrivee',
    'voyageur-premium-cote-azur-choisir-transport-confortable-discret',
  ],
  'evenement-cannes-organiser-trajets-chauffeur': [
    'chauffeur-prive-cannes-sejours-hotels-evenements',
    'deplacement-professionnel-monaco-nice-transport-prive-organise',
  ],
  'visiter-nice-cannes-monaco-sans-stress-chauffeur-prive': [
    'chauffeur-prive-nice-course-improvisee',
    'voyageur-premium-cote-azur-choisir-transport-confortable-discret',
  ],
  'voyageur-premium-cote-azur-choisir-transport-confortable-discret': [
    'reserver-chauffeur-prive-cote-azur-criteres-avant-choisir',
    'visiter-nice-cannes-monaco-sans-stress-chauffeur-prive',
  ],
};

const pageLinkMap: Record<string, BlogPageLink[]> = {
  'chauffeur-prive-nice-course-improvisee': [
    {
      href: getLocationPath('nice'),
      label: 'Chauffeur prive a Nice',
      description: 'Page locale principale pour les trajets premium et les deplacements a Nice.',
    },
    {
      href: getServicePath('chauffeur-prive'),
      label: 'Service chauffeur prive',
      description: 'Presentation de l’offre chauffeur prive sur la Cote d’Azur.',
    },
    {
      href: '/book',
      label: 'Reservation',
      description: 'Continuer vers la demande de reservation pour un trajet deja defini.',
    },
  ],
  'transfert-aeroport-nice-monaco-organiser-arrivee': [
    {
      href: getAirportRoutePath('monaco'),
      label: 'Transfert Aeroport Nice vers Monaco',
      description: 'Route commerciale dediee pour les arrivees vers Monaco depuis Nice Airport.',
    },
    {
      href: getLocationPath('monaco'),
      label: 'Chauffeur prive Monaco',
      description: 'Page locale Monaco pour hotels, residences et deplacements premium.',
    },
    {
      href: getAirportHubPath(),
      label: 'Hub Aeroport Nice Cote d’Azur',
      description: 'Vue d’ensemble des transferts aeroport les plus demandes.',
    },
  ],
  'transfert-aeroport-nice-cannes-ce-quil-faut-prevoir': [
    {
      href: getAirportRoutePath('cannes'),
      label: 'Transfert Aeroport Nice vers Cannes',
      description: 'Page dediee au transfert aeroport vers Cannes.',
    },
    {
      href: getLocationPath('cannes'),
      label: 'Chauffeur prive Cannes',
      description: 'Page locale Cannes reliee aux sejours, evenements et trajets premium.',
    },
    {
      href: getAirportHubPath(),
      label: 'Tous les transferts aeroport',
      description: 'Hub Aeroport Nice et principales destinations de la Riviera.',
    },
  ],
  'chauffeur-prive-cannes-sejours-hotels-evenements': [
    {
      href: getLocationPath('cannes'),
      label: 'Chauffeur prive a Cannes',
      description: 'Page locale dediee a Cannes, aux hotels et aux usages evenementiels.',
    },
    {
      href: getServicePath('transfert-evenement'),
      label: 'Transfert evenement',
      description: 'Service public oriente congres, festival, soiree et logistique premium.',
    },
    {
      href: '/book',
      label: 'Reserver un trajet',
      description: 'Passer a la demande de reservation pour un sejour ou un evenement.',
    },
  ],
  'chauffeur-prive-monaco-anticiper-deplacements': [
    {
      href: getLocationPath('monaco'),
      label: 'Chauffeur prive Monaco',
      description: 'Page locale Monaco pour Monte-Carlo, hotels et deplacements discrets.',
    },
    {
      href: getAirportRoutePath('monaco'),
      label: 'Aeroport Nice vers Monaco',
      description: 'Transfert aeroport dedie pour les arrivees en Principaute.',
    },
    {
      href: getServicePath('chauffeur-affaires'),
      label: 'Chauffeur affaires',
      description: 'Service pertinent pour les rendez-vous et agendas business sur la Riviera.',
    },
  ],
  'uber-taxi-chauffeur-prive-nice-quelle-option-choisir': [
    {
      href: getLocationPath('nice'),
      label: 'Chauffeur prive Nice',
      description: 'Page locale Nice pour les trajets premium, hotels et rendez-vous.',
    },
    {
      href: getServicePath('chauffeur-prive'),
      label: 'Comparer a partir du service chauffeur prive',
      description: 'Presentation de l’usage chauffeur prive sur la Cote d’Azur.',
    },
    {
      href: '/book',
      label: 'Demander un trajet',
      description: 'Acceder a la reservation si le besoin est deja clarifie.',
    },
  ],
  'reserver-chauffeur-prive-cote-azur-criteres-avant-choisir': [
    {
      href: getServicePath('chauffeur-prive'),
      label: 'Service chauffeur prive',
      description: 'Point d’entree principal pour comprendre l’offre chauffeur prive.',
    },
    {
      href: '/premium',
      label: 'Univers premium',
      description: 'Page premium pour les attentes de confort, discretion et standing.',
    },
    {
      href: '/book',
      label: 'Lancer une reservation',
      description: 'Faire une demande de trajet sur la Riviera.',
    },
  ],
  'deplacement-professionnel-monaco-nice-transport-prive-organise': [
    {
      href: getServicePath('chauffeur-affaires'),
      label: 'Chauffeur affaires',
      description: 'Service dedie aux rendez-vous, roadshows et agendas serres.',
    },
    {
      href: getLocationPath('monaco'),
      label: 'Monaco',
      description: 'Page locale Monaco pour les deplacements business et premium.',
    },
    {
      href: getLocationPath('nice'),
      label: 'Nice',
      description: 'Page locale Nice, point d’entree aeroport et business principal.',
    },
  ],
  'hotel-villa-gare-aeroport-transferts-prives-riviera': [
    {
      href: getServicePath('chauffeur-prive'),
      label: 'Chauffeur prive',
      description: 'Service central pour les sejours, hotels, villas et trajets premium.',
    },
    {
      href: getAirportHubPath(),
      label: 'Hub Aeroport Nice',
      description: 'Pages aeroport et routes principales depuis Nice Cote d’Azur.',
    },
    {
      href: getLocationPath('cap-ferrat'),
      label: 'Saint-Jean-Cap-Ferrat',
      description: 'Ancrage local coherent avec les usages villas et sejours premium.',
    },
  ],
  'evenement-cannes-organiser-trajets-chauffeur': [
    {
      href: getServicePath('transfert-evenement'),
      label: 'Transfert evenement',
      description: 'Service adapte aux congres, festivals et logistiques a horaires fixes.',
    },
    {
      href: getLocationPath('cannes'),
      label: 'Chauffeur prive Cannes',
      description: 'Page locale Cannes pour hotels, Croisette et deplacements evenementiels.',
    },
    {
      href: '/book',
      label: 'Demander un chauffeur',
      description: 'Continuer vers la reservation pour un besoin deja date.',
    },
  ],
  'visiter-nice-cannes-monaco-sans-stress-chauffeur-prive': [
    {
      href: getLocationPath('nice'),
      label: 'Commencer par Nice',
      description: 'Page locale du principal point d’entree sur la Riviera.',
    },
    {
      href: getLocationPath('monaco'),
      label: 'Continuer vers Monaco',
      description: 'Page locale Monaco pour les trajets premium et sejours haut de gamme.',
    },
    {
      href: getRoutePath('nice-cannes'),
      label: 'Trajet Nice Cannes',
      description: 'Route dediee pour un axe touristique et business fort.',
    },
  ],
  'voyageur-premium-cote-azur-choisir-transport-confortable-discret': [
    {
      href: '/premium',
      label: 'Univers premium',
      description: 'Page de positionnement premium pour Optimum Drive.',
    },
    {
      href: getServicePath('chauffeur-prive'),
      label: 'Service chauffeur prive',
      description: 'Presentation du coeur d’offre pour les deplacements premium.',
    },
    {
      href: '/contact',
      label: 'Contact',
      description: 'Page de contact redirigeant vers le point d’entree Optimutech.',
    },
  ],
};

function parseFrontmatterValue(value: string) {
  const trimmed = value.trim();

  if (!trimmed) {
    return '';
  }

  try {
    return JSON.parse(trimmed);
  } catch {
    return trimmed;
  }
}

function parseBlogFile(raw: string): BlogFrontmatter & { body: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);

  if (!match) {
    throw new Error('Invalid blog markdown format.');
  }

  const [, frontmatter, content] = match;
  const data: Record<string, unknown> = {};

  frontmatter.split('\n').forEach((line) => {
    const separatorIndex = line.indexOf(':');
    if (separatorIndex === -1) return;

    const key = line.slice(0, separatorIndex).trim();
    const value = line.slice(separatorIndex + 1);
    data[key] = parseFrontmatterValue(value);
  });

  return {
    title: String(data.title ?? ''),
    order: Number(data.order ?? 0),
    slug: String(data.slug ?? ''),
    seoTitle: String(data.seoTitle ?? ''),
    metaDescription: String(data.metaDescription ?? ''),
    primaryKeyword: String(data.primaryKeyword ?? ''),
    secondaryKeywords: Array.isArray(data.secondaryKeywords) ? (data.secondaryKeywords as string[]) : [],
    searchIntent: String(data.searchIntent ?? ''),
    targetAudience: String(data.targetAudience ?? ''),
    articleType: String(data.articleType ?? ''),
    internalLinkSuggestions: Array.isArray(data.internalLinkSuggestions)
      ? (data.internalLinkSuggestions as string[])
      : [],
    featuredImageIdea: String(data.featuredImageIdea ?? ''),
    body: content.trim().replace(/^# .+\n+/, '').trim(),
  };
}

function extractExcerpt(body: string) {
  const firstParagraph = body
    .split('\n\n')
    .map((block) => block.trim())
    .find((block) => block && !block.startsWith('##') && !block.startsWith('- '));

  return firstParagraph ?? '';
}

function countWords(text: string) {
  return text
    .replace(/[#*-]/g, ' ')
    .split(/\s+/)
    .map((part) => part.trim())
    .filter(Boolean).length;
}

function localizePageLinks(
  links: BlogPageLink[],
  locale: Exclude<BlogLocale, 'fr'>,
): BlogPageLink[] {
  if (locale === 'en') {
    return links.map((link) => ({
      href: link.href,
      label:
        link.label
          .replace('Chauffeur prive', 'Private chauffeur')
          .replace('Transfert Aeroport', 'Airport transfer')
          .replace('Aeroport', 'Airport')
          .replace('Tous les transferts aeroport', 'All airport transfers')
          .replace('Hub Aeroport Nice', 'Nice Airport hub')
          .replace('Reserver un trajet', 'Book a ride')
          .replace('Reservation', 'Booking')
          .replace('Univers premium', 'Premium page')
          .replace('Contact', 'Contact')
          .replace('Monaco', 'Monaco')
          .replace('Nice', 'Nice')
          .replace('Trajet', 'Route'),
      description: link.description
        .replace('Page locale principale pour les trajets premium et les deplacements a Nice.', 'Main local page for premium journeys and travel in Nice.')
        .replace('Presentation de l’offre chauffeur prive sur la Cote d’Azur.', 'Overview of the private chauffeur offer on the French Riviera.')
        .replace('Continuer vers la demande de reservation pour un trajet deja defini.', 'Continue to the booking request for a clearly defined journey.')
        .replace('Route commerciale dediee pour les arrivees vers Monaco depuis Nice Airport.', 'Dedicated commercial page for arrivals to Monaco from Nice Airport.')
        .replace('Page locale Monaco pour hotels, residences et deplacements premium.', 'Local Monaco page for hotels, residences and premium travel.')
        .replace('Vue d’ensemble des transferts aeroport les plus demandes.', 'Overview of the most requested airport transfers.')
        .replace('Page dediee au transfert aeroport vers Cannes.', 'Dedicated page for airport transfer to Cannes.')
        .replace('Page locale Cannes reliee aux sejours, evenements et trajets premium.', 'Local Cannes page connected to stays, events and premium travel.')
        .replace('Hub Aeroport Nice et principales destinations de la Riviera.', 'Nice Airport hub and main Riviera destinations.')
        .replace('Page locale dediee a Cannes, aux hotels et aux usages evenementiels.', 'Local Cannes page for hotels, stays and event travel.')
        .replace('Service public oriente congres, festival, soiree et logistique premium.', 'Service page focused on congress, festival, evening and premium logistics.')
        .replace('Passer a la demande de reservation pour un sejour ou un evenement.', 'Continue to booking for a stay or an event.')
        .replace('Page locale Monaco pour Monte-Carlo, hotels et deplacements discrets.', 'Local Monaco page for Monte-Carlo, hotels and discreet travel.')
        .replace('Transfert aeroport dedie pour les arrivees en Principaute.', 'Dedicated airport transfer for arrivals into the Principality.')
        .replace('Service pertinent pour les rendez-vous et agendas business sur la Riviera.', 'Relevant service for meetings and business schedules on the Riviera.')
        .replace('Page locale Nice pour les trajets premium, hotels et rendez-vous.', 'Local Nice page for premium routes, hotels and appointments.')
        .replace('Presentation de l’usage chauffeur prive sur la Cote d’Azur.', 'Overview of private chauffeur use cases on the Riviera.')
        .replace('Acceder a la reservation si le besoin est deja clarifie.', 'Go to booking if the need is already clear.')
        .replace('Point d’entree principal pour comprendre l’offre chauffeur prive.', 'Main entry point to understand the private chauffeur offer.')
        .replace('Page premium pour les attentes de confort, discretion et standing.', 'Premium page for comfort, discretion and high-end positioning.')
        .replace('Faire une demande de trajet sur la Riviera.', 'Submit a transfer request on the Riviera.')
        .replace('Service dedie aux rendez-vous, roadshows et agendas serres.', 'Service dedicated to meetings, roadshows and tight schedules.')
        .replace('Page locale Monaco pour les deplacements business et premium.', 'Local Monaco page for business and premium travel.')
        .replace('Page locale Nice, point d’entree aeroport et business principal.', 'Local Nice page, main airport and business gateway.')
        .replace('Service central pour les sejours, hotels, villas et trajets premium.', 'Core service page for stays, hotels, villas and premium routes.')
        .replace('Pages aeroport et routes principales depuis Nice Cote d’Azur.', 'Airport pages and key routes from Nice Côte d’Azur.')
        .replace('Ancrage local coherent avec les usages villas et sejours premium.', 'Local page aligned with villa stays and premium accommodation.')
        .replace('Page locale Cannes pour hotels, Croisette et deplacements evenementiels.', 'Local Cannes page for hotels, the Croisette and event travel.')
        .replace('Continuer vers la reservation pour un besoin deja date.', 'Continue to booking for a confirmed event need.')
        .replace('Page locale du principal point d’entree sur la Riviera.', 'Local page for the main gateway into the Riviera.')
        .replace('Page locale Monaco pour les trajets premium et sejours haut de gamme.', 'Local Monaco page for premium routes and high-end stays.')
        .replace('Route dediee pour un axe touristique et business fort.', 'Dedicated route page for a strong tourism and business corridor.')
        .replace('Page de positionnement premium pour Optimum Drive.', 'Premium positioning page for Optimum Drive.')
        .replace('Presentation du coeur d’offre pour les deplacements premium.', 'Overview of the core offer for premium travel.')
        .replace('Page de contact redirigeant vers le point d’entree Optimutech.', 'Contact page redirecting to the Optimutech contact entry point.'),
    }));
  }

  return links.map((link) => ({
    href: link.href,
    label: link.label,
    description: link.description,
  }));
}

function buildAlternateLinks(slug: string) {
  return [
    { hrefLang: 'fr-FR', href: `${siteUrl}${localeRootPaths.fr}/${slug}` },
    { hrefLang: 'en', href: `${siteUrl}${localeRootPaths.en}/${slug}` },
    { hrefLang: 'ar', href: `${siteUrl}${localeRootPaths.ar}/${slug}` },
    { hrefLang: 'x-default', href: `${siteUrl}${localeRootPaths.fr}/${slug}` },
  ];
}

function buildBlogPost(
  locale: BlogLocale,
  parsed: BlogFrontmatter & { body: string },
  translation?: BlogTranslationEntry,
): BlogPost {
  const source = translation
    ? {
        ...parsed,
        ...translation,
      }
    : parsed;
  const path = `${localeRootPaths[locale]}/${parsed.slug}`;
  const wordCount = countWords(source.body);

  return {
    locale,
    direction: locale === 'ar' ? 'rtl' : 'ltr',
    title: source.title,
    order: parsed.order,
    slug: parsed.slug,
    baseSlug: parsed.slug,
    path,
    seoTitle: source.seoTitle,
    metaDescription: source.metaDescription,
    primaryKeyword: source.primaryKeyword,
    secondaryKeywords: source.secondaryKeywords,
    searchIntent: source.searchIntent,
    targetAudience: source.targetAudience,
    articleType: source.articleType,
    internalLinkSuggestions: parsed.internalLinkSuggestions,
    featuredImageIdea: parsed.featuredImageIdea,
    body: source.body,
    excerpt: extractExcerpt(source.body),
    wordCount,
    readingTimeMinutes: Math.max(3, Math.round(wordCount / 220)),
    relatedPostSlugs: relatedPostMap[parsed.slug] ?? [],
    pageLinks: locale === 'fr' ? pageLinkMap[parsed.slug] ?? [] : localizePageLinks(pageLinkMap[parsed.slug] ?? [], locale),
    alternateLinks: buildAlternateLinks(parsed.slug),
  };
}

const parsedBlogPosts = Object.values(rawBlogFiles)
  .map((raw) => parseBlogFile(raw))
  .sort((first, second) => first.order - second.order);

export const blogPosts = parsedBlogPosts.map((post) => buildBlogPost('fr', post));
export const blogPostsEn = parsedBlogPosts.map((post) => buildBlogPost('en', post, blogTranslations.en[post.slug]));
export const blogPostsAr = parsedBlogPosts.map((post) => buildBlogPost('ar', post, blogTranslations.ar[post.slug]));

export const allBlogPosts = [...blogPosts, ...blogPostsEn, ...blogPostsAr];

export const featuredBlogPosts = blogPosts.slice(0, 6);
export const featuredBlogPostsEn = blogPostsEn.slice(0, 6);
export const featuredBlogPostsAr = blogPostsAr.slice(0, 6);

export function getBlogIndexPath(locale: BlogLocale) {
  return localeRootPaths[locale];
}

export function getBlogPostPath(locale: BlogLocale, slug: string) {
  return `${localeRootPaths[locale]}/${slug}`;
}

export function getLocaleLabels(locale: BlogLocale) {
  return localeLabels[locale];
}

export function getBlogPostBySlug(slug: string, locale: BlogLocale = 'fr') {
  const collection = locale === 'fr' ? blogPosts : locale === 'en' ? blogPostsEn : blogPostsAr;
  return collection.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(post: BlogPost) {
  return post.relatedPostSlugs
    .map((slug) => getBlogPostBySlug(slug, post.locale))
    .filter((candidate): candidate is BlogPost => Boolean(candidate));
}
