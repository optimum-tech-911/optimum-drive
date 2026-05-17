import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../lib/i18n';
import { AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { buildBreadcrumbSchema } from '../lib/seo';

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-zinc-50 pt-32 pb-24 px-4">
      <Seo
        title="A propos d’Optimum Drive | Chauffeur prive premium"
        description="Decouvrez la logique d’Optimum Drive: un service de chauffeur prive premium pense pour Nice, Monaco, Cannes et les transferts Riviera les plus demandes."
        pathname="/about"
        schema={buildBreadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'A propos', path: '/about' },
        ])}
      />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 mb-6 tracking-tight">
            {t('about.title')}
          </h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            {t('about.content1')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100"
          >
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mb-6">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-2xl font-semibold mb-4 text-zinc-900">The Problem</h3>
              <p className="text-zinc-600 leading-relaxed">
                Pendant les pics de demande sur la Riviera, les voyageurs recherchent un service plus net
                que l’offre diffuse et peu lisible que l’on trouve souvent autour de l’aeroport de Nice,
                Monaco, Cannes, des hotels et des adresses premium.
              </p>
            </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-zinc-900 text-white p-8 rounded-3xl shadow-xl"
          >
            <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-xl flex items-center justify-center mb-6">
              <CheckCircle size={24} />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Our Solution</h3>
              <p className="text-zinc-300 leading-relaxed">
                {t('about.content2')} Optimum Drive renforce cette promesse avec des pages locales,
                aeroport et trajets qui rendent l’offre plus claire pour l’utilisateur comme pour les
                moteurs de recherche.
              </p>
            </motion.div>
          </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative rounded-3xl overflow-hidden h-96 shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2070"
            alt="Vue urbaine de la Riviera pour un service de chauffeur prive premium"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-10">
            <div>
              <h3 className="text-3xl font-bold text-white mb-2">Built for Riviera travel</h3>
              <p className="text-zinc-300 max-w-xl">
                From Nice and Monaco to Cannes and Cap Ferrat, the service is shaped around the routes international clients actually book.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-4">Comment le site evolue</h2>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Optimum Drive ne se limite plus a une simple vitrine. La structure publique distingue
              maintenant les services, les zones fortes et les trajets les plus commerciaux de la Riviera.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-semibold text-zinc-950 hover:text-amber-700 transition-colors"
            >
              Voir les services
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-zinc-950 p-8 shadow-sm text-white">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Pages locales majeures</h2>
            <p className="text-zinc-300 leading-relaxed mb-6">
              Nice, Monaco, Cannes et les transferts aeroport depuis Nice constituent aujourd’hui le coeur
              de la strategie d’acquisition publique.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/chauffeur-prive/nice" className="rounded-full border border-white/10 px-4 py-2 text-sm hover:bg-white/5 transition-colors">Nice</Link>
              <Link to="/chauffeur-prive/monaco" className="rounded-full border border-white/10 px-4 py-2 text-sm hover:bg-white/5 transition-colors">Monaco</Link>
              <Link to="/chauffeur-prive/cannes" className="rounded-full border border-white/10 px-4 py-2 text-sm hover:bg-white/5 transition-colors">Cannes</Link>
              <Link to="/transfert-aeroport/nice-cote-dazur" className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-400 transition-colors">Aeroport Nice</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
