import React from 'react';
import { 
  BarChart3, 
  CreditCard, 
  Layers, 
  Shield, 
  Settings, 
  LogOut, 
  ChevronRight,
  TrendingUp,
  UserCircle,
  Sun,
  Moon
} from 'lucide-react';
import { useApp } from '../state/AppContext';
import { motion } from 'framer-motion';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { role, setRole, theme, setTheme } = useApp();

  const menuItems = [
    { id: 'dashboard', icon: BarChart3, label: 'Analytics' },
    { id: 'transactions', icon: CreditCard, label: 'Transfers' },
    { id: 'analytics', icon: Layers, label: 'Assets' },
  ];

  return (
    <aside className="sidebar w-72 h-screen p-8 border-r border-slate-200 dark:border-white/[0.03] flex flex-col gap-10 bg-slate-50 dark:bg-[#020617] sticky top-0 transition-colors duration-300">
      {/* Brand Header */}
      <div className="flex items-center gap-4 px-2">
        <div className="relative">
          <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex-center text-white shadow-[0_0_20px_rgba(99,102,241,0.5)]">
             <TrendingUp className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-4 border-[#020617]" />
        </div>
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">Zorvyn</h2>
          <span className="text-[10px] text-indigo-500 dark:text-indigo-400 font-bold uppercase tracking-widest opacity-80">Fintech Core</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-3 flex-1 px-1">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 px-4">Menu</p>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`sidebar-link group ${activeTab === item.id ? 'active' : ''}`}
          >
            <item.icon className={`w-5 h-5 transition-transform duration-300 ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`} />
            <span className="flex-1">{item.label}</span>
            {activeTab === item.id && (
              <motion.div layoutId="nav-dot" className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            )}
          </button>
        ))}

        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-white/[0.03]">
          <div className="flex justify-between items-center mb-4 px-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Workspace</p>
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
          <div className="p-1 rounded-2xl bg-slate-200/50 dark:bg-slate-900/40 border border-slate-200 dark:border-white/[0.05] grid grid-cols-2 gap-1 overflow-hidden transition-all duration-500 hover:border-indigo-500/20">
            {['Admin', 'Viewer'].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`py-2 text-[11px] font-bold rounded-xl transition-all ${
                  role === r 
                    ? 'bg-indigo-500 text-white shadow-lg' 
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <div className="mt-4 px-4 flex items-center gap-3">
             <Shield className={`w-4 h-4 ${role === 'Admin' ? 'text-indigo-500 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-600 animate-pulse'}`} />
             <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{role} Authorized</span>
          </div>
        </div>
      </nav>

      {/* Profile Footer */}
      <div className="mt-auto pt-6 border-t border-slate-200 dark:border-white/[0.03] space-y-6">
        <div className="flex items-center gap-4 px-2 group cursor-pointer">
          <div className="relative">
            <div className="w-12 h-12 bg-slate-200 dark:bg-slate-800 rounded-full flex-center text-indigo-500 dark:text-indigo-400 border border-transparent dark:border-white/[0.05] group-hover:border-indigo-500/30 transition-all">
              <UserCircle className="w-8 h-8 opacity-60" />
            </div>
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-4 border-slate-50 dark:border-[#020617]" />
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors truncate">Saurabh Biswal</h4>
            <span className="text-[11px] text-slate-500 truncate font-semibold">punpun@zorvyn.io</span>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 dark:text-slate-700 group-hover:text-indigo-500 transition-transform group-hover:translate-x-1" />
        </div>
        
        <button className="flex items-center gap-4 px-4 py-4 rounded-2xl w-full bg-slate-100 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.05] text-slate-500 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/5 hover:border-rose-200 dark:hover:border-rose-500/10 transition-all font-bold text-xs uppercase tracking-widest">
           <LogOut className="w-4 h-4" />
           Logout Session
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
