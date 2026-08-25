import React from 'react';
import { useApp } from '../context/AppContext';

export const BottomNavBar: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'แดชบอร์ด', icon: 'dashboard' },
    { id: 'add', label: 'รายการ', icon: 'add_circle' },
    { id: 'history', label: 'ประวัติ', icon: 'history' },
    { id: 'summary', label: 'สรุปผล', icon: 'analytics' },
    { id: 'settings', label: 'ตั้งค่า', icon: 'settings' },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center h-20 px-2 bg-white/95 backdrop-blur-md shadow-[0px_-4px_16px_rgba(0,0,0,0.06)] rounded-t-2xl border-t border-[#e3e3de]/60 max-w-lg mx-auto md:max-w-2xl">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            id={`nav-btn-${item.id}`}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-[#fec330] text-[#6f5100] rounded-full px-3.5 py-1.5 shadow-sm scale-100 font-bold'
                : 'text-[#5b403d] hover:bg-[#fafaf5] px-2.5 py-1 rounded-xl active:scale-90 font-medium'
            }`}
          >
            <span
              className={`text-[22px] transition-transform ${
                isActive ? 'material-symbols-filled scale-110' : 'material-symbols-outlined'
              }`}
            >
              {item.icon}
            </span>
            <span className="text-[11px] leading-tight mt-0.5 whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
