import { ICONS } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/15">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 py-16 max-w-7xl mx-auto">
        <div className="col-span-1 md:col-span-1">
          <div className="text-2xl font-bold text-emerald-800 mb-6 flex items-center gap-2">
            <ICONS.Mountain className="w-6 h-6 text-primary" />
            <span className="font-headline">Local Experience</span>
          </div>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-8 max-w-xs">
            Connecting curious travelers with authentic local hosts to create sustainable digital revenue for Kyrgyz tourism.
          </p>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:text-primary transition-colors shadow-sm" href="#">
              <ICONS.Globe className="w-5 h-5" />
            </a>
            <a className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:text-primary transition-colors shadow-sm" href="#">
              <ICONS.Share2 className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h6 className="font-label uppercase tracking-[0.2em] text-[10px] font-bold text-emerald-700 mb-8">Platform</h6>
          <ul className="space-y-4">
            <li><a className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-8 transition-all" href="#">Experiences</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-8 transition-all" href="#">Destinations</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-8 transition-all" href="#">For Locals</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-8 transition-all" href="#">About Us</a></li>
          </ul>
        </div>

        <div>
          <h6 className="font-label uppercase tracking-[0.2em] text-[10px] font-bold text-emerald-700 mb-8">Legal</h6>
          <ul className="space-y-4">
            <li><a className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-8 transition-all" href="#">Terms of Service</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-8 transition-all" href="#">Privacy Policy</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary hover:underline underline-offset-8 transition-all" href="#">Safety</a></li>
          </ul>
        </div>

        <div>
          <h6 className="font-label uppercase tracking-[0.2em] text-[10px] font-bold text-emerald-700 mb-8">Download</h6>
          <div className="flex flex-col gap-3">
            <button className="bg-black text-white px-5 py-3 rounded-xl flex items-center gap-3 hover:bg-slate-800 transition-colors shadow-lg">
              <ICONS.Apple className="w-6 h-6" />
              <div className="text-left">
                <p className="text-[8px] uppercase leading-none opacity-70">Download on</p>
                <p className="text-sm font-bold leading-none">App Store</p>
              </div>
            </button>
            <button className="bg-black text-white px-5 py-3 rounded-xl flex items-center gap-3 hover:bg-slate-800 transition-colors shadow-lg">
              <ICONS.Play className="w-6 h-6 fill-white" />
              <div className="text-left">
                <p className="text-[8px] uppercase leading-none opacity-70">Get it on</p>
                <p className="text-sm font-bold leading-none">Google Play</p>
              </div>
            </button>
          </div>
        </div>
      </div>
      
      <div className="border-t border-outline-variant/10 py-8 px-8 max-w-7xl mx-auto">
        <p className="text-on-surface-variant text-[10px] text-center leading-relaxed font-medium tracking-wide">
          Built for Tourism Revenue Hackathon Kyrgyzstan | 24-25-26 апреля, Бишкек. Building sustainable digital revenue for Kyrgyz tourism.
        </p>
      </div>
    </footer>
  );
}
