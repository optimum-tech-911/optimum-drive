import React from 'react';
import { Link } from 'react-router-dom';
import { PlaneLanding, ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import {
  airportHub,
  airportTransferPages,
  formatRoutePrice,
  getAirportHubPath,
  getAirportRoutePath,
  getLocationBySlug,
  getPricingEntry,
} from '../data/localSeo';
import { buildBreadcrumbSchema, buildServiceSchema } from '../lib/seo';

export function AirportHubPage() {
  const breadcrumbItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Transfert aeroport', path: getAirportHubPath() },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pt-28 pb-24 px-4">
      <Seo
        title={airportHub.metaTitle}
        description={airportHub.metaDescription}
        pathname={getAirportHubPath()}
        schema={[
          buildBreadcrumbSchema(breadcrumbItems),
          buildServiceSchema({
            name: airportHub.displayName,
            description: airportHub.intro,
            path: getAirportHubPath(),
            areaServed: ['Nice', 'Monaco', 'Cannes'],
          }),
        ]}
      />

      <div className="max-w-7xl mx-auto space-y-14">
        <section className="rounded-[2.25rem] bg-zinc-950 text-white p-8 md:p-12 shadow-[0_28px_80px_rgba(15,23,42,0.18)]">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-amber-300 mb-6">
            <PlaneLanding size={16} />
            Hub aeroport
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{airportHub.displayName}</h1>
          <p className="max-w-4xl text-lg md:text-xl text-zinc-300 leading-relaxed mb-8">{airportHub.intro}</p>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-4 font-semibold text-black hover:bg-amber-400 transition-colors"
          >
            Demarrer la reservation
            <ArrowRight size={18} />
          </Link>
        </section>

        <section className="rounded-[2rem] border border-zinc-200 bg-white p-8 md:p-10 shadow-sm">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-4">Destinations les plus recherchees</h2>
          <p className="text-zinc-600 leading-relaxed mb-8">
            Nous mettons en avant uniquement les directions deja soutenues par la promesse commerciale du
            site et la logique de tarification publique.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {airportTransferPages.map((route) => {
              const location = getLocationBySlug(route.destinationSlug);
              const price = getPricingEntry(route.pricingHubSlug, route.pricingDestination);
              const priceLabel = price ? `Classe E a partir de ${formatRoutePrice(price.eClass)}` : 'Tarif visible a la reservation';

              return (
                <Link
                  key={route.slug}
                  to={getAirportRoutePath(route.destinationSlug)}
                  className="rounded-[1.75rem] border border-zinc-200 p-7 hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
                >
                  <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">Depuis l’aeroport</p>
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">
                    Vers {route.destinationLabel}
                  </h3>
                  <p className="text-zinc-600 leading-relaxed mb-4">{route.intro}</p>
                  <p className="text-sm font-semibold text-amber-700 mb-5">{priceLabel}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950">
                    Voir la page dediee
                    <ArrowRight size={16} />
                  </span>
                  {location && <p className="mt-4 text-xs text-zinc-500">{location.label}</p>}
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
