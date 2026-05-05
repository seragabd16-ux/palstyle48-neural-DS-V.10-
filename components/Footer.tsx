
import React from 'react';
import { Logo } from './Logo';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../store/useStore';

// Custom TikTok Icon since it might not be available in all lucide versions
const TikTokIcon = ({ size = 18, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export const Footer: React.FC = () => {
  const { theme } = useStore();

  return (
    <footer className="bg-core-bg border-t border-[var(--border-line)] pt-24 pb-12 relative overflow-hidden z-10 transition-colors duration-500">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      <div className="container-fluid">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
          
          {/* Column 1: Brand & Manifesto */}
          <div className="md:col-span-4 space-y-8">
            <Logo className="h-8" />
            <p className="text-core-sec text-sm leading-relaxed font-light max-w-sm">
              Forged in the shadows. Woven with resilience. 
              Palstyle48 is not just a brand; it is a digital archive of heritage 
              and resistance. Every thread carries a story of survival.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--border-line)] flex items-center justify-center text-core-sec hover:bg-brand-red hover:text-white hover:border-brand-red transition-all">
                  <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--border-line)] flex items-center justify-center text-core-sec hover:bg-brand-red hover:text-white hover:border-brand-red transition-all">
                  <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--border-line)] flex items-center justify-center text-core-sec hover:bg-brand-red hover:text-white hover:border-brand-red transition-all">
                  <TikTokIcon size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[var(--border-line)] flex items-center justify-center text-core-sec hover:bg-brand-red hover:text-white hover:border-brand-red transition-all">
                  <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Sectors */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-core-text font-bold uppercase tracking-[0.2em] text-xs">Sectors</h4>
            <ul className="space-y-4 text-sm text-core-sec">
              <li><Link to="/category/Hoodies" className="hover:text-brand-red transition-colors">Hoodies</Link></li>
              <li><Link to="/category/T-Shirts" className="hover:text-brand-red transition-colors">T-Shirts</Link></li>
              <li><Link to="/category/Kufiya" className="hover:text-brand-red transition-colors">Kufiya</Link></li>
              <li><Link to="/handmade" className="hover:text-brand-red transition-colors">Handmade</Link></li>
              <li><Link to="/custom-print" className="text-core-text font-bold hover:text-brand-red transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-brand-red rounded-full animate-pulse"></span> Custom Studio</Link></li>
            </ul>
          </div>

          {/* Column 3: Protocol */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-core-text font-bold uppercase tracking-[0.2em] text-xs">Protocol</h4>
            <ul className="space-y-4 text-sm text-core-sec">
              <li><Link to="/about" className="hover:text-core-text transition-colors">Manifesto</Link></li>
              <li><Link to="/shipping" className="hover:text-core-text transition-colors">Shipping Ops</Link></li>
              <li><Link to="/about" className="hover:text-core-text transition-colors">Returns</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Origin */}
          <div className="md:col-span-4 space-y-6 bg-core-card p-8 rounded-2xl border border-[var(--border-line)]">
             <h4 className="text-core-text font-bold uppercase tracking-[0.2em] text-xs">Origin Transmission</h4>
             <div className="space-y-4">
                <div className="flex items-start gap-4 text-core-sec text-sm">
                   <MapPin className="shrink-0 text-brand-red" size={18} />
                   <span>Gaza Strip, Palestine<br/>Operating under restrictions.</span>
                </div>
                
                <a href="mailto:info@Palstyle48.com" className="flex items-center gap-4 text-core-sec text-sm hover:text-brand-red transition-colors group">
                   <Mail className="shrink-0 text-brand-red group-hover:scale-110 transition-transform" size={18} />
                   <span className="font-mono">info@Palstyle48.com</span>
                </a>

                <a href="https://wa.me/905521848942" className="flex items-center gap-4 text-core-sec text-sm hover:text-brand-red transition-colors group">
                   <Phone className="shrink-0 text-brand-red group-hover:scale-110 transition-transform" size={18} />
                   <span className="font-mono">+90552 184 89 42</span>
                </a>
             </div>
             
             <div className="pt-6 border-t border-[var(--border-line)] mt-6">
                <p className="text-[10px] text-core-sec uppercase tracking-widest mb-2">Designed & Engineered by</p>
                <h5 className="text-xl font-black text-core-text tracking-tighter uppercase">Gaza Youth Collective</h5>
             </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--border-line)] text-[10px] text-core-sec uppercase tracking-widest font-mono">
           <p>© 2026 Palstyle48. Antigravity V2 Core.</p>
           <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-brand-red transition-colors">Privacy</a>
              <a href="#" className="hover:text-brand-red transition-colors">Terms</a>
              <a href="#" className="hover:text-brand-red transition-colors">Sitemap</a>
           </div>
        </div>
      </div>
    </footer>
  );
};
