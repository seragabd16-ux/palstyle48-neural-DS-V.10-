
import React from 'react';
import { motion } from 'framer-motion';

export const CinematicBackground: React.FC = () => {
  const MotionDiv = motion.div as any;
  
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0 bg-black">
      {/* 1. Deep Atmospheric Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-black to-black" />

      {/* 2. Optimized Spotlights (Reduced blur radius for performance) */}
      <MotionDiv 
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[10%] left-[20%] w-[60%] h-[60%] bg-neutral-900/40 blur-[80px] rounded-full mix-blend-screen will-change-transform"
      />

      {/* 3. Static Texture (Replaces dynamic noise for speed) */}
      <div className="absolute inset-0 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

      {/* 4. The Grid (Simplified Animation) */}
      <div className="absolute inset-0 perspective-1000 opacity-[0.03]">
        <div 
          className="w-full h-[200%] absolute -top-1/2 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:100px_100px]"
          style={{ transform: 'rotateX(60deg)' }}
        />
      </div>
    </div>
  );
};
