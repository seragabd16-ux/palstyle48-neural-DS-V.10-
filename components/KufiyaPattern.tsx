
import React from 'react';
import { motion } from 'framer-motion';

export const KufiyaPattern: React.FC = () => {
  const MotionDiv = motion.div as any;
  return (
    <div className="w-full h-80 bg-black relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10 pointer-events-none" />

      {/* High-Definition Kufiya Embroidery Logic */}
      <MotionDiv 
        className="absolute inset-[-50%] w-[200%] h-[200%] opacity-10 text-neutral-800"
        animate={{ 
          rotate: [0, 1, 0, -1, 0],
          scale: [1, 1.02, 1]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="100%" height="100%" fill="none">
           <pattern id="hdKufiya" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <path d="M0 60 L60 0 L120 60 L60 120 Z" stroke="currentColor" strokeWidth="0.5" />
              <path d="M30 30 L90 90 M30 90 L90 30" stroke="currentColor" strokeWidth="0.25" opacity="0.5" />
              
              <circle cx="60" cy="60" r="2" fill="currentColor" opacity="0.8" />
              <path d="M50 50 Q60 40 70 50 Q60 60 50 50" fill="currentColor" opacity="0.3" />
              <path d="M50 70 Q60 80 70 70 Q60 60 50 70" fill="currentColor" opacity="0.3" />
              
              <rect x="59" y="0" width="2" height="120" fill="currentColor" opacity="0.1" />
              <rect x="0" y="59" width="120" height="2" fill="currentColor" opacity="0.1" />
           </pattern>
           <rect width="100%" height="100%" fill="url(#hdKufiya)" />
        </svg>
      </MotionDiv>

      {/* Subtle Glowing Accent (Red Pulse Restored) */}
      <MotionDiv 
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.08)_0%,transparent_70%)]"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-20" />
    </div>
  );
};
