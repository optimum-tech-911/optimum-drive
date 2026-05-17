import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Route as RouteIcon } from 'lucide-react';
import { Seo } from '../components/Seo';
import {
  formatRoutePrice,
  getAirportRoutePath,
  getLocationBySlug,
  getLocationPath,
  getPricingEntry,
  getRouteLandingBySlug,
  getRoutePath,
} from '../data/localSeo';
import { buildBreadcrumbSchema, buildServiceSchema } from '../lib/seo';

export function RouteLandingPage() {
  const params = useParams<{ routeSlug: string }>();
  const route = params.routeSlug ? getRouteLandingBySlug(params.routeSlug) : undefined;

  if (!route) {
    return <Navigate to="/404" replace />;
  }

  const location = getLocationBySlug(route.relatedLocationSlug);
  const price = getPricingEntry(route.pricingHubSlug, route.pricingDestination);

  const breadcrumbItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Trajets', path: '/services/transfert-aeroport' },
    { name: `${route.departureLabel} - ${route.arrivalLabel}`, path: getRoutePath(route.slug) },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pt-28 pb-24 px-4">
      <Seo
        title={route.metaTitle}
        description={route.metaDescription}
        pathname={getRoutePath(route.slug)}
        schema={[
          buildBreadcrumbSchema(breadcrumbItems),
          buildServiceSchema({
            name: `Transfert ${route.departureLabel} ${route.arrivalLabel}`,
            description: route.intro,
            path: getRoutePath(route.slug),
            areaServed: [route.departureLabel, route.arrivalLabel],
          }),
        ]}
      />

      <div className="max-w-6xl mx-auto space-y-12">
        <section className="rounded-[2.25rem] bg-zinc-950 text-white p-8 md:p-12 shadow-[0_28px_80px_rgba(15,23,42,0.18)]">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300 mb-4">Trajet Riviera</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Transfert {route.departureLabel} {route.arrivalLabel}
          </h1>
          <p className="max-w-4xl text-lg md:text-xl text-zinc-300 leading-relaxed mb-8">{route.intro}</p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-4 font-semibold text-black hover:bg-amber-400 transition-colors"
            >
              Demander ce trajet
              <ArrowRight size={18} />
            </Link>
            {location && (
              <Link
                to={getLocationPath(location.slug)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 font-semibold text-white hover:bg-white/5 transition-colors"
              >
                Voir {location.displayName}
              </Link>
            )}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-8">
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <RouteIcon className="text-amber-500" size={20} />
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950">Pourquoi ce trajet compte</h2>
            </div>
            <p className="text-zinc-600 leading-relaxed mb-6">{route.supportingCopy}</p>
            <p className="text-zinc-600 leading-relaxed">
              Cette page consolide une intention commerciale deja visible sur le site sans dupliquer le
              funnel de conversion ni multiplier des variantes proches.
            </p>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-4">Tarification visible</h2>
            {price ? (
              <div className="rounded-[1.75rem] bg-zinc-950 text-white p-7">
                <p className="text-sm uppercase tracking-[0.18em] text-amber-300 mb-3">Prix public de reference</p>
                <p className="text-4xl font-bold mb-2">{formatRoutePrice(price.eClass)}</p>
                <p className="text-zinc-300 text-sm mb-4">Classe E a partir de la grille tarifaire publiee.</p>
                <p className="text-sm text-zinc-400">
                  Les classes V et S sont egalement disponibles sur le funnel de reservation.
                </p>
              </div>
            ) : (
              <p className="text-zinc-600 leading-relaxed">
                Ce trajet est relie a la reservation pour afficher la tarification correspondante.
              </p>
            )}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {location && (
            <Link
              to={getLocationPath(location.slug)}
              className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
            >
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">
                Chauffeur prive {location.displayName}
              </h2>
              <p className="text-zinc-600 leading-relaxed">{location.shortIntro}</p>
            </Link>
          )}

          {location && location.slug !== 'nice' && (
            <Link
              to={getAirportRoutePath(location.slug)}
              className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
            >
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">
                Aeroport Nice vers {location.displayName}
              </h2>
              <p className="text-zinc-600 leading-relaxed">
                Completer le maillage avec la page aeroport la plus proche de cette destination.
              </p>
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}
