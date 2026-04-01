import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, ArrowRight, Shield, Globe, Lock, Key } from 'lucide-react';
import { useUser } from './services/UserContext';

interface AccessProps {
  onNavigate: (page: any) => void;
}

export const AccessPage: React.FC<AccessProps> = ({ onNavigate }) => {
  const [view, setView] = useState<'initial' | 'login'>('initial');
  const [accessType, setAccessType] = useState<'user' | 'admin'>('user');
  const [email, setEmail] = useState('');
  const { login } = useUser();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    if (accessType === 'admin') {
      onNavigate('atelier-control');
    } else {
      onNavigate('home');
    }
  };

  return (
    <div className="fixed inset-0 bg-brand-bg z-[100] flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.02),transparent_70%)]" />
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-brand-ink/[0.01] blur-3xl rounded-full" />
      </div>

      <AnimatePresence mode="wait">
        {view === 'initial' ? (
          <motion.div
            key="initial"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="max-w-5xl w-full px-6 md:px-10 py-12 md:py-0 grid lg:grid-cols-2 gap-10 md:gap-20 items-center overflow-y-auto max-h-full custom-scrollbar"
          >
            <div className="space-y-6 md:space-y-10 text-center lg:text-left">
              <div className="space-y-3 md:space-y-4">
                <span className="label-mono opacity-40 uppercase tracking-[0.4em] text-[9px] md:text-xs">Atelier Entry</span>
                <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-none uppercase">
                  Objects
                </h1>
              </div>
              <p className="text-brand-muted text-[10px] sm:text-xs md:text-sm leading-relaxed max-w-xs sm:max-w-sm font-medium mx-auto lg:mx-0">
                Identify your status to proceed. Access the private collection or enter the control archive for management.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 md:gap-8 pt-2 md:pt-6">
                <div className="flex items-center gap-2 sm:gap-3">
                  <Globe size={12} className="opacity-20" />
                  <span className="label-mono opacity-20 uppercase tracking-widest text-[7px] sm:text-[8px] md:text-[9px]">Global Archive</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <Lock size={12} className="opacity-20" />
                  <span className="label-mono opacity-20 uppercase tracking-widest text-[7px] sm:text-[8px] md:text-[9px]">Secure Protocol</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:gap-4 md:gap-6 pb-10 lg:pb-0">
              <button
                onClick={() => { setAccessType('user'); setView('login'); }}
                className="group p-5 sm:p-6 md:p-10 border border-brand-border hover:border-brand-ink bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-700 flex items-center justify-between text-left relative overflow-hidden"
              >
                <div className="space-y-1 sm:space-y-2 md:space-y-3 relative z-10">
                  <div className="flex items-center gap-3 md:gap-4">
                    <User size={14} className="text-brand-muted group-hover:text-brand-ink transition-colors sm:w-[16px] sm:h-[16px] md:w-[18px] md:h-[18px]" />
                    <span className="font-mono text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.3em] uppercase opacity-40 group-hover:opacity-100 transition-opacity">Client Portal</span>
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-tight">Client Access</h3>
                </div>
                <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-4 md:-translate-x-6 group-hover:translate-x-0 transition-all duration-700 relative z-10 sm:w-[20px] sm:h-[20px] md:w-[24px] md:h-[24px]" />
                <div className="absolute top-0 left-0 w-1 h-full bg-brand-ink scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-700" />
              </button>

              <button
                onClick={() => { setAccessType('admin'); setView('login'); }}
                className="group p-5 sm:p-6 md:p-10 border border-brand-border hover:border-brand-ink bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-700 flex items-center justify-between text-left relative overflow-hidden"
              >
                <div className="space-y-1 sm:space-y-2 md:space-y-3 relative z-10">
                  <div className="flex items-center gap-3 md:gap-4">
                    <Shield size={14} className="text-brand-muted group-hover:text-brand-ink transition-colors sm:w-[16px] sm:h-[16px] md:w-[18px] md:h-[18px]" />
                    <span className="font-mono text-[8px] sm:text-[9px] md:text-[10px] tracking-[0.3em] uppercase opacity-40 group-hover:opacity-100 transition-opacity">Control Archive</span>
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-tight">Management</h3>
                </div>
                <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-4 md:-translate-x-6 group-hover:translate-x-0 transition-all duration-700 relative z-10 sm:w-[20px] sm:h-[20px] md:w-[24px] md:h-[24px]" />
                <div className="absolute top-0 left-0 w-1 h-full bg-brand-ink scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-700" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="max-w-md w-full px-6 md:px-10 space-y-8 md:space-y-16"
          >
            <div className="text-center space-y-4 md:space-y-6">
              <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase">
                {accessType === 'user' ? 'Client Identification' : 'Archive Access'}
              </h2>
              <p className="text-brand-muted text-[9px] md:text-[10px] font-mono tracking-[0.4em] uppercase opacity-40">
                State Your Identity
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-8 md:space-y-10">
              <div className="space-y-2 md:space-y-3">
                <label className="label-mono opacity-40 uppercase tracking-widest text-[9px] md:text-xs">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="identity@atelier.com"
                  className="w-full bg-transparent border-b border-brand-border py-4 md:py-5 focus:border-brand-ink outline-none transition-all font-mono text-xs md:text-sm uppercase tracking-widest"
                />
              </div>
              <div className="space-y-2 md:space-y-3">
                <label className="label-mono opacity-40 uppercase tracking-widest text-[9px] md:text-xs">Access Key</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  className="w-full bg-transparent border-b border-brand-border py-4 md:py-5 focus:border-brand-ink outline-none transition-all font-mono text-xs md:text-sm tracking-widest"
                />
              </div>
              <button type="submit" className="btn-primary w-full py-5 md:py-6 text-xs md:text-sm flex items-center justify-center gap-4 group">
                <span>Proceed</span>
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </form>

            <div className="flex justify-center pt-8 md:pt-10 border-t border-brand-border">
              <button 
                onClick={() => setView('initial')} 
                className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] opacity-40 hover:opacity-100 transition-opacity"
              >
                Return
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-6 md:bottom-10 left-6 md:left-10 right-6 md:right-10 flex justify-between items-center pointer-events-none text-[8px] md:text-[9px]">
        <span className="label-mono opacity-20 uppercase tracking-[0.3em]">© 2026 Objects Atelier</span>
        <div className="hidden sm:flex gap-8">
          <span className="label-mono opacity-20 uppercase tracking-[0.3em]">Privacy</span>
          <span className="label-mono opacity-20 uppercase tracking-[0.3em]">Terms</span>
        </div>
      </div>
    </div>
  );
};
