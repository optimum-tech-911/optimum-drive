import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, MapPin, Plane, BriefcaseBusiness } from 'lucide-react';
import { Seo } from '../components/Seo';
import {
  getAirportRoutePath,
  getLocationBySlug,
  getLocationPath,
  getRoutePath,
  getServicePath,
  routeLandingPages,
  serviceDetailPages,
  serviceLocations,
} from '../data/localSeo';
import { buildBreadcrumbSchema, buildServiceSchema } from '../lib/seo';

export function LocationPage() {
  const params = useParams<{ locationSlug: string }>();
  const location = params.locationSlug ? getLocationBySlug(params.locationSlug) : undefined;

  if (!location) {
    return <Navigate to="/404" replace />;
  }

  const relatedLocations = serviceLocations.filter(
    (entry) => entry.slug !== location.slug && entry.priority === 'primary',
  );
  const relatedServices = serviceDetailPages.filter((service) =>
    service.relatedLocationSlugs.includes(location.slug),
  );
  const relatedRoutes = routeLandingPages.filter((route) => location.routeSlugs.includes(route.slug));

  const breadcrumbItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Chauffeur prive', path: '/services/chauffeur-prive' },
    { name: location.displayName, path: getLocationPath(location.slug) },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pt-28 pb-24 px-4">
      <Seo
        title={location.metaTitle}
        description={location.metaDescription}
        pathname={getLocationPath(location.slug)}
        schema={[
          buildBreadcrumbSchema(breadcrumbItems),
          buildServiceSchema({
            name: location.heroTitle,
            description: location.shortIntro,
            path: getLocationPath(location.slug),
            areaServed: [location.displayName, 'Nice', 'Monaco', 'Cannes'],
          }),
        ]}
      />

      <div className="max-w-7xl mx-auto space-y-16">
        <section className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
          <div className="rounded-[2.25rem] bg-zinc-950 text-white p-8 md:p-12 shadow-[0_28px_80px_rgba(15,23,42,0.18)]">
            <p className="text-sm uppercase tracking-[0.2em] text-amber-300 mb-5">Destination Riviera</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{location.heroTitle}</h1>
            <p className="text-lg md:text-xl text-zinc-300 leading-relaxed mb-8">{location.shortIntro}</p>
            <p className="text-zinc-300 leading-relaxed max-w-3xl">{location.localPromise}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-4 font-semibold text-black hover:bg-amber-400 transition-colors"
              >
                Reserver depuis {location.displayName}
                <ArrowRight size={18} />
              </Link>
              {location.airportRouteSlugs[0] && (
                <Link
                  to={getAirportRoutePath(location.slug)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 font-semibold text-white hover:bg-white/5 transition-colors"
                >
                  Voir les transferts aeroport
                </Link>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="text-amber-500" size={20} />
                <h2 className="text-2xl font-bold text-zinc-950">Pourquoi cette page existe</h2>
              </div>
              <p className="text-zinc-600 leading-relaxed">
                {location.displayName} s’inscrit deja dans la couverture commerciale du site. Cette page
                rassemble les usages les plus pertinents pour un chauffeur prive dans cette zone.
              </p>
            </div>

            <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <BriefcaseBusiness className="text-zinc-900" size={20} />
                <h2 className="text-2xl font-bold text-zinc-950">Usages prioritaires</h2>
              </div>
              <ul className="space-y-3 text-zinc-600">
                {location.useCases.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {location.highlights.map((highlight) => (
            <div key={highlight} className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm">
              <p className="text-zinc-700 leading-relaxed">{highlight}</p>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-[1fr_0.9fr] gap-8">
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 md:p-10 shadow-sm">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-4">
              Services Optimum Drive a {location.displayName}
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-8">
              L’objectif n’est pas d’empiler des pages similaires. Nous relions ici les services qui ont
              une vraie utilite commerciale pour {location.displayName} et son environnement Riviera.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  to={getServicePath(service.slug)}
                  className="rounded-[1.5rem] border border-zinc-200 p-6 hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
                >
                  <h3 className="text-xl font-semibold text-zinc-950 mb-2">{service.displayName}</h3>
                  <p className="text-zinc-600 text-sm leading-relaxed">{service.intro}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-zinc-950 text-white p-8 md:p-10 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Plane className="text-amber-400" size={20} />
              <h2 className="text-3xl font-bold tracking-tight">Transfert aeroport associe</h2>
            </div>
            <p className="text-zinc-300 leading-relaxed mb-6">
              L’aeroport Nice Cote d’Azur reste le point d’entree majeur pour rejoindre {location.displayName}.
            </p>
            <Link
              to={getAirportRoutePath(location.slug)}
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-4 font-semibold text-black hover:bg-amber-400 transition-colors"
            >
              Voir le transfert aeroport
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {(relatedRoutes.length > 0 || relatedLocations.length > 0) && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {relatedRoutes.length > 0 && (
              <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
                <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-5">Trajets lies</h2>
                <div className="space-y-4">
                  {relatedRoutes.map((route) => (
                    <Link
                      key={route.slug}
                      to={getRoutePath(route.slug)}
                      className="block rounded-[1.5rem] border border-zinc-200 p-5 hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
                    >
                      <h3 className="text-xl font-semibold text-zinc-950 mb-2">
                        {route.departureLabel} - {route.arrivalLabel}
                      </h3>
                      <p className="text-zinc-600 text-sm leading-relaxed">{route.supportingCopy}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-5">Villes proches</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedLocations.map((entry) => (
                  <Link
                    key={entry.slug}
                    to={getLocationPath(entry.slug)}
                    className="rounded-[1.5rem] border border-zinc-200 p-5 hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-zinc-950 mb-2">{entry.displayName}</h3>
                    <p className="text-sm text-zinc-600 leading-relaxed">{entry.shortIntro}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
