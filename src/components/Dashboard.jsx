import React from 'react';
import { 
  Plus, 
  Trash2, 
  Shield, 
  Search, 
  ChevronRight, 
  ArrowUpRight, 
  ArrowDownLeft, 
  MoreHorizontal,
  Wallet,
  TrendingUp,
  TrendingDown,
  Bell,
  Fingerprint,
  Download
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../state/AppContext';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#f43f5e', '#8b5cf6', '#ec4899'];

const Dashboard = () => {
  const { 
    transactions, 
    stats, 
    role, 
    searchQuery, 
    setSearchQuery,
    filterCategory,
    setFilterCategory,
    sortBy,
    setSortBy,
    exportToCSV,
    deleteTransaction,
    addTransaction
  } = useApp();

  const chartData = transactions.map(t => ({
    date: new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    amount: t.amount,
  })).reverse();

  const highestSpending = stats.categoryData[0] || { name: 'N/A', value: 0 };
  const monthlyComparison = stats.income > stats.expenses ? 'Positive' : 'Caution';

  return (
    <div className="flex-1 p-8 lg:p-14 overflow-y-auto bg-slate-50 dark:bg-[#020617] relative transition-colors duration-300">
      {/* Abstract Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none hidden dark:block" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none hidden dark:block" />

      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: -0 }}
          className="space-y-1"
        >
          <div className="flex items-center gap-2 mb-1">
             <Fingerprint className="w-4 h-4 text-indigo-500 animate-pulse" />
             <span className="text-[10px] font-bold text-indigo-500 dark:text-indigo-400 uppercase tracking-[0.2em]">Secure Dashboard</span>
          </div>
          <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter">Finance Flow</h1>
          <p className="text-slate-500 font-medium text-lg">System analytics and portfolio integrity.</p>
        </motion.div>

        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-all" />
            <input 
              type="text" 
              placeholder="Universal Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-14 pr-6 py-4 bg-white dark:bg-slate-900/40 border-slate-200 dark:border-white/[0.05] border text-slate-900 dark:text-white text-sm focus:ring-4 focus:ring-indigo-500/10 dark:focus:ring-indigo-500/5 transition-all rounded-3xl w-72 backdrop-blur-md placeholder:text-slate-400 dark:placeholder:text-slate-600 font-medium"
            />
          </div>
          <button className="p-4 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.05] text-slate-400 hover:text-indigo-500 dark:hover:text-white transition-all relative shadow-sm">
             <Bell className="w-5 h-5" />
             <div className="absolute top-3.5 right-3.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white dark:border-[#020617]" />
          </button>
          <motion.button 
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={exportToCSV}
             className="p-4 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.05] text-slate-400 hover:text-indigo-500 dark:hover:text-white transition-all relative shadow-sm"
             title="Export to CSV"
          >
             <Download className="w-5 h-5" />
          </motion.button>
          {role === 'Admin' && (
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => addTransaction({
                date: new Date().toISOString().split('T')[0],
                amount: Math.floor(Math.random() * 2000) + 100,
                category: 'Internal',
                type: 'income',
                merchant: 'Zorvyn Reward'
              })}
              className="btn-action btn-indigo gap-3 h-[56px]"
            >
              <Plus className="w-5 h-5 stroke-[3]" />
              <span className="text-white">Quick Inject</span>
            </motion.button>
          )}
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16 relative z-10">
        {[
          { label: 'Current Balance', value: stats.balance, icon: Wallet, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { label: 'Monthly Growth', value: stats.income, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'System Burn', value: stats.expenses, icon: TrendingDown, color: 'text-rose-400', bg: 'bg-rose-500/10' }
        ].map((card, i) => (
          <motion.div 
            key={card.label}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-10 group relative"
          >
            <div className={`absolute top-0 right-0 w-40 h-40 ${card.bg} blur-[60px] rounded-full -mr-12 -mt-12 transition-all duration-500 group-hover:scale-150 opacity-40`} />
            <div className="flex justify-between items-start mb-8">
              <div className={`w-14 h-14 rounded-2xl ${card.bg} flex-center border border-white/[0.05] group-hover:border-indigo-500/30 dark:group-hover:border-white/[0.1] transition-all bg-opacity-50 dark:bg-opacity-100`}>
                <card.icon className={`w-7 h-7 ${card.color}`} />
              </div>
              <MoreHorizontal className="w-5 h-5 text-slate-400 dark:text-slate-700 hover:text-indigo-500 dark:hover:text-white transition-colors cursor-pointer" />
            </div>
            <div>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-2 px-1">{card.label}</p>
              <h3 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">${card.value.toLocaleString()}</h3>
              <div className="mt-4 flex items-center gap-2 text-[10px] font-bold">
                 <span className={`${card.label === 'System Burn' ? 'text-rose-500 dark:text-rose-400' : 'text-emerald-500 dark:text-emerald-400'}`}>+12.5%</span>
                 <span className="text-slate-500 dark:text-slate-600">vs Last Month</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16 relative z-10">
        {/* Main Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 glass-card p-10"
        >
          <div className="flex justify-between items-center mb-10">
            <div>
              <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Activity Stream</h4>
              <p className="text-slate-500 text-sm font-medium">Real-time transactional data intelligence.</p>
            </div>
            <div className="flex bg-slate-100 dark:bg-slate-900/50 p-1 rounded-xl border border-slate-200 dark:border-white/[0.05]">
               <button className="px-5 py-2 rounded-lg bg-indigo-500 text-white text-[10px] font-bold shadow-lg">7 DAYS</button>
               <button className="px-5 py-2 rounded-lg text-slate-500 text-[10px] font-bold hover:text-slate-800 dark:hover:text-slate-300">30 DAYS</button>
            </div>
          </div>
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="6 6" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }} 
                  dy={15}
                />
                <YAxis 
                   hide
                />
                <Tooltip 
                  cursor={{ stroke: 'rgba(99, 102, 241, 0.2)', strokeWidth: 2 }}
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    borderRadius: '20px',
                    backdropFilter: 'blur(12px)',
                    padding: '16px'
                  }}
                  itemStyle={{ color: '#fff', fontSize: '14px', fontWeight: 'bold' }}
                  labelStyle={{ color: '#64748b', fontSize: '10px', marginBottom: '4px', fontWeight: 'bold', textTransform: 'uppercase' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#6366f1" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorArea)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Categories & Insights */}
        <div className="flex flex-col gap-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 flex-1"
          >
            <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-8">Asset Allocation</h4>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.categoryData}
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {stats.categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                     contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                      border: '1px solid rgba(255,255,255,0.1)', 
                      borderRadius: '16px',
                      backdropFilter: 'blur(10px)',
                      color: 'white'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              {stats.categoryData.slice(0, 4).map((cat, i) => (
                <div key={cat.name} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.03]">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase truncate">{cat.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, x: 30 }}
             animate={{ opacity: 1, x: 0 }}
             className="glass-card p-8 bg-gradient-to-br from-indigo-50 dark:from-indigo-600/10 to-transparent"
          >
            <div className="flex items-center gap-3 mb-6">
               <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-500/10 flex-center">
                  <TrendingUp className="w-5 h-5 text-indigo-500" />
               </div>
               <h4 className="text-xl font-bold text-slate-900 dark:text-white">Flow Insight</h4>
            </div>
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.05] shadow-sm dark:shadow-none">
                <p className="text-[10px] text-indigo-500 dark:text-indigo-400 font-bold uppercase tracking-widest mb-1 px-1">Optimization</p>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                  Your <span className="text-slate-900 dark:text-white font-bold">{highestSpending.name}</span> spending is higher than average. Consider adjusting your asset flow.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Transactions Table Section */}
      <section className="glass-card p-10 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div>
            <h4 className="text-3xl font-black text-slate-900 dark:text-white mb-1">Transaction Ledger</h4>
            <p className="text-slate-500 text-sm font-medium">Verified ledger entries across your ecosystem.</p>
          </div>
          <div className="flex gap-4 items-center flex-wrap">
             <div className="relative">
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/[0.05] text-slate-700 dark:text-slate-300 text-[11px] font-bold rounded-2xl px-5 py-3 pr-10 focus:ring-2 focus:ring-indigo-500/20 outline-none cursor-pointer uppercase tracking-wider shadow-sm"
                >
                  <option value="date-desc">Newest First</option>
                  <option value="date-asc">Oldest First</option>
                  <option value="amount-desc">Amount: High to Low</option>
                  <option value="amount-asc">Amount: Low to High</option>
                </select>
                <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
             </div>
             <div className="flex bg-slate-100 dark:bg-slate-900/50 p-1.5 rounded-2xl border border-slate-200 dark:border-white/[0.05]">
                <button className={`px-6 py-2.5 rounded-xl text-[10px] font-bold transition-all ${filterCategory === 'All' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`} onClick={() => setFilterCategory('All')}>ALL</button>
                <button className={`px-6 py-2.5 rounded-xl text-[10px] font-bold transition-all ${filterCategory === 'Food' ? 'bg-indigo-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'}`} onClick={() => setFilterCategory('Food')}>FOOD</button>
             </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="premium-table">
            <thead>
              <tr>
                <th className="text-left px-4">Entity</th>
                <th className="text-left">Classification</th>
                <th className="text-left">Timestamp</th>
                <th className="text-right pr-6">Amount (USD)</th>
                <th className="text-right pr-8">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.02]">
              <AnimatePresence mode="popLayout">
                {transactions.map((tx, index) => (
                  <motion.tr 
                    key={tx.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ delay: index * 0.05 }}
                    className="row-premium group"
                  >
                    <td className="py-7 px-4">
                      <div className="flex items-center gap-5">
                        <div className={`w-12 h-12 rounded-2xl flex-center text-sm font-black border border-slate-200 dark:border-white/[0.05] transition-all group-hover:scale-110 ${tx.type === 'income' ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-indigo-100 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'}`}>
                          {tx.merchant.charAt(0)}
                        </div>
                        <div>
                           <p className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{tx.merchant}</p>
                           <p className="text-[10px] text-slate-500 dark:text-slate-600 font-bold uppercase">Network Verified</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-7">
                      <span className={`text-[10px] px-4 py-2 rounded-xl font-bold uppercase tracking-wider border ${tx.type === 'income' ? 'bg-emerald-50 dark:bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/10' : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/[0.05]'}`}>
                        {tx.category}
                      </span>
                    </td>
                    <td className="py-7 text-sm text-slate-600 dark:text-slate-500 font-semibold">
                      {new Date(tx.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className={`py-7 text-lg font-black text-right pr-6 ${tx.type === 'income' ? 'text-emerald-500 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                      {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                    </td>
                    <td className="py-7 text-right pr-8">
                      {role === 'Admin' ? (
                        <button 
                          onClick={() => deleteTransaction(tx.id)}
                          className="w-10 h-10 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.05] text-slate-600 dark:text-slate-600 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/5 hover:border-rose-200 dark:hover:border-rose-500/10 flex-center ml-auto transition-all shadow-sm dark:shadow-none"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      ) : (
                        <div className="flex items-center justify-end gap-2 text-slate-400 dark:text-slate-700">
                           <Shield className="w-5 h-5" />
                           <span className="text-[10px] font-bold uppercase">Locked</span>
                        </div>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {transactions.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-32 flex flex-col items-center gap-6"
            >
              <div className="w-20 h-20 rounded-full bg-slate-900 flex-center border border-white/[0.05]">
                <Search className="w-8 h-8 text-slate-800" />
              </div>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No records found in current classification</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
