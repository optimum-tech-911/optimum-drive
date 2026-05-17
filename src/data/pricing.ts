export type VehicleClass = 'E class' | 'V class' | 'S class';

export interface RoutePrice {
  destination: string;
  eClass: number;
  vClass: number;
  sClass: number;
}

export interface PricingHub {
  slug: string;
  city: string;
  accentCity: string;
  subtitle: string;
  routes: RoutePrice[];
}

export const pricingHubs: PricingHub[] = [
  {
    slug: 'nice',
    city: 'Nice',
    accentCity: 'Nice',
    subtitle: 'Transferts aeroport, prises en charge hotelieres et liaisons longues distances depuis Nice.',
    routes: [
      { destination: 'Antibes', eClass: 90, vClass: 100, sClass: 130 },
      { destination: 'Beaulieu-sur-Mer', eClass: 90, vClass: 110, sClass: 130 },
      { destination: 'Beausoleil', eClass: 110, vClass: 120, sClass: 140 },
      { destination: 'Cannes', eClass: 110, vClass: 120, sClass: 140 },
      { destination: 'Cap d’Ail', eClass: 110, vClass: 120, sClass: 140 },
      { destination: 'Cap d’Antibes', eClass: 100, vClass: 110, sClass: 140 },
      { destination: 'Cap Ferrat', eClass: 100, vClass: 110, sClass: 140 },
      { destination: 'Eze', eClass: 110, vClass: 120, sClass: 140 },
      { destination: 'Monaco (Monte-Carlo)', eClass: 110, vClass: 120, sClass: 140 },
      { destination: 'Saint-Tropez', eClass: 320, vClass: 360, sClass: 450 },
      { destination: 'Sophia Antipolis', eClass: 100, vClass: 110, sClass: 140 },
      { destination: 'Villefranche-sur-Mer', eClass: 80, vClass: 90, sClass: 110 },
    ],
  },
  {
    slug: 'monaco',
    city: 'Monaco',
    accentCity: 'Monaco',
    subtitle: 'Transferts premium pour Monte-Carlo, ports, rendez-vous business et evenements.',
    routes: [
      { destination: 'Antibes', eClass: 190, vClass: 220, sClass: 270 },
      { destination: 'Beaulieu-sur-Mer', eClass: 110, vClass: 120, sClass: 140 },
      { destination: 'Beausoleil', eClass: 110, vClass: 120, sClass: 140 },
      { destination: 'Cannes', eClass: 210, vClass: 230, sClass: 250 },
      { destination: 'Cap d’Antibes', eClass: 200, vClass: 230, sClass: 280 },
      { destination: 'Cap Ferrat', eClass: 110, vClass: 120, sClass: 140 },
      { destination: 'Eze', eClass: 110, vClass: 120, sClass: 140 },
      { destination: 'Menton', eClass: 120, vClass: 130, sClass: 150 },
      { destination: 'Nice', eClass: 110, vClass: 120, sClass: 140 },
      { destination: 'Saint-Tropez', eClass: 400, vClass: 470, sClass: 570 },
      { destination: 'Villefranche-sur-Mer', eClass: 110, vClass: 120, sClass: 140 },
    ],
  },
];

export const featuredRouteSlugs = ['nice', 'monaco'] as const;
