
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Quote, Star, CheckCircle2, ShieldCheck, PackageCheck, ArrowLeft, ArrowRight, MapPin } from 'lucide-react';

const REVIEWS = [
  { 
     name: "James D.", 
     location: "New York, USA", 
     date: "2 days ago",
     text: "I collect luxury streetwear (Fear of God, Off-White), and honestly, the heavyweight cotton on this hoodie rivals them. It’s heavy (feels like 450gsm), structured, and feels like armor. Totally worth the wait.",
     product: "Gaza Squad Hoodie",
     verified: true,
     image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  },
  { 
     name: "Rania S.", 
     location: "Toronto, Canada", 
     date: "5 hours ago",
     text: "Was skeptical about ordering international shipping to Canada, but it arrived via DHL in just 4 days. The unboxing experience made me emotional. The packaging is a keepsake in itself.",
     product: "Jerusalem Map Hoodie",
     verified: true,
     image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  { 
     name: "Tariq A.", 
     location: "Manchester, UK", 
     date: "1 day ago",
     text: "The texture of the Kufiya print is incredible. It's not a cheap iron-on; it feels embedded in the fabric. I've washed it 5 times already and it still looks brand new. Quality is 10/10.",
     product: "Kufiya Tee",
     verified: true,
     image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  { 
     name: "Elena V.", 
     location: "Berlin, Germany", 
     date: "3 days ago",
     text: "Finally an oversized fit that sits right. The dropped shoulders are perfect. I've been stopped on the street 3 times asking where I got this. It’s subtle yet makes a huge statement.",
     product: "Spirit of Gaza Hoodie",
     verified: true,
     image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
  },
  { 
     name: "Fatima H.", 
     location: "Dearborn, MI", 
     date: "1 week ago",
     text: "Got the silver map necklace and the bracelet. The weight of the silver is substantial, doesn't feel cheap or hollow. It’s beautiful to wear our heritage so proudly.",
     product: "Silver Map Necklace",
     verified: true,
     image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop"
  },
  { 
     name: "Omar F.", 
     location: "Chicago, USA", 
     date: "2 weeks ago",
     text: "This brand is legit. Customer service answered my sizing question in minutes via WhatsApp. The Large fits exactly how they said. Proud to support this initiative.",
     product: "Freedom Flight Tee",
     verified: true,
     image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop"
  },
  { 
     name: "Aisha K.", 
     location: "Riyadh, KSA", 
     date: "4 days ago",
     text: "The fabric is very breathable but thick enough to feel expensive. Perfect for the weather here in the evenings. Delivery to Riyadh was super fast.",
     product: "Summer Archive Tee",
     verified: true,
     image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop"
  },
  { 
     name: "Carlos M.", 
     location: "Madrid, Spain", 
     date: "6 hours ago",
     text: "This is my third order. PalStyle is the only brand I'm buying this year. The message is powerful, but the quality is what keeps me coming back. Stay strong.",
     product: "Heritage Tracksuit",
     verified: true,
     image: "https://images.unsplash.com/photo-1521119989659-a83eee488058?q=80&w=200&auto=format&fit=crop"
  }
];

export const Testimonials: React.FC = () => {
  const { theme } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const MotionDiv = motion.div as any;

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className={`py-32 relative overflow-hidden ${theme === 'dark' ? 'bg-black' : 'bg-neutral-50'}`}>
       
       {/* Background Noise/Texture */}
       <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
       
       <div className="max-w-[1800px] mx-auto px-6 relative z-10">
          
          {/* Header Stats */}
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8 border-b border-neutral-800/20 pb-12">
             <div className="space-y-4">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red border border-brand-red/20 animate-pulse">
                      <Quote size={18} fill="currentColor" />
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-500">Global Consensus</span>
                </div>
                <h2 className={`text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                   Voice of the <span className="text-brand-red italic">Resistance</span>
                </h2>
                <p className="max-w-xl text-sm text-neutral-500 font-mono pt-4">
                   Real artifacts secured by real operatives worldwide. <br/>
                   We don't just sell clothes; we build armor for the movement.
                </p>
             </div>
             
             <div className="flex flex-col gap-6 text-right">
                <div className="flex gap-4 items-center justify-end">
                    <button 
                        onClick={() => scroll('left')}
                        className={`p-4 rounded-full border transition-all hover:scale-105 ${
                            theme === 'dark' ? 'border-white/10 hover:bg-white hover:text-black text-white' : 'border-black/10 hover:bg-black hover:text-white text-black'
                        }`}
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <button 
                        onClick={() => scroll('right')}
                        className={`p-4 rounded-full border transition-all hover:scale-105 ${
                            theme === 'dark' ? 'border-white/10 hover:bg-white hover:text-black text-white' : 'border-black/10 hover:bg-black hover:text-white text-black'
                        }`}
                    >
                        <ArrowRight size={20} />
                    </button>
                </div>
                
                <div className="flex items-center justify-end gap-6 text-[9px] font-bold uppercase tracking-widest text-neutral-500">
                   <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-green-500"/> Verified Quality</span>
                   <span className="flex items-center gap-2"><PackageCheck size={14} className="text-green-500"/> Insured Shipping</span>
                </div>
             </div>
          </div>

          {/* Carousel Container */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-12"
          >
             {REVIEWS.map((review, i) => (
                <MotionDiv 
                  key={i}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className={`min-w-[350px] md:min-w-[400px] snap-start p-8 rounded-[2rem] border relative group transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between h-[450px] ${
                     theme === 'dark' 
                     ? 'bg-[#080808] border-white/5 hover:border-white/20' 
                     : 'bg-white border-black/5 hover:border-black/20 shadow-xl'
                  }`}
                >
                   <div>
                     {/* User Profile */}
                     <div className="flex justify-between items-start mb-8">
                        <div className="flex items-center gap-4">
                           <div className="relative">
                               <img 
                                src={review.image} 
                                alt={review.name}
                                className="w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-brand-red transition-all"
                               />
                               {review.verified && (
                                   <div className="absolute -bottom-1 -right-1 bg-black rounded-full border border-white/10">
                                       <CheckCircle2 size={16} className="text-green-500 fill-black" />
                                   </div>
                               )}
                           </div>
                           <div>
                              <h4 className={`text-sm font-black uppercase tracking-wide flex items-center gap-1.5 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                                 {review.name}
                              </h4>
                              <p className="text-[9px] text-neutral-500 font-mono uppercase tracking-widest flex items-center gap-1">
                                  <MapPin size={10} /> {review.location}
                              </p>
                           </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <div className="flex text-brand-red mb-1">
                               {[1,2,3,4,5].map(s => <Star key={s} size={12} fill="currentColor" />)}
                            </div>
                            <span className="text-[8px] font-mono text-neutral-600">{review.date}</span>
                        </div>
                     </div>

                     {/* Body */}
                     <div className="relative">
                        <Quote size={32} className={`absolute -top-2 -left-2 opacity-10 ${theme === 'dark' ? 'text-white' : 'text-black'}`} />
                        <p className={`text-sm font-medium leading-relaxed mb-8 relative z-10 pl-2 ${theme === 'dark' ? 'text-neutral-300' : 'text-neutral-700'}`}>
                            "{review.text}"
                        </p>
                     </div>
                   </div>

                   {/* Footer */}
                   <div className={`pt-6 border-t mt-auto flex items-center gap-4 ${theme === 'dark' ? 'border-white/5' : 'border-black/5'}`}>
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
                         <PackageCheck size={20} className="opacity-50" />
                      </div>
                      <div>
                         <p className="text-[8px] text-neutral-500 uppercase tracking-widest mb-0.5">Secured Artifact</p>
                         <p className={`text-xs font-black uppercase ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{review.product}</p>
                      </div>
                   </div>
                </MotionDiv>
             ))}
             
             {/* Load More Card */}
             <div className={`min-w-[300px] snap-start rounded-[2rem] border-2 border-dashed flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-brand-red/5 transition-all group ${
                 theme === 'dark' ? 'border-neutral-800 hover:border-brand-red/50' : 'border-neutral-200 hover:border-brand-red/50'
             }`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors group-hover:bg-brand-red group-hover:text-white ${
                    theme === 'dark' ? 'bg-neutral-800 text-neutral-500' : 'bg-neutral-200 text-neutral-500'
                }`}>
                    <ArrowRight size={24} />
                </div>
                <span className="text-xs font-black uppercase tracking-widest opacity-50 group-hover:opacity-100 group-hover:text-brand-red transition-all">View All Archives</span>
             </div>
          </div>
       </div>
    </section>
  );
};
