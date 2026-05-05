
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, Maximize2, Scan, Fingerprint } from 'lucide-react';

export const CinematicHero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 30, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]), springConfig);
  const textX = useSpring(useTransform(mouseX, [-0.5, 0.5], ["-50px", "50px"]), springConfig);
  const bgX = useSpring(useTransform(mouseX, [-0.5, 0.5], ["20px", "-20px"]), springConfig);
  const spotX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
  const spotY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);
  const spotlight = useMotionTemplate`radial-gradient(circle at ${spotX} ${spotY}, rgba(255, 255, 255, 0.15), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x / width - 0.5);
    mouseY.set(y / height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const MotionDiv = motion.div as any;
  const MotionH1 = motion.h1 as any;
  const MotionImg = motion.img as any;

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-screen w-full overflow-hidden bg-[#050505] flex items-center justify-center perspective-[2000px]"
    >
      <MotionDiv 
        style={{ x: bgX, scale: 1.1 }}
        className="absolute inset-0 z-0 opacity-40"
      >
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800/30 via-black to-black" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </MotionDiv>

      <MotionDiv 
        className="absolute inset-0 z-10 pointer-events-none mix-blend-overlay"
        style={{ background: spotlight }}
      />

      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none overflow-hidden">
         <MotionH1 
            style={{ x: textX }}
            className="text-[18vw] font-black text-neutral-900/80 leading-none tracking-tighter uppercase whitespace-nowrap select-none"
         >
            RESISTANCE
         </MotionH1>
      </div>

      <MotionDiv 
         style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
         className="relative z-30 w-full max-w-[500px] aspect-[4/5] flex items-center justify-center"
      >
         <MotionDiv 
            style={{ opacity: 0.6, scale: 0.8, rotateX: "60deg", y: 150 }}
            className="absolute bottom-[-10%] w-[80%] h-20 bg-black blur-3xl rounded-[100%]"
         />
         <MotionImg 
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            src="https://cdn.dsmcdn.com/ty1792/prod/QC_PREP/20251120/03/8d048687-8044-366c-8a80-31955b45c132/1_org_zoom.jpg"
            className="w-full h-full object-contain drop-shadow-2xl"
            alt="The Artifact"
         />
         <div style={{ transform: "translateZ(40px)" }} className="absolute top-[30%] left-[45%]">
            <div className="relative group cursor-pointer">
               <span className="absolute -inset-4 bg-red-600/20 rounded-full animate-ping" />
               <div className="w-3 h-3 bg-red-600 rounded-full border border-white shadow-[0_0_20px_red]" />
               <div className="absolute left-8 top-1/2 -translate-y-1/2 w-48 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                  <div className="bg-black/80 backdrop-blur-md border border-white/20 p-3 rounded-sm">
                     <p className="text-[10px] text-neutral-400 uppercase tracking-widest mb-1">Embroidery</p>
                     <p className="text-xs font-bold text-white">Tatreez Heritage Pattern</p>
                  </div>
                  <div className="h-[1px] w-8 bg-white/50 absolute top-1/2 right-full" />
               </div>
            </div>
         </div>
         <MotionDiv 
            style={{ transform: "translateZ(80px)" }}
            className="absolute -bottom-12 -right-12 bg-neutral-900/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl hidden md:block"
         >
            <div className="flex items-center gap-3 mb-2">
               <Scan className="text-white w-4 h-4 animate-spin-slow" />
               <span className="text-[10px] font-bold uppercase tracking-widest text-green-500">Scan Complete</span>
            </div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight">The Legacy <br/> Sweatshirt</h3>
            <p className="text-xs text-neutral-400 font-mono mt-2">100% Cotton // Gaza Made</p>
            <div className="mt-4 flex gap-2">
               <span className="text-xs font-bold text-white px-2 py-1 bg-white/10 rounded">S</span>
               <span className="text-xs font-bold text-white px-2 py-1 bg-white/10 rounded">M</span>
               <span className="text-xs font-bold text-black px-2 py-1 bg-white rounded">L</span>
               <span className="text-xs font-bold text-white px-2 py-1 bg-white/10 rounded">XL</span>
            </div>
         </MotionDiv>
      </MotionDiv>

      <div className="absolute top-0 left-0 w-full h-full z-40 pointer-events-none px-6 md:px-12 py-8 flex flex-col justify-between">
         <div className="flex justify-between items-start">
             <div className="flex flex-col gap-1">
                 <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest">Collection 2025</span>
                 <span className="text-xs font-bold text-white uppercase tracking-widest">Dark Luxury Series</span>
             </div>
             <div className="flex items-center gap-2 text-white/50">
                 <Fingerprint size={24} />
                 <span className="text-[10px] font-mono">ID: PLS-48-X</span>
             </div>
         </div>
         <div className="flex justify-between items-end">
             <div className="pointer-events-auto">
                 <Link to="/product/PLS-HOD-112" className="group relative overflow-hidden bg-white text-black px-8 py-4 font-black uppercase tracking-[0.2em] inline-flex items-center gap-3 hover:bg-red-600 hover:text-white transition-all duration-300">
                     <span className="relative z-10">Acquire Artifact</span>
                     <Maximize2 size={16} className="relative z-10" />
                 </Link>
             </div>
             <MotionDiv 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex flex-col items-center gap-2 opacity-50"
             >
                <span className="text-[9px] uppercase tracking-widest vertical-text">Scroll to Explore</span>
                <ArrowDown size={16} />
             </MotionDiv>
         </div>
      </div>
    </section>
  );
};