import React from 'react';
import { motion } from 'motion/react';
import { useTranslation } from '../lib/i18n';
import { Star, Check, ArrowRight, Shield, Coffee, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { buildBreadcrumbSchema } from '../lib/seo';

export function PremiumPage() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-24 px-4 font-sans">
      <Seo
        title="Transport premium, business & conciergerie | Optimum Drive"
        description="Optimum Drive presente son univers premium pour les transferts hauts de gamme, les besoins business et les deplacements de standing sur la Cote d’Azur."
        pathname="/premium"
        schema={buildBreadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Premium', path: '/premium' },
        ])}
      />

      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-400 font-medium text-sm mb-8 border border-amber-500/20">
              <Star size={16} className="fill-amber-400" />
              Univers premium
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
              Rehaussez vos <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
                trajets.
              </span>
            </h1>
              <p className="text-xl text-zinc-400 mb-10 max-w-lg leading-relaxed">
              Une presentation premium pour les transferts les plus haut de gamme entre Nice, Monaco,
              Cannes et les adresses Riviera ou l’experience compte autant que le trajet.
            </p>
            <Link
              to="/book?type=premium"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-amber-500 text-black rounded-full font-semibold text-lg hover:bg-amber-400 transition-colors"
            >
              Reserver le premium
              <ArrowRight size={20} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent blur-3xl rounded-full" />
            <img
              src="https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1000"
              alt="Interieur haut de gamme pour transport premium avec chauffeur"
              className="relative z-10 rounded-[2rem] shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {[
            { icon: Shield, title: 'Discretion et confort', desc: 'Un cadre premium pour les trajets ou le standing compte vraiment.' },
            { icon: Wifi, title: 'Connectivite a bord', desc: 'Une experience mieux adaptee aux besoins business et premium.' },
            { icon: Coffee, title: 'Attention au detail', desc: 'Le premium s’exprime dans le rythme, le confort et la fluidite du trajet.' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 backdrop-blur-sm"
            >
              <feature.icon size={32} className="text-amber-400 mb-6" />
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-zinc-400">{feature.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Une presentation de l’univers premium</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Berline executive, van premium et configurations adaptees aux transferts haut de gamme sur la Riviera.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative overflow-hidden rounded-[2rem] aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=1000"
              alt="Berline executive pour chauffeur prive premium"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-2xl font-bold mb-2">Berline executive</h3>
              <p className="text-amber-400">Jusqu’a 3 passagers</p>
            </div>
          </div>
          <div className="group relative overflow-hidden rounded-[2rem] aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1000"
              alt="Van premium pour transferts groupes et bagages"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-2xl font-bold mb-2">Van premium</h3>
              <p className="text-amber-400">Jusqu’a 7 passagers</p>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Ou ce positionnement premium est le plus utile</h2>
            <div className="flex flex-wrap gap-3">
              <Link to="/chauffeur-prive/monaco" className="rounded-full border border-white/10 px-4 py-2 text-sm hover:bg-white/5 transition-colors">Monaco</Link>
              <Link to="/chauffeur-prive/cannes" className="rounded-full border border-white/10 px-4 py-2 text-sm hover:bg-white/5 transition-colors">Cannes</Link>
              <Link to="/transfert-aeroport/nice-cote-dazur" className="rounded-full border border-white/10 px-4 py-2 text-sm hover:bg-white/5 transition-colors">Aeroport Nice</Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Suite logique</h2>
            <p className="text-zinc-300 leading-relaxed mb-6">
              Le premium n’est pas une page isolee: il relie la reservation, les transferts aeroport et les
              zones locales ou la demande est la plus forte.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services/chauffeur-prive" className="rounded-full bg-amber-500 px-5 py-3 font-semibold text-black hover:bg-amber-400 transition-colors">Chauffeur prive</Link>
              <Link to="/contact" className="rounded-full border border-white/10 px-5 py-3 font-semibold text-white hover:bg-white/5 transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
