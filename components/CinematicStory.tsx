
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Shield, Target, Globe, ChevronRight, Zap, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { generateBrandStory } from '../services/geminiService';

export const CinematicStory: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { theme } = useStore();
  const [storyText, setStoryText] = React.useState<string>("");

  React.useEffect(() => {
    generateBrandStory().then(setStoryText);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  
  // Parallax / Reveal Effects (Outside to Inside)
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.8, 1, 1.2]); // Content grows in
  const maskSize = useTransform(smoothProgress, [0, 0.4], ["0%", "100%"]); // Circular reveal
  const opacity = useTransform(smoothProgress, [0, 0.2], [0, 1]);
  const yContent = useTransform(smoothProgress, [0, 1], [100, -100]);

  const MotionDiv = motion.div as any;

  return (
    <section ref={containerRef} className="relative min-h-[150vh] flex flex-col items-center justify-center py-40 overflow-hidden">
      
      {/* Dynamic Background */}
      <div className={`absolute inset-0 z-0 transition-colors duration-700 ${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.1)_0%,transparent_60%)]" />
        {/* Grain */}
        <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      {/* The Masked Reveal Container */}
      <MotionDiv 
         style={{ 
           scale,
           opacity,
           // CSS Clip Path for the "Outside In" feel (Circular expand)
           clipPath: useTransform(smoothProgress, [0, 0.6], ["circle(0% at 50% 50%)", "circle(150% at 50% 50%)"])
         }}
         className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 flex flex-col items-center justify-center text-center"
      >
        <div className="space-y-8 mb-12">
           <div className="flex items-center justify-center gap-4">
              <div className="h-[1px] w-12 bg-red-600" />
              <span className="text-red-600 font-black tracking-[0.5em] uppercase text-[10px]">Archive Protocol</span>
              <div className="h-[1px] w-12 bg-red-600" />
           </div>
           
           <MotionDiv style={{ y: yContent }}>
             <h2 className={`text-6xl md:text-[8vw] font-black uppercase tracking-tighter leading-[0.85] ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
               THE <span className="text-red-600 italic">GENESIS</span> <br/> OF FREEDOM
             </h2>
           </MotionDiv>
        </div>

        <MotionDiv style={{ y: yContent }} className="relative max-w-4xl mx-auto">
           {/* Decorative Quote Marks */}
           <div className="absolute -top-12 -left-12 text-6xl text-red-600/20 font-serif">"</div>
           
           <p className={`text-xl md:text-3xl font-light leading-relaxed italic ${theme === 'dark' ? 'text-neutral-300' : 'text-neutral-700'}`}>
             {storyText || "بدأت رحلتنا كحركة لأرشفة الجمال وسط الركام. انطلق براند 'بال ستايل 48' بهدف واحد: أن نحمل الثقافة الفلسطينية من زواريب القدس وأزقة غزة إلى أرقى عواصم الموضة العالمية."}
           </p>
           
           <div className="absolute -bottom-12 -right-12 text-6xl text-red-600/20 font-serif rotate-180">"</div>
        </MotionDiv>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-24 w-full">
           {[
             { icon: Globe, title: 'Cultural Export', desc: 'Bringing Gaza heritage to the world stage.' },
             { icon: Target, title: 'Identity Armor', desc: 'Fashion as a statement of existence.' },
             { icon: Zap, title: 'Strategic Style', desc: 'Modernizing the archive for the elite.' }
           ].map((item, i) => (
             <div key={i} className="space-y-4 group">
                <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto transition-all duration-500 group-hover:bg-red-600 group-hover:text-white ${
                   theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-black'
                }`}>
                   <item.icon size={28} />
                </div>
                <h4 className={`font-black uppercase tracking-widest text-sm ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{item.title}</h4>
                <p className="text-neutral-500 text-[10px] font-mono uppercase tracking-wider">{item.desc}</p>
             </div>
           ))}
        </div>

        <div className="pt-24">
           <Link to="/about" className="relative group inline-block">
              <span className={`absolute inset-0 border rounded-full transition-all duration-300 group-hover:scale-105 ${theme === 'dark' ? 'border-white/20' : 'border-black/20'}`}></span>
              <div className={`relative px-12 py-6 rounded-full flex items-center gap-6 transition-colors ${theme === 'dark' ? 'bg-white text-black hover:bg-red-600 hover:text-white' : 'bg-black text-white hover:bg-red-600'}`}>
                 <span className="text-[10px] font-black tracking-[0.4em] uppercase">Enter Full Manifesto</span>
                 <ChevronRight size={16} />
              </div>
           </Link>
        </div>
      </MotionDiv>

      {/* Background Kufiya Hint (Static) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
         <h1 className="text-[20vw] font-black uppercase tracking-tighter text-transparent" style={{ WebkitTextStroke: theme === 'dark' ? '2px white' : '2px black' }}>
            1948
         </h1>
      </div>
    </section>
  );
};
