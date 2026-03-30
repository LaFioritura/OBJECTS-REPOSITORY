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
    <div className="pt-12 pb-12 container mx-auto px-6">
      <SectionHeader 
        title="Club" 
        subtitle="The hierarchy of matter. Evolve through participation." 
        number="05" 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        {TIERS.map((tier, index) => (
          <motion.div
            key={tier.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`glass-panel p-10 flex flex-col justify-between group relative overflow-hidden min-h-[400px] md:h-[450px] border-brand-border/20 hover:border-brand-ink/30 transition-all duration-700`}
          >
            <div className={`absolute inset-0 ${tier.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
            
            <div className="relative z-10 space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-40">{tier.points} Points</span>
                <h3 className="text-4xl font-black tracking-tighter uppercase italic font-serif">{tier.id}</h3>
              </div>
              <p className="font-serif italic text-base opacity-60 leading-relaxed">{tier.description}</p>
            </div>

            <div className="relative z-10 space-y-8">
              <ul className="space-y-4">
                {tier.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-1 h-[1px] bg-brand-ink/30" />
                    <span className="font-mono text-[9px] uppercase tracking-widest opacity-40">{benefit}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full btn-outline py-4 text-[9px] tracking-[0.3em] group-hover:bg-brand-ink group-hover:text-brand-bg transition-all duration-500">
                Evolve
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-10">
          <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">The Synthesis <br/>of Value</h2>
          <div className="space-y-6">
            <div className="flex gap-6 group">
              <div className="w-14 h-14 rounded-full border border-brand-border flex items-center justify-center shrink-0 group-hover:bg-brand-ink group-hover:text-brand-bg transition-all duration-500">
                <Shield size={20} />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-black tracking-tighter uppercase">Absolute Discretion</h4>
                <p className="font-serif italic text-base opacity-60">Your participation is encrypted. Your identity is a secret within the atelier.</p>
              </div>
            </div>
            <div className="flex gap-6 group">
              <div className="w-14 h-14 rounded-full border border-brand-border flex items-center justify-center shrink-0 group-hover:bg-brand-ink group-hover:text-brand-bg transition-all duration-500">
                <Zap size={20} />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-black tracking-tighter uppercase">Matter Accumulation</h4>
                <p className="font-serif italic text-base opacity-60">Every acquisition generates matter. Matter leads to evolution and refined access.</p>
              </div>
            </div>
            <div className="flex gap-6 group">
              <div className="w-14 h-14 rounded-full border border-brand-border flex items-center justify-center shrink-0 group-hover:bg-brand-ink group-hover:text-brand-bg transition-all duration-500">
                <Globe size={20} />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-black tracking-tighter uppercase">Global Presence</h4>
                <p className="font-serif italic text-base opacity-60">Access the atelier from any point in the digital or physical world.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative aspect-square overflow-hidden border border-brand-border group">
          <motion.img 
            initial={{ scale: 1.2 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 2 }}
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200&h=1200"
            alt="Atelier"
            className="w-full h-full object-cover grayscale brightness-50 group-hover:brightness-75 transition-all duration-[2s]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4 px-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.5em] opacity-60">Join the Evolution</span>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic font-serif">Objects Club</h3>
              <button className="btn-primary py-5 px-8 md:px-10 text-[9px] group">
                <span className="flex items-center gap-4">
                  Apply for Membership <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
