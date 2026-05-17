import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../lib/i18n';
import { ArrowRight, MapPin, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { pricingHubs } from '../data/pricing';
import { featuredBlogPosts } from '../data/blog';
import {
  getAirportHubPath,
  getLocationPath,
  locationFromDestination,
  routePathFromPricing,
  serviceLocations,
} from '../data/localSeo';
import { Seo } from '../components/Seo';
import { buildOrganizationSchema, buildWebSiteSchema } from '../lib/seo';

export function LandingPage() {
  const { t } = useTranslation();
  const highlightedHubs = pricingHubs;
  const spotlightLocations = serviceLocations.filter((location) => location.priority === 'primary');
  const spotlightArticles = featuredBlogPosts.slice(0, 3);

  return (
    <div className="min-h-screen bg-zinc-50">
      <Seo
        title="Chauffeur prive a Nice, Monaco & Cannes | Optimum Drive"
        description="Reservez un chauffeur prive haut de gamme pour vos transferts entre l’aeroport de Nice, Monaco, Cannes et la Cote d’Azur."
        schema={[buildOrganizationSchema(), buildWebSiteSchema()]}
      />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2070"
            alt="Berline premium pour chauffeur prive sur la Cote d’Azur"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            Chauffeur prive premium a Nice, Monaco et Cannes
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-2xl text-zinc-300 mb-10 max-w-2xl mx-auto"
          >
            Optimum Drive met en avant les transferts les plus demandes entre l’aeroport de Nice,
            Monaco, Cannes, hotels, villas et rendez-vous premium sur la Riviera.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 text-black rounded-full font-semibold text-lg hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/30"
            >
              {t('hero.cta')}
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
              Une couverture Riviera alignee sur la demande
            </h2>
            <p className="text-zinc-600 max-w-2xl mx-auto">
              Le site met l’accent sur les recherches les plus naturelles: Nice, Monaco, Cannes,
              Cap-Ferrat, Antibes et Saint-Tropez.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100 text-center">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Expertise locale</h3>
              <p className="text-zinc-600">
                Transferts aeroport, hotels, villas et rendez-vous premium sur la Riviera avec une logique
                de trajets deja ancree dans le site.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100 text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Disponibilite adaptee</h3>
              <p className="text-zinc-600">
                Arrivees matinales, retours tardifs, diners a Monaco ou transferts evenementiels a Cannes
                s’integrent a la promesse premium du site.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100 text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Clair et rassurant</h3>
              <p className="text-zinc-600">
                Des tarifs de depart visibles sur plusieurs classes de vehicules pour rassurer avant la
                demande de reservation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-zinc-100/70">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">Zones prioritaires</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-950 mb-4">
                Pages locales a forte intention
              </h2>
              <p className="text-zinc-600 max-w-3xl">
                Le site s’organise maintenant autour des zones ou la demande est la plus claire:
                Nice, Monaco, Cannes et les transferts aeroport les plus recherches.
              </p>
            </div>
            <Link
              to={getAirportHubPath()}
              className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-300 px-6 py-3 font-semibold text-zinc-900 hover:bg-white transition-colors"
            >
              Voir les transferts aeroport
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spotlightLocations.map((location) => (
              <Link
                key={location.slug}
                to={getLocationPath(location.slug)}
                className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm hover:border-amber-300 hover:bg-amber-50/30 transition-colors"
              >
                <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">{location.label}</p>
                <h3 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">
                  Chauffeur prive {location.displayName}
                </h3>
                <p className="text-zinc-600 leading-relaxed">{location.shortIntro}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-zinc-950 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-amber-300 text-sm font-medium mb-5">
                <Sparkles size={16} />
                Tarifs publies
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                Tarifs phares au depart de Nice et Monaco
              </h2>
              <p className="text-zinc-300 max-w-3xl">
                Ces trajets rendent l’offre concrete, credible et exploitable pour une strategie locale
                sans pages artificielles.
              </p>
            </div>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 self-start md:self-auto px-6 py-3 rounded-full bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-colors"
            >
              Demander un transfert
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {highlightedHubs.map((hub) => (
              <div key={hub.slug} className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden">
                <div className="p-8 border-b border-white/10">
                  <h3 className="text-2xl font-bold mb-2">Transferts {hub.accentCity}</h3>
                  <p className="text-zinc-300">{hub.subtitle}</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-white/5 text-zinc-300">
                      <tr>
                        <th className="px-6 py-4 font-medium">Destination</th>
                        <th className="px-4 py-4 font-medium">E Class</th>
                        <th className="px-4 py-4 font-medium">V Class</th>
                        <th className="px-6 py-4 font-medium">S Class</th>
                      </tr>
                    </thead>
                    <tbody>
                      {hub.routes.map((route) => (
                        <tr key={`${hub.slug}-${route.destination}`} className="border-t border-white/5">
                          <td className="px-6 py-4 font-medium text-white">
                            {routePathFromPricing(hub.slug, route.destination) ? (
                              <Link
                                to={routePathFromPricing(hub.slug, route.destination)!}
                                className="hover:text-amber-300 transition-colors"
                              >
                                {route.destination}
                              </Link>
                            ) : locationFromDestination(route.destination) ? (
                              <Link
                                to={getLocationPath(locationFromDestination(route.destination)!)}
                                className="hover:text-amber-300 transition-colors"
                              >
                                {route.destination}
                              </Link>
                            ) : (
                              route.destination
                            )}
                          </td>
                          <td className="px-4 py-4 text-zinc-300">€{route.eClass}</td>
                          <td className="px-4 py-4 text-zinc-300">€{route.vClass}</td>
                          <td className="px-6 py-4 text-zinc-300">€{route.sClass}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] gap-10 items-start">
          <div className="rounded-[2rem] border border-zinc-200 bg-zinc-950 text-white p-8 md:p-10 shadow-sm">
            <p className="text-sm uppercase tracking-[0.18em] text-amber-300 mb-3">Maillage utile</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Une architecture locale plus lisible
            </h2>
            <p className="text-zinc-300 leading-relaxed mb-8">
              Les nouvelles pages locales, aeroport et trajets renforcent la discoverabilite sans basculer
              dans des contenus repetitifs. Chaque page sert un vrai usage de reservation ou d’exploration.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/services/chauffeur-prive"
                className="rounded-full bg-amber-500 px-6 py-4 font-semibold text-black hover:bg-amber-400 transition-colors"
              >
                Voir le service chauffeur prive
              </Link>
              <Link
                to="/services/transfert-aeroport"
                className="rounded-full border border-white/10 px-6 py-4 font-semibold text-white hover:bg-white/5 transition-colors"
              >
                Voir le service aeroport
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 md:p-10 shadow-sm">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-4">Poursuivre la navigation</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to="/trajet/nice-monaco"
                className="rounded-[1.5rem] border border-zinc-200 p-5 hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
              >
                <h3 className="font-semibold text-zinc-950 mb-2">Trajet Nice Monaco</h3>
                <p className="text-sm text-zinc-600">Une des liaisons les plus fortes du site public.</p>
              </Link>
              <Link
                to="/trajet/nice-cannes"
                className="rounded-[1.5rem] border border-zinc-200 p-5 hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
              >
                <h3 className="font-semibold text-zinc-950 mb-2">Trajet Nice Cannes</h3>
                <p className="text-sm text-zinc-600">Pour les sejours, congrès et deplacements Riviera.</p>
              </Link>
              <Link
                to="/chauffeur-prive/monaco"
                className="rounded-[1.5rem] border border-zinc-200 p-5 hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
              >
                <h3 className="font-semibold text-zinc-950 mb-2">Chauffeur prive Monaco</h3>
                <p className="text-sm text-zinc-600">Hotels, ports, adresses premium et Monte-Carlo.</p>
              </Link>
              <Link
                to={getAirportHubPath()}
                className="rounded-[1.5rem] border border-zinc-200 p-5 hover:border-amber-300 hover:bg-amber-50/40 transition-colors"
              >
                <h3 className="font-semibold text-zinc-950 mb-2">Aeroport Nice Cote d’Azur</h3>
                <p className="text-sm text-zinc-600">Hub dedie aux transferts aeroport les plus recherches.</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-zinc-100/70">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">Blog & intentions</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 mb-4">
                Du contenu editorial pour soutenir Nice, Monaco, Cannes et l’aeroport
              </h2>
              <p className="text-zinc-600 max-w-3xl">
                Le blog renforce les requetes autour du chauffeur prive, des transferts aeroport, des
                besoins business et des sejours premium sur la Riviera.
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-300 px-6 py-3 font-semibold text-zinc-900 hover:bg-white transition-colors"
            >
              Explorer le blog
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spotlightArticles.map((article) => (
              <Link
                key={article.slug}
                to={article.path}
                className="rounded-[1.75rem] border border-zinc-200 bg-white p-7 shadow-sm hover:border-amber-300 hover:bg-amber-50/20 transition-colors"
              >
                <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">{article.primaryKeyword}</p>
                <h3 className="text-2xl font-bold tracking-tight text-zinc-950 mb-3">{article.title}</h3>
                <p className="text-zinc-600 leading-relaxed mb-6">{article.metaDescription}</p>
                <span className="inline-flex items-center gap-2 font-semibold text-zinc-900">
                  Lire l’article
                  <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
