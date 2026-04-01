import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { Menu, X, ShoppingBag, Search, ChevronRight, ArrowRight, Instagram, Twitter, Globe, ArrowUpRight, Plus, Minus, Trash2, User as UserIcon, Lock, RefreshCw } from 'lucide-react';
import { Product, CartItem, DiscountCode } from '../types';
import { useUser } from '../services/UserContext';

export const MarqueeBanner = () => {
  const items = [
    "FREE WORLDWIDE SHIPPING ON ALL ORDERS //",
    "SEASONAL OFFERS: USE CODE VOID10 FOR 10% OFF //",
    "NEW COLLECTION: THE GESTURE SERIES NOW AVAILABLE //",
    "UPCOMING: THE OBSIDIAN DROP - SPRING 2026 //",
    "CORE ARCHIVE ACCESS NOW OPEN FOR MEMBERS //",
    "ESTABLISHED IN SILENCE // FORGED IN PERMANENCE //"
  ];

  return (
    <div className="marquee-container">
      <div className="marquee-content flex items-center">
        {/* Duplicate items for seamless loop */}
        {[...items, ...items].map((item, i) => (
          <span key={i} className="marquee-item whitespace-nowrap">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export const CustomCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 border border-brand-ink/30 rounded-full pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center"
      style={{
        translateX: cursorXSpring,
        translateY: cursorYSpring,
        left: -16,
        top: -16,
      }}
    >
      <div className="w-1 h-1 bg-brand-ink rounded-full" />
    </motion.div>
  );
};

export const GlitchText = ({ text }: { text: string }) => {
  return (
    <span className="relative inline-block group">
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -z-10 text-red-500 opacity-0 group-hover:opacity-70 group-hover:animate-glitch-1 translate-x-[2px]">
        {text}
      </span>
      <span className="absolute top-0 left-0 -z-10 text-blue-500 opacity-0 group-hover:opacity-70 group-hover:animate-glitch-2 -translate-x-[2px]">
        {text}
      </span>
    </span>
  );
};

export const Header = ({ cartCount, onNavigate, onOpenCart }: { cartCount: number, onNavigate: (page: any) => void, onOpenCart: () => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'cookies' | 'gdpr' | null>(null);
  const { user } = useUser();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (page: any) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${scrolled ? 'py-2 bg-brand-bg/90 backdrop-blur-2xl border-b border-brand-border' : 'py-3 md:py-6'}`}>
        <div className="container mx-auto px-4 md:px-6 max-w-7xl flex justify-between items-center">
          <div className="flex-1 flex items-center gap-3 md:gap-6">
            <button 
              onClick={() => onNavigate('access')}
              className="flex items-center gap-2 px-2.5 py-1 md:px-3 md:py-1.5 border border-brand-border hover:border-brand-ink transition-all rounded-full group bg-white/[0.02]"
            >
              <div className="w-1 h-1 rounded-full bg-brand-ink animate-pulse" />
              <span className="font-mono text-[8px] md:text-[10px] uppercase tracking-widest opacity-70 group-hover:opacity-100">Demo</span>
            </button>
            <button onClick={() => setIsMenuOpen(true)} className="flex items-center gap-2 md:gap-4 group">
              <div className="flex flex-col gap-1 md:gap-1.5">
                <div className="w-3.5 md:w-5 h-[1px] bg-brand-ink origin-left group-hover:scale-x-125 transition-transform duration-500" />
                <div className="w-2 md:w-3 h-[1px] bg-brand-ink origin-left group-hover:scale-x-150 transition-transform duration-500" />
              </div>
              <span className="nav-link opacity-100 font-mono text-[9px] md:text-[11px] uppercase tracking-widest">Menu</span>
            </button>
          </div>

          <button onClick={() => handleNav('home')} className="font-display text-xs md:text-lg tracking-[0.4em] uppercase font-black group shrink-0 pl-[0.4em]">
            <GlitchText text="OBJECTS" />
          </button>

          <div className="flex-1 flex items-center justify-end gap-2.5 md:gap-5">
            <button onClick={() => handleNav('profile')} className="relative group flex items-center gap-2">
              <span className="nav-link hidden lg:block font-mono text-[10px] uppercase tracking-widest">{user ? user.name : 'Account'}</span>
              <div className="relative p-1">
                <UserIcon size={14} className="md:w-4 md:h-4 group-hover:scale-110 transition-transform duration-500" />
                {user && (
                  <span className="absolute top-0 right-0 w-1 h-1 bg-brand-ink rounded-full" />
                )}
              </div>
            </button>

            <button onClick={onOpenCart} className="relative group flex items-center gap-2">
              <span className="nav-link hidden lg:block font-mono text-[10px] uppercase tracking-widest">Cart</span>
              <div className="relative p-1">
                <ShoppingBag size={14} className="md:w-4 md:h-4 group-hover:scale-110 transition-transform duration-500" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 md:w-3.5 md:h-3.5 bg-brand-ink text-brand-bg text-[6px] md:text-[7px] flex items-center justify-center rounded-full font-bold">
                    {cartCount}
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-brand-bg flex"
          >
            <div className="w-full md:w-1/2 h-full p-8 md:p-16 flex flex-col border-r border-brand-border relative z-10 overflow-y-auto custom-scrollbar">
              <div className="flex justify-between items-center shrink-0 mb-12">
                <span className="font-mono text-[10px] opacity-30 tracking-[0.5em]">OBJECTS // NAVIGATION</span>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:rotate-90 transition-transform duration-500">
                  <X size={24} />
                </button>
              </div>

              <nav className="flex flex-col gap-3 md:gap-4 lg:gap-6 py-6 md:py-10 flex-grow justify-center">
                {[
                  { name: 'Demo Entry', id: 'access' },
                  { name: 'Catalog', id: 'catalog' },
                  { name: 'Club', id: 'membership' },
                  { name: 'Atelier', id: 'home' },
                  { name: 'Method', id: 'method' },
                  { name: 'Profile', id: 'profile' },
                  ...(user?.isAdmin ? [{ name: 'Atelier Control', id: 'atelier-control' }] : [])
                ].map((item) => (
                  <button
                    key={item.name}
                    onClick={() => handleNav(item.id)}
                    className={`font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl uppercase tracking-tighter hover:italic transition-all group flex items-center gap-6 text-left w-fit ${item.id === 'access' ? 'text-brand-ink/40 hover:text-brand-ink' : ''}`}
                  >
                    {item.id === 'access' && <div className="w-2 h-2 rounded-full bg-brand-ink animate-pulse hidden md:block" />}
                    <GlitchText text={item.name} />
                    <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-8 group-hover:translate-x-0 transition-all duration-500 hidden md:block" size={24} />
                  </button>
                ))}
              </nav>

              <div className="mt-auto pt-12 border-t border-brand-border/10 shrink-0">
                <div className="flex flex-wrap gap-8 font-mono text-[9px] opacity-30 uppercase tracking-widest">
                  <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
                  <a href="#" className="hover:opacity-100 transition-opacity">Twitter</a>
                  <a href="#" className="hover:opacity-100 transition-opacity">Journal</a>
                </div>
              </div>
            </div>
            <div className="hidden md:block w-1/2 h-full relative overflow-hidden">
              <motion.img
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.15 }}
                src="https://picsum.photos/seed/menu-premium/1200/1600"
                alt="Atelier"
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/50 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="font-display text-[12vw] opacity-5 font-black tracking-tighter rotate-90 whitespace-nowrap uppercase select-none">Craftsmanship</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {legalType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-bg/95 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <div className="max-w-2xl w-full glass-panel p-12 relative overflow-y-auto max-h-[80vh] custom-scrollbar">
              <button onClick={() => setLegalType(null)} className="absolute top-8 right-8 p-2 hover:rotate-90 transition-transform duration-500">
                <X size={24} />
              </button>
              
              <div className="space-y-8">
                <h2 className="text-4xl font-black tracking-tighter uppercase italic font-serif">
                  {legalType === 'privacy' && 'Privacy Policy'}
                  {legalType === 'cookies' && 'Cookie Policy'}
                  {legalType === 'gdpr' && 'GDPR Compliance'}
                </h2>
                
                <div className="font-serif text-lg italic leading-relaxed opacity-60 space-y-6">
                  {legalType === 'privacy' && (
                    <>
                      <p>"Your data is a reflection of your identity. We treat it with the same absolute discretion as our objects."</p>
                      <p>We collect minimal information necessary for the fulfillment of your requests. We never share your data with third parties for marketing purposes.</p>
                    </>
                  )}
                  {legalType === 'cookies' && (
                    <>
                      <p>"Digital traces are used only to refine the interface and ensure the permanence of your session."</p>
                      <p>We use essential cookies for cart functionality and session management. Analytical cookies are used anonymously to improve our atelier's digital presence.</p>
                    </>
                  )}
                  {legalType === 'gdpr' && (
                    <>
                      <p>"Compliance is not a choice, but a standard of respect for the individual."</p>
                      <p>You have the right to access, rectify, or erase your personal data at any time. Contact our support for any data-related inquiries.</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export const CartDrawer = ({ isOpen, onClose, cart, onUpdateQuantity, onRemove, onClearCart }: { 
  isOpen: boolean, 
  onClose: () => void, 
  cart: CartItem[], 
  onUpdateQuantity: (id: string, delta: number) => void,
  onRemove: (id: string) => void,
  onClearCart: () => void
}) => {
  const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const { addOrder, user, discountCodes } = useUser();
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<DiscountCode | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [step, setStep] = useState<'cart' | 'payment' | 'success'>('cart');

  const discountedTotal = appliedDiscount 
    ? total * (1 - appliedDiscount.percentage / 100) 
    : total;

  const handleApplyDiscount = () => {
    const code = discountCodes.find(d => d.code === discountCode && d.isActive);
    if (code) {
      setAppliedDiscount(code);
      setDiscountCode('');
    } else {
      alert('Invalid or inactive code.');
    }
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    addOrder(cart, discountedTotal);
    onClearCart();
    setIsCheckingOut(false);
    setStep('success');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-full max-w-md h-full bg-brand-bg border-l border-brand-border z-[101] flex flex-col shadow-2xl"
          >
            <div className="p-6 md:p-8 border-b border-brand-border flex justify-between items-center bg-brand-bg/50 backdrop-blur-md sticky top-0 z-10">
              <h2 className="font-display text-xl md:text-2xl font-black tracking-tighter uppercase">
                {step === 'cart' && 'Your Bag'}
                {step === 'payment' && 'Secure Checkout'}
                {step === 'success' && 'Acquisition Complete'}
              </h2>
              <button onClick={onClose} className="p-2 hover:rotate-90 transition-transform duration-500">
                <X size={20} className="md:w-6 md:h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
              <AnimatePresence mode="wait">
                {step === 'cart' && (
                  <motion.div 
                    key="cart"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6 md:space-y-8"
                  >
                    {cart.length === 0 ? (
                      <div className="h-full py-20 flex flex-col items-center justify-center text-center space-y-6">
                        <ShoppingBag size={40} className="opacity-10 md:w-12 md:h-12" />
                        <p className="font-mono text-[9px] md:text-xs uppercase tracking-widest opacity-40">Your bag is empty</p>
                        <button onClick={onClose} className="btn-outline text-[9px] md:text-[10px]">Start Shopping</button>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-6 md:space-y-8">
                          {cart.map((item) => (
                            <div key={item.product.id} className="flex gap-4 md:gap-6 group">
                              <div className="w-20 md:w-24 aspect-[3/4] bg-brand-accent overflow-hidden border border-brand-border shrink-0">
                                <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                              <div className="flex-1 flex flex-col justify-between py-0.5">
                                <div>
                                  <div className="flex justify-between items-start mb-0.5">
                                    <h3 className="font-display text-xs md:text-sm font-bold uppercase tracking-tight">{item.product.name}</h3>
                                    <button onClick={() => onRemove(item.product.id)} className="opacity-40 md:opacity-0 md:group-hover:opacity-40 hover:!opacity-100 transition-opacity p-1">
                                      <Trash2 size={12} className="md:w-3.5 md:h-3.5" />
                                    </button>
                                  </div>
                                  <p className="font-mono text-[8px] md:text-[9px] text-brand-muted uppercase tracking-widest">{item.product.category}</p>
                                </div>
                                <div className="flex justify-between items-end">
                                  <div className="flex items-center border border-brand-border">
                                    <button onClick={() => onUpdateQuantity(item.product.id, -1)} className="p-1 md:p-1.5 hover:bg-white/5 transition-colors"><Minus size={10} className="md:w-3 md:h-3" /></button>
                                    <span className="w-6 md:w-8 text-center font-mono text-[9px] md:text-[10px]">{item.quantity}</span>
                                    <button onClick={() => onUpdateQuantity(item.product.id, 1)} className="p-1 md:p-1.5 hover:bg-white/5 transition-colors"><Plus size={10} className="md:w-3 md:h-3" /></button>
                                  </div>
                                  <span className="font-display text-xs md:text-sm">€{item.product.price * item.quantity}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-8 border-t border-brand-border space-y-4">
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              placeholder="DISCOUNT CODE" 
                              value={discountCode}
                              onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                              className="flex-1 bg-transparent border border-brand-border p-3 font-mono text-[10px] tracking-widest focus:border-brand-ink outline-none transition-colors"
                            />
                            <button onClick={handleApplyDiscount} className="px-6 border border-brand-border font-mono text-[10px] tracking-widest hover:bg-brand-ink hover:text-brand-bg transition-all">
                              Apply
                            </button>
                          </div>
                          {appliedDiscount && (
                            <div className="flex justify-between items-center text-[10px] font-mono text-green-500">
                              <span>CODE APPLIED: {appliedDiscount.code}</span>
                              <span>-{appliedDiscount.percentage}%</span>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {step === 'payment' && (
                  <motion.div 
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="p-6 border border-brand-border bg-white/[0.02] space-y-6">
                      <div className="space-y-2">
                        <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">Card Information</label>
                        <div className="p-4 border border-brand-border bg-brand-bg flex items-center gap-4">
                          <div className="w-8 h-5 bg-brand-muted/20 rounded" />
                          <input type="text" placeholder="4242 4242 4242 4242" className="bg-transparent outline-none font-mono text-sm w-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">Expiry</label>
                          <input type="text" placeholder="MM / YY" className="w-full bg-transparent border border-brand-border p-4 font-mono text-sm" />
                        </div>
                        <div className="space-y-2">
                          <label className="font-mono text-[9px] uppercase tracking-widest opacity-40">CVC</label>
                          <input type="text" placeholder="•••" className="w-full bg-transparent border border-brand-border p-4 font-mono text-sm" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="accent-brand-ink" id="save-card" />
                        <label htmlFor="save-card" className="font-mono text-[9px] uppercase tracking-widest opacity-60">Save for future acquisitions</label>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 'success' && (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-20 text-center space-y-8"
                  >
                    <div className="w-20 h-20 border border-brand-ink rounded-full mx-auto flex items-center justify-center">
                      <motion.div 
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        className="text-brand-ink"
                      >
                        <ArrowRight size={32} />
                      </motion.div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black tracking-tighter uppercase">Acquisition Confirmed</h3>
                      <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">Your object is being prepared for dispatch.</p>
                    </div>
                    <button onClick={onClose} className="btn-primary w-full py-5 text-[10px] tracking-widest">Return to Atelier</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {step !== 'success' && cart.length > 0 && (
              <div className="p-8 border-t border-brand-border space-y-6 bg-brand-bg">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-mono opacity-40 uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span>€{total.toLocaleString()}</span>
                  </div>
                  {appliedDiscount && (
                    <div className="flex justify-between text-[10px] font-mono text-green-500 uppercase tracking-widest">
                      <span>Discount ({appliedDiscount.code})</span>
                      <span>-€{(total - discountedTotal).toLocaleString()}</span>
                    </div>
                  )}
                  {user && (
                    <div className="flex justify-between text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                      <span>Privilege Points</span>
                      <span>+{Math.floor(discountedTotal * 0.1)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-2xl font-black tracking-tighter pt-4 border-t border-brand-border">
                    <span>Total</span>
                    <span>€{discountedTotal.toLocaleString()}</span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <button 
                    onClick={() => setStep('payment')}
                    className="btn-primary w-full py-5 text-[10px] tracking-widest flex justify-between items-center group"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                ) : (
                  <button 
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    className="btn-primary w-full py-5 text-[10px] tracking-widest flex justify-center items-center gap-4"
                  >
                    {isCheckingOut ? (
                      <RefreshCw size={16} className="animate-spin" />
                    ) : (
                      <>
                        <span>Authorize Payment</span>
                        <Lock size={14} />
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export const SectionHeader = ({ title, subtitle, number }: { title: string, subtitle?: string, number?: string }) => (
  <div className="mb-8 md:mb-12 relative">
    {number && (
      <span className="absolute -top-4 md:-top-8 left-0 font-display text-4xl md:text-6xl font-black opacity-[0.04] select-none pointer-events-none">
        {number}
      </span>
    )}
    <div className="relative z-10">
      <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl xl:text-[5rem] font-black tracking-tighter uppercase leading-[0.9] md:leading-[0.8] mb-3 md:mb-4">
        {title}
      </h2>
      {subtitle && (
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-6 md:w-8 h-[1px] bg-brand-ink/40" />
          <p className="font-serif italic text-sm md:text-base text-brand-muted lowercase opacity-80">
            {subtitle}
          </p>
        </div>
      )}
    </div>
  </div>
);

export const Footer = () => (
  <footer className="bg-brand-bg border-t border-brand-border py-16 md:py-32 relative overflow-hidden">
    <div className="container mx-auto px-4 md:px-6 max-w-7xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 lg:gap-24 mb-20 md:mb-32">
        <div className="lg:col-span-2 space-y-8 md:space-y-12">
          <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-[0.85] md:leading-[0.8]">
            THE ATELIER <br />
            IS ALWAYS <br />
            <span className="italic font-light text-brand-muted">OPEN.</span>
          </h3>
          <p className="font-serif italic text-lg md:text-xl opacity-60 max-w-md leading-relaxed">
            "We do not send newsletters. We send invitations to observe the evolution of matter."
          </p>
          <form className="flex gap-4 max-w-md group relative">
            <input
              type="email"
              placeholder="JOIN THE ATELIER"
              className="flex-1 bg-transparent border-b border-brand-border py-2 focus:outline-none focus:border-brand-ink transition-all font-mono text-[9px] tracking-[0.3em] uppercase"
            />
            <button className="uppercase text-[9px] tracking-widest hover:italic group-hover:translate-x-2 transition-transform duration-500">Submit</button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:contents">
          <div>
            <h4 className="font-mono text-[9px] uppercase tracking-[0.4em] text-brand-muted mb-6 md:mb-8">Navigation</h4>
            <ul className="flex flex-col gap-3 md:gap-4">
              {['Catalog', 'Collections', 'Atelier', 'Method'].map(item => (
                <li key={item}><a href="#" className="nav-link text-[10px] md:text-xs">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[9px] uppercase tracking-[0.4em] text-brand-muted mb-6 md:mb-8">Information</h4>
            <ul className="flex flex-col gap-3 md:gap-4">
              {['Shipping', 'Returns', 'Privacy', 'Terms'].map(item => (
                <li key={item}><a href="#" className="nav-link text-[10px] md:text-xs">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col md:flex-row justify-between items-center md:items-end gap-10 border-t border-brand-border pt-12 overflow-hidden">
        <div className="font-display text-[20vw] md:text-[10rem] leading-none tracking-tighter opacity-[0.05] select-none font-black pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-4 md:static md:translate-x-0">
          OBJECTS
        </div>
        <div className="flex flex-col items-center md:items-end gap-5 w-full md:w-auto relative z-10">
          <div className="flex gap-6">
            <Instagram size={18} className="opacity-40 hover:opacity-100 cursor-pointer transition-all duration-500 hover:scale-110" />
            <Twitter size={18} className="opacity-40 hover:opacity-100 cursor-pointer transition-all duration-500 hover:scale-110" />
          </div>
          <p className="font-mono text-[9px] opacity-40 tracking-[0.3em] uppercase text-center md:text-right">© 2026 OBJECTS. FORGED IN SILENCE.</p>
        </div>
      </div>
    </div>
  </footer>
);

export const ProductCard: React.FC<{ product: Product, onAddToCart: (p: Product) => void, onClick?: () => void }> = ({ product, onAddToCart, onClick }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group"
    onClick={onClick}
  >
    <div className="relative aspect-[3/4] overflow-hidden bg-brand-accent mb-6 md:mb-8 border border-brand-border/50">
      <motion.img
        src={product.images[0]}
        alt={product.name}
        className="w-full h-full object-cover brightness-[0.9] contrast-[1.1] group-hover:scale-110 transition-all duration-[1.5s] ease-out"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-brand-bg/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <div className="absolute top-4 md:top-6 left-4 md:left-6 flex flex-col gap-2">
        <span className="font-mono text-[7px] md:text-[8px] uppercase tracking-[0.3em] bg-brand-bg/80 backdrop-blur-md px-2 md:px-3 py-1 md:py-1.5 border border-white/5 self-start">
          {product.category}
        </span>
        {product.availability === 'Limited' && (
          <span className="font-mono text-[7px] md:text-[8px] uppercase tracking-[0.3em] bg-red-500/10 text-red-400 backdrop-blur-md px-2 md:px-3 py-1 md:py-1.5 border border-red-500/20 self-start">
            Limited
          </span>
        )}
      </div>

      {/* Mobile-friendly Add to Bag */}
      <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 md:translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out">
        <button
          onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
          className="w-full py-4 md:py-5 bg-brand-ink text-brand-bg font-display text-[9px] md:text-[10px] uppercase tracking-[0.3em] hover:italic transition-all duration-500 shadow-2xl"
        >
          Add to Bag
        </button>
      </div>
    </div>
    
    <div className="space-y-1 md:space-y-2">
      <div className="flex justify-between items-baseline gap-2">
        <h3 className="text-lg md:text-xl font-display font-black tracking-tighter uppercase group-hover:italic transition-all duration-500 truncate">{product.name}</h3>
        <span className="font-serif italic text-base md:text-lg opacity-60 shrink-0">€{product.price}</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-[1px] w-4 md:w-6 bg-brand-border group-hover:w-10 transition-all duration-500" />
        <p className="font-mono text-[6px] md:text-[7px] text-brand-muted uppercase tracking-[0.2em]">{product.collection}</p>
      </div>
    </div>
  </motion.div>
);

export const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setIsVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-brand-bg/95 backdrop-blur-2xl flex items-center justify-center p-6"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-xl w-full glass-panel p-12 md:p-16 shadow-2xl space-y-12 text-center"
          >
            <div className="space-y-8">
              <h4 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter italic font-serif">Atelier Entry</h4>
              <p className="font-serif text-xl italic leading-relaxed opacity-60">
                "To enter the atelier, one must acknowledge the digital traces left behind. We value your presence as much as your privacy."
              </p>
              <p className="font-mono text-[10px] opacity-40 uppercase tracking-[0.3em]">
                By entering, you agree to our Privacy Policy and GDPR standards.
              </p>
            </div>
            
            <div className="flex flex-col gap-8">
              <button 
                onClick={accept}
                className="w-full btn-primary py-6 text-xs uppercase tracking-widest font-black"
              >
                ENTER ATELIER
              </button>
              
              <div className="flex justify-center gap-8 font-mono text-[9px] opacity-30 uppercase tracking-widest">
                <a href="#" className="hover:opacity-100 transition-opacity">Privacy</a>
                <a href="#" className="hover:opacity-100 transition-opacity">Cookies</a>
                <a href="#" className="hover:opacity-100 transition-opacity">GDPR</a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

