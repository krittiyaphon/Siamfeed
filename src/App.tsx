import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { TransactionFormView } from './components/TransactionFormView';
import { HistoryView } from './components/HistoryView';
import { SummaryView } from './components/SummaryView';
import { SettingsView } from './components/SettingsView';
import { BottomNavBar } from './components/BottomNavBar';
import { motion, AnimatePresence } from 'motion/react';

const AppContent: React.FC = () => {
  const { activeTab, setActiveTab, toastMessage } = useApp();

  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'add':
        return 'เพิ่มรายการใหม่';
      case 'history':
        return 'ประวัติรายการ';
      case 'summary':
        return 'สรุปผล';
      case 'settings':
        return 'ตั้งค่า';
      default:
        return undefined;
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf5] text-[#1a1c19] flex flex-col font-thai selection:bg-[#ffdad6] selection:text-[#af101a]">
      {/* Top Header */}
      <Header 
        title={getHeaderTitle()} 
        showBack={activeTab !== 'dashboard'} 
        onBack={() => setActiveTab('dashboard')} 
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 pt-4 pb-28 md:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'add' && <TransactionFormView />}
            {activeTab === 'history' && <HistoryView />}
            {activeTab === 'summary' && <SummaryView />}
            {activeTab === 'settings' && <SettingsView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Toast Notification Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 bg-[#1a1c19]/90 text-white backdrop-blur-md rounded-2xl shadow-xl border border-white/10 text-xs md:text-sm font-semibold flex items-center gap-2 max-w-xs text-center"
          >
            <span className="material-symbols-filled text-[#fec330] text-base">check_circle</span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <BottomNavBar />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
