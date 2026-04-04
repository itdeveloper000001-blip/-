import { motion } from 'motion/react';
import { ICONS } from '../constants';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-header shadow-sm">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
        <div className="text-2xl font-bold tracking-tight text-emerald-800 flex items-center gap-2">
          <ICONS.Mountain className="text-primary w-8 h-8" />
          <span className="font-headline">Local Experience</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a className="text-emerald-700 font-bold border-b-2 border-emerald-600 font-label text-xs uppercase tracking-[0.2em]" href="#">
            Experiences
          </a>
          <a className="text-on-surface hover:text-primary transition-colors duration-300 font-label text-xs uppercase tracking-[0.2em]" href="#">
            Destinations
          </a>
          <a className="text-on-surface hover:text-primary transition-colors duration-300 font-label text-xs uppercase tracking-[0.2em]" href="#">
            For Locals
          </a>
          <a className="text-on-surface hover:text-primary transition-colors duration-300 font-label text-xs uppercase tracking-[0.2em]" href="#">
            About
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 text-on-surface-variant hover:text-primary transition-colors">
            <ICONS.Globe className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">EN</span>
          </button>
          <button className="hidden lg:block text-secondary font-semibold hover:text-primary transition-colors text-sm">
            Become a Host
          </button>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            className="cta-gradient text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-md"
          >
            Download App
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
