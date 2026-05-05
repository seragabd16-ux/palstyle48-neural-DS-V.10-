
import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export const SpotlightCursor: React.FC = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Softer spring for a "floaty" light feel
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' || 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' ||
        target.closest('a') !== null ||
        target.closest('button') !== null
      );
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  const MotionDiv = motion.div as any;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block overflow-hidden">
      {/* Main Ambient Glow (The Flashlight) */}
      <MotionDiv
        className="absolute top-0 left-0 w-[800px] h-[800px] bg-white rounded-full opacity-[0.03] mix-blend-overlay blur-[100px]"
        style={{ 
          x: cursorXSpring, 
          y: cursorYSpring, 
          translateX: "-50%", 
          translateY: "-50%" 
        }}
      />

      {/* Focused Center Light */}
      <MotionDiv
        className="absolute top-0 left-0 w-24 h-24 bg-white rounded-full mix-blend-difference blur-[20px]"
        style={{ 
          x: cursorXSpring, 
          y: cursorYSpring, 
          translateX: "-50%", 
          translateY: "-50%",
          scale: isPointer ? 1.5 : 1,
          opacity: isPointer ? 0.3 : 0.1
        }}
      />
      
      {/* Tiny Precision Dot */}
      <MotionDiv 
         className="absolute top-0 left-0 w-1.5 h-1.5 bg-white rounded-full mix-blend-difference"
         style={{
            x: cursorXSpring, 
            y: cursorYSpring, 
            translateX: "-50%", 
            translateY: "-50%"
         }}
      />
    </div>
  );
};
