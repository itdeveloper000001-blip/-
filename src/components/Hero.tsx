import { motion } from 'motion/react';
import { ICONS } from '../constants';

export default function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[700px] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-black/30 z-10" />
      <img 
        className="absolute inset-0 w-full h-full object-cover" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5xBGKwOYLlElfjZ-hpihoS6aThROfUtQFMHPTuLkSJs6uII3WPalGDQN6Rk--U-SRtVBlYUwWIx4_C3-WZhlhxrlRVprFTUmRGvuoa4JwK7l6eKE2oaojbQZg71QkgCIepNfQUVRDVH7X_gWpsYCoMA8X0uMHYZw8SlVAScyHZCOVPC6sji55S1HPFAj9ZTswBtmV8str2UlhVWA6SHR4uOsj7ynHqi3qBYCOY-4klPQuGlUrbKAN8yTAi-q2PHdpzkbXY1gDCK5o" 
        alt="Kyrgyz mountains and yurt"
        referrerPolicy="no-referrer"
      />
      
      <div className="relative z-20 max-w-7xl mx-auto px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="font-headline font-extrabold text-5xl md:text-7xl text-white mb-6 leading-[1.1] tracking-tight">
            Discover Real Kyrgyzstan in One Click
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light max-w-2xl leading-relaxed">
            Book authentic local experiences directly from Kyrgyz families and professional mountain guides.
          </p>
          <div className="flex flex-wrap gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cta-gradient text-white px-10 py-5 rounded-full font-bold text-lg shadow-xl flex items-center gap-2"
            >
              Browse Experiences
              <ICONS.ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button 
              whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }}
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-5 rounded-full font-bold text-lg transition-all"
            >
              I am a Local Host
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Floating Search Bar */}
      <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 z-30 w-full max-w-5xl px-8 hidden md:block">
        <div className="bg-surface-container-lowest editorial-shadow rounded-full p-3 flex items-center gap-4">
          <div className="flex-1 px-8 border-r border-outline-variant/30">
            <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-1">Activity</label>
            <div className="flex items-center gap-2">
              <ICONS.Search className="w-4 h-4 text-on-surface-variant/50" />
              <input 
                className="w-full bg-transparent border-none p-0 text-on-surface focus:ring-0 placeholder:text-on-surface-variant/50 font-medium text-sm" 
                placeholder="What do you want to do?" 
                type="text"
              />
            </div>
          </div>
          <div className="flex-1 px-8 border-r border-outline-variant/30">
            <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-1">Time</label>
            <div className="flex items-center gap-2">
              <ICONS.Calendar className="w-4 h-4 text-on-surface-variant/50" />
              <input 
                className="w-full bg-transparent border-none p-0 text-on-surface focus:ring-0 placeholder:text-on-surface-variant/50 font-medium text-sm" 
                placeholder="When?" 
                type="text"
              />
            </div>
          </div>
          <div className="flex-1 px-8">
            <label className="block text-[10px] font-bold text-emerald-800 uppercase tracking-widest mb-1">Location</label>
            <div className="flex items-center gap-2">
              <ICONS.MapPin className="w-4 h-4 text-on-surface-variant/50" />
              <input 
                className="w-full bg-transparent border-none p-0 text-on-surface focus:ring-0 placeholder:text-on-surface-variant/50 font-medium text-sm" 
                placeholder="Mountains, Issyk-Kul..." 
                type="text"
              />
            </div>
          </div>
          <button className="cta-gradient w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg shrink-0">
            <ICONS.Search className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
