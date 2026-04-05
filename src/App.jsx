import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import { AppProvider, useApp } from './state/AppContext';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { theme } = useApp();

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="flex h-screen bg-slate-50 dark:bg-[#020617] text-slate-800 dark:text-white overflow-hidden transition-colors duration-300">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="flex-1 flex flex-col min-w-0 transition-all duration-300">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'transactions' && (
            <div className="flex-1 p-12 flex flex-col items-center justify-center text-gray-500 gap-4">
              <p className="text-xl font-bold text-white">Full Transactions History</p>
              <p>This view could display a paginated, more detailed list of transactions.</p>
              <button onClick={() => setActiveTab('dashboard')} className="btn btn-secondary">Back to Overview</button>
            </div>
          )}
          {activeTab === 'analytics' && (
            <div className="flex-1 p-12 flex flex-col items-center justify-center text-gray-500 gap-4">
              <p className="text-xl font-bold text-white">Advanced Analytics</p>
              <p>Deep dive into year-over-year growth and category forecasting.</p>
              <button onClick={() => setActiveTab('dashboard')} className="btn btn-secondary">Back to Overview</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
