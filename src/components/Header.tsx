import React, { useState } from 'react';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, showBack, onBack }) => {
  const { user, handleGoogleLogin, handleGoogleLogout, setActiveTab, activeTab, salesTargetPercent } = useApp();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#fafaf5]/90 backdrop-blur-md w-full h-16 px-4 md:px-6 flex items-center justify-between border-b border-[#e3e3de]/40">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button 
            onClick={onBack || (() => setActiveTab('dashboard'))}
            className="text-[#5b403d] hover:bg-[#eeeee9] p-2 rounded-full transition-colors active:scale-95 flex items-center justify-center"
            title="ย้อนกลับ"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
        ) : null}

        {title ? (
          <div className="flex items-center gap-2">
            <span className="material-symbols-filled text-[#af101a] text-[24px]">egg</span>
            <h1 className="font-display text-xl md:text-2xl font-bold text-[#af101a] tracking-tight">
              {title}
            </h1>
          </div>
        ) : (
          <button onClick={() => setActiveTab('dashboard')} className="text-left">
            <Logo size={36} />
          </button>
        )}
      </div>

      <div className="flex items-center gap-3">
        {/* Firebase Sync Indicator Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-[#daffd1] text-[#005312] rounded-full text-xs font-medium border border-[#82db7e]/40 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#016619] animate-pulse"></span>
          <span>KaiNumChock-Server</span>
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="text-[#5b403d] hover:bg-[#eeeee9] p-2 rounded-full transition-colors relative active:opacity-80"
            title="การแจ้งเตือน"
          >
            <span className="material-symbols-outlined text-[24px]">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#af101a] rounded-full ring-2 ring-[#fafaf5]"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-[#e3e3de] p-4 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-2 border-b border-[#e3e3de]">
                <h3 className="font-bold text-sm text-[#1a1c19]">การแจ้งเตือน</h3>
                <button 
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-[#8f6f6c] hover:text-[#af101a]"
                >
                  ปิด
                </button>
              </div>
              <div className="py-3 space-y-2.5 text-xs">
                <div className="p-2.5 rounded-xl bg-[#fff2f0] border border-[#ffdad6] flex items-start gap-2.5">
                  <span className="material-symbols-filled text-[#af101a] text-lg">trending_up</span>
                  <div>
                    <p className="font-semibold text-[#af101a]">ยอดขายถึง {salesTargetPercent}% แล้ว!</p>
                    <p className="text-[#5b403d] mt-0.5">ยอดขายเดือนนี้ใกล้แตะเป้าหมาย ฿500,000</p>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#fafaf5] border border-[#e3e3de] flex items-start gap-2.5">
                  <span className="material-symbols-filled text-[#016619] text-lg">cloud_done</span>
                  <div>
                    <p className="font-semibold text-[#1a1c19]">เชื่อมต่อ Firebase เรียบร้อย</p>
                    <p className="text-[#5b403d] mt-0.5">โปรเจกต์ KaiNumChock-Server พร้อมซิงก์ข้อมูล</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar / Gmail Login */}
        <div className="relative">
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 focus:outline-none ring-offset-2 focus:ring-2 focus:ring-[#fec330] rounded-full transition-transform active:scale-95"
            title="โปรไฟล์และบัญชี Gmail"
          >
            {user?.photoURL ? (
              <img 
                src={user.photoURL} 
                alt={user.displayName || 'User'} 
                className="w-9 h-9 rounded-full object-cover border-2 border-[#fec330] shadow-sm"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-[#fec330] text-[#6f5100] font-bold text-sm flex items-center justify-center border border-[#e4beba] shadow-xs">
                {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'ต'}
              </div>
            )}
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-[#e3e3de] p-4 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-3 pb-3 border-b border-[#e3e3de]">
                <div className="w-11 h-11 rounded-full bg-[#fec330] text-[#6f5100] font-bold text-base flex items-center justify-center shrink-0">
                  {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'ต'}
                </div>
                <div className="overflow-hidden">
                  <p className="font-bold text-sm text-[#1a1c19] truncate">{user?.displayName || 'คุณกฤติยาภรณ์'}</p>
                  <p className="text-xs text-[#8f6f6c] truncate flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px] text-[#af101a]">mail</span>
                    {user?.email || 'krittiyaphon38@gmail.com'}
                  </p>
                </div>
              </div>

              <div className="py-2.5 space-y-1 text-sm">
                <button 
                  onClick={() => { setActiveTab('settings'); setShowUserMenu(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#5b403d] hover:bg-[#f4f4ef] hover:text-[#1a1c19] transition-colors text-left"
                >
                  <span className="material-symbols-outlined text-lg">settings</span>
                  <span>ตั้งค่าระบบและบริษัท</span>
                </button>
                <button 
                  onClick={() => { setActiveTab('summary'); setShowUserMenu(false); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[#5b403d] hover:bg-[#f4f4ef] hover:text-[#1a1c19] transition-colors text-left"
                >
                  <span className="material-symbols-outlined text-lg">analytics</span>
                  <span>รายงานและกราฟ 7 วัน</span>
                </button>
              </div>

              <div className="pt-2 border-t border-[#e3e3de]">
                {user ? (
                  <button 
                    onClick={() => { handleGoogleLogout(); setShowUserMenu(false); }}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#ffdad6] text-[#ba1a1a] font-medium text-xs hover:bg-[#ffb3ac] transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">logout</span>
                    ออกจากระบบ
                  </button>
                ) : (
                  <button 
                    onClick={() => { handleGoogleLogin(); setShowUserMenu(false); }}
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#af101a] text-white font-medium text-xs hover:bg-[#930010] shadow-sm transition-colors"
                  >
                    <span className="material-symbols-outlined text-sm">login</span>
                    เข้าสู่ระบบด้วย Gmail
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
