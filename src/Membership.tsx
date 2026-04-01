import React from 'react';
import { motion } from 'motion/react';
import { SectionHeader } from './components/UI';
import { Award, Shield, Zap, Globe, ArrowRight } from 'lucide-react';

const TIERS = [
  {
    id: 'NEBULA',
    points: '0 - 1000',
    description: 'The initial state of matter. A silent observer within the digital atelier.',
    benefits: ['Standard Access', 'Digital Archive', 'Community Ledger'],
    color: 'bg-brand-ink/5'
  },
  {
    id: 'OBSIDIAN',
    points: '1000 - 2500',
    description: 'Forged in pressure. A structural presence with refined access.',
    benefits: ['Priority Allocation', 'Exclusive Drops', '10% Matter Synthesis'],
    color: 'bg-brand-ink/10'
  },
  {
    id: 'CHROME',
    points: '2500 - 5000',
    description: 'Reflective and resilient. A high-frequency participant in the evolution.',
    benefits: ['Atelier Access', 'Personal Concierge', '15% Matter Synthesis', 'Global Shipping'],
    color: 'bg-brand-ink/20'
  },
  {
    id: 'MATTER',
    points: '5000+',
    description: 'The absolute state. A synthesis of form and existence.',
    benefits: ['Bespoke Forging', 'Private Archive', '20% Matter Synthesis', 'Physical Atelier Access'],
    color: 'bg-brand-ink/30'
  }
];

export const MembershipPage = () => {
  return (
    <div className="pt-24 sm:pt-32 pb-24 sm:pb-48 container mx-auto px-4 md:px-6 max-w-7xl">
      <SectionHeader 
        title="Club" 
        subtitle="The hierarchy of matter. Evolve through participation." 
        number="05" 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8 mb-24 sm:mb-64">
        {TIERS.map((tier, index) => (
          <motion.div
            key={tier.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`glass-panel p-8 md:p-10 flex flex-col group relative overflow-hidden min-h-[500px] sm:min-h-[550px] md:min-h-[600px] border-brand-border/20 hover:border-brand-ink/60 transition-all duration-700 hover:shadow-[0_0_50px_rgba(0,0,0,0.05)]`}
          >
            <div className={`absolute inset-0 ${tier.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
            
            <div className="relative z-10 space-y-6 md:space-y-8">
              <div className="space-y-2 md:space-y-3">
                <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.4em] opacity-40">{tier.points} Points</span>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter uppercase italic font-serif leading-none">{tier.id}</h3>
              </div>
              <p className="font-serif italic text-sm md:text-base opacity-60 leading-relaxed min-h-[3em]">{tier.description}</p>
            </div>

            <div className="relative z-10 space-y-8 md:space-y-10 mt-auto pt-12">
              <ul className="space-y-4 md:space-y-5">
                {tier.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3 md:gap-4">
                    <div className="w-1.5 h-[1px] bg-brand-ink/40" />
                    <span className="font-mono text-[8px] md:text-[9px] uppercase tracking-widest opacity-50 group-hover:opacity-100 transition-opacity">{benefit}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full btn-outline py-4 md:py-5 text-[8px] md:text-[9px] tracking-[0.4em] group-hover:bg-brand-ink group-hover:text-brand-bg transition-all duration-700 uppercase">
                Evolve
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-32 items-center">
        <div className="space-y-12 md:space-y-24 order-2 lg:order-1 text-center lg:text-left">
          <div className="space-y-4 md:space-y-8">
            <span className="label-mono opacity-40 uppercase tracking-[0.5em] text-[9px] md:text-xs">The Philosophy</span>
            <h2 className="text-4xl sm:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.9] md:leading-[0.85]">The Synthesis <br className="hidden sm:block"/>of Value</h2>
          </div>
          <div className="space-y-10 md:space-y-16">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-5 md:gap-10 group">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full border border-brand-border flex items-center justify-center shrink-0 group-hover:bg-brand-ink group-hover:text-brand-bg transition-all duration-700 shadow-xl">
                <Shield size={24} className="md:w-8 md:h-8" />
              </div>
              <div className="space-y-2 md:space-y-4">
                <h4 className="text-xl md:text-3xl font-black tracking-tighter uppercase">Absolute Discretion</h4>
                <p className="font-serif italic text-sm md:text-lg opacity-60 leading-relaxed max-w-md mx-auto lg:mx-0">Your participation is encrypted. Your identity is a secret within the atelier. We prioritize the sanctity of the individual.</p>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-5 md:gap-10 group">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full border border-brand-border flex items-center justify-center shrink-0 group-hover:bg-brand-ink group-hover:text-brand-bg transition-all duration-700 shadow-xl">
                <Zap size={24} className="md:w-8 md:h-8" />
              </div>
              <div className="space-y-2 md:space-y-4">
                <h4 className="text-xl md:text-3xl font-black tracking-tighter uppercase">Matter Accumulation</h4>
                <p className="font-serif italic text-sm md:text-lg opacity-60 leading-relaxed max-w-md mx-auto lg:mx-0">Every acquisition generates matter. Matter leads to evolution and refined access. Your growth is measured in value.</p>
              </div>
            </div>
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-5 md:gap-10 group">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full border border-brand-border flex items-center justify-center shrink-0 group-hover:bg-brand-ink group-hover:text-brand-bg transition-all duration-700 shadow-xl">
                <Globe size={24} className="md:w-8 md:h-8" />
              </div>
              <div className="space-y-2 md:space-y-4">
                <h4 className="text-xl md:text-3xl font-black tracking-tighter uppercase">Global Presence</h4>
                <p className="font-serif italic text-sm md:text-lg opacity-60 leading-relaxed max-w-md mx-auto lg:mx-0">Access the atelier from any point in the digital or physical world. A borderless experience for the modern collector.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[3/4] overflow-hidden border border-brand-border group order-1 lg:order-2 shadow-2xl">
          <motion.img 
            initial={{ scale: 1.3 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 3, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200&h=1600"
            alt="Atelier"
            className="w-full h-full object-cover grayscale brightness-50 group-hover:brightness-75 transition-all duration-[3s]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all duration-1000">
            <div className="text-center space-y-6 md:space-y-12 px-6 md:px-8">
              <div className="space-y-3 md:space-y-4">
                <span className="font-mono text-[9px] md:text-xs uppercase tracking-[0.6em] opacity-80 text-white">Join the Evolution</span>
                <h3 className="text-4xl sm:text-7xl lg:text-8xl font-black tracking-tighter uppercase italic font-serif text-white leading-none">Objects <br/>Club</h3>
              </div>
              <button className="btn-primary py-5 md:py-8 px-8 md:px-16 text-[9px] md:text-xs group bg-white text-black border-white hover:bg-transparent hover:text-white transition-all duration-700">
                <span className="flex items-center gap-4 md:gap-8">
                  Apply for Membership <ArrowRight size={18} className="group-hover:translate-x-4 transition-transform" />
                </span>
              </button>
            </div>
          </div>
          <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 font-mono text-[8px] md:text-[9px] text-white/40 tracking-[0.5em] uppercase">
            Atelier Control / Registry
          </div>
        </div>
      </div>
    </div>
  );
};

