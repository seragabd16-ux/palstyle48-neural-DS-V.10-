import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, Shield, Globe, Users } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [1, 1, 0, 0]);

  return (
    <div className="bg-brand-dark text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y: y1, opacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1618002182384-a83a8bd57fbe?q=80&w=2000" 
            alt="Heritage" 
            className="w-full h-full object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/0 via-brand-dark/50 to-brand-dark" />
        </motion.div>

        <div className="relative z-10 text-center px-4">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block text-brand-red font-mono tracking-[0.3em] uppercase mb-6"
          >
            Our Heritage
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter"
          >
            PALSTYLE<span className="text-brand-red">48</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl mx-auto text-xl text-white/60 leading-relaxed font-light"
          >
            More than a brand. A movement of resilience, identity, and modern heritage. 
            Crafted for those who carry their roots wherever they go.
          </motion.p>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20"
        >
          <div className="w-px h-20 bg-gradient-to-b from-brand-red to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* The Vision */}
      <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Bridging the Gap Between <span className="text-brand-red">Tradition</span> & <span className="italic">Streetwear</span>
            </h2>
            <div className="space-y-6 text-white/60 text-lg leading-relaxed">
              <p>
                Founded in 2024, Palstyle48 was born from a simple yet powerful vision: 
                to take the timeless patterns of our heritage and weave them into the 
                fabric of modern urban life.
              </p>
              <p>
                Every stitch tells a story of survival. Every pattern is a map of a 
                homeland that lives within us. We don't just make clothes; we create 
                armor for the modern identity.
              </p>
            </div>
          </motion.div>

          <motion.div 
            style={{ y: y2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://cdn.shopify.com/s/files/1/0744/9110/1383/files/76.png?v=1767779800" 
                alt="Craftsmanship" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-red/20 blur-[100px] rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-32 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-white/40">The pillars that define every piece we create.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Authenticity', desc: 'Real patterns, real stories, real heritage.' },
              { icon: Heart, title: 'Resilience', desc: 'Built to last, designed to empower.' },
              { icon: Globe, title: 'Global Identity', desc: 'For the diaspora and the allies worldwide.' },
              { icon: Users, title: 'Community', desc: 'A portion of every sale supports local artisans.' }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-brand-dark border border-white/10 hover:border-brand-red/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-red/10 flex items-center justify-center mb-6 group-hover:bg-brand-red transition-colors">
                  <value.icon className="w-6 h-6 text-brand-red group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-32 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative p-12 md:p-24 rounded-[4rem] overflow-hidden bg-brand-red"
        >
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Join the Movement</h2>
            <p className="text-white/80 text-xl max-w-2xl mx-auto mb-12">
              Be part of a community that celebrates identity through style. 
              Sign up for early access to our limited drops.
            </p>
            <button className="px-12 py-5 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform">
              Explore Collection
            </button>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
        </motion.div>
      </section>
    </div>
  );
};
