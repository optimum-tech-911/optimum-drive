import { pricingHubs, type PricingHub } from './pricing';

export const siteName = 'Optimum Drive';
export const siteUrl =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ||
  'https://drive.optimutech.fr';
export const siteTagline =
  'Chauffeur prive premium et transferts sur la Cote d’Azur autour de Nice, Monaco et Cannes.';
export const shareImagePath = '/brand/logo.png';

export interface ServiceLocation {
  slug: string;
  displayName: string;
  label: string;
  shortIntro: string;
  heroTitle: string;
  metaTitle: string;
  metaDescription: string;
  priority: 'primary' | 'secondary';
  indexable: boolean;
  localPromise: string;
  useCases: string[];
  highlights: string[];
  routeSlugs: string[];
  airportRouteSlugs: string[];
}

export interface ServiceDetailPage {
  slug: string;
  displayName: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  audience: string[];
  useCases: string[];
  relatedLocationSlugs: string[];
}

export interface RouteLandingPage {
  slug: string;
  departureLabel: string;
  arrivalLabel: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  supportingCopy: string;
  pricingHubSlug: PricingHub['slug'];
  pricingDestination: string;
  relatedLocationSlug: string;
}

export interface AirportTransferPage {
  slug: string;
  destinationSlug: string;
  destinationLabel: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  supportingCopy: string;
  pricingHubSlug: PricingHub['slug'];
  pricingDestination: string;
}

export const airportHub = {
  slug: 'nice-cote-dazur',
  displayName: 'Aeroport Nice Cote d’Azur',
  shortLabel: 'Aeroport Nice',
  metaTitle: 'Transfert aeroport Nice Cote d’Azur | Optimum Drive',
  metaDescription:
    'Organisez un transfert premium depuis ou vers l’aeroport Nice Cote d’Azur avec Optimum Drive pour Monaco, Cannes, Nice et la Cote d’Azur.',
  intro:
    'Optimum Drive accompagne les transferts prives depuis l’aeroport Nice Cote d’Azur vers les adresses les plus demandees de la Riviera, avec une experience orientee confort, ponctualite et lisibilite tarifaire.',
  destinations: ['nice', 'monaco', 'cannes'],
};

export const serviceLocations: ServiceLocation[] = [
  {
    slug: 'nice',
    displayName: 'Nice',
    label: 'Nice, Cote d’Azur',
    shortIntro:
      'Nice concentre l’essentiel des arrivees aeroport, des hotels premium et des rendez-vous d’affaires sur la Riviera.',
    heroTitle: 'Chauffeur prive a Nice',
    metaTitle: 'Chauffeur prive a Nice | Optimum Drive',
    metaDescription:
      'Reservez un chauffeur prive premium a Nice pour vos transferts aeroport, hotels, rendez-vous business et deplacements sur la Cote d’Azur.',
    priority: 'primary',
    indexable: true,
    localPromise:
      'Service pense pour les trajets autour de Nice, du front de mer aux palaces, residences privees et rendez-vous professionnels.',
    useCases: [
      'Transferts depuis l’aeroport Nice Cote d’Azur',
      'Deplacements entre hotels, residences et restaurants',
      'Trajets business, congres et rendez-vous premium',
    ],
    highlights: [
      'Depart strategique pour Monaco, Cannes, Antibes et Saint-Jean-Cap-Ferrat',
      'Positionnement premium sans discours tapageur',
      'Tarification visible sur les trajets les plus demandes',
    ],
    routeSlugs: ['nice-monaco', 'nice-cannes'],
    airportRouteSlugs: ['nice-airport-nice', 'nice-airport-monaco', 'nice-airport-cannes'],
  },
  {
    slug: 'monaco',
    displayName: 'Monaco',
    label: 'Monaco / Monte-Carlo',
    shortIntro:
      'Monaco exige un service fluide pour les hotels, residences, rendez-vous d’affaires, ports et evenements.',
    heroTitle: 'Chauffeur prive a Monaco',
    metaTitle: 'Chauffeur prive a Monaco | Optimum Drive',
    metaDescription:
      'Optimum Drive propose un service de chauffeur prive a Monaco pour les transferts premium, arrivees aeroport et deplacements a Monte-Carlo.',
    priority: 'primary',
    indexable: true,
    localPromise:
      'Positionnement adapte aux arrivees a Monte-Carlo, aux rendez-vous discrets et aux transferts premium depuis Nice.',
    useCases: [
      'Arrivees et departs depuis Nice et l’aeroport',
      'Transferts hotels, residences et ports',
      'Deplacements business, diners et evenements a Monaco',
    ],
    highlights: [
      'Ville au coeur de la demande chauffeur premium',
      'Liens naturels avec Nice, Beausoleil et Cap-Ferrat',
      'Routes publiees deja presentes dans la grille tarifaire',
    ],
    routeSlugs: ['nice-monaco'],
    airportRouteSlugs: ['nice-airport-monaco'],
  },
  {
    slug: 'cannes',
    displayName: 'Cannes',
    label: 'Cannes, Riviera',
    shortIntro:
      'Cannes combine hotellerie haut de gamme, rendez-vous business, evenements et transferts longue distance sur la Riviera.',
    heroTitle: 'Chauffeur prive a Cannes',
    metaTitle: 'Chauffeur prive a Cannes | Optimum Drive',
    metaDescription:
      'Reservez un chauffeur prive a Cannes avec Optimum Drive pour vos transferts aeroport, sejours premium, rendez-vous d’affaires et trajets Riviera.',
    priority: 'primary',
    indexable: true,
    localPromise:
      'Service calibre pour les trajets vers Cannes depuis Nice, les festivals, les hotels et les itineraires premium de la Riviera.',
    useCases: [
      'Transferts entre Nice, Cannes et la Croisette',
      'Arrivees hotelieres et deplacements evenementiels',
      'Trajets inter-villes premium sur la Cote d’Azur',
    ],
    highlights: [
      'Intent commercial fort sur les transferts Nice - Cannes',
      'Lien direct avec l’aeroport de Nice et les sejours premium',
      'Bonne complementarite avec services business et evenement',
    ],
    routeSlugs: ['nice-cannes'],
    airportRouteSlugs: ['nice-airport-cannes'],
  },
  {
    slug: 'antibes',
    displayName: 'Antibes',
    label: 'Antibes / Cap d’Antibes',
    shortIntro:
      'Antibes attire une clientele de sejour, de villas et de deplacements premium entre Nice, Cannes et le littoral.',
    heroTitle: 'Chauffeur prive a Antibes',
    metaTitle: 'Chauffeur prive a Antibes | Optimum Drive',
    metaDescription:
      'Service de chauffeur prive a Antibes pour vos transferts premium depuis Nice, vos arrivees hotelieres et vos deplacements sur la Riviera.',
    priority: 'secondary',
    indexable: true,
    localPromise:
      'Page d’ancrage pour Antibes et Cap d’Antibes, sans promettre plus que les trajets deja visibles dans la couverture Riviera.',
    useCases: [
      'Transferts depuis Nice vers Antibes',
      'Arrivees villas, residences et hotels',
      'Deplacements vers Cannes ou le reste de la Riviera',
    ],
    highlights: [
      'Destination deja visible dans la grille tarifaire',
      'Positionnement premium adapte aux sejours cotiers',
      'Point de raccord naturel entre Nice et Cannes',
    ],
    routeSlugs: [],
    airportRouteSlugs: [],
  },
  {
    slug: 'saint-tropez',
    displayName: 'Saint-Tropez',
    label: 'Saint-Tropez',
    shortIntro:
      'Saint-Tropez correspond a des trajets premium plus longs qui exigent lisibilite, confort et coordination simple.',
    heroTitle: 'Chauffeur prive a Saint-Tropez',
    metaTitle: 'Chauffeur prive a Saint-Tropez | Optimum Drive',
    metaDescription:
      'Optimum Drive accompagne les transferts premium vers Saint-Tropez depuis Nice, Monaco et la Cote d’Azur avec une approche chauffeur prive haut de gamme.',
    priority: 'secondary',
    indexable: true,
    localPromise:
      'Saint-Tropez est presente comme destination Riviera couverte dans la grille actuelle, sans multiplier artificiellement les promesses.',
    useCases: [
      'Transferts longue distance depuis Nice ou Monaco',
      'Arrivees residences, hotels et itineraires premium',
      'Trajets orientes confort pour la saison et l’evenementiel',
    ],
    highlights: [
      'Destination deja affichee dans les prix publics',
      'Bon levier pour les requetes premium longue distance',
      'Ancrage coherent avec la promesse Riviera',
    ],
    routeSlugs: [],
    airportRouteSlugs: [],
  },
  {
    slug: 'cap-ferrat',
    displayName: 'Saint-Jean-Cap-Ferrat',
    label: 'Saint-Jean-Cap-Ferrat',
    shortIntro:
      'Saint-Jean-Cap-Ferrat s’inscrit dans un usage villa, hotel, port et transferts discrets entre Nice, Monaco et le littoral.',
    heroTitle: 'Chauffeur prive a Saint-Jean-Cap-Ferrat',
    metaTitle: 'Chauffeur prive a Saint-Jean-Cap-Ferrat | Optimum Drive',
    metaDescription:
      'Reservez un chauffeur prive a Saint-Jean-Cap-Ferrat pour vos transferts premium entre Nice, Monaco, hotels, villas et adresses de la Riviera.',
    priority: 'secondary',
    indexable: true,
    localPromise:
      'Cette page prolonge la couverture deja exprimee autour de Cap-Ferrat dans les contenus publics et la grille de trajets.',
    useCases: [
      'Transferts depuis Nice ou Monaco vers Cap-Ferrat',
      'Prises en charge hotelieres, villas et adresses privees',
      'Deplacements premium sur la Riviera proche',
    ],
    highlights: [
      'Destination deja mentionnee sur le site public',
      'Pertinence forte pour l’offre premium',
      'Proximite naturelle avec Nice et Monaco',
    ],
    routeSlugs: [],
    airportRouteSlugs: [],
  },
];

export const serviceDetailPages: ServiceDetailPage[] = [
  {
    slug: 'chauffeur-prive',
    displayName: 'Chauffeur prive',
    metaTitle: 'Service de chauffeur prive sur la Cote d’Azur | Optimum Drive',
    metaDescription:
      'Optimum Drive propose un service de chauffeur prive sur la Cote d’Azur pour les trajets premium entre Nice, Monaco, Cannes et les adresses strategiques de la Riviera.',
    intro:
      'Notre offre de chauffeur prive s’adresse aux voyageurs qui veulent un trajet plus net, plus confortable et plus lisible qu’un simple transport ponctuel.',
    audience: [
      'Clients loisirs en hotel, residence ou villa',
      'Voyageurs business et agendas serres',
      'Demandes premium avec attente de discretion et de confort',
    ],
    useCases: [
      'Journees de rendez-vous',
      'Transferts multi-adresses',
      'Trajets premium entre Nice, Monaco et Cannes',
    ],
    relatedLocationSlugs: ['nice', 'monaco', 'cannes'],
  },
  {
    slug: 'transfert-aeroport',
    displayName: 'Transfert aeroport',
    metaTitle: 'Transfert aeroport Nice et Cote d’Azur | Optimum Drive',
    metaDescription:
      'Organisez un transfert aeroport premium depuis Nice vers Monaco, Cannes et la Cote d’Azur avec Optimum Drive.',
    intro:
      'Le transfert aeroport constitue l’un des usages les plus structurants du site: Nice sert de point d’entree vers Monaco, Cannes et les sejours premium sur la Riviera.',
    audience: [
      'Arrivees et departs a l’aeroport Nice Cote d’Azur',
      'Sejours hoteliers et residences privees',
      'Clients recherchant un cadre premium mais clair',
    ],
    useCases: [
      'Aeroport Nice vers Monaco',
      'Aeroport Nice vers Cannes',
      'Aeroport Nice vers centre-ville de Nice',
    ],
    relatedLocationSlugs: ['nice', 'monaco', 'cannes'],
  },
  {
    slug: 'chauffeur-affaires',
    displayName: 'Chauffeur affaires',
    metaTitle: 'Chauffeur affaires a Nice, Monaco et Cannes | Optimum Drive',
    metaDescription:
      'Service de chauffeur affaires pour rendez-vous, deplacements business et agendas premium entre Nice, Monaco et Cannes.',
    intro:
      'Le service affaires est pense pour les professionnels et delegations qui veulent conserver un niveau de confort eleve sur la Riviera sans perdre en simplicite.',
    audience: [
      'Rendez-vous d’affaires et roadshows',
      'Dirigeants, equipes et clients invites',
      'Deplacements entre hotels, bureaux et lieux d’evenement',
    ],
    useCases: [
      'Sequences multi-rendez-vous',
      'Prises en charge hotel ou aeroport',
      'Transferts discrets entre Nice, Monaco et Cannes',
    ],
    relatedLocationSlugs: ['nice', 'monaco', 'cannes'],
  },
  {
    slug: 'transfert-evenement',
    displayName: 'Transfert evenement',
    metaTitle: 'Transfert evenementiel premium sur la Cote d’Azur | Optimum Drive',
    metaDescription:
      'Optimum Drive accompagne vos transferts evenementiels premium entre Nice, Monaco, Cannes et les principales adresses de la Riviera.',
    intro:
      'Pour un diner, un congres, un festival ou une soiree privee, nous presentons une base claire pour organiser des transferts premium lies a l’evenementiel.',
    audience: [
      'Clients se rendant a un evenement professionnel ou prive',
      'Couples, delegations et invites premium',
      'Demandes avec heures de prise en charge precises',
    ],
    useCases: [
      'Diners et soirees a Monaco',
      'Congres, salons et festivals a Cannes',
      'Transferts coordonnes depuis Nice ou l’aeroport',
    ],
    relatedLocationSlugs: ['monaco', 'cannes', 'nice'],
  },
];

export const routeLandingPages: RouteLandingPage[] = [
  {
    slug: 'nice-monaco',
    departureLabel: 'Nice',
    arrivalLabel: 'Monaco',
    metaTitle: 'Transfert Nice Monaco en chauffeur prive | Optimum Drive',
    metaDescription:
      'Consultez la page de transfert Nice Monaco d’Optimum Drive pour un trajet premium entre Nice et Monaco avec tarification visible et reservation simple.',
    intro:
      'Le trajet Nice Monaco fait partie des demandes les plus structurelles de la Riviera. Optimum Drive le traite comme un axe premium de reference.',
    supportingCopy:
      'La grille de prix publiee sur le site inclut deja Nice vers Monaco (Monte-Carlo), ce qui en fait une base commerciale legitime pour une page de trajet dediee.',
    pricingHubSlug: 'nice',
    pricingDestination: 'Monaco (Monte-Carlo)',
    relatedLocationSlug: 'monaco',
  },
  {
    slug: 'nice-cannes',
    departureLabel: 'Nice',
    arrivalLabel: 'Cannes',
    metaTitle: 'Transfert Nice Cannes en chauffeur prive | Optimum Drive',
    metaDescription:
      'Reservez un transfert Nice Cannes avec Optimum Drive pour vos sejours, rendez-vous business et deplacements premium sur la Cote d’Azur.',
    intro:
      'Nice Cannes correspond a un besoin regulier pour les voyageurs loisirs, business et evenementiels qui se deplacent entre l’est et l’ouest de la Riviera.',
    supportingCopy:
      'Cette route figure deja dans la tarification publique du site, ce qui justifie un contenu dedie autour de l’intention de recherche a forte valeur commerciale.',
    pricingHubSlug: 'nice',
    pricingDestination: 'Cannes',
    relatedLocationSlug: 'cannes',
  },
];

export const airportTransferPages: AirportTransferPage[] = [
  {
    slug: 'nice-airport-nice',
    destinationSlug: 'nice',
    destinationLabel: 'Nice',
    metaTitle: 'Transfert Aeroport de Nice vers Nice | Optimum Drive',
    metaDescription:
      'Reservez un transfert premium entre l’aeroport Nice Cote d’Azur et Nice avec Optimum Drive pour vos arrivees hotelieres, business ou sejours sur la Riviera.',
    intro:
      'Pour rejoindre Nice depuis l’aeroport, Optimum Drive pose une base premium claire, adaptee aux arrivees hotelieres, residences et rendez-vous urbains.',
    supportingCopy:
      'La logique de reservation du site est deja construite autour de Nice comme point de depart majeur. Cette page exploite cette logique sans inventer de nouvelle couverture.',
    pricingHubSlug: 'monaco',
    pricingDestination: 'Nice',
  },
  {
    slug: 'nice-airport-monaco',
    destinationSlug: 'monaco',
    destinationLabel: 'Monaco',
    metaTitle: 'Transfert Aeroport de Nice vers Monaco | Optimum Drive',
    metaDescription:
      'Organisez un transfert aeroport Nice Monaco en chauffeur prive avec Optimum Drive pour rejoindre Monte-Carlo, hotels et adresses premium de la Principaute.',
    intro:
      'L’axe aeroport Nice Monaco est l’un des plus evidents pour un service premium sur la Riviera. Il merite une page claire, orientee reservation et confort.',
    supportingCopy:
      'La grille tarifaire publique integre deja la logique Nice vers Monaco. Nous l’utilisons ici comme signal commercial reel, sans presenter de promesse artificielle.',
    pricingHubSlug: 'nice',
    pricingDestination: 'Monaco (Monte-Carlo)',
  },
  {
    slug: 'nice-airport-cannes',
    destinationSlug: 'cannes',
    destinationLabel: 'Cannes',
    metaTitle: 'Transfert Aeroport de Nice vers Cannes | Optimum Drive',
    metaDescription:
      'Reservez un transfert aeroport Nice Cannes avec Optimum Drive pour vos sejours premium, rendez-vous d’affaires et transferts sur la Croisette.',
    intro:
      'L’aeroport de Nice sert d’entree naturelle vers Cannes pour les congres, sejours hoteliers et deplacements premium sur la partie ouest de la Riviera.',
    supportingCopy:
      'Cette page s’appuie sur les trajets publies au depart de Nice et renforce l’intention commerciale autour de Cannes, deja fortement presente sur le site.',
    pricingHubSlug: 'nice',
    pricingDestination: 'Cannes',
  },
];

export function getLocationBySlug(slug: string) {
  return serviceLocations.find((location) => location.slug === slug);
}

export function getServicePageBySlug(slug: string) {
  return serviceDetailPages.find((service) => service.slug === slug);
}

export function getRouteLandingBySlug(slug: string) {
  return routeLandingPages.find((route) => route.slug === slug);
}

export function getAirportTransferByDestinationSlug(slug: string) {
  return airportTransferPages.find((route) => route.destinationSlug === slug);
}

export function getPricingEntry(hubSlug: PricingHub['slug'], destination: string) {
  const hub = pricingHubs.find((entry) => entry.slug === hubSlug);
  return hub?.routes.find((route) => route.destination === destination);
}

export function formatRoutePrice(price: number) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function getLocationPath(slug: string) {
  return `/chauffeur-prive/${slug}`;
}

export function getServicePath(slug: string) {
  return `/services/${slug}`;
}

export function getRoutePath(slug: string) {
  return `/trajet/${slug}`;
}

export function getAirportHubPath() {
  return `/transfert-aeroport/${airportHub.slug}`;
}

export function getAirportRoutePath(destinationSlug: string) {
  return `/transfert-aeroport/${airportHub.slug}/${destinationSlug}`;
}

export function locationFromDestination(destination: string) {
  const normalized = destination
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  if (normalized.includes('monaco')) return 'monaco';
  if (normalized.includes('cannes')) return 'cannes';
  if (normalized.includes('antibes')) return 'antibes';
  if (normalized.includes('saint-tropez')) return 'saint-tropez';
  if (normalized.includes('cap ferrat')) return 'cap-ferrat';

  return undefined;
}

export function routePathFromPricing(hubSlug: PricingHub['slug'], destination: string) {
  if (hubSlug === 'nice' && destination === 'Monaco (Monte-Carlo)') return getRoutePath('nice-monaco');
  if (hubSlug === 'nice' && destination === 'Cannes') return getRoutePath('nice-cannes');
  return undefined;
}
