import React from 'react';
import { motion } from 'motion/react';
import { GlitchText } from './components/UI';
import { Cpu, Hammer, Layers, Shield, Zap } from 'lucide-react';

export const MethodPage = () => {
  return (
    <div className="min-h-screen bg-brand-bg relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 text-[30vw] font-black tracking-tighter rotate-12">METHOD</div>
      </div>

      <div className="container mx-auto px-6 py-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 sm:gap-8 mb-16 sm:mb-32">
            <h1 className="text-6xl sm:text-9xl font-black tracking-tighter leading-none">
              <GlitchText text="METHOD" />
            </h1>
            <div className="flex-1 h-[1px] bg-brand-border mb-4 hidden sm:block" />
            <span className="font-mono text-[10px] uppercase tracking-[0.5em] opacity-30 mb-4">SYSTEM_LOGS // V.01</span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
            <div className="space-y-16 lg:space-y-32">
              <section className="relative group">
                <div className="absolute -left-6 sm:-left-12 top-0 text-brand-muted font-mono text-xs opacity-20 group-hover:opacity-100 transition-opacity">01</div>
                <h2 className="text-3xl sm:text-4xl mb-8 sm:mb-12 font-black tracking-tighter uppercase flex items-center gap-4">
                  <Shield size={24} strokeWidth={1} /> REJECTION
                </h2>
                <p className="text-2xl sm:text-3xl leading-tight font-light italic text-brand-muted">
                  Rejection of noise. Rejection of visibility. We operate in the void. Artifacts without logos. Structure is the only identity.
                </p>
              </section>

              <section className="relative group">
                <div className="absolute -left-6 sm:-left-12 top-0 text-brand-muted font-mono text-xs opacity-20 group-hover:opacity-100 transition-opacity">02</div>
                <h2 className="text-3xl sm:text-4xl mb-8 sm:mb-12 font-black tracking-tighter uppercase flex items-center gap-4">
                  <Cpu size={24} strokeWidth={1} /> SYNTHESIS
                </h2>
                <p className="text-2xl sm:text-3xl leading-tight font-light italic text-brand-muted">
                  Biological form meets industrial precision. Materials for friction: polymers, alloys, technical membranes. A new equilibrium.
                </p>
              </section>

              <section className="relative group">
                <div className="absolute -left-6 sm:-left-12 top-0 text-brand-muted font-mono text-xs opacity-20 group-hover:opacity-100 transition-opacity">03</div>
                <h2 className="text-3xl sm:text-4xl mb-8 sm:mb-12 font-black tracking-tighter uppercase flex items-center gap-4">
                  <Layers size={24} strokeWidth={1} /> STRATA
                </h2>
                <p className="text-2xl sm:text-3xl leading-tight font-light italic text-brand-muted">
                  Understanding through refusal. Secret dialogue between artifact and user. OBJECTS are not products; they are extractions.
                </p>
              </section>
            </div>

            <div className="space-y-12">
              <div className="aspect-[4/5] overflow-hidden grayscale relative group">
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200&h=1600"
                  alt="Industrial Process"
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-bg/20 group-hover:bg-transparent transition-colors" />
                <div className="absolute bottom-8 left-8 font-mono text-[10px] tracking-[0.5em] opacity-30">ATELIER_LOG_01</div>
              </div>
              <div className="p-12 border border-brand-border bg-brand-accent/5">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.5em] text-brand-muted mb-8 flex items-center gap-4">
                  <Zap size={14} /> TECHNICAL_SPEC
                </h4>
                <p className="font-mono text-xs leading-relaxed opacity-60 uppercase tracking-wider">
                  All OBJECTS are forged in dark tanneries where tradition meets the void. Industrial rituals ensure the extraction of pure form.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
