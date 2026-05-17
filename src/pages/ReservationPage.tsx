import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import {
  Calendar,
  Car,
  Clock,
  Briefcase,
  MapPinned,
  Navigation,
    Sparkles,
    Users,
    ArrowRight,
  } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from '../lib/i18n';
import { Seo } from '../components/Seo';
import { pricingHubs, type PricingHub, type RoutePrice } from '../data/pricing';
import {
  getAirportHubPath,
  getLocationPath,
  locationFromDestination,
  routePathFromPricing,
} from '../data/localSeo';
import { buildBreadcrumbSchema } from '../lib/seo';

delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const hubCoordinates: Record<string, [number, number]> = {
  nice: [43.7102, 7.262],
  monaco: [43.7384, 7.4246],
};

const destinationCoordinates: Record<string, [number, number]> = {
  Antibes: [43.5804, 7.1251],
  'Beaulieu-sur-Mer': [43.7062, 7.3314],
  Beausoleil: [43.7433, 7.4288],
  Cannes: [43.5528, 7.0174],
  'Cap d’Ail': [43.7213, 7.4056],
  'Cap d’Antibes': [43.5525, 7.1294],
  'Cap Ferrat': [43.6808, 7.3292],
  Eze: [43.7278, 7.3614],
  Menton: [43.775, 7.5044],
  Nice: [43.7102, 7.262],
  'Monaco (Monte-Carlo)': [43.7384, 7.4246],
  'Saint-Tropez': [43.2699, 6.639],
  'Sophia Antipolis': [43.6147, 7.0713],
  'Villefranche-sur-Mer': [43.7034, 7.3101],
};

type VehicleKey = 'eClass' | 'vClass' | 'sClass';

interface VehicleOption {
  key: VehicleKey;
  labelKey: string;
  subtitle: string;
  passengers: number;
  luggage: number;
}

const vehicleOptions: VehicleOption[] = [
  { key: 'eClass', labelKey: 'book.class.e', subtitle: '1-3 pax', passengers: 3, luggage: 2 },
  { key: 'vClass', labelKey: 'book.class.v', subtitle: '4-7 pax', passengers: 7, luggage: 6 },
  { key: 'sClass', labelKey: 'book.class.s', subtitle: 'Luxury', passengers: 3, luggage: 3 },
];

function getRecommendedVehicle(passengers: number, luggage: number): VehicleKey {
  if (passengers >= 4 || luggage >= 4) {
    return 'vClass';
  }

  if (passengers <= 2 && luggage <= 2) {
    return 'eClass';
  }

  return 'sClass';
}

function getPrice(route: RoutePrice, vehicleKey: VehicleKey) {
  return route[vehicleKey];
}

function formatPrice(value: number) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function ReservationPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const intent = searchParams.get('type');
  const [hubSlug, setHubSlug] = useState<PricingHub['slug']>('nice');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleKey>(
    intent === 'premium' ? 'sClass' : intent === 'chauffeur' ? 'sClass' : 'eClass',
  );
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [travelDate, setTravelDate] = useState('');
  const [travelTime, setTravelTime] = useState('');

  const selectedHub = pricingHubs.find((hub) => hub.slug === hubSlug) ?? pricingHubs[0];
  const [destinationName, setDestinationName] = useState(selectedHub.routes[0]?.destination ?? '');

  const selectedRoute = useMemo(() => {
    return selectedHub.routes.find((route) => route.destination === destinationName) ?? selectedHub.routes[0];
  }, [destinationName, selectedHub]);

  const recommendedVehicle = getRecommendedVehicle(passengers, luggage);
  const finalVehicle = selectedVehicle;
  const baseFare = selectedRoute ? getPrice(selectedRoute, finalVehicle) : 0;
  const serviceFee = finalVehicle === 'sClass' ? 40 : finalVehicle === 'vClass' ? 20 : 0;
  const estimatedTotal = baseFare + serviceFee;
  const center = hubCoordinates[selectedHub.slug] ?? [43.7102, 7.262];
  const destinationPosition =
    (selectedRoute && destinationCoordinates[selectedRoute.destination]) ?? center;

  const bookingSummary = `${selectedHub.city} -> ${selectedRoute?.destination ?? ''} | ${t(
    vehicleOptions.find((option) => option.key === finalVehicle)?.labelKey ?? 'book.class.e',
  )} | ${formatPrice(estimatedTotal)}`;
  const routeMapId = 'route-map';
  const pricingTableId = 'pricing-table';
  const intentCopy =
    intent === 'premium'
      ? 'Configuration pre-orientee vers une demande premium.'
      : intent === 'chauffeur'
      ? 'Configuration pre-orientee vers un besoin chauffeur.'
      : 'Demandez un trajet sur la base des routes deja publiees.';

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,180,0,0.12),_transparent_35%),linear-gradient(180deg,#faf7f2_0%,#ffffff_45%,#f6f4ef_100%)] pt-28 md:pt-32 pb-28 md:pb-24 px-4">
      <Seo
        title="Reserver un chauffeur prive a Nice ou Monaco | Optimum Drive"
        description="Calculez une demande de transfert prive entre Nice, Monaco, Cannes et la Cote d’Azur avec les classes de vehicules et les trajets publies par Optimum Drive."
        pathname="/book"
        schema={buildBreadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Reservation', path: '/book' },
        ])}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 md:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-200 bg-white/80 text-amber-700 text-sm font-medium shadow-sm mb-5 md:mb-6">
            <Sparkles size={16} />
            {t('brand.name')}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-7xl font-bold text-zinc-950 mb-4 md:mb-5 tracking-tight leading-[1]">
            {t('book.title')}
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-zinc-600 max-w-4xl mx-auto">
            {t('book.subtitle')}
          </p>
          <p className="mt-4 text-sm md:text-base text-zinc-500">{intentCopy}</p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-[420px_minmax(0,1fr)] gap-8 items-start">
          <div className="xl:hidden space-y-4">
            <div className="rounded-[1.75rem] bg-zinc-950 text-white p-5 shadow-[0_24px_80px_rgba(17,17,17,0.12)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-amber-300/90 mb-2">{t('book.summary')}</p>
                  <h2 className="text-3xl font-bold tracking-tight">{formatPrice(estimatedTotal)}</h2>
                </div>
                <div className="rounded-2xl bg-white/8 px-3 py-2 text-right">
                  <p className="text-[11px] text-white/60">{t('book.baseFare')}</p>
                  <p className="text-sm font-semibold">{formatPrice(baseFare)}</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <a
                  href={`#${routeMapId}`}
                  className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-center font-medium text-white/85"
                >
                  {t('book.viewMap')}
                </a>
                <a
                  href={`#${pricingTableId}`}
                  className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-center font-medium text-white/85"
                >
                  {t('book.viewPrices')}
                </a>
              </div>

              <p className="mt-4 text-sm text-white/70">{bookingSummary}</p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/90 backdrop-blur-sm p-5 sm:p-6 md:p-8 rounded-[1.75rem] md:rounded-[2rem] shadow-[0_24px_80px_rgba(17,17,17,0.08)] border border-white/70"
          >
            <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-3">{t('book.routeHub')}</label>
                <div className="grid grid-cols-2 gap-3">
                  {pricingHubs.map((hub) => (
                    <button
                      key={hub.slug}
                      type="button"
                      onClick={() => {
                        setHubSlug(hub.slug);
                        setDestinationName(hub.routes[0]?.destination ?? '');
                      }}
                      className={`rounded-2xl border px-4 py-3.5 md:py-4 text-left transition-all ${
                        hubSlug === hub.slug
                          ? 'border-zinc-900 bg-zinc-900 text-white shadow-lg'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300'
                      }`}
                    >
                      <div className="font-semibold text-base">{hub.city}</div>
                  <div className={`text-xs mt-1 ${hubSlug === hub.slug ? 'text-white/70' : 'text-zinc-500'}`}>
                        Hub Riviera
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">{t('book.from')}</label>
                  <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4">
                    <MapPinned size={18} className="text-amber-500" />
                    <span className="font-medium text-zinc-900">{selectedHub.city}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">{t('book.routeDestination')}</label>
                  <div className="relative">
                    <Navigation size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <select
                      value={selectedRoute?.destination ?? ''}
                      onChange={(event) => setDestinationName(event.target.value)}
                      className="w-full appearance-none rounded-2xl border border-zinc-200 bg-white pl-12 pr-4 py-4 text-zinc-900 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                    >
                      {selectedHub.routes.map((route) => (
                        <option key={`${selectedHub.slug}-${route.destination}`} value={route.destination}>
                          {route.destination}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-3">{t('book.serviceType')}</label>
                <div className="grid grid-cols-1 gap-3">
                  {vehicleOptions.map((option) => {
                    const isRecommended = recommendedVehicle === option.key;
                    const isActive = selectedVehicle === option.key;

                    return (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => setSelectedVehicle(option.key)}
                        className={`rounded-2xl border p-3.5 md:p-4 text-left transition-all ${
                          isActive
                            ? 'border-amber-400 bg-amber-50 shadow-sm'
                            : 'border-zinc-200 bg-white hover:border-zinc-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${isActive ? 'bg-amber-400 text-black' : 'bg-zinc-100 text-zinc-700'}`}>
                              <Car size={18} />
                            </div>
                            <div>
                              <div className="font-semibold text-zinc-900">{t(option.labelKey)}</div>
                              <div className="text-sm text-zinc-500">{option.subtitle}</div>
                            </div>
                          </div>
                          {isRecommended && (
                            <span className="rounded-full bg-zinc-900 text-white px-3 py-1 text-xs font-semibold">
                              {t('book.recommended')}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-sm text-zinc-500">{t('book.passengerHint')}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">{t('book.passengers')}</label>
                  <div className="relative">
                    <Users size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="number"
                      min="1"
                      max="7"
                      value={passengers}
                      onChange={(event) => setPassengers(Number(event.target.value))}
                      className="w-full rounded-2xl border border-zinc-200 bg-white pl-12 pr-4 py-4 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">{t('book.luggage')}</label>
                  <div className="relative">
                    <Briefcase size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={luggage}
                      onChange={(event) => setLuggage(Number(event.target.value))}
                      className="w-full rounded-2xl border border-zinc-200 bg-white pl-12 pr-4 py-4 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">{t('book.date')}</label>
                  <div className="relative">
                    <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(event) => setTravelDate(event.target.value)}
                      className="w-full rounded-2xl border border-zinc-200 bg-white pl-12 pr-4 py-4 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">{t('book.time')}</label>
                  <div className="relative">
                    <Clock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="time"
                      value={travelTime}
                      onChange={(event) => setTravelTime(event.target.value)}
                      className="w-full rounded-2xl border border-zinc-200 bg-white pl-12 pr-4 py-4 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="hidden md:block w-full rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-4 text-lg font-bold text-black shadow-[0_18px_35px_rgba(245,158,11,0.28)] transition-transform hover:-translate-y-0.5"
              >
                {t('book.submit')}
              </button>
            </form>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6"
            >
              <div
                id={routeMapId}
                className="rounded-[1.75rem] md:rounded-[2rem] overflow-hidden shadow-[0_24px_80px_rgba(17,17,17,0.1)] border border-white/70 bg-white/80 backdrop-blur-sm h-[320px] sm:h-[380px] lg:h-[520px] relative"
              >
                <MapContainer center={center} zoom={10} scrollWheelZoom={false} className="w-full h-full">
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={center}>
                    <Popup>{selectedHub.city}</Popup>
                  </Marker>
                  <Marker position={destinationPosition}>
                    <Popup>{selectedRoute?.destination}</Popup>
                  </Marker>
                </MapContainer>
                <div className="absolute top-3 left-3 right-3 sm:left-auto sm:right-4 sm:top-4 z-[1000] bg-white/95 p-3 sm:p-4 rounded-2xl shadow-lg border border-zinc-100">
                  <div className="flex items-center gap-3 text-sm font-semibold text-zinc-800">
                    <Navigation size={18} className="text-amber-500" />
                    {t('book.routePreview')}
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">{bookingSummary}</p>
                </div>
              </div>

              <div className="hidden lg:block rounded-[2rem] bg-zinc-950 text-white p-6 shadow-[0_24px_80px_rgba(17,17,17,0.12)]">
                <p className="text-sm text-amber-300 font-medium mb-3">{t('book.summary')}</p>
                <h2 className="text-3xl font-bold tracking-tight mb-6">{formatPrice(estimatedTotal)}</h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-white/70">{t('book.baseFare')}</span>
                    <span className="font-semibold">{formatPrice(baseFare)}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-white/70">{t('book.serviceUplift')}</span>
                    <span className="font-semibold">{formatPrice(serviceFee)}</span>
                  </div>
                  <div className="flex items-center justify-between text-base pt-1">
                    <span className="text-white/80">{t('book.finalFare')}</span>
                    <span className="font-bold text-amber-300">{formatPrice(estimatedTotal)}</span>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl bg-white/5 border border-white/10 p-4">
                  <p className="text-sm text-white/80 mb-2">{t('book.capacityNote')}</p>
                  <p className="font-semibold">{t(vehicleOptions.find((option) => option.key === recommendedVehicle)?.labelKey ?? 'book.class.e')}</p>
                </div>

                <div className="mt-6 rounded-2xl bg-amber-400/10 border border-amber-300/20 p-4">
                  <p className="text-sm text-amber-100">{t('book.enhancedPricing')}</p>
                </div>

                <p className="mt-6 text-xs leading-relaxed text-white/60">{t('book.availabilityNote')}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              id={pricingTableId}
              className="bg-white/90 backdrop-blur-sm rounded-[1.75rem] md:rounded-[2rem] border border-white/70 p-5 sm:p-6 md:p-8 shadow-[0_24px_80px_rgba(17,17,17,0.08)]"
            >
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-zinc-950">Grille tarifaire {selectedHub.city}</h3>
                  <p className="text-zinc-600 max-w-3xl">{selectedHub.subtitle}</p>
                </div>
              </div>

              <div className="overflow-x-auto -mx-1 px-1">
                <table className="w-full min-w-[620px] text-left">
                  <thead>
                    <tr className="text-sm text-zinc-500 border-b border-zinc-200">
                      <th className="py-3 pr-4 font-medium">Destination</th>
                      <th className="py-3 px-4 font-medium">{t('book.class.e')}</th>
                      <th className="py-3 px-4 font-medium">{t('book.class.v')}</th>
                      <th className="py-3 pl-4 font-medium">{t('book.class.s')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedHub.routes.map((route) => (
                      <tr
                        key={`${selectedHub.slug}-${route.destination}`}
                        className={`border-b border-zinc-100 ${selectedRoute?.destination === route.destination ? 'bg-amber-50/70' : ''}`}
                      >
                        <td className="py-4 pr-4 font-medium text-zinc-900">
                          {routePathFromPricing(selectedHub.slug, route.destination) ? (
                            <Link
                              to={routePathFromPricing(selectedHub.slug, route.destination)!}
                              className="hover:text-amber-700 transition-colors"
                            >
                              {route.destination}
                            </Link>
                          ) : locationFromDestination(route.destination) ? (
                            <Link
                              to={getLocationPath(locationFromDestination(route.destination)!)}
                              className="hover:text-amber-700 transition-colors"
                            >
                              {route.destination}
                            </Link>
                          ) : (
                            route.destination
                          )}
                        </td>
                        <td className="py-4 px-4 text-zinc-600">{formatPrice(route.eClass)}</td>
                        <td className="py-4 px-4 text-zinc-600">{formatPrice(route.vClass)}</td>
                        <td className="py-4 pl-4 text-zinc-600">{formatPrice(route.sClass)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Link
            to={getAirportHubPath()}
            className="rounded-[1.75rem] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_rgba(17,17,17,0.08)] hover:border-amber-300 hover:bg-amber-50/30 transition-colors"
          >
            <h2 className="text-xl font-semibold text-zinc-950 mb-2">Hub aeroport Nice</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Revenir au hub aeroport pour les liaisons Nice vers Monaco, Cannes et Nice.
            </p>
          </Link>
          <Link
            to="/trajet/nice-monaco"
            className="rounded-[1.75rem] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_rgba(17,17,17,0.08)] hover:border-amber-300 hover:bg-amber-50/30 transition-colors"
          >
            <h2 className="text-xl font-semibold text-zinc-950 mb-2">Trajet Nice Monaco</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              L’un des parcours les plus forts de la structure locale mise en place.
            </p>
          </Link>
          <Link
            to="/services/chauffeur-prive"
            className="rounded-[1.75rem] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_rgba(17,17,17,0.08)] hover:border-amber-300 hover:bg-amber-50/30 transition-colors"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-zinc-950 mb-2">Service chauffeur prive</h2>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Comprendre la logique de service avant de finaliser la demande.
                </p>
              </div>
              <ArrowRight className="text-amber-500 shrink-0" size={18} />
            </div>
          </Link>
        </div>
      </div>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 px-4 pb-4 pt-3 bg-gradient-to-t from-zinc-950 via-zinc-950/96 to-transparent">
        <button
          type="button"
          className="w-full rounded-[1.5rem] bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-4 text-base font-bold text-black shadow-[0_18px_35px_rgba(245,158,11,0.32)]"
        >
          {t('book.submit')} · {formatPrice(estimatedTotal)}
        </button>
      </div>
    </div>
  );
}
