import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from './types';
import { ArrowLeft, Plus, Minus, Shield, Box, Zap, ChevronRight, Info } from 'lucide-react';
import { GlitchText, ProductCard, SectionHeader } from './components/UI';
import { PRODUCTS } from './constants';

export const ProductDetailPage = ({ product, onAddToCart, onBack }: { product: Product, onAddToCart: (p: Product) => void, onBack: () => void }) => {
  const [selectedVariant, setSelectedVariant] = React.useState(product.variants[0]);
  const [activeTab, setActiveTab] = React.useState<'matter' | 'specs' | 'dispatch'>('matter');

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="container mx-auto px-6 py-12 max-w-7xl">
        <button onClick={onBack} className="flex items-center gap-4 mb-12 group">
          <div className="w-8 h-[1px] bg-brand-ink group-hover:w-12 transition-all" />
          <span className="font-mono text-[10px] tracking-widest uppercase">BACK TO COLLECTION</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 lg:gap-24">
          {/* Image Gallery */}
          <div className="lg:col-span-7 space-y-6 md:space-y-12">
            {product.images.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="aspect-[4/5] overflow-hidden bg-brand-ink group relative border border-brand-border/30"
              >
                <img 
                  src={img} 
                  alt={`${product.name} ${idx}`} 
                  className="w-full h-full object-cover brightness-[0.85] group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000 ease-out" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-brand-ink/5 group-hover:bg-transparent transition-colors" />
                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 font-mono text-[7px] md:text-[9px] tracking-[0.6em] opacity-0 group-hover:opacity-40 transition-opacity uppercase">
                  REFERENCE_0{idx + 1} // {product.id}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32 space-y-12 md:space-y-20 mt-12 lg:mt-0">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-6 leading-[0.8] uppercase">
                  <GlitchText text={product.name} />
                </h1>
                <p className="font-mono text-[8px] md:text-[10px] text-brand-muted uppercase tracking-[0.5em] mb-12 flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-brand-border" />
                  {product.category} // {product.collection} // {product.sku}
                </p>
                <p className="text-2xl md:text-3xl lg:text-4xl font-serif italic leading-tight text-brand-muted mb-12 max-w-lg">
                  {product.description}
                </p>
                <div className="text-5xl md:text-6xl font-black tracking-tighter">€{product.price}</div>
              </motion.div>

              <div className="space-y-12">
                {/* Variant Selection */}
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand-muted mb-6 flex items-center gap-2">
                    <div className="w-2 h-2 bg-brand-ink rounded-full animate-pulse" />
                    VARIANT
                  </h4>
                  <div className="flex flex-wrap gap-4">
                    {product.variants.map(v => (
                      <button
                        key={v}
                        onClick={() => setSelectedVariant(v)}
                        className={`px-8 py-3 rounded-full border ${selectedVariant === v ? 'bg-brand-ink text-brand-bg border-brand-ink' : 'border-brand-border hover:border-brand-ink'} font-mono text-[10px] tracking-widest transition-all duration-300`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => onAddToCart(product)}
                  className="w-full btn-primary py-8 text-xl font-black tracking-tighter group overflow-hidden relative rounded-full"
                >
                  <span className="relative z-10 group-hover:italic transition-all">ACQUIRE</span>
                  <motion.div 
                    className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
                  />
                </button>

                {/* Tabs / Details */}
                <div className="pt-12 border-t border-brand-border">
                  <div className="flex gap-8 mb-8">
                    {['matter', 'specs', 'dispatch'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={`font-mono text-[10px] uppercase tracking-widest transition-all ${activeTab === tab ? 'opacity-100 border-b border-brand-ink' : 'opacity-30 hover:opacity-60'}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="min-h-[150px]"
                    >
                      {activeTab === 'matter' && (
                        <div className="space-y-4">
                          <p className="text-sm text-brand-muted leading-relaxed uppercase tracking-wide">
                            Every OBJECT is a synthesis of industrial methodology and artisanal heritage. Crafted in dark ateliers where tradition meets the essence of form.
                          </p>
                          <ul className="space-y-2">
                            {product.materials.map(m => (
                              <li key={m} className="font-mono text-[10px] opacity-60 flex items-center gap-3">
                                <ChevronRight size={10} /> {m}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {activeTab === 'specs' && (
                        <div className="grid grid-cols-2 gap-8">
                          <div>
                            <span className="block font-mono text-[8px] text-brand-muted mb-2 uppercase">Weight</span>
                            <span className="text-sm font-bold">1.2 KG</span>
                          </div>
                          <div>
                            <span className="block font-mono text-[8px] text-brand-muted mb-2 uppercase">Quality</span>
                            <span className="text-sm font-bold">HANDCRAFTED</span>
                          </div>
                          <div>
                            <span className="block font-mono text-[8px] text-brand-muted mb-2 uppercase">Origin</span>
                            <span className="text-sm font-bold">ATELIER_01</span>
                          </div>
                          <div>
                            <span className="block font-mono text-[8px] text-brand-muted mb-2 uppercase">Hardware</span>
                            <span className="text-sm font-bold">STAINLESS STEEL</span>
                          </div>
                        </div>
                      )}
                      {activeTab === 'dispatch' && (
                        <p className="text-sm text-brand-muted leading-relaxed uppercase tracking-wide">
                          Tracked worldwide shipping. Dispatched from the atelier within 48 hours. Secure packaging included.
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-8 pt-12">
                  {[
                    { icon: Shield, label: 'PROTECTED' },
                    { icon: Box, label: 'MONITORED' },
                    { icon: Zap, label: 'FORGED' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center gap-4 group">
                      <item.icon size={20} strokeWidth={1} className="group-hover:scale-110 transition-transform" />
                      <span className="font-mono text-[8px] uppercase tracking-[0.3em] opacity-30">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-48">
            <SectionHeader 
              number="03"
              title="RELATED OBJECTS"
              subtitle="COMPLEMENTARY FORMS"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
              {relatedProducts.map(p => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  onAddToCart={onAddToCart}
                  onClick={() => {
                    window.scrollTo(0, 0);
                    // This will be handled by App.tsx state update if we pass a navigate function
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
