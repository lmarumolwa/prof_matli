/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import ResearchPillars from './components/sections/ResearchPillars';
import ValorizationHub from './components/sections/ValorizationHub';
import Publications from './components/sections/Publications';
import CollaborationPortal from './components/sections/CollaborationPortal';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <ResearchPillars />
        <ValorizationHub />
        <Publications />
        <CollaborationPortal />
      </main>
      <Footer />
    </div>
  );
}
