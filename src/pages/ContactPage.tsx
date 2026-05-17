import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../lib/i18n';
import { ArrowUpRight, Briefcase, MapPin, Plane } from 'lucide-react';
import { Seo } from '../components/Seo';
import { buildBreadcrumbSchema } from '../lib/seo';

export function ContactPage() {
  const { t } = useTranslation();
  const externalContactUrl = 'https://optimutech.fr/contact';

  return (
    <div className="min-h-screen bg-zinc-50 pt-32 pb-24 px-4">
      <Seo
        title="Contact Optimum Drive | Chauffeur prive Cote d’Azur"
        description="Contactez Optimum Drive pour organiser un chauffeur prive, un transfert aeroport ou un trajet premium entre Nice, Monaco et Cannes."
        pathname="/contact"
        schema={buildBreadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 mb-6 tracking-tight">
            {t('contact.title')}
          </h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
            En attendant l’integration backend d’Optimum Drive, les demandes passent par le point de
            contact centralise d’Optimutech pour garder un parcours clair et fonctionnel.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 flex items-start gap-6">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                <Plane size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Demandes de reservation</h3>
                <p className="text-zinc-600 mb-1">
                  Pour une reservation, un transfert aeroport ou une demande deja precise, le funnel de
                  reservation reste l’entree la plus directe.
                </p>
                <Link to="/book" className="text-sm font-medium text-zinc-900 hover:text-amber-600 transition-colors">
                  Aller a la reservation
                </Link>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 flex items-start gap-6">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
                <Briefcase size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Demandes business ou premium</h3>
                <p className="text-zinc-600 mb-1">
                  Pour les besoins plus ouverts, les briefs business ou les questions avant integration
                  backend, le contact est centralise via Optimutech.
                </p>
                <a
                  href={externalContactUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-zinc-900 hover:text-amber-600 transition-colors"
                >
                  Ouvrir le contact Optimutech
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 flex items-start gap-6">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Zone couverte</h3>
                <p className="text-zinc-600 mb-1">Nice, Monaco, Cannes</p>
                <p className="text-zinc-600">Riviera, Aeroport Nice, hotels, villas, evenements et trajets premium</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-10 rounded-3xl shadow-xl border border-zinc-100"
          >
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-4">Contact centralise</p>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-4">
              Passer par la page contact Optimutech pour cette phase du projet
            </h2>
            <p className="text-zinc-600 leading-relaxed mb-8">
              Le backend d’Optimum Drive n’etant pas encore en place, nous evitons de laisser un faux
              formulaire local. Le bouton ci-dessous redirige vers le formulaire de contact actif
              d’Optimutech pour ne perdre aucune demande utile.
            </p>

            <div className="rounded-[1.5rem] border border-zinc-200 bg-zinc-50 p-6 mb-8">
              <h3 className="text-lg font-semibold text-zinc-950 mb-3">Quand utiliser cette redirection</h3>
              <ul className="space-y-3 text-zinc-600 leading-relaxed">
                <li>Brief avant reservation ou demande encore ouverte</li>
                <li>Question business, premium ou besoin multi-trajets</li>
                <li>Demande qui ne passe pas encore par un backend Optimum Drive</li>
              </ul>
            </div>

            <a
              href={externalContactUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-zinc-900 text-white rounded-xl font-semibold hover:bg-zinc-800 transition-colors"
            >
              Ouvrir la page contact Optimutech
              <ArrowUpRight size={18} />
            </a>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/book" className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm hover:border-amber-300 hover:bg-amber-50/30 transition-colors">
            <h2 className="text-xl font-semibold text-zinc-950 mb-2">Aller a la reservation</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">Pour les demandes deja precises, le funnel principal reste le point d’entree le plus direct.</p>
          </Link>
          <Link to="/transfert-aeroport/nice-cote-dazur" className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm hover:border-amber-300 hover:bg-amber-50/30 transition-colors">
            <h2 className="text-xl font-semibold text-zinc-950 mb-2">Transferts aeroport</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">Voir le hub dedie a l’aeroport Nice Cote d’Azur et aux principales destinations.</p>
          </Link>
          <Link to="/chauffeur-prive/monaco" className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm hover:border-amber-300 hover:bg-amber-50/30 transition-colors">
            <h2 className="text-xl font-semibold text-zinc-950 mb-2">Zone premium Monaco</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">Consulter une page locale representative du positionnement premium de la marque.</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
