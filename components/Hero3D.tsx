
import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Target, ShieldCheck } from 'lucide-react';

interface Hero3DProps {
  image: string;
}

export const Hero3D: React.FC<Hero3DProps> = ({ image }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-12deg", "12deg"]);
  
  const glareX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXVal = e.clientX - rect.left;
    const mouseYVal = e.clientY - rect.top;
    const xPct = mouseXVal / width - 0.5;
    const yPct = mouseYVal / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionDiv = motion.div as any;

  return (
    <MotionDiv
      style={{ 
        rotateX, 
        rotateY, 
        transformStyle: "preserve-3d",
        perspective: 1500 
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-[340px] h-[480px] md:w-[480px] md:h-[640px] z-20 group"
    >
      {/* The Floating Glass Chassis */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/20 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.9)] overflow-hidden">
        
        {/* Dynamic Reflective Glare (IPhone Style) */}
        <MotionDiv 
          style={{ 
            left: glareX, 
            top: glareY,
            background: "radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 80%)"
          }}
          className="absolute w-[200%] h-[200%] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30"
        />

        <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/10 z-10 pointer-events-none" />
        
        <img 
           src={image} 
           alt="Hero Product" 
           className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
        />
        
        {/* HUD Overlay Elements */}
        <div style={{ transform: "translateZ(60px)" }} className="absolute top-10 left-10 z-20">
           <div className="flex items-center gap-3 mb-2">
              <ShieldCheck className="text-red-600" size={16} />
              <p className="text-[10px] text-white/50 tracking-[0.4em] uppercase font-bold">SECURE ARTIFACT</p>
           </div>
           <p className="text-4xl font-black text-white tracking-tighter uppercase italic leading-none">GAZA <br/> ARMOR</p>
        </div>

        <div style={{ transform: "translateZ(80px)" }} className="absolute bottom-10 right-10 z-20">
           <div className="glass-card px-6 py-3 rounded-2xl flex items-center gap-4 border-white/10">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[9px] font-black tracking-widest text-white uppercase">Ready for Dispatch</span>
           </div>
        </div>

        {/* Scan Lines across the glass */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,255,255,0.05)_50%,transparent_100%)] h-1/2 w-full animate-scan opacity-20 pointer-events-none z-40" />
      </div>

      {/* The Under-Glow Shadow */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[90%] h-20 bg-red-600/10 blur-3xl rounded-[100%] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
    </MotionDiv>
  );
};
