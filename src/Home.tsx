import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from './constants';
import { ProductCard, GlitchText, SectionHeader, MarqueeBanner } from './components/UI';
import { Product } from './types';

export const HomePage = ({ onAddToCart, onNavigate }: { onAddToCart: (p: Product) => void, onNavigate: (page: any) => void }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <div className="w-full relative bg-brand-bg text-brand-ink">
      {/* Global Scanline Overlay */}
      <div className="scanline pointer-events-none fixed inset-0 z-[100]" />

      {/* Hero Section with Parallax */}
      <section ref={targetRef} className="relative h-[90vh] overflow-hidden flex items-center justify-center">
        <motion.div 
          style={{ scale }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1920&h=1080" 
            alt="Atelier Atmosphere" 
            className="w-full h-full object-cover grayscale brightness-[0.4] contrast-[1.2]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-bg/20 to-brand-bg" />
        </motion.div>

        <motion.div 
          style={{ opacity, y }}
          className="relative z-10 text-center px-6 pt-8"
        >
          <span className="font-mono text-[8px] uppercase tracking-[0.6em] opacity-40 mb-6 block">
            ESTABLISHED IN SILENCE
          </span>
          <div className="w-full max-w-2xl mx-auto mb-10">
            <MarqueeBanner />
          </div>
          <h1 className="text-[10vw] md:text-[8vw] lg:text-[6.5rem] font-black tracking-tighter leading-none mb-8">
            <GlitchText text="MATTER" />
          </h1>
          <div className="flex flex-col items-center gap-6">
            <p className="font-serif italic text-xl md:text-3xl opacity-90 max-w-xl mx-auto leading-tight">
              The physical manifestation of a core that values permanence.
            </p>
            <div className="w-[1px] h-24 bg-brand-ink/40 animate-pulse mt-6" />
          </div>
        </motion.div>
      </section>

      {/* Manifesto Section - Typography Heavy */}
      <section className="py-20 border-y border-brand-border relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
          <SectionHeader 
            number="01"
            title="THE MANIFESTO"
            subtitle="WE DO NOT CREATE. WE OBSERVE."
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-16">
            <div className="lg:col-span-8">
              <h2 className="text-4xl md:text-5xl lg:text-[5vw] xl:text-[4.5rem] font-black tracking-tighter mb-10 leading-[0.85] uppercase">
                THE OBJECT <br />
                EXISTS BEFORE <br />
                <span className="italic font-light text-brand-muted">THE HAND MOVES.</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4 text-lg text-brand-muted font-light leading-tight">
                  <p className="font-serif italic">
                    "Our role is merely to remove the noise that surrounds it."
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-widest opacity-60">
                    Series 01 // The Gesture
                  </p>
                </div>
                <div className="space-y-6 text-base text-brand-muted/60 font-mono uppercase tracking-widest leading-relaxed">
                  <p>
                    In a world of constant signaling, we choose the essential. Our objects are not meant to be seen, but to be felt.
                  </p>
                  <p>
                    Every line is a decision. Every shadow is a purpose. We operate at the intersection of manual heritage and modern necessity.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 space-y-16">
              <div className="aspect-[3/4] bg-brand-ink overflow-hidden border border-brand-border group">
                <img 
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800&h=1000" 
                  alt="Crafting Process" 
                  className="w-full h-full object-cover grayscale brightness-[0.8] group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="border-l border-brand-border pl-8 py-6 space-y-8">
                <div className="space-y-2">
                  <span className="font-mono text-[9px] uppercase tracking-widest opacity-60">Core Philosophy</span>
                  <p className="text-xl font-black tracking-tighter uppercase">Absolute Discretion</p>
                </div>
                <div className="space-y-2">
                  <span className="font-mono text-[9px] uppercase tracking-widest opacity-60">Methodology</span>
                  <p className="text-xl font-black tracking-tighter uppercase">Silent Utility</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-10">
            <SectionHeader 
              number="02"
              title="COLLECTION"
              subtitle="FORMS REVEALED IN THE SILENCE"
            />
            <button 
              onClick={() => onNavigate('catalog')}
              className="group flex items-center gap-4 py-3 px-8 border border-brand-ink/10 hover:border-brand-ink transition-all rounded-full"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.4em]">View Archive</span>
              <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
            {PRODUCTS.slice(0, 3).map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
                onClick={() => onNavigate({ name: 'product', id: product.id })} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Visual Stimulus / Large Lettering */}
      <section className="relative h-[90vh] flex items-center overflow-hidden border-y border-brand-border">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=1920&h=1080" 
            alt="Material Detail" 
            className="w-full h-full object-cover grayscale brightness-[0.3] contrast-[1.3]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-bg/40" />
        </div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="max-w-5xl">
            <h3 className="text-[12vw] md:text-[10vw] lg:text-[8rem] font-black tracking-tighter leading-[0.8] uppercase mb-12">
              THE CORE <br />
              IS NOT A <br />
              <span className="italic font-light text-brand-muted">LEGACY.</span>
            </h3>
            <div className="flex items-center gap-10">
              <div className="w-24 h-[1px] bg-brand-ink" />
              <p className="font-mono text-xs uppercase tracking-[0.5em] opacity-80">
                Tuning into the essential
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action - Typography Focused */}
      <section className="py-32 bg-brand-bg relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10 md:space-y-12"
          >
            <h2 className="text-5xl md:text-7xl lg:text-[10vw] xl:text-[9rem] font-black tracking-tighter uppercase leading-[0.8]">
              ENTER THE <br /> ATELIER.
            </h2>
            <div className="flex flex-col items-center gap-10">
              <p className="max-w-xl mx-auto font-mono text-[10px] uppercase tracking-widest opacity-60 leading-relaxed">
                Access the full collection of objects. No noise. No branding. Only the permanence of the gesture.
              </p>
              <button 
                onClick={() => onNavigate('catalog')}
                className="btn-primary px-10 md:px-20 py-5 md:py-6 text-base md:text-xl group relative overflow-hidden rounded-full"
              >
                <span className="relative z-10 group-hover:italic transition-all">ENTER COLLECTION</span>
                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </button>
            </div>
          </motion.div>
        </div>
        
        {/* Large Background Text */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.03] select-none">
          <div className="text-[25vw] font-black tracking-tighter leading-none whitespace-nowrap -mb-12">
            MATTER MATTER MATTER
          </div>
        </div>
      </section>
    </div>
  );
};

