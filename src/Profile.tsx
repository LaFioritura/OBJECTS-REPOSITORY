import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Award, 
  Settings, 
  ChevronRight, 
  LogOut,
  ArrowUpRight,
  Clock,
  Package,
  CreditCard,
  User,
  History,
  Shield,
  Globe
} from 'lucide-react';
import { useUser } from './services/UserContext';

interface ProfileProps {
  onNavigate?: (page: any) => void;
}

export const ProfilePage: React.FC<ProfileProps> = ({ onNavigate }) => {
  const { user, logout } = useUser();
  const [activeTab, setActiveTab] = useState<'overview' | 'acquisitions' | 'privileges'>('overview');

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg">
      <p className="font-mono text-[10px] uppercase tracking-[0.4em] opacity-40">Access Denied. Please authenticate.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-bg pt-16 pb-16">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Profile Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12 border-b border-brand-border pb-12">
          <div className="space-y-6 w-full md:w-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-brand-ink text-brand-bg flex items-center justify-center rounded-full shadow-2xl">
                <User size={40} />
              </div>
              <div className="space-y-2">
                <span className="label-mono opacity-40 uppercase tracking-[0.3em] text-[10px] sm:text-xs">Client Status</span>
                <h1 className="text-4xl sm:text-6xl font-black tracking-tighter uppercase leading-none">{user.name}</h1>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <div className="flex items-center gap-2 px-3 py-1 border border-brand-ink/20 rounded-full">
                    <Shield size={12} className="text-brand-ink" />
                    <span className="label-mono font-bold uppercase text-[10px] tracking-widest">{user.tier} MEMBER</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 border border-brand-border rounded-full">
                    <Globe size={12} className="text-brand-muted" />
                    <span className="label-mono opacity-60 uppercase text-[10px] tracking-widest">SINCE {user.joinedDate}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-stretch sm:items-center">
            {onNavigate && (
              <button 
                onClick={() => onNavigate('access')}
                className="flex items-center justify-center gap-3 px-6 py-3 border border-brand-border hover:border-brand-ink transition-all rounded-full group bg-white/[0.02] sm:mr-4"
              >
                <div className="w-2 h-2 rounded-full bg-brand-ink animate-pulse" />
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-70 group-hover:opacity-100">Demo Entry</span>
              </button>
            )}
            <div className="flex gap-4 w-full sm:w-auto">
              <div className="p-5 sm:p-6 border border-brand-border bg-white/[0.02] text-right flex-1 md:min-w-[160px]">
                <span className="label-mono block mb-2 opacity-40 uppercase tracking-widest text-[9px]">Acquisitions</span>
                <span className="text-3xl font-black tracking-tighter">{user.purchaseHistory.length}</span>
              </div>
              <div className="p-5 sm:p-6 border border-brand-border bg-white/[0.02] text-right flex-1 md:min-w-[160px]">
                <span className="label-mono block mb-2 opacity-40 uppercase tracking-widest text-[9px]">Privileges</span>
                <span className="text-3xl font-black tracking-tighter">{user.points}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="flex gap-8 mb-12 border-b border-brand-border overflow-x-auto scrollbar-hide -mx-6 px-6 sm:mx-0 sm:px-0">
          <div className="flex gap-8 min-w-max">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'acquisitions', label: 'Acquisitions' },
              { id: 'privileges', label: 'Privileges' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 font-mono text-[11px] uppercase tracking-[0.3em] transition-all relative ${
                  activeTab === tab.id ? 'text-brand-ink font-bold' : 'text-brand-muted opacity-60 hover:opacity-100'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="profileTab" className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-ink" />
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              <div className="lg:col-span-2 space-y-6">
                {/* Membership Progress */}
                <div className="p-8 sm:p-12 border border-brand-border bg-white/[0.02] space-y-8 sm:space-y-12">
                  <div className="flex justify-between items-end">
                    <div className="space-y-2">
                      <span className="label-mono opacity-40 uppercase tracking-widest text-[10px]">Tier Progress</span>
                      <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">Next Level: MATTER</h3>
                    </div>
                    <span className="font-mono text-[11px] opacity-60">750 / 1000 PTS</span>
                  </div>
                  <div className="h-1.5 bg-brand-border relative overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '75%' }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="absolute top-0 left-0 h-full bg-brand-ink"
                    />
                  </div>
                  <p className="text-[11px] opacity-40 uppercase tracking-widest leading-relaxed max-w-md">
                    Acquire 250 more points to unlock the Matter tier and gain access to the private archive.
                  </p>
                </div>

                <div className="p-8 border border-brand-border bg-white/[0.02] space-y-8">
                  <div className="flex justify-between items-center">
                    <h3 className="label-mono uppercase tracking-widest opacity-40 text-[9px]">Recent Acquisitions</h3>
                    <History size={14} className="opacity-40" />
                  </div>
                  <div className="space-y-4">
                    {user.purchaseHistory.slice(0, 3).map((purchase) => (
                      <div key={purchase.id} className="flex justify-between items-center group cursor-pointer p-3 border border-transparent hover:border-brand-border hover:bg-white/[0.01] transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white/5 border border-brand-border flex items-center justify-center">
                            <Package size={16} className="opacity-40" />
                          </div>
                          <div>
                            <p className="text-[11px] font-black uppercase tracking-tight">Object {purchase.id}</p>
                            <p className="label-mono opacity-40 text-[8px]">{purchase.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[11px] font-bold">€{purchase.total.toLocaleString()}</p>
                          <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                        </div>
                      </div>
                    ))}
                    {user.purchaseHistory.length === 0 && (
                      <p className="font-mono text-[9px] uppercase tracking-widest opacity-40 italic py-6 text-center">No acquisitions recorded.</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Digital Identity */}
                <div className="p-8 border border-brand-border bg-brand-ink text-brand-bg space-y-6">
                  <div className="flex justify-between items-start">
                    <span className="label-mono opacity-40 uppercase tracking-widest text-[8px]">Digital Identity</span>
                    <Shield size={14} className="opacity-40" />
                  </div>
                  <div className="aspect-square bg-white p-4 flex items-center justify-center">
                    {/* Simulated QR Code */}
                    <div className="w-full h-full border-4 border-black grid grid-cols-4 grid-rows-4 gap-1 p-1">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <div key={i} className={`bg-black ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'}`} />
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest">{user.name.toUpperCase()}</p>
                    <p className="font-mono text-[8px] opacity-40 uppercase tracking-tighter">ID: {user.id.slice(0, 12)}...</p>
                  </div>
                </div>

                <div className="p-8 border border-brand-border bg-white/[0.02] space-y-6">
                  <h3 className="label-mono uppercase tracking-widest opacity-40 text-[9px]">Settings</h3>
                  <div className="space-y-2">
                    <button className="w-full flex justify-between items-center p-3 hover:bg-white/5 transition-colors group">
                      <span className="font-mono text-[9px] uppercase tracking-widest">Private Info</span>
                      <ChevronRight size={12} className="opacity-40 group-hover:opacity-100" />
                    </button>
                    <button className="w-full flex justify-between items-center p-3 hover:bg-white/5 transition-colors group">
                      <span className="font-mono text-[9px] uppercase tracking-widest">Addresses</span>
                      <ChevronRight size={12} className="opacity-40 group-hover:opacity-100" />
                    </button>
                    <button 
                      onClick={logout}
                      className="w-full flex justify-between items-center p-3 hover:bg-brand-ink/5 text-brand-ink transition-colors group mt-4"
                    >
                      <span className="font-mono text-[9px] uppercase tracking-widest font-bold">Leave Archive</span>
                      <LogOut size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'acquisitions' && (
            <motion.div
              key="acquisitions"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Desktop Table View */}
              <div className="hidden md:block border border-brand-border bg-white/[0.01] overflow-hidden">
                <div className="grid grid-cols-4 p-4 border-b border-brand-border label-mono uppercase opacity-40 text-[8px]">
                  <div>Reference</div>
                  <div>Date</div>
                  <div>Status</div>
                  <div className="text-right">Value</div>
                </div>
                <div className="divide-y divide-brand-border">
                  {user.purchaseHistory.map((purchase) => (
                    <div key={purchase.id} className="grid grid-cols-4 p-6 items-center hover:bg-white/[0.02] transition-colors">
                      <div className="text-[11px] font-black uppercase tracking-tight">{purchase.id}</div>
                      <div className="font-mono text-[10px] opacity-60">{purchase.date}</div>
                      <div>
                        <span className="px-2 py-0.5 border border-brand-border font-mono text-[7px] uppercase tracking-widest opacity-60">
                          {purchase.status}
                        </span>
                      </div>
                      <div className="text-right text-[11px] font-bold">€{purchase.total.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-4">
                {user.purchaseHistory.map((purchase) => (
                  <div key={purchase.id} className="p-6 border border-brand-border bg-white/[0.02] space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <span className="label-mono opacity-40 uppercase tracking-widest text-[8px]">Reference</span>
                        <p className="text-sm font-black uppercase tracking-tight">{purchase.id}</p>
                      </div>
                      <span className="px-2 py-0.5 border border-brand-border font-mono text-[7px] uppercase tracking-widest opacity-60">
                        {purchase.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-end pt-4 border-t border-brand-border/10">
                      <div className="space-y-1">
                        <span className="label-mono opacity-40 uppercase tracking-widest text-[8px]">Date</span>
                        <p className="font-mono text-[10px] opacity-60">{purchase.date}</p>
                      </div>
                      <div className="text-right space-y-1">
                        <span className="label-mono opacity-40 uppercase tracking-widest text-[8px]">Value</span>
                        <p className="text-sm font-bold">€{purchase.total.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {user.purchaseHistory.length === 0 && (
                  <div className="py-20 text-center border border-brand-border border-dashed">
                    <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">No acquisitions recorded.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'privileges' && (
            <motion.div
              key="privileges"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="p-10 border border-brand-border bg-white/[0.02] space-y-8">
                <div className="space-y-1">
                  <span className="label-mono opacity-40 uppercase tracking-[0.3em] text-[9px]">Current Status</span>
                  <h3 className="text-2xl font-black tracking-tighter uppercase">ARCHIVE MEMBER</h3>
                </div>
                <p className="text-[11px] leading-relaxed opacity-60 max-w-sm">
                  Your acquisitions have granted you access to the private archive. You are eligible for exclusive previews and curated selections.
                </p>
                <div className="pt-8 border-t border-brand-border flex justify-between items-end">
                  <div>
                    <span className="label-mono block mb-1 opacity-40 uppercase tracking-widest text-[8px]">Privilege Points</span>
                    <span className="text-5xl font-black tracking-tighter">{user.points}</span>
                  </div>
                  <button className="btn-primary px-8 py-2 text-[10px]">Redeem</button>
                </div>
              </div>

              <div className="p-10 border border-brand-border bg-white/[0.02] space-y-8">
                <h3 className="label-mono uppercase tracking-widest opacity-40 text-[9px]">Available Rewards</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Private Preview Access', cost: 500 },
                    { label: 'Atelier Shipping', cost: 1000 },
                    { label: 'Custom Curation', cost: 2500 }
                  ].map((reward, i) => (
                    <div key={i} className="flex justify-between items-center p-6 border border-brand-border bg-white/[0.01] hover:bg-white/[0.03] transition-colors cursor-pointer group">
                      <span className="text-[11px] font-black uppercase tracking-tight group-hover:text-brand-ink transition-colors">{reward.label}</span>
                      <span className="font-mono text-[9px] opacity-40">{reward.cost} PTS</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
