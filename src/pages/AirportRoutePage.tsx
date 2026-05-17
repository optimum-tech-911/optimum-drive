import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Plane, MapPinned } from 'lucide-react';
import { Seo } from '../components/Seo';
import {
  airportHub,
  formatRoutePrice,
  getAirportHubPath,
  getAirportTransferByDestinationSlug,
  getAirportRoutePath,
  getLocationBySlug,
  getLocationPath,
  getPricingEntry,
} from '../data/localSeo';
import { buildBreadcrumbSchema, buildServiceSchema } from '../lib/seo';

export function AirportRoutePage() {
  const params = useParams<{ destinationSlug: string }>();
  const route = params.destinationSlug ? getAirportTransferByDestinationSlug(params.destinationSlug) : undefined;

  if (!route) {
    return <Navigate to="/404" replace />;
  }

  const destination = getLocationBySlug(route.destinationSlug);
  if (!destination) {
    return <Navigate to="/404" replace />;
  }

  const price = getPricingEntry(route.pricingHubSlug, route.pricingDestination);

  const breadcrumbItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Transfert aeroport', path: getAirportHubPath() },
    { name: route.destinationLabel, path: getAirportRoutePath(route.destinationSlug) },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pt-28 pb-24 px-4">
      <Seo
        title={route.metaTitle}
        description={route.metaDescription}
        pathname={getAirportRoutePath(route.destinationSlug)}
        schema={[
          buildBreadcrumbSchema(breadcrumbItems),
          buildServiceSchema({
            name: `Transfert aeroport Nice vers ${route.destinationLabel}`,
            description: route.intro,
            path: getAirportRoutePath(route.destinationSlug),
            areaServed: ['Aeroport Nice Cote d’Azur', route.destinationLabel],
          }),
        ]}
      />

      <div className="max-w-6xl mx-auto space-y-12">
        <section className="rounded-[2.25rem] bg-zinc-950 text-white p-8 md:p-12 shadow-[0_28px_80px_rgba(15,23,42,0.18)]">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300 mb-4">Route aeroport</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Transfert Aeroport de Nice vers {route.destinationLabel}
          </h1>
          <p className="max-w-4xl text-lg md:text-xl text-zinc-300 leading-relaxed mb-8">{route.intro}</p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-4 font-semibold text-black hover:bg-amber-400 transition-colors"
            >
              Reserver ce trajet
              <ArrowRight size={18} />
            </Link>
            <Link
              to={getAirportHubPath()}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 font-semibold text-white hover:bg-white/5 transition-colors"
            >
              Retour au hub aeroport
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] gap-8">
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Plane className="text-amber-500" size={20} />
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950">Ce que couvre la page</h2>
            </div>
            <p className="text-zinc-600 leading-relaxed mb-6">{route.supportingCopy}</p>
            <p className="text-zinc-600 leading-relaxed">
              La reservation finale reste centralisee sur le funnel principal afin d’eviter des pages
              transactionnelles dupliquees ou des URLs parametrees non souhaitables pour l’indexation.
            </p>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <MapPinned className="text-zinc-900" size={20} />
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950">Ancrage tarifaire</h2>
            </div>
            {price ? (
              <>
                <p className="text-zinc-600 leading-relaxed mb-4">
                  La grille publique du site affiche deja un trajet {route.pricingHubSlug === 'nice' ? 'Nice' : 'Monaco'} vers{' '}
                  {route.pricingDestination}. Cette base sert ici de point d’appui commercial.
                </p>
                <div className="rounded-[1.5rem] bg-zinc-950 text-white p-6">
                  <p className="text-sm uppercase tracking-[0.18em] text-amber-300 mb-3">Base publiee</p>
                  <p className="text-2xl font-bold mb-2">Classe E: {formatRoutePrice(price.eClass)}</p>
                  <p className="text-zinc-300 text-sm">
                    Les classes V et S restent visibles dans la reservation pour affiner le besoin.
                  </p>
                </div>
              </>
            ) : (
              <p className="text-zinc-600 leading-relaxed">
                La page est reliee au funnel de reservation pour obtenir le tarif correspondant au besoin.
              </p>
            )}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to={getLocationPath(destination.slug)}
            className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
          >
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">
              Decouvrir {destination.displayName}
            </h2>
            <p className="text-zinc-600 leading-relaxed">{destination.shortIntro}</p>
          </Link>

          <Link
            to="/services/transfert-aeroport"
            className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
          >
            <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">Voir le service aeroport</h2>
            <p className="text-zinc-600 leading-relaxed">
              Retrouvez la logique complete des transferts aeroport Optimum Drive sur la Cote d’Azur.
            </p>
          </Link>
        </section>
      </div>
    </div>
  );
}
