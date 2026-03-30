import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Settings, 
  Search, 
  Plus, 
  ArrowUpRight, 
  Edit, 
  Trash2, 
  RefreshCw,
  MoreVertical,
  LogOut,
  Archive,
  ShoppingBag,
  CreditCard,
  BarChart3,
  Layers,
  Activity
} from 'lucide-react';
import { useUser } from './services/UserContext';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';

export const GovernancePage: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'performance' | 'archive' | 'ledger' | 'registry'>('performance');
  const { inventory, salesData } = useUser();

  const totalValue = salesData.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalAcquisitions = salesData.reduce((acc, curr) => acc + curr.orders, 0);

  // Simulated live activity
  const [liveActivity, setLiveActivity] = useState([
    { id: 1, type: 'SALE', user: 'User_492', object: 'MATTER_JACKET', value: 850, time: '2m ago' },
    { id: 2, type: 'ACCESS', user: 'User_102', object: 'CORE_ARCHIVE', value: 0, time: '5m ago' },
    { id: 3, type: 'SALE', user: 'User_883', object: 'VOID_EYEWEAR', value: 320, time: '12m ago' },
    { id: 4, type: 'MEMBER', user: 'User_221', object: 'OBSIDIAN_TIER', value: 0, time: '15m ago' },
    { id: 5, type: 'SALE', user: 'User_004', object: 'GRAVITY_BOOTS', value: 1200, time: '22m ago' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const types = ['SALE', 'ACCESS', 'MEMBER'];
      const objects = ['MATTER_JACKET', 'VOID_EYEWEAR', 'GRAVITY_BOOTS', 'CORE_ARCHIVE', 'OBSIDIAN_TIER'];
      const newActivity = {
        id: Date.now(),
        type: types[Math.floor(Math.random() * types.length)],
        user: `User_${Math.floor(Math.random() * 999)}`,
        object: objects[Math.floor(Math.random() * objects.length)],
        value: Math.floor(Math.random() * 1000),
        time: 'Just now'
      };
      setLiveActivity(prev => [newActivity, ...prev.slice(0, 4)]);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-56 lg:w-64 border-b md:border-b-0 md:border-r border-brand-border flex flex-col p-5 md:p-8 md:fixed md:h-full bg-brand-bg z-50">
        <div className="mb-8 md:mb-16 space-y-2 flex md:block justify-between items-center">
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tighter uppercase leading-none">
              ATELIER
            </h1>
            <span className="label-mono opacity-40 uppercase tracking-[0.4em] hidden md:block">Control Archive</span>
          </div>
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={onLogout}
              className="flex items-center gap-2 px-2 py-1 border border-brand-border rounded-full"
            >
              <div className="w-1 h-1 rounded-full bg-brand-ink animate-pulse" />
              <span className="font-mono text-[7px] uppercase tracking-widest opacity-60">Demo</span>
            </button>
            <button onClick={onLogout} className="p-2 opacity-40 hover:opacity-100 transition-opacity">
              <LogOut size={18} />
            </button>
          </div>
        </div>

        <nav className="flex md:flex-col gap-3 md:gap-0 overflow-x-auto md:overflow-x-visible pb-3 md:pb-0 custom-scrollbar md:flex-1 md:space-y-3">
          <SidebarLink 
            icon={<Activity size={18} />} 
            label="Performance" 
            active={activeTab === 'performance'} 
            onClick={() => setActiveTab('performance')} 
          />
          <SidebarLink 
            icon={<Layers size={18} />} 
            label="Archive" 
            active={activeTab === 'archive'} 
            onClick={() => setActiveTab('archive')} 
          />
          <SidebarLink 
            icon={<ShoppingBag size={18} />} 
            label="Ledger" 
            active={activeTab === 'ledger'} 
            onClick={() => setActiveTab('ledger')} 
          />
          <SidebarLink 
            icon={<Users size={18} />} 
            label="Registry" 
            active={activeTab === 'registry'} 
            onClick={() => setActiveTab('registry')} 
          />
        </nav>

        <div className="hidden md:block pt-10 border-t border-brand-border space-y-6">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-5 p-5 text-brand-ink hover:bg-brand-ink/5 transition-all duration-500 group border-b border-brand-border/50"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-brand-ink animate-pulse" />
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase opacity-60 group-hover:opacity-100 transition-opacity">Demo Entry</span>
          </button>
          <SidebarLink icon={<Settings size={18} />} label="Settings" onClick={() => {}} />
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-5 p-5 text-brand-ink hover:bg-brand-ink/5 transition-all duration-500 group"
          >
            <LogOut size={18} className="opacity-40 group-hover:opacity-100 transition-opacity" />
            <span className="font-mono text-[11px] tracking-[0.15em] uppercase opacity-60 group-hover:opacity-100 transition-opacity">Leave Archive</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-56 lg:ml-64 p-5 md:p-10 overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'performance' && (
            <motion.div
              key="performance"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-16"
            >
              <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-3">
                  <span className="label-mono opacity-40 uppercase tracking-[0.3em]">Status</span>
                  <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none">Atelier Performance</h2>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                  <div className="p-5 md:p-6 border border-brand-border bg-white/[0.02] text-right flex-1 md:min-w-[180px]">
                    <span className="label-mono block mb-2 opacity-40 uppercase tracking-widest">Market Value</span>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter">€{totalValue.toLocaleString()}</span>
                  </div>
                  <div className="p-5 md:p-6 border border-brand-border bg-white/[0.02] text-right flex-1 md:min-w-[180px]">
                    <span className="label-mono block mb-2 opacity-40 uppercase tracking-widest">Acquisitions</span>
                    <span className="text-2xl md:text-3xl font-black tracking-tighter">{totalAcquisitions}</span>
                  </div>
                </div>
              </header>

              {/* Chart Section */}
              <div className="border border-brand-border p-12 bg-white/[0.02] space-y-12">
                <div className="flex justify-between items-center">
                  <h3 className="label-mono uppercase tracking-[0.4em] opacity-40">Acquisition Flow</h3>
                  <div className="flex gap-8">
                    <span className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] opacity-60">
                      <div className="w-2 h-2 bg-brand-ink" /> Revenue
                    </span>
                  </div>
                </div>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={salesData}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#000000" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                      <XAxis 
                        dataKey="date" 
                        stroke="rgba(0,0,0,0.2)" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        tickFormatter={(val) => val.split('.')[2]}
                      />
                      <YAxis 
                        stroke="rgba(0,0,0,0.2)" 
                        fontSize={10} 
                        tickLine={false} 
                        axisLine={false}
                        tickFormatter={(val) => `€${val}`}
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #eee', fontSize: '10px', fontFamily: 'monospace' }}
                        itemStyle={{ color: '#000' }}
                      />
                      <Area type="monotone" dataKey="revenue" stroke="#000" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 border border-brand-border p-8 bg-white/[0.02] space-y-8">
                  <h3 className="label-mono uppercase tracking-[0.4em] opacity-40">Live Activity Stream</h3>
                  <div className="space-y-4">
                    {liveActivity.map((activity) => (
                      <motion.div 
                        key={activity.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex justify-between items-center p-4 border border-brand-border bg-white/[0.01] hover:bg-white/[0.03] transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-1.5 h-1.5 rounded-full ${activity.type === 'SALE' ? 'bg-emerald-500' : activity.type === 'MEMBER' ? 'bg-blue-500' : 'bg-brand-muted'}`} />
                          <span className="font-mono text-[10px] uppercase tracking-widest font-bold">{activity.type}</span>
                          <span className="font-mono text-[9px] opacity-40 uppercase">{activity.user}</span>
                          <span className="font-mono text-[9px] opacity-60 uppercase tracking-tighter">{activity.object}</span>
                        </div>
                        <div className="flex items-center gap-6">
                          {activity.value > 0 && <span className="font-mono text-[10px] font-black">€{activity.value}</span>}
                          <span className="font-mono text-[8px] opacity-30 uppercase">{activity.time}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="border border-brand-border p-8 bg-white/[0.02] space-y-8">
                  <h3 className="label-mono uppercase tracking-[0.4em] opacity-40">Inventory Alerts</h3>
                  <div className="space-y-4">
                    {inventory.filter(p => p.stock < 15).map(p => (
                      <div key={p.id} className="flex justify-between items-center p-4 border border-brand-border bg-white/[0.01]">
                        <div className="flex items-center gap-3">
                          <img src={p.images[0]} className="w-10 h-10 object-cover grayscale border border-brand-border" />
                          <div>
                            <p className="text-[11px] font-black uppercase tracking-tight">{p.name}</p>
                            <p className="label-mono opacity-40 uppercase tracking-widest">{p.sku}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-brand-ink font-mono text-[9px] font-bold uppercase tracking-widest">{p.stock} LEFT</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'archive' && (
            <motion.div
              key="archive"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-4">
                  <span className="label-mono opacity-40 uppercase tracking-[0.3em]">Archive</span>
                  <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">The Collection</h2>
                </div>
                <button className="btn-primary flex items-center gap-4 px-10 py-5 w-full md:w-auto justify-center">
                  <Plus size={18} /> New Object
                </button>
              </header>

              <div className="flex gap-6">
                <div className="flex-1 relative">
                  <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-muted opacity-40" />
                  <input 
                    type="text" 
                    placeholder="Search Archive..." 
                    className="w-full bg-transparent border border-brand-border p-6 pl-16 focus:border-brand-ink outline-none transition-all font-mono text-xs uppercase tracking-[0.3em]"
                  />
                </div>
                <button className="p-6 border border-brand-border hover:border-brand-ink transition-all duration-500">
                  <RefreshCw size={18} className="opacity-40" />
                </button>
              </div>

              <div className="border border-brand-border bg-white/[0.01] overflow-x-auto custom-scrollbar">
                <div className="min-w-[800px]">
                  <div className="grid grid-cols-6 p-6 border-b border-brand-border label-mono uppercase opacity-40 tracking-widest">
                    <div className="col-span-2">Object</div>
                    <div>Reference</div>
                    <div>Category</div>
                    <div>Stock</div>
                    <div className="text-right">Actions</div>
                  </div>
                  <div className="divide-y divide-brand-border">
                    {inventory.map(p => (
                      <div key={p.id} className="grid grid-cols-6 p-6 items-center hover:bg-white/[0.02] transition-all duration-500 group">
                        <div className="col-span-2 flex items-center gap-5">
                          <img src={p.images[0]} className="w-14 h-14 object-cover grayscale border border-brand-border" />
                          <div>
                            <p className="text-base font-black uppercase tracking-tight">{p.name}</p>
                            <p className="label-mono opacity-40 uppercase tracking-widest">€{p.price}</p>
                          </div>
                        </div>
                        <div className="font-mono text-xs opacity-60 uppercase tracking-widest">{p.sku}</div>
                        <div className="font-mono text-[10px] tracking-[0.3em] opacity-60 uppercase">{p.category}</div>
                        <div className="flex items-center gap-6">
                          <span className={`font-mono text-xs font-bold uppercase tracking-widest ${p.stock < 10 ? 'text-brand-ink' : 'opacity-60'}`}>
                            {p.stock}
                          </span>
                          <div className="w-24 h-[1px] bg-brand-border rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${p.stock < 10 ? 'bg-brand-ink' : 'bg-black'}`} 
                              style={{ width: `${Math.min(p.stock * 2, 100)}%` }} 
                            />
                          </div>
                        </div>
                        <div className="flex justify-end gap-4">
                          <button className="p-3 hover:bg-black/5 transition-colors opacity-40 hover:opacity-100"><Edit size={16} /></button>
                          <button className="p-3 hover:bg-brand-ink/10 text-brand-ink transition-colors opacity-40 hover:opacity-100"><Trash2 size={16} /></button>
                          <button className="p-3 hover:bg-black/5 transition-colors opacity-40 hover:opacity-100"><MoreVertical size={16} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'ledger' && (
            <motion.div
              key="ledger"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-3">
                  <span className="label-mono opacity-40 uppercase tracking-[0.3em]">Financials</span>
                  <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none">Acquisition Ledger</h2>
                </div>
                <div className="flex gap-4">
                  <button className="btn-outline px-6 py-3">Export CSV</button>
                  <button className="btn-primary px-6 py-3">Audit Registry</button>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Total Revenue', value: '€142,500', trend: '+14%' },
                  { label: 'Avg Order Value', value: '€450', trend: '+2%' },
                  { label: 'Pending Payouts', value: '€12,200', trend: 'Stable' },
                ].map((stat, i) => (
                  <div key={i} className="p-6 border border-brand-border bg-white/[0.02]">
                    <span className="label-mono block mb-2 opacity-40 uppercase tracking-widest">{stat.label}</span>
                    <div className="flex justify-between items-end">
                      <span className="text-2xl font-black tracking-tighter">{stat.value}</span>
                      <span className="font-mono text-[9px] text-emerald-500 uppercase tracking-widest">{stat.trend}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border border-brand-border bg-white/[0.01] overflow-x-auto custom-scrollbar">
                <table className="w-full min-w-[800px] text-left">
                  <thead>
                    <tr className="border-b border-brand-border label-mono uppercase opacity-40 tracking-widest">
                      <th className="p-6">Transaction ID</th>
                      <th className="p-6">Client</th>
                      <th className="p-6">Object</th>
                      <th className="p-6">Status</th>
                      <th className="p-6 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {[
                      { id: 'TX_9921', client: 'User_492', object: 'MATTER_JACKET', status: 'SETTLED', amount: '€850' },
                      { id: 'TX_9920', client: 'User_102', object: 'VOID_EYEWEAR', status: 'SETTLED', amount: '€320' },
                      { id: 'TX_9919', client: 'User_883', object: 'GRAVITY_BOOTS', status: 'PENDING', amount: '€1,200' },
                      { id: 'TX_9918', client: 'User_221', object: 'CORE_ARCHIVE', status: 'SETTLED', amount: '€0' },
                      { id: 'TX_9917', client: 'User_004', object: 'MATTER_JACKET', status: 'REFUNDED', amount: '€850' },
                    ].map((tx) => (
                      <tr key={tx.id} className="hover:bg-white/[0.02] transition-all group">
                        <td className="p-6 font-mono text-[10px] opacity-60 uppercase tracking-widest">{tx.id}</td>
                        <td className="p-6 font-mono text-[10px] uppercase tracking-widest">{tx.client}</td>
                        <td className="p-6 font-mono text-[10px] opacity-60 uppercase tracking-widest">{tx.object}</td>
                        <td className="p-6">
                          <span className={`font-mono text-[8px] px-2 py-1 border border-brand-border uppercase tracking-widest ${tx.status === 'SETTLED' ? 'text-emerald-500' : tx.status === 'PENDING' ? 'text-blue-500' : 'text-red-500'}`}>
                            {tx.status}
                          </span>
                        </td>
                        <td className="p-6 text-right font-mono text-[10px] font-black">{tx.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'registry' && (
            <motion.div
              key="registry"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div className="space-y-3">
                  <span className="label-mono opacity-40 uppercase tracking-[0.3em]">Clients</span>
                  <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none">Member Registry</h2>
                </div>
                <div className="flex gap-4">
                  <button className="btn-primary px-6 py-3">Invite Member</button>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { label: 'Total Members', value: '1,242' },
                  { label: 'Active Today', value: '84' },
                  { label: 'New This Week', value: '+12' },
                  { label: 'Matter Tier', value: '8' },
                ].map((stat, i) => (
                  <div key={i} className="p-6 border border-brand-border bg-white/[0.02]">
                    <span className="label-mono block mb-2 opacity-40 uppercase tracking-widest">{stat.label}</span>
                    <span className="text-2xl font-black tracking-tighter">{stat.value}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: 'User_492', tier: 'MATTER', acquisitions: 12, value: '€14,200', joined: '2024.01.12' },
                  { name: 'User_102', tier: 'CHROME', acquisitions: 5, value: '€4,500', joined: '2024.02.05' },
                  { name: 'User_883', tier: 'OBSIDIAN', acquisitions: 2, value: '€1,200', joined: '2024.03.10' },
                  { name: 'User_221', tier: 'NEBULA', acquisitions: 1, value: '€0', joined: '2024.03.15' },
                  { name: 'User_004', tier: 'MATTER', acquisitions: 8, value: '€9,800', joined: '2023.11.22' },
                  { name: 'User_771', tier: 'CHROME', acquisitions: 4, value: '€3,900', joined: '2024.01.30' },
                ].map((user) => (
                  <div key={user.name} className="p-6 border border-brand-border bg-white/[0.01] hover:bg-white/[0.03] transition-all space-y-6">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 border border-brand-border flex items-center justify-center font-mono text-xs">
                          {user.name.split('_')[1][0]}
                        </div>
                        <div>
                          <p className="text-sm font-black uppercase tracking-tight">{user.name}</p>
                          <p className="label-mono opacity-40 uppercase tracking-widest">Joined {user.joined}</p>
                        </div>
                      </div>
                      <span className="font-mono text-[8px] px-2 py-1 border border-brand-ink/20 text-brand-ink uppercase tracking-widest">
                        {user.tier}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-border">
                      <div>
                        <span className="label-mono block opacity-40 uppercase tracking-widest">Acquisitions</span>
                        <span className="text-lg font-black tracking-tighter">{user.acquisitions}</span>
                      </div>
                      <div className="text-right">
                        <span className="label-mono block opacity-40 uppercase tracking-widest">Total Value</span>
                        <span className="text-lg font-black tracking-tighter">{user.value}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

const SidebarLink: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean; 
  onClick: () => void;
}> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-5 p-6 transition-all duration-700 group ${active ? 'bg-white/[0.03] border-l-2 border-brand-ink' : 'hover:bg-white/[0.01]'}`}
  >
    <div className={`${active ? 'text-brand-ink' : 'text-brand-muted group-hover:text-brand-ink'} transition-colors`}>
      {icon}
    </div>
    <span className={`font-mono text-[10px] tracking-[0.4em] uppercase ${active ? 'text-brand-ink font-bold' : 'text-brand-muted opacity-40 group-hover:opacity-100'} transition-all`}>
      {label}
    </span>
  </button>
);
