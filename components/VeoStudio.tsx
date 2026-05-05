
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Added missing Shield import from lucide-react
import { Upload, Film, Play, Loader, AlertTriangle, Key, ChevronRight, Zap, Download, Shield } from 'lucide-react';
import { generateTacticalVideo } from '../services/geminiService';

export const VeoStudio: React.FC = () => {
  const [file, setFile] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('9:16');
  const [statusMsg, setStatusMsg] = useState('');

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => setFile(event.target?.result as string);
    reader.readAsDataURL(file);
  };

  const startGeneration = async () => {
    if (!file) return;
    setError(null);
    setIsGenerating(true);
    setStatusMsg('Initializing Veo Neural Engine...');

    try {
      // Use type assertion on window to bypass global interface redeclaration issues
      const aistudio = (window as any).aistudio;
      const hasKey = await aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await aistudio.openSelectKey();
      }

      const base64 = file.split(',')[1];
      const result = await generateTacticalVideo("Kufiya heritage flow, cinematic cinematic motion", base64, aspectRatio);
      setVideoUrl(result);
    } catch (err: any) {
      if (err.message?.includes("Requested entity was not found")) {
        setError("Invalid API Key Project. Please select a Paid GCP project.");
        // Prompt user to select key again on entity not found error
        await (window as any).aistudio.openSelectKey();
      } else {
        setError("Neural Transmission Interrupted. Ensure your API Key has Veo access.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const loadingSteps = [
    "Analyzing Fabric Patterns...",
    "Simulating Resistance Physics...",
    "Rendering Culture in Motion...",
    "Archiving Movement... Finalizing.",
  ];

  React.useEffect(() => {
    if (isGenerating) {
      let i = 0;
      const interval = setInterval(() => {
        setStatusMsg(loadingSteps[i % loadingSteps.length]);
        i++;
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [isGenerating]);

  const MotionDiv = motion.div as any;

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <div className="bg-neutral-950/50 border border-white/5 rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-4">
             <Film className="text-red-600" size={24} />
             <span className="text-red-600 font-black tracking-[0.4em] uppercase text-[10px]">Neural Cinema // Veo 3.1</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-6">
            ANIMATE THE <span className="text-red-600 italic">CULTURE</span>
          </h2>
          <p className="text-neutral-500 text-sm md:text-lg leading-relaxed font-light">
            Upload a snapshot of your Kufiya or tactical gear. Our Veo engine will breathe 
            cinematic life into it, weaving history with liquid motion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Uploader / Preview */}
          <div className={`aspect-[9/16] bg-black border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center relative overflow-hidden transition-all duration-700 ${file ? 'border-red-600/30' : 'hover:border-white/20'}`}>
             {!file && !videoUrl && (
               <div className="text-center p-12 space-y-6">
                 <div className="w-20 h-20 bg-neutral-900 rounded-full flex items-center justify-center mx-auto border border-white/10 group-hover:border-red-600 transition-colors">
                    <Upload className="text-neutral-500" size={32} />
                 </div>
                 <p className="text-white font-black text-xs uppercase tracking-widest">Select Source Image</p>
                 <input type="file" onChange={handleUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
               </div>
             )}
             
             {file && !videoUrl && !isGenerating && (
                <div className="absolute inset-0">
                  <img src={file} className="w-full h-full object-cover grayscale opacity-50" />
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center space-y-6">
                    <button onClick={() => setFile(null)} className="text-[10px] text-neutral-500 uppercase tracking-widest hover:text-white underline">Change Source</button>
                    <div className="flex bg-neutral-900 p-1 rounded-full border border-white/10">
                      <button onClick={() => setAspectRatio('9:16')} className={`px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest ${aspectRatio === '9:16' ? 'bg-white text-black' : 'text-neutral-500'}`}>9:16 Portrait</button>
                      <button onClick={() => setAspectRatio('16:9')} className={`px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest ${aspectRatio === '16:9' ? 'bg-white text-black' : 'text-neutral-500'}`}>16:9 Cinema</button>
                    </div>
                    <button 
                      onClick={startGeneration}
                      className="w-full py-5 bg-red-600 text-white font-black uppercase tracking-[0.3em] rounded-2xl flex items-center justify-center gap-3 hover:bg-red-700 transition-all shadow-[0_0_30px_rgba(220,38,38,0.3)]"
                    >
                      <Play size={18} fill="currentColor" /> Initialize Motion
                    </button>
                  </div>
                </div>
             )}

             {isGenerating && (
               <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center p-12 text-center space-y-8">
                  <div className="relative">
                    <Loader className="animate-spin text-red-600" size={64} />
                    <MotionDiv 
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-red-600/20 blur-2xl rounded-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-white font-black text-sm uppercase tracking-[0.4em] animate-pulse">{statusMsg}</p>
                    <p className="text-[9px] text-neutral-600 font-mono">ESTIMATED TIME: 2-3 MINUTES</p>
                  </div>
               </div>
             )}

             {videoUrl && (
               <div className="absolute inset-0 bg-black">
                 <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
                 <div className="absolute top-6 right-6">
                   <button onClick={() => { setVideoUrl(null); setFile(null); }} className="p-3 bg-black/50 backdrop-blur-md rounded-full text-white border border-white/10 hover:bg-red-600 transition-all">
                     <Zap size={20} />
                   </button>
                 </div>
               </div>
             )}
          </div>

          {/* Guidelines / Info */}
          <div className="space-y-12 py-8">
             <div className="space-y-6">
                <h4 className="text-xs font-black text-neutral-500 uppercase tracking-widest flex items-center gap-3">
                   {/* Corrected Shield usage with proper import */}
                   <Shield className="text-red-600" size={16} /> Technical Protocol
                </h4>
                <div className="space-y-4">
                  <div className="p-6 bg-white/5 border border-white/5 rounded-2xl">
                    <div className="flex items-center gap-4 mb-2">
                       <Key className="text-white" size={16} />
                       <span className="text-[10px] font-black text-white uppercase tracking-widest">Paid API Key Required</span>
                    </div>
                    <p className="text-[10px] text-neutral-500 leading-relaxed font-mono uppercase tracking-wider">
                      This module requires a Paid Google Cloud API Key. Visit <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-red-600 underline">Billing Docs</a> to configure your project.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-4 bg-white/5 rounded-xl text-center">
                        <span className="block text-[8px] text-neutral-600 uppercase mb-1">Resolution</span>
                        <span className="text-white font-black">720p HD</span>
                     </div>
                     <div className="p-4 bg-white/5 rounded-xl text-center">
                        <span className="block text-[8px] text-neutral-600 uppercase mb-1">Duration</span>
                        <span className="text-white font-black">6s Archive</span>
                     </div>
                  </div>
                </div>
             </div>

             {error && (
               <MotionDiv initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="p-6 bg-red-950/20 border border-red-500/30 rounded-2xl flex gap-4">
                  <AlertTriangle className="text-red-500 shrink-0" size={20} />
                  <div>
                    <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-1">Protocol Failure</p>
                    <p className="text-[10px] text-red-400/80 font-mono uppercase leading-relaxed">{error}</p>
                    {/* Fixed global key selection button using cast */}
                    <button onClick={() => (window as any).aistudio.openSelectKey()} className="mt-4 text-[9px] font-black text-white bg-red-600 px-4 py-2 rounded-lg uppercase tracking-widest">Update API Key</button>
                  </div>
               </MotionDiv>
             )}

             <div className="pt-8 border-t border-white/5">
                <p className="text-xs text-neutral-400 leading-relaxed italic">
                  "ثقافتنا ليست ثابتة، إنها في حركة مستمرة، تنساب مثل الحرير والكرامة. 
                  استخدم تقنية Veo لتحويل صور الكوفية إلى مشاهد سينمائية تخلد الإرث."
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
