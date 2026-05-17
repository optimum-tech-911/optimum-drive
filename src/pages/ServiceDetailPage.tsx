import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Seo } from '../components/Seo';
import {
  getLocationBySlug,
  getLocationPath,
  getServicePageBySlug,
  getServicePath,
} from '../data/localSeo';
import { buildBreadcrumbSchema, buildServiceSchema } from '../lib/seo';

export function ServiceDetailPage() {
  const params = useParams<{ serviceSlug: string }>();
  const service = params.serviceSlug ? getServicePageBySlug(params.serviceSlug) : undefined;

  if (!service) {
    return <Navigate to="/404" replace />;
  }

  const relatedLocations = service.relatedLocationSlugs
    .map((slug) => getLocationBySlug(slug))
    .filter((value): value is NonNullable<typeof value> => Boolean(value));

  const breadcrumbItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.displayName, path: getServicePath(service.slug) },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pt-28 pb-24 px-4">
      <Seo
        title={service.metaTitle}
        description={service.metaDescription}
        pathname={getServicePath(service.slug)}
        schema={[
          buildBreadcrumbSchema(breadcrumbItems),
          buildServiceSchema({
            name: service.displayName,
            description: service.intro,
            path: getServicePath(service.slug),
            areaServed: relatedLocations.map((location) => location.displayName),
          }),
        ]}
      />

      <div className="max-w-7xl mx-auto space-y-14">
        <section className="rounded-[2.25rem] bg-zinc-950 text-white p-8 md:p-12 shadow-[0_28px_80px_rgba(15,23,42,0.18)]">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300 mb-4">Service Riviera</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">{service.displayName}</h1>
          <p className="max-w-4xl text-lg md:text-xl text-zinc-300 leading-relaxed mb-8">{service.intro}</p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-4 font-semibold text-black hover:bg-amber-400 transition-colors"
            >
              Reserver ce service
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 font-semibold text-white hover:bg-white/5 transition-colors"
            >
              Demander un besoin specifique
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-5">Pour qui</h2>
            <ul className="space-y-4 text-zinc-600">
              {service.audience.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="shrink-0 text-amber-500" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-5">Quand ce service est utile</h2>
            <ul className="space-y-4 text-zinc-600">
              {service.useCases.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-zinc-900 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-[2rem] border border-zinc-200 bg-white p-8 md:p-10 shadow-sm">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-4">Zones naturellement liees</h2>
          <p className="text-zinc-600 leading-relaxed mb-8">
            Cette page reste ancree sur des destinations deja soutenues par le site public, afin d’eviter
            une expansion artificielle.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedLocations.map((location) => (
              <Link
                key={location.slug}
                to={getLocationPath(location.slug)}
                className="rounded-[1.5rem] border border-zinc-200 p-6 hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
              >
                <h3 className="text-xl font-semibold text-zinc-950 mb-2">{location.displayName}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{location.shortIntro}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
