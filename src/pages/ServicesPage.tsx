import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../lib/i18n';
import { Car, Briefcase, Star, ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { buildBreadcrumbSchema } from '../lib/seo';

export function ServicesPage() {
  const { t } = useTranslation();

  const services = [
    {
      id: 'transfert-aeroport',
      icon: Car,
      title: 'Transfert aeroport',
      desc: 'Un hub dedie a l’aeroport Nice Cote d’Azur, aux arrivées hotelieres et aux liaisons fortes vers Monaco, Cannes et Nice.',
      features: ['Aeroport Nice vers Monaco', 'Aeroport Nice vers Cannes', 'Reservation lisible'],
      color: 'bg-blue-500',
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      link: '/services/transfert-aeroport'
    },
    {
      id: 'chauffeur-prive',
      icon: Star,
      title: 'Chauffeur prive',
      desc: 'Le coeur de l’offre Optimum Drive pour les trajets premium, les sejours haut de gamme et les deplacements Riviera entre villes, hotels et residences.',
      features: ['Trajets premium Riviera', 'Hotels, villas, adresses privees', 'Confort et clarte'],
      color: 'bg-amber-500',
      bg: 'bg-amber-50',
      text: 'text-amber-600',
      link: '/services/chauffeur-prive'
    },
    {
      id: 'chauffeur-affaires',
      icon: Briefcase,
      title: 'Chauffeur affaires',
      desc: 'Une base claire pour les rendez-vous business, salons, sequences de meetings et besoins evenementiels autour de Nice, Monaco et Cannes.',
      features: ['Rendez-vous business', 'Trajets multi-adresses', 'Service evenementiel'],
      color: 'bg-zinc-900',
      bg: 'bg-zinc-100',
      text: 'text-zinc-900',
      link: '/services/chauffeur-affaires'
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pt-32 pb-24 px-4">
      <Seo
        title="Services de chauffeur prive sur la Cote d’Azur | Optimum Drive"
        description="Explorez les services Optimum Drive: chauffeur prive, transferts aeroport, besoins business et deplacements premium entre Nice, Monaco et Cannes."
        pathname="/services"
        schema={buildBreadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 mb-6 tracking-tight">
            {t('services.title')}
          </h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
            Une page hub pour relier les usages les plus credibles du site: aeroport, chauffeur prive,
            deplacements affaires et trajets premium sur la Riviera.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[2rem] p-8 shadow-sm border border-zinc-100 flex flex-col h-full hover:shadow-xl transition-shadow duration-300"
            >
              <div className={`w-16 h-16 ${service.bg} ${service.text} rounded-2xl flex items-center justify-center mb-8`}>
                <service.icon size={32} />
              </div>
              
              <h3 className="text-2xl font-bold text-zinc-900 mb-4">{service.title}</h3>
              <p className="text-zinc-600 mb-8 flex-grow leading-relaxed">
                {service.desc}
              </p>

              <ul className="space-y-3 mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-700 font-medium">
                    <div className={`w-1.5 h-1.5 rounded-full ${service.color}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="space-y-3">
                <Link
                  to={service.link}
                  className={`inline-flex items-center justify-center gap-2 w-full py-4 rounded-xl font-semibold transition-colors ${
                    service.id === 'chauffeur-prive'
                      ? 'bg-amber-500 text-black hover:bg-amber-400'
                      : service.id === 'chauffeur-affaires'
                      ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                      : 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200'
                  }`}
                >
                  Explorer le service
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-xl border border-zinc-200 font-semibold text-zinc-800 hover:bg-zinc-50 transition-colors"
                >
                  Aller a la reservation
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-4">Pages locales reliees</h2>
            <p className="text-zinc-600 leading-relaxed mb-6">
              Les services se connectent directement aux pages de Nice, Monaco, Cannes et a l’aeroport de
              Nice pour construire un vrai maillage local.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/chauffeur-prive/nice" className="rounded-full border border-zinc-200 px-4 py-2 hover:bg-zinc-50 transition-colors">Nice</Link>
              <Link to="/chauffeur-prive/monaco" className="rounded-full border border-zinc-200 px-4 py-2 hover:bg-zinc-50 transition-colors">Monaco</Link>
              <Link to="/chauffeur-prive/cannes" className="rounded-full border border-zinc-200 px-4 py-2 hover:bg-zinc-50 transition-colors">Cannes</Link>
              <Link to="/transfert-aeroport/nice-cote-dazur" className="rounded-full bg-zinc-950 px-4 py-2 text-white hover:bg-zinc-800 transition-colors">Aeroport Nice</Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-zinc-950 p-8 shadow-sm text-white">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Approche qualite</h2>
            <p className="text-zinc-300 leading-relaxed">
              Cette architecture evite les pages artificielles. Chaque bloc de service renvoie vers des
              destinations et des intentions deja justifiees par le contenu public et la tarification.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 mb-3">Contenu de soutien</p>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 mb-4">Le blog complete les pages services</h2>
              <p className="text-zinc-600 leading-relaxed max-w-3xl">
                Les guides editoriaux viennent soutenir les recherches autour des transferts aeroport, des
                comparatifs chauffeur prive, des besoins business et des sejours premium sur la Riviera.
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 self-start rounded-full border border-zinc-300 px-6 py-3 font-semibold text-zinc-900 hover:bg-zinc-50 transition-colors"
            >
              Voir le blog
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
