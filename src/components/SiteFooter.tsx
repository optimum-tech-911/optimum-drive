import { Link } from 'react-router-dom';
import {
  airportHub,
  getAirportHubPath,
  getLocationPath,
  getServicePath,
  serviceDetailPages,
  serviceLocations,
} from '../data/localSeo';

const primaryLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/premium', label: 'Premium' },
  { href: '/contact', label: 'Contact' },
  { href: '/book', label: 'Reservation' },
];

export function SiteFooter() {
  const keyLocations = serviceLocations.filter((location) => location.priority === 'primary');
  const keyServices = serviceDetailPages.slice(0, 4);

  return (
    <footer className="border-t border-zinc-200 bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_repeat(3,minmax(0,1fr))] gap-12">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-amber-300 mb-4">Optimum Drive</p>
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Chauffeur prive et transferts premium sur la Cote d’Azur
            </h2>
            <p className="text-zinc-300 leading-relaxed max-w-md">
              Site public concu pour les trajets a forte intention commerciale autour de Nice, Monaco,
              Cannes et des grands transferts Riviera.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <Link
                to="/book"
                className="rounded-full bg-amber-500 px-5 py-3 font-semibold text-black hover:bg-amber-400 transition-colors"
              >
                Reserver un trajet
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-white/15 px-5 py-3 font-semibold text-white hover:bg-white/5 transition-colors"
              >
                Nous contacter
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-4">Pages</h3>
            <ul className="space-y-3 text-zinc-200">
              {primaryLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="hover:text-amber-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-4">Destinations</h3>
            <ul className="space-y-3 text-zinc-200">
              {keyLocations.map((location) => (
                <li key={location.slug}>
                  <Link to={getLocationPath(location.slug)} className="hover:text-amber-300 transition-colors">
                    Chauffeur prive {location.displayName}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={getAirportHubPath()} className="hover:text-amber-300 transition-colors">
                  {airportHub.displayName}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-4">Services</h3>
            <ul className="space-y-3 text-zinc-200">
              {keyServices.map((service) => (
                <li key={service.slug}>
                  <Link to={getServicePath(service.slug)} className="hover:text-amber-300 transition-colors">
                    {service.displayName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
          <p>Optimum Drive met en avant des trajets premium reels deja couverts par le site public.</p>
          <p>Nice, Monaco, Cannes et Riviera.</p>
        </div>
      </div>
    </footer>
  );
}
