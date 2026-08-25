import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Cell
} from 'recharts';

export const SummaryView: React.FC = () => {
  const { 
    monthIncome, 
    monthExpense, 
    netProfit, 
    last7DaysData, 
    transactions,
    categories,
    company
  } = useApp();

  const [timeRange, setTimeRange] = useState<'7days' | 'month'>('7days');

  const formatCurrency = (val: number) => {
    return Math.abs(val).toLocaleString('th-TH');
  };

  // Custom chart tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-xl shadow-xl border border-[#e3e3de] text-xs space-y-1.5 z-50">
          <p className="font-bold text-[#1a1c19] text-sm">{label} ({payload[0]?.payload?.dateStr})</p>
          <div className="flex items-center justify-between gap-4 text-[#795900]">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#fec330]"></span>
              <span>รายรับ:</span>
            </span>
            <span className="font-bold font-display">฿{payload[0]?.value?.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-[#af101a]">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#af101a]"></span>
              <span>รายจ่าย:</span>
            </span>
            <span className="font-bold font-display">฿{payload[1]?.value?.toLocaleString()}</span>
          </div>
          <div className="pt-1 border-t border-[#eeeee9] flex items-center justify-between gap-4 text-[#016619] font-bold">
            <span>กำไรส่วนต่าง:</span>
            <span className="font-display">฿{((payload[0]?.value || 0) - (payload[1]?.value || 0)).toLocaleString()}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-5 pb-10">
      
      {/* 3 Main Stat Cards (Matching Image 10) */}
      <section className="space-y-3.5">
        {/* 1. Monthly Income */}
        <div className="bg-white rounded-2xl shadow-[0px_4px_14px_rgba(0,0,0,0.04)] p-5 border-l-4 border-[#fec330] relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs md:text-sm font-semibold text-[#5b403d]">
                รายรับ (เดือนนี้)
              </span>
              <div className="font-display text-2xl md:text-3xl font-bold text-[#1a1c19] mt-1.5">
                ฿{formatCurrency(monthIncome)}
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#ffdfa0]/40 flex items-center justify-center text-[#795900]">
              <span className="material-symbols-outlined text-[22px]">trending_up</span>
            </div>
          </div>
        </div>

        {/* 2. Monthly Expense */}
        <div className="bg-white rounded-2xl shadow-[0px_4px_14px_rgba(0,0,0,0.04)] p-5 border-l-4 border-[#af101a] relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs md:text-sm font-semibold text-[#5b403d]">
                รายจ่าย (เดือนนี้)
              </span>
              <div className="font-display text-2xl md:text-3xl font-bold text-[#1a1c19] mt-1.5">
                ฿{formatCurrency(monthExpense)}
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#ffdad6] flex items-center justify-center text-[#af101a]">
              <span className="material-symbols-outlined text-[22px]">trending_down</span>
            </div>
          </div>
        </div>

        {/* 3. Net Profit */}
        <div className="bg-white rounded-2xl shadow-[0px_4px_14px_rgba(0,0,0,0.04)] p-5 border-l-4 border-[#016619] relative overflow-hidden bg-gradient-to-r from-white to-[#daffd1]/20">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs md:text-sm font-bold text-[#016619]">
                กำไรสุทธิ
              </span>
              <div className="font-display text-2xl md:text-3xl font-bold text-[#016619] mt-1.5">
                ฿{formatCurrency(netProfit)}
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-[#daffd1] flex items-center justify-center text-[#016619]">
              <span className="material-symbols-filled text-[22px]">account_balance_wallet</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7-Day Bar Chart Section (Exact match to Image 10) */}
      <section className="bg-white rounded-2xl shadow-[0px_4px_14px_rgba(0,0,0,0.04)] p-5 md:p-6 border border-[#e3e3de]/60 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-display text-base md:text-lg font-bold text-[#1a1c19]">
              รายรับ-รายจ่าย 7 วันล่าสุด
            </h2>
            <p className="text-xs text-[#8f6f6c]">เปรียบเทียบยอดขายเนื้อไก่และค่าใช้จ่ายรายวัน</p>
          </div>
          <div className="flex items-center gap-1 bg-[#f4f4ef] p-1 rounded-xl text-xs font-bold">
            <span className="px-2.5 py-1 rounded-lg bg-white shadow-xs text-[#af101a]">7 วัน</span>
          </div>
        </div>

        {/* Chart Container */}
        <div className="w-full h-64 md:h-72 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={last7DaysData}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
              barGap={4}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eeeee9" />
              <XAxis 
                dataKey="dayLabel" 
                tick={{ fill: '#5b403d', fontSize: 12, fontWeight: 500 }}
                axisLine={{ stroke: '#e3e3de' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: '#8f6f6c', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(val) => val >= 1000 ? `${val / 1000}k` : val}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="income" 
                name="รายรับ" 
                fill="#fec330" 
                radius={[6, 6, 0, 0]} 
                maxBarSize={22}
              />
              <Bar 
                dataKey="expense" 
                name="รายจ่าย" 
                fill="#af101a" 
                radius={[6, 6, 0, 0]} 
                maxBarSize={22}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 pt-2 border-t border-[#eeeee9] text-xs font-bold">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#fec330] shadow-xs"></span>
            <span className="text-[#5b403d]">รายรับ</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#af101a] shadow-xs"></span>
            <span className="text-[#5b403d]">รายจ่าย</span>
          </div>
        </div>
      </section>

      {/* Performance Highlights for Poultry Business */}
      <section className="bg-white rounded-2xl shadow-[0px_4px_14px_rgba(0,0,0,0.04)] p-5 border border-[#e3e3de]/60 space-y-3">
        <h3 className="font-display text-sm font-bold text-[#1a1c19] flex items-center gap-2">
          <span className="material-symbols-filled text-[#fec330] text-lg">insights</span>
          <span>ภาพรวมประสิทธิภาพธุรกิจ</span>
        </h3>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-[#fafaf5] border border-[#e3e3de]">
            <div className="text-[#8f6f6c]">อัตรากำไรขั้นต้น (Margin)</div>
            <div className="font-display text-lg font-bold text-[#016619] mt-0.5">
              {monthIncome > 0 ? Math.round((netProfit / monthIncome) * 100) : 36}%
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#fafaf5] border border-[#e3e3de]">
            <div className="text-[#8f6f6c]">ยอดขายเฉลี่ยต่อวัน</div>
            <div className="font-display text-lg font-bold text-[#af101a] mt-0.5">
              ฿{Math.round(monthIncome / 30).toLocaleString('th-TH')}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
