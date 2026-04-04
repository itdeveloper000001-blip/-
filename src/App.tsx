/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExperienceCard from './components/ExperienceCard';
import HowItWorks from './components/HowItWorks';
import RegionExplorer from './components/RegionExplorer';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import { EXPERIENCES, ICONS } from './constants';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        
        {/* Space for overlapping search bar */}
        <div className="h-24 md:h-20" />

        {/* Featured Experiences */}
        <section className="py-20 px-8 max-w-7xl mx-auto overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-tertiary font-bold font-label text-xs uppercase tracking-[0.3em] mb-3 block">
                Selected for you
              </span>
              <h2 className="font-headline font-extrabold text-4xl text-on-surface tracking-tight">
                Handpicked Experiences
              </h2>
            </div>
            <div className="flex gap-3">
              <button className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-emerald-50 transition-colors">
                <ICONS.ChevronLeft className="w-5 h-5" />
              </button>
              <button className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-emerald-50 transition-colors">
                <ICONS.ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex gap-8 overflow-x-auto pb-10 no-scrollbar snap-x">
            {EXPERIENCES.map((exp) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        </section>

        <HowItWorks />
        
        <RegionExplorer />
        
        <Testimonials />
      </main>

      <Footer />

      {/* Mobile FAB */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 cta-gradient w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl z-40 md:hidden"
      >
        <ICONS.Search className="w-8 h-8" />
      </motion.button>
    </div>
  );
}
