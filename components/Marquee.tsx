
import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { useStore } from '../store/useStore';

interface MarqueeProps {
  text: string;
  direction?: 'left' | 'right';
  speed?: number;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({ text, direction = 'left', speed = 40, className = '' }) => {
  const { theme } = useStore();
  const MotionDiv = motion.div as any;

  return (
    <div className={`overflow-hidden flex whitespace-nowrap border-y py-6 relative z-10 ${
       theme === 'dark' ? 'bg-black border-white/5' : 'bg-[#F4F4F5] border-black/5'
    } ${className}`}>
      
      {/* Side Fade Gradients */}
      <div className={`absolute top-0 left-0 w-32 h-full z-10 bg-gradient-to-r ${theme === 'dark' ? 'from-black to-transparent' : 'from-[#F4F4F5] to-transparent'}`} />
      <div className={`absolute top-0 right-0 w-32 h-full z-10 bg-gradient-to-l ${theme === 'dark' ? 'from-black to-transparent' : 'from-[#F4F4F5] to-transparent'}`} />

      <MotionDiv
        className="flex gap-16 items-center"
        animate={{ x: direction === 'left' ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      >
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex items-center gap-16">
             <span 
                className={`text-5xl md:text-7xl font-black uppercase tracking-tighter transition-opacity duration-300 ${
                  theme === 'dark' ? 'text-white/20' : 'text-black/10'
                }`} 
                style={{ WebkitTextStroke: theme === 'dark' ? '1px rgba(255,255,255,0.1)' : '1px rgba(0,0,0,0.1)' }}
             >
               {text}
             </span>
             <Shield className={theme === 'dark' ? 'text-brand-red/20' : 'text-brand-red/40'} size={24} strokeWidth={2.5} />
          </div>
        ))}
      </MotionDiv>
    </div>
  );
};
