/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';

import Home from './pages/Home';
const AboutUs = React.lazy(() => import('./pages/AboutUs'));
const ServicesPage = React.lazy(() => import('./pages/ServicesPage'));
const ServiceDetailsPage = React.lazy(() => import('./pages/ServiceDetailsPage'));
const VesselsPage = React.lazy(() => import('./pages/VesselsPage'));
const ConsultancyPage = React.lazy(() => import('./pages/ConsultancyPage'));
const InspectionPage = React.lazy(() => import('./pages/InspectionPage'));
const AcquisitionPage = React.lazy(() => import('./pages/AcquisitionPage'));
const ProjectsPage = React.lazy(() => import('./pages/ProjectsPage'));
const PhotoGalleryPage = React.lazy(() => import('./pages/PhotoGalleryPage'));
const WhyChooseUsPage = React.lazy(() => import('./pages/WhyChooseUsPage'));
const ContactPage = React.lazy(() => import('./pages/ContactPage'));
const QuoteRequestPage = React.lazy(() => import('./pages/QuoteRequestPage'));
const VesselFinderPage = React.lazy(() => import('./pages/VesselFinderPage'));
const InsightsPage = React.lazy(() => import('./pages/InsightsPage'));
import OfflineIndicator from './components/OfflineIndicator';
import ErrorBoundary from './components/ErrorBoundary';
import SkipToContent from './components/SkipToContent';
import AccessibilityOverlay from './components/AccessibilityOverlay';

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <HelmetProvider>
            <Router>
              <ScrollToTop />
              <SkipToContent />
              <div className="min-h-screen flex flex-col bg-[#050A14] text-slate-100">
                <Navbar />
                <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
                  <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#050A14] text-slate-300 text-sm tracking-wide">Loading...</div>}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/services/:serviceId" element={<ServiceDetailsPage />} />
                    <Route path="/vessels" element={<VesselsPage />} />
                    <Route path="/vessel-finder" element={<VesselFinderPage />} />
                    <Route path="/consultancy" element={<ConsultancyPage />} />
                    <Route path="/inspection" element={<InspectionPage />} />
                    <Route path="/acquisition" element={<AcquisitionPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/gallery" element={<PhotoGalleryPage />} />
                    <Route path="/insights" element={<InsightsPage />} />
                    <Route path="/why-us" element={<WhyChooseUsPage />} />
                    <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/quote" element={<QuoteRequestPage />} />
                    <Route path="*" element={<Home />} />
                  </Routes>
                </Suspense>
              </main>
              <Footer />
              <WhatsAppButton />
              <AccessibilityOverlay />
              <OfflineIndicator />
            </div>
          </Router>
        </HelmetProvider>
      </ThemeProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
