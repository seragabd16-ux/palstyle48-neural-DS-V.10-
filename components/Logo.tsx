
import React from 'react';
import { motion } from 'framer-motion';

export const Logo: React.FC<{ className?: string; animated?: boolean }> = ({ className = "h-8", animated = false }) => {
  const MotionDiv = motion.div as any;

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* THE SYMBOL (Diamond/Node Structure) */}
      <MotionDiv 
        className="relative w-10 h-10 flex items-center justify-center text-core-text"
        initial={animated ? { rotate: 0 } : {}}
        animate={animated ? { rotate: [0, 5, 0] } : {}}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
          {/* Main Diagonal Structure */}
          <path d="M50 10 L85 50 L50 90 L15 50 Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Nodes (Circles) */}
          <circle cx="15" cy="50" r="10" />
          <circle cx="85" cy="50" r="10" />
          
          {/* Connecting Line */}
          <line x1="15" y1="50" x2="85" y2="50" stroke="currentColor" strokeWidth="4" />
        </svg>
      </MotionDiv>
      
      {/* THE TYPOGRAPHY */}
      <div className="flex items-center tracking-[-0.05em]">
         <span className="text-2xl md:text-3xl font-black uppercase text-core-text">
            PALSTYL
         </span>
         
         {/* The Stylized 'E' / Flag Element */}
         <div className="flex flex-col h-6 w-5 ml-1 justify-between">
            <div className="h-[6px] w-full bg-core-text rounded-sm"></div>
            <div className="h-[6px] w-full bg-brand-red rounded-sm"></div>
            <div className="h-[6px] w-full bg-green-600 rounded-sm"></div>
         </div>
      </div>
    </div>
  );
};
