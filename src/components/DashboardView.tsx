import React from 'react';
import { useApp } from '../context/AppContext';
import { Transaction } from '../types';

export const DashboardView: React.FC = () => {
  const {
    currentBalance,
    todayIncome,
    todayExpense,
    incomePercentFromYesterday,
    monthIncome,
    monthExpense,
    salesTargetPercent,
    recentTransactions,
    setActiveTab,
    setQuickAddType,
  } = useApp();

  const handleQuickAdd = (type: 'income' | 'expense') => {
    setQuickAddType(type);
    setActiveTab('add');
  };

  const formatCurrency = (val: number) => {
    return Math.abs(val).toLocaleString('th-TH');
  };

  return (
    <div className="space-y-6 pb-6">
      {/* Big Summary Card (Current Balance) */}
      <section>
        <div className="bg-[#af101a] tactile-bg text-white rounded-2xl shadow-[0px_8px_24px_rgba(175,16,26,0.22)] p-6 md:p-8 flex flex-col relative overflow-hidden transition-all duration-300">
          {/* Decorative Piggy Bank / Savings Icon in background */}
          <span 
            className="material-symbols-filled absolute -bottom-8 -right-4 text-[130px] md:text-[150px] opacity-10 rotate-12 text-white pointer-events-none select-none"
          >
            savings
          </span>

          <div className="relative z-10">
            <h2 className="text-sm md:text-base text-[#ffdad6] opacity-90 mb-1 font-medium flex items-center gap-1.5">
              <span>ยอดคงเหลือปัจจุบัน</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#fec330]"></span>
            </h2>

            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                ฿{formatCurrency(currentBalance)}
              </span>
              <span className="text-base md:text-lg text-[#ffdad6] font-medium opacity-80">
                .00
              </span>
            </div>

            {/* Quick Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-3.5">
              <button
                id="btn-quick-add-income"
                onClick={() => handleQuickAdd('income')}
                className="bg-[#fec330] text-[#6f5100] font-bold text-sm md:text-base px-5 py-2.5 rounded-xl flex items-center gap-1.5 hover:bg-[#ffdfa0] active:scale-95 transition-all shadow-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px] font-bold">add</span>
                <span>รับเงิน</span>
              </button>

              <button
                id="btn-quick-add-expense"
                onClick={() => handleQuickAdd('expense')}
                className="bg-white/20 hover:bg-white/30 text-white font-bold text-sm md:text-base px-5 py-2.5 rounded-xl flex items-center gap-1.5 active:scale-95 transition-all backdrop-blur-sm shadow-xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px] font-bold">remove</span>
                <span>จ่ายเงิน</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Two Smaller Cards (Today's Income / Expense) */}
      <section className="grid grid-cols-2 gap-3 md:gap-4">
        {/* Today's Income */}
        <div 
          onClick={() => { setActiveTab('history'); }}
          className="bg-white rounded-2xl shadow-[0px_4px_14px_rgba(0,0,0,0.04)] p-4 md:p-5 border-l-4 border-[#298030] relative overflow-hidden group hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xs md:text-sm font-semibold text-[#5b403d]">รายรับวันนี้</h3>
            <div className="w-8 h-8 rounded-full bg-[#daffd1] flex items-center justify-center text-[#016619]">
              <span className="material-symbols-filled text-[18px]">arrow_downward</span>
            </div>
          </div>

          <div className="font-display text-xl md:text-2xl text-[#298030] font-bold">
            ฿{formatCurrency(todayIncome)}
          </div>

          <div className="text-xs text-[#8f6f6c] mt-2 flex items-center gap-1">
            <span className="material-symbols-outlined text-[15px] text-[#016619]">trending_up</span>
            <span className="text-[#016619] font-bold">+{incomePercentFromYesterday}%</span>
            <span className="truncate">จากเมื่อวาน</span>
          </div>
        </div>

        {/* Today's Expense */}
        <div 
          onClick={() => { setActiveTab('history'); }}
          className="bg-white rounded-2xl shadow-[0px_4px_14px_rgba(0,0,0,0.04)] p-4 md:p-5 border-l-4 border-[#af101a] relative overflow-hidden group hover:shadow-md transition-all cursor-pointer"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xs md:text-sm font-semibold text-[#5b403d]">รายจ่ายวันนี้</h3>
            <div className="w-8 h-8 rounded-full bg-[#ffdad6] flex items-center justify-center text-[#af101a]">
              <span className="material-symbols-filled text-[18px]">arrow_upward</span>
            </div>
          </div>

          <div className="font-display text-xl md:text-2xl text-[#af101a] font-bold">
            ฿{formatCurrency(todayExpense)}
          </div>

          <div className="text-xs text-[#8f6f6c] mt-2 flex items-center gap-1">
            <span className="material-symbols-outlined text-[15px] text-[#5b403d]">trending_flat</span>
            <span>ปกติ</span>
          </div>
        </div>
      </section>

      {/* Monthly Summary & Sales Target */}
      <section>
        <div className="bg-white rounded-2xl shadow-[0px_4px_14px_rgba(0,0,0,0.04)] p-5 md:p-6 border border-[#e3e3de]/60">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-filled text-[#af101a] text-lg">calendar_month</span>
              <h2 className="font-display text-base md:text-lg font-bold text-[#1a1c19]">สรุปรายเดือน</h2>
            </div>
            <button 
              onClick={() => setActiveTab('summary')}
              className="text-[#af101a] font-semibold text-xs md:text-sm hover:underline flex items-center gap-0.5"
            >
              <span>ดูรายละเอียด</span>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>

          <div className="space-y-4">
            {/* Target Progress Bar */}
            <div>
              <div className="flex justify-between text-xs md:text-sm font-medium mb-1.5">
                <span className="text-[#5b403d]">เป้าหมายยอดขาย (฿500k)</span>
                <span className="font-bold text-[#af101a]">{salesTargetPercent}%</span>
              </div>
              <div className="w-full bg-[#eeeee9] rounded-full h-3 overflow-hidden p-0.5">
                <div 
                  className="bg-[#af101a] h-full rounded-full transition-all duration-500 shadow-xs" 
                  style={{ width: `${Math.min(100, Math.max(10, salesTargetPercent))}%` }}
                ></div>
              </div>
            </div>

            {/* Income and Expense sub-boxes */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="bg-[#fafaf5] rounded-xl p-3.5 border border-[#e3e3de]">
                <div className="text-xs text-[#5b403d] font-medium mb-1 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#016619]"></span>
                  <span>รายรับรวมเดือนนี้</span>
                </div>
                <div className="font-display text-lg md:text-xl font-bold text-[#298030]">
                  ฿{formatCurrency(monthIncome)}
                </div>
              </div>

              <div className="bg-[#fafaf5] rounded-xl p-3.5 border border-[#e3e3de]">
                <div className="text-xs text-[#5b403d] font-medium mb-1 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#af101a]"></span>
                  <span>รายจ่ายรวมเดือนนี้</span>
                </div>
                <div className="font-display text-lg md:text-xl font-bold text-[#af101a]">
                  ฿{formatCurrency(monthExpense)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Transactions List */}
      <section>
        <div className="bg-white rounded-2xl shadow-[0px_4px_14px_rgba(0,0,0,0.04)] p-5 md:p-6 border border-[#e3e3de]/60">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-filled text-[#af101a] text-lg">receipt_long</span>
              <h2 className="font-display text-base md:text-lg font-bold text-[#1a1c19]">รายการล่าสุด</h2>
            </div>
            <button 
              onClick={() => setActiveTab('history')}
              className="text-[#5b403d] hover:text-[#af101a] p-1 rounded-full transition-colors flex items-center"
              title="ดูรายการทั้งหมด"
            >
              <span className="material-symbols-outlined text-[20px]">more_horiz</span>
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {recentTransactions.length === 0 ? (
              <div className="py-8 text-center text-[#8f6f6c] text-sm">
                <span className="material-symbols-outlined text-4xl block mx-auto mb-2 opacity-40">inbox</span>
                ยังไม่มีรายการ กดปุ่ม "+ รับเงิน" หรือ "- จ่ายเงิน" เพื่อเริ่มต้น
              </div>
            ) : (
              recentTransactions.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => setActiveTab('history')}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#fafaf5] hover:bg-[#f4f4ef] transition-colors cursor-pointer border border-transparent hover:border-[#e3e3de]"
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        item.type === 'income' 
                          ? 'bg-[#daffd1] text-[#016619]' 
                          : 'bg-[#ffdad6] text-[#af101a]'
                      }`}
                    >
                      <span className="material-symbols-filled text-[20px]">
                        {item.type === 'income' 
                          ? (item.category.includes('ส่ง') ? 'local_shipping' : 'storefront') 
                          : (item.category.includes('น้ำ') || item.category.includes('ไฟ') ? 'water_drop' : 'local_shipping')}
                      </span>
                    </div>

                    <div>
                      <div className="text-sm font-semibold text-[#1a1c19]">
                        {item.party || item.category}
                      </div>
                      <div className="text-xs text-[#8f6f6c]">
                        {item.note || item.category}
                      </div>
                    </div>
                  </div>

                  <div className={`font-display text-sm md:text-base font-bold ${
                    item.type === 'income' ? 'text-[#298030]' : 'text-[#af101a]'
                  }`}>
                    {item.type === 'income' ? '+' : '-'}฿{formatCurrency(item.amount)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
