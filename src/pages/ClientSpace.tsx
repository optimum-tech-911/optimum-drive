import React from 'react';
import { motion } from 'motion/react';
import { useTranslation } from '../lib/i18n';
import { User, MessageSquare, MapPin, Calendar, Clock, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';

export function ClientSpace() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-zinc-50 pt-32 pb-24 px-4">
      <Seo
        title="Espace client | Optimum Drive"
        description="Zone client Optimum Drive."
        pathname="/client"
        robots="noindex,nofollow"
        includeDefaultLocalSchema={false}
      />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row items-center justify-between mb-12"
        >
          <div>
            <h1 className="text-4xl font-bold text-zinc-900 mb-2 tracking-tight">
              {t('client.title')}
            </h1>
            <p className="text-zinc-600">Welcome back, Jean Dupont</p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 mt-4 md:mt-0 bg-white border border-zinc-200 rounded-xl text-zinc-600 hover:bg-zinc-50 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Driver & Messages */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1 space-y-8"
          >
            {/* Current Driver */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <User size={20} className="text-amber-500" />
                {t('client.driver')}
              </h3>
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
                  alt="Chauffeur assigne dans l’espace client"
                  className="w-16 h-16 rounded-full object-cover border-2 border-amber-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div>
                  <p className="font-semibold text-zinc-900">Marc Dubois</p>
                  <p className="text-sm text-zinc-500">Mercedes V-Class (Premium)</p>
                  <div className="flex items-center gap-1 mt-1 text-amber-500 text-sm font-medium">
                    ★ 4.9 (120 trips)
                  </div>
                </div>
              </div>
              <button className="w-full py-3 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 transition-colors">
                Contact Driver
              </button>
            </div>

            {/* Messages */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-100">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <MessageSquare size={20} className="text-blue-500" />
                {t('client.messages')}
              </h3>
              <div className="space-y-4">
                <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <p className="text-sm text-zinc-800 mb-1">"I have arrived at the pickup location."</p>
                  <p className="text-xs text-zinc-500">Marc Dubois • 10:45 AM</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                  <p className="text-sm text-amber-900 mb-1">"Your premium booking is confirmed for tomorrow."</p>
                  <p className="text-xs text-amber-700/70">System • Yesterday</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Trips */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 h-full">
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <MapPin size={24} className="text-zinc-900" />
                {t('client.trips')}
              </h3>

              <div className="space-y-6">
                {/* Upcoming Trip */}
                <div className="p-6 rounded-2xl border-2 border-amber-500 bg-amber-50/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-bl-xl">
                    UPCOMING
                  </div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-4 text-zinc-600 font-medium">
                        <div className="flex items-center gap-2">
                          <Calendar size={18} />
                          Aug 15, 2026
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={18} />
                          14:30
                        </div>
                      </div>
                      <div className="relative pl-6 space-y-4">
                        <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-zinc-300" />
                        <div className="relative">
                          <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full border-2 border-amber-500 bg-white" />
                          <p className="font-semibold text-zinc-900">Gare de Béziers</p>
                        </div>
                        <div className="relative">
                          <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full border-2 border-zinc-900 bg-white" />
                          <p className="font-semibold text-zinc-900">Montpellier Airport (MPL)</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-zinc-900">€85.00</p>
                      <p className="text-sm text-zinc-500 mb-4">Premium Service</p>
                      <button className="px-6 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-medium hover:bg-zinc-50 transition-colors">
                        Manage
                      </button>
                    </div>
                  </div>
                </div>

                {/* Past Trip */}
                <div className="p-6 rounded-2xl border border-zinc-200 bg-zinc-50">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-4 flex-1 opacity-70">
                      <div className="flex items-center gap-4 text-zinc-600 font-medium">
                        <div className="flex items-center gap-2">
                          <Calendar size={18} />
                          Aug 10, 2026
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={18} />
                          09:00
                        </div>
                      </div>
                      <div className="relative pl-6 space-y-4">
                        <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-zinc-300" />
                        <div className="relative">
                          <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full border-2 border-zinc-400 bg-white" />
                          <p className="font-semibold text-zinc-900">Cap d'Agde</p>
                        </div>
                        <div className="relative">
                          <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full border-2 border-zinc-400 bg-white" />
                          <p className="font-semibold text-zinc-900">Béziers Center</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-zinc-900">€45.00</p>
                      <p className="text-sm text-zinc-500 mb-2">Standard Taxi</p>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Completed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
