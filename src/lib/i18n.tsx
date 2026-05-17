import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export type Language = 'en' | 'fr' | 'es';

export interface Translations {
  [key: string]: {
    en: string;
    fr: string;
    es: string;
  };
}

const initialTranslations: Translations = {
  'brand.name': { en: 'Optimum Drive', fr: 'Optimum Drive', es: 'Optimum Drive' },

  'nav.home': { en: 'Home', fr: 'Accueil', es: 'Inicio' },
  'nav.about': { en: 'About', fr: 'À propos', es: 'Nosotros' },
  'nav.services': { en: 'Services', fr: 'Services', es: 'Servicios' },
  'nav.premium': { en: 'Fleet', fr: 'Flotte', es: 'Flota' },
  'nav.contact': { en: 'Contact', fr: 'Contact', es: 'Contacto' },
  'nav.book': { en: 'Book', fr: 'Réserver', es: 'Reservar' },
  'nav.clientSpace': { en: 'Client Area', fr: 'Espace client', es: 'Espacio cliente' },
  'nav.adminPanel': { en: 'Admin', fr: 'Admin', es: 'Admin' },

  'hero.cta': { en: 'Book a ride', fr: 'Réserver un trajet', es: 'Reservar un traslado' },

  'about.title': {
    en: 'Private transport for the French Riviera',
    fr: 'Transport privé pour la Côte d’Azur',
    es: 'Transporte privado para la Costa Azul',
  },
  'about.content1': {
    en: 'Optimum Drive is built for clients who need a polished, reliable transfer service between Nice, Monaco, Cannes, airports, hotels, villas, and events.',
    fr: 'Optimum Drive est conçu pour les clients qui recherchent un service de transfert fiable et haut de gamme entre Nice, Monaco, Cannes, les aéroports, hôtels, villas et événements.',
    es: 'Optimum Drive está pensado para clientes que necesitan un servicio de traslado fiable y cuidado entre Niza, Mónaco, Cannes, aeropuertos, hoteles, villas y eventos.',
  },
  'about.content2': {
    en: 'We focus on transparent fares, premium vehicles, and a booking experience that feels fast, clear, and professional.',
    fr: 'Nous misons sur des tarifs transparents, des véhicules premium et une expérience de réservation rapide, claire et professionnelle.',
    es: 'Nos centramos en tarifas transparentes, vehículos premium y una experiencia de reserva rápida, clara y profesional.',
  },

  'services.title': { en: 'Our services', fr: 'Nos services', es: 'Nuestros servicios' },
  'services.taxi': { en: 'Transfer service', fr: 'Service de transfert', es: 'Servicio de traslado' },
  'services.premium': { en: 'Premium fleet', fr: 'Flotte premium', es: 'Flota premium' },
  'services.chauffeur': { en: 'Private chauffeur', fr: 'Chauffeur privé', es: 'Chófer privado' },

  'book.title': { en: 'Book your transfer', fr: 'Réservez votre transfert', es: 'Reserva tu traslado' },
  'book.subtitle': {
    en: 'Choose a departure hub, route, vehicle class, and schedule to get a live estimate based on your fare tables.',
    fr: 'Choisissez un point de départ, un trajet, une catégorie de véhicule et un horaire pour obtenir une estimation en direct selon votre grille tarifaire.',
    es: 'Elige un punto de salida, una ruta, una categoría de vehículo y un horario para obtener una estimación en directo según tu tabla de precios.',
  },
  'book.from': { en: 'From', fr: 'Départ', es: 'Salida' },
  'book.to': { en: 'To', fr: 'Arrivée', es: 'Llegada' },
  'book.serviceType': { en: 'Vehicle class', fr: 'Catégorie de véhicule', es: 'Categoría de vehículo' },
  'book.date': { en: 'Date', fr: 'Date', es: 'Fecha' },
  'book.time': { en: 'Time', fr: 'Heure', es: 'Hora' },
  'book.submit': { en: 'Request this booking', fr: 'Demander cette réservation', es: 'Solicitar esta reserva' },
  'book.routeHub': { en: 'Departure hub', fr: 'Ville de départ', es: 'Punto de salida' },
  'book.routeDestination': { en: 'Destination', fr: 'Destination', es: 'Destino' },
  'book.passengers': { en: 'Passengers', fr: 'Passagers', es: 'Pasajeros' },
  'book.luggage': { en: 'Luggage', fr: 'Bagages', es: 'Equipaje' },
  'book.summary': { en: 'Instant estimate', fr: 'Estimation instantanée', es: 'Estimación instantánea' },
  'book.baseFare': { en: 'Base fare', fr: 'Tarif de base', es: 'Tarifa base' },
  'book.finalFare': { en: 'Estimated total', fr: 'Total estimé', es: 'Total estimado' },
  'book.serviceUplift': { en: 'Service uplift', fr: 'Supplément service', es: 'Suplemento de servicio' },
  'book.capacityNote': {
    en: 'Recommended class based on party size and luggage.',
    fr: 'Catégorie recommandée selon le nombre de passagers et les bagages.',
    es: 'Categoría recomendada según el número de pasajeros y el equipaje.',
  },
  'book.availabilityNote': {
    en: 'Final confirmation depends on vehicle availability and pickup details.',
    fr: 'La confirmation finale dépend de la disponibilité des véhicules et des détails de prise en charge.',
    es: 'La confirmación final depende de la disponibilidad del vehículo y de los detalles de recogida.',
  },
  'book.enhancedPricing': {
    en: 'Live quote logic based on your provided price tables, improved with sizing guidance and service recommendations.',
    fr: 'Logique de devis en direct basée sur votre grille tarifaire, enrichie avec des conseils de dimensionnement et de service.',
    es: 'Lógica de presupuesto en directo basada en tu tabla de precios, mejorada con recomendaciones de capacidad y servicio.',
  },
  'book.recommended': { en: 'Recommended', fr: 'Recommandé', es: 'Recomendado' },
  'book.viewMap': { en: 'View route map', fr: 'Voir la carte', es: 'Ver mapa' },
  'book.viewPrices': { en: 'View fares', fr: 'Voir les tarifs', es: 'Ver tarifas' },
  'book.routePreview': { en: 'Route preview', fr: 'Aperçu du trajet', es: 'Vista previa de la ruta' },
  'book.class.e': { en: 'E Class', fr: 'Classe E', es: 'Clase E' },
  'book.class.v': { en: 'V Class', fr: 'Classe V', es: 'Clase V' },
  'book.class.s': { en: 'S Class', fr: 'Classe S', es: 'Clase S' },
  'book.passengerHint': {
    en: 'Large groups or heavy luggage are upgraded automatically in the recommendation.',
    fr: 'Les groupes plus grands ou les bagages volumineux déclenchent automatiquement une recommandation supérieure.',
    es: 'Los grupos grandes o mucho equipaje activan automáticamente una recomendación superior.',
  },

  'contact.title': { en: 'Contact us', fr: 'Contactez-nous', es: 'Contáctanos' },
  'contact.name': { en: 'Name', fr: 'Nom', es: 'Nombre' },
  'contact.email': { en: 'Email', fr: 'Email', es: 'Correo electrónico' },
  'contact.message': { en: 'Message', fr: 'Message', es: 'Mensaje' },
  'contact.send': { en: 'Send message', fr: 'Envoyer le message', es: 'Enviar mensaje' },

  'client.title': { en: 'Client area', fr: 'Espace client', es: 'Espacio cliente' },
  'client.driver': { en: 'Your driver', fr: 'Votre chauffeur', es: 'Tu conductor' },
  'client.messages': { en: 'Messages', fr: 'Messages', es: 'Mensajes' },
  'client.trips': { en: 'Your trips', fr: 'Vos trajets', es: 'Tus trayectos' },

  'admin.title': { en: 'Admin dashboard', fr: 'Tableau de bord admin', es: 'Panel de administración' },
  'admin.bookings': { en: 'Bookings', fr: 'Réservations', es: 'Reservas' },
  'admin.users': { en: 'Users', fr: 'Utilisateurs', es: 'Usuarios' },
  'admin.fleet': { en: 'Fleet', fr: 'Flotte', es: 'Flota' },
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  translations: Translations;
  updateTranslation: (key: string, lang: Language, value: string) => void;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);
const LANGUAGE_STORAGE_KEY = 'optimum-drive-language';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === 'undefined') {
      return 'fr';
    }

    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language | null;
    return storedLanguage ?? 'fr';
  });
  const [translations, setTranslations] = useState<Translations>(initialTranslations);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
      document.documentElement.lang = language;
    }
  }, [language]);

  const t = (key: string) => {
    if (!translations[key]) return key;
    return translations[key][language] || translations[key].en;
  };

  const updateTranslation = (key: string, lang: Language, value: string) => {
    setTranslations((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] ?? { en: key, fr: key, es: key }),
        [lang]: value,
      },
    }));
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, translations, updateTranslation }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
