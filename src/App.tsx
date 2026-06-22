/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import FeatureSection from './components/FeatureSection';
import Testimonials from './components/Testimonials';
import FooterCTA from './components/FooterCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-vh-100 bg-white">
      <Navigation />
      <main>
        <Hero />
        <TrustedBy />
        <FeatureSection />
        <Testimonials />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  );
}

