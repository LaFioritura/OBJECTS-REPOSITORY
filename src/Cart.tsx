import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem } from './types';
import { Trash2, ArrowRight, ShoppingBag, ArrowLeft, ShieldCheck, Activity, Terminal } from 'lucide-react';
import { GlitchText } from './components/UI';

export const CartPage = ({ cart, onRemoveFromCart, onClearCart, onBack }: { cart: CartItem[], onRemoveFromCart: (idx: number) => void, onClearCart: () => void, onBack: () => void }) => {
  const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-bg pt-16 pb-16 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none border-l border-brand-border">
        <div className="p-12 font-mono text-[8px] uppercase tracking-widest space-y-4">
          <p className="flex items-center gap-2"><Activity size={10} /> ATELIER_ACTIVE</p>
          <p className="flex items-center gap-2"><ShieldCheck size={10} /> HANDCRAFTED QUALITY</p>
          <div className="pt-8 space-y-1">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="h-[1px] bg-brand-ink/20" style={{ width: `${Math.random() * 100}%` }} />
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-24 gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter mb-4 uppercase">
              <GlitchText text="ORDER" />
            </h1>
            <p className="font-mono text-[10px] text-brand-muted uppercase tracking-[0.5em] flex items-center gap-4">
              <span className="w-8 h-[1px] bg-brand-border" />
              SELECTION // {cart.reduce((sum, item) => sum + item.quantity, 0)} ITEMS
            </p>
          </motion.div>
          <button onClick={onBack} className="flex items-center gap-6 group py-4">
            <div className="w-12 h-[1px] bg-brand-ink group-hover:w-24 transition-all" />
            <span className="font-mono text-[10px] tracking-[0.4em] uppercase opacity-60 group-hover:opacity-100 transition-opacity">BACK TO CATALOG</span>
          </button>
        </div>

        {cart.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-24 md:py-48 text-center border-y border-brand-border"
          >
            <ShoppingBag size={60} md:size={80} strokeWidth={0.5} className="mx-auto mb-8 md:mb-12 opacity-10 animate-pulse" />
            <p className="text-2xl md:text-4xl font-light italic text-brand-muted mb-12 md:mb-16 tracking-tight px-4">The cart is empty. No objects selected.</p>
            <button onClick={onBack} className="btn-primary px-10 md:px-16 py-4 md:py-6 text-base md:text-lg group relative overflow-hidden rounded-full">
              <span className="relative z-10 group-hover:italic transition-all">BROWSE COLLECTION</span>
              <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-24">
            <div className="lg:col-span-8 space-y-8 md:space-y-12">
              <AnimatePresence mode="popLayout">
                {cart.map((item, idx) => (
                  <motion.div
                    key={`${item.product.id}-${idx}`}
                    layout
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    className="flex flex-col sm:flex-row gap-6 md:gap-12 p-6 md:p-12 border border-brand-border hover:border-brand-ink transition-all duration-500 group relative bg-brand-accent/5"
                  >
                    <div className="w-full sm:w-40 md:w-48 aspect-[3/4] bg-brand-ink overflow-hidden flex-shrink-0 relative">
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 ease-out" 
                        referrerPolicy="no-referrer" 
                      />
                      <div className="absolute inset-0 bg-brand-bg/20 group-hover:bg-transparent transition-colors" />
                    </div>
                    <div className="flex-grow flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start mb-4 md:mb-6 gap-4">
                          <h3 className="text-2xl md:text-5xl font-black tracking-tighter group-hover:italic transition-all uppercase">{item.product.name}</h3>
                          <span className="text-xl md:text-3xl font-bold tracking-tighter">€{item.product.price * item.quantity}</span>
                        </div>
                        <p className="font-mono text-[8px] md:text-[9px] text-brand-muted uppercase tracking-[0.4em] mb-6 md:mb-8 flex flex-wrap items-center gap-3 md:gap-4">
                          {item.product.category} <span className="w-3 md:w-4 h-[1px] bg-brand-border" /> {item.product.collection} <span className="w-3 md:w-4 h-[1px] bg-brand-border" /> QTY: {item.quantity}
                        </p>
                        <p className="text-sm md:text-lg text-brand-muted font-light leading-relaxed max-w-xl italic opacity-80 line-clamp-3 md:line-clamp-none">{item.product.description}</p>
                      </div>
                      <div className="flex justify-between items-center mt-8 md:mt-12">
                        <span className="font-mono text-[7px] md:text-[8px] opacity-20 uppercase tracking-[0.5em]">REF_{item.product.sku}</span>
                        <button 
                          onClick={() => onRemoveFromCart(idx)}
                          className="flex items-center gap-3 text-red-500/40 hover:text-red-500 transition-all group/btn"
                        >
                          <Trash2 size={14} md:size={16} strokeWidth={1} />
                          <span className="font-mono text-[9px] md:text-[10px] tracking-[0.3em] uppercase opacity-0 group-hover/btn:opacity-100 transition-all -translate-x-4 group-hover/btn:translate-x-0">REMOVE</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              <div className="pt-12 flex justify-between items-center border-t border-brand-border">
                <p className="font-mono text-[10px] opacity-20 uppercase tracking-widest">END_OF_LIST</p>
                <button onClick={onClearCart} className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-30 hover:opacity-100 hover:text-red-500 transition-all py-4 px-8 border border-transparent hover:border-red-500/20">CLEAR CART</button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-32 p-6 md:p-12 border border-brand-ink bg-brand-ink text-brand-bg">
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-12 md:mb-16 uppercase">Summary</h2>
                <div className="space-y-8 mb-16">
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.4em] opacity-60">
                    <span>SUBTOTAL</span>
                    <span>€{total}</span>
                  </div>
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.4em] opacity-60">
                    <span>SHIPPING</span>
                    <span>€0.00</span>
                  </div>
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.4em] opacity-60">
                    <span>VAT INCLUDED</span>
                    <span>€{(total * 0.22).toFixed(0)}</span>
                  </div>
                  <div className="pt-8 border-t border-brand-bg/20 flex justify-between items-end">
                    <span className="font-mono text-xs uppercase tracking-[0.5em] font-bold">TOTAL</span>
                    <span className="text-4xl md:text-6xl font-black tracking-tighter">€{total}</span>
                  </div>
                </div>

                <button className="w-full bg-brand-bg text-brand-ink py-8 text-xl font-black tracking-tighter group flex items-center justify-center gap-6 overflow-hidden relative">
                  <span className="relative z-10 group-hover:italic transition-all">CHECKOUT</span>
                  <div className="absolute inset-0 bg-white/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                  <ArrowRight size={24} className="relative z-10 group-hover:translate-x-2 transition-transform" />
                </button>

                <div className="mt-16 space-y-6 opacity-40">
                  <div className="flex items-center gap-4">
                    <ShieldCheck size={16} />
                    <p className="font-mono text-[8px] uppercase tracking-widest">SECURE PAYMENT</p>
                  </div>
                  <p className="font-mono text-[8px] uppercase tracking-widest leading-relaxed">
                    All transactions are protected by industry-standard security measures.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

