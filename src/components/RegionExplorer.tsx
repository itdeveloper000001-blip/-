import { useState } from 'react';
import { motion } from 'motion/react';
import { ICONS, REGIONS } from '../constants';

export default function RegionExplorer() {
  const [activeRegion, setActiveRegion] = useState(REGIONS[0]);

  return (
    <section className="py-24 max-w-7xl mx-auto px-8">
      <div className="bg-surface-container-lowest rounded-3xl overflow-hidden editorial-shadow flex flex-col md:flex-row h-auto md:h-[600px]">
        <div className="w-full md:w-1/3 p-12 flex flex-col justify-center">
          <span className="text-secondary font-bold font-label text-xs uppercase tracking-[0.2em] mb-4 block">
            Location Finder
          </span>
          <h2 className="font-headline font-extrabold text-3xl text-on-surface mb-8">Explore by Regions</h2>
          
          <ul className="space-y-4">
            {REGIONS.map((region) => (
              <li 
                key={region}
                onClick={() => setActiveRegion(region)}
                className={`flex items-center gap-3 p-4 rounded-2xl cursor-pointer transition-all duration-300 ${
                  activeRegion === region 
                    ? 'bg-emerald-50 text-primary font-bold shadow-sm' 
                    : 'hover:bg-surface-container-low text-on-surface-variant'
                }`}
              >
                <ICONS.MapPin className={`w-5 h-5 ${activeRegion === region ? 'text-primary' : 'text-on-surface-variant/50'}`} />
                {region}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="w-full md:w-2/3 relative min-h-[400px]">
          <div className="absolute inset-0 bg-slate-100">
            <img 
              className="w-full h-full object-cover opacity-60 mix-blend-multiply" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuARO9taa1ANGxDva7EXGKgeJOGtTzaLikFYy_e6PlDB0GHXZJNevI2Erfkalfj8reBaMupBIaDH1hD6jtPMLcIDUaJK2iVsatcetthIR7-7YFs8aI1lG3wPNf7w6UjKtHm9LKhZ2nHqZblKgMzTLt_X7dG4XdXADK6J_wGHsmvh1gGew4tMBx7XD-UjFoQ3ullgq32CwZruR3UVK-NNA02hWXBgJzhvX88aVC0bAs3kRs7qGNmQ07pzpq6dGrotr_9Nvmun4MrMU-bQ" 
              alt="Kyrgyzstan Map"
              referrerPolicy="no-referrer"
            />
            
            {/* Animated Pins */}
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary/20 rounded-full animate-ping" />
                <div className="w-6 h-6 bg-primary border-4 border-white rounded-full shadow-xl" />
              </div>
            </motion.div>
            
            <div className="absolute top-[40%] right-[30%]">
              <div className="w-4 h-4 bg-tertiary border-2 border-white rounded-full shadow-lg" />
            </div>
            <div className="absolute bottom-[30%] left-[40%]">
              <div className="w-4 h-4 bg-secondary border-2 border-white rounded-full shadow-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
