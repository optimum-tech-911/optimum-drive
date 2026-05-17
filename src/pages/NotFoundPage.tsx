import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-zinc-50 pt-32 pb-24 px-4">
      <Seo
        title="Page introuvable | Optimum Drive"
        description="La page demandee est introuvable. Revenez a l’accueil, aux services ou a la reservation Optimum Drive."
        robots="noindex,nofollow"
        includeDefaultLocalSchema={false}
      />

      <div className="max-w-4xl mx-auto">
        <div className="rounded-[2rem] border border-zinc-200 bg-white p-10 md:p-14 shadow-sm text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
            <Compass size={28} />
          </div>
          <p className="text-sm uppercase tracking-[0.22em] text-zinc-500 mb-4">Erreur 404</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-950 mb-6">
            Cette page n’existe pas ou n’est plus disponible
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-zinc-600 leading-relaxed mb-10">
            Revenez vers les pages principales d’Optimum Drive pour retrouver un service de chauffeur
            prive, les transferts aeroport ou la reservation premium sur la Cote d’Azur.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-7 py-4 font-semibold text-white hover:bg-zinc-800 transition-colors"
            >
              Retour a l’accueil
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 px-7 py-4 font-semibold text-zinc-900 hover:bg-zinc-50 transition-colors"
            >
              Aller a la reservation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
