import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '../lib/i18n';
import { Menu, X, Globe, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export function DynamicIslandNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const { language, setLanguage, t } = useTranslation();
  const location = useLocation();

  const links = [
    { href: '/', translationKey: 'nav.home' },
    { href: '/about', translationKey: 'nav.about' },
    { href: '/services', translationKey: 'nav.services' },
    { href: '/blog', label: 'Blog' },
    { href: '/premium', translationKey: 'nav.premium' },
    { href: '/book', translationKey: 'nav.book' },
    { href: '/contact', translationKey: 'nav.contact' },
  ];

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <motion.div
        layout
        className={cn(
          "bg-black/90 backdrop-blur-md text-white rounded-[3rem] shadow-2xl overflow-hidden pointer-events-auto",
          "border border-white/10 flex flex-col items-center justify-center transition-all duration-300"
        )}
        initial={{ width: 200, height: 60 }}
        animate={{
          width: isOpen ? 340 : 220,
          height: isOpen ? 'auto' : 60,
          borderRadius: isOpen ? 32 : 48
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      >
        {/* Compact View */}
        <div className="flex items-center justify-between w-full px-5 h-[60px] shrink-0">
          <Link to="/" className="font-semibold text-lg tracking-tight flex items-center gap-3 min-w-0" onClick={() => setIsOpen(false)}>
            <img src="/brand/logo.png" alt="Optimum Drive" className="w-9 h-9 rounded-xl object-cover shrink-0" />
            {isOpen && (
              <span className="text-[15px] sm:text-lg font-semibold text-white leading-tight">
                {t('brand.name')}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Expanded View */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full px-6 pb-6 flex flex-col gap-4"
            >
              <div className="h-px w-full bg-white/10" />
              
              <nav className="flex flex-col gap-2">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "px-4 py-2 rounded-xl transition-colors text-sm font-medium",
                      location.pathname === link.href ? "bg-white/20 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {link.translationKey ? t(link.translationKey) : link.label}
                  </Link>
                ))}
              </nav>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-amber-300 mb-2">Intentions fortes</p>
                <div className="flex flex-col gap-2 text-sm">
                  <Link
                    to="/transfert-aeroport/nice-cote-dazur"
                    onClick={() => setIsOpen(false)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Transfert aeroport Nice
                  </Link>
                  <Link
                    to="/chauffeur-prive/monaco"
                    onClick={() => setIsOpen(false)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Chauffeur prive Monaco
                  </Link>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="relative">
                  <button
                    onClick={() => setShowLangMenu(!showLangMenu)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/10 text-sm font-medium text-white/80"
                  >
                    <Globe size={16} />
                    {language.toUpperCase()}
                  </button>
                  
                  <AnimatePresence>
                    {showLangMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-full left-0 mb-2 bg-zinc-900 border border-white/10 rounded-xl overflow-hidden shadow-xl"
                      >
                        {(['en', 'fr', 'es'] as const).map((lang) => (
                          <button
                            key={lang}
                            onClick={() => {
                              setLanguage(lang);
                              setShowLangMenu(false);
                            }}
                            className={cn(
                              "block w-full text-left px-4 py-2 text-sm hover:bg-white/10",
                              language === lang ? "text-amber-400" : "text-white"
                            )}
                          >
                            {lang.toUpperCase()}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex gap-2 items-center">
                  <Link
                    to="/book"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-3 py-2 text-sm font-semibold text-black hover:bg-amber-400 transition-colors"
                  >
                    {t('nav.book')}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
