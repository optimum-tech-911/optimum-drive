/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { I18nProvider } from './lib/i18n';
import { DynamicIslandNav } from './components/DynamicIslandNav';
import { SiteFooter } from './components/SiteFooter';
import { ScrollToTop } from './components/ScrollToTop';
import { LandingPage } from './pages/LandingPage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PremiumPage } from './pages/PremiumPage';
import { ContactPage } from './pages/ContactPage';
import { ReservationPage } from './pages/ReservationPage';
import { ClientSpace } from './pages/ClientSpace';
import { AdminPanel } from './pages/AdminPanel';
import { LocationPage } from './pages/LocationPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AirportHubPage } from './pages/AirportHubPage';
import { AirportRoutePage } from './pages/AirportRoutePage';
import { RouteLandingPage } from './pages/RouteLandingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BlogArticlePage } from './pages/BlogArticlePage';

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const isUtility = isAdmin || location.pathname === '/client';

  return (
    <div className="font-sans text-zinc-900 bg-zinc-50 min-h-screen selection:bg-amber-500/30">
      <ScrollToTop />
      {!isUtility && <DynamicIslandNav />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:serviceSlug" element={<ServiceDetailPage />} />
        <Route path="/premium" element={<PremiumPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/book" element={<ReservationPage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:blogSlug" element={<BlogArticlePage />} />
        <Route path="/en/blog" element={<BlogIndexPage locale="en" />} />
        <Route path="/en/blog/:blogSlug" element={<BlogArticlePage locale="en" />} />
        <Route path="/ar/blog" element={<BlogIndexPage locale="ar" />} />
        <Route path="/ar/blog/:blogSlug" element={<BlogArticlePage locale="ar" />} />
        <Route path="/chauffeur-prive/:locationSlug" element={<LocationPage />} />
        <Route path="/transfert-aeroport/nice-cote-dazur" element={<AirportHubPage />} />
        <Route path="/transfert-aeroport/nice-cote-dazur/:destinationSlug" element={<AirportRoutePage />} />
        <Route path="/trajet/:routeSlug" element={<RouteLandingPage />} />
        <Route path="/client" element={<ClientSpace />} />
        <Route path="/admin/*" element={<AdminPanel />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {!isUtility && <SiteFooter />}
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <Router>
        <AppContent />
      </Router>
    </I18nProvider>
  );
}
