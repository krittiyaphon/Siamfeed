import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { TransactionType, TransactionStatus } from '../types';
import { formatDateISO } from '../data/defaultData';
import confetti from 'canvas-confetti';

interface TransactionFormViewProps {
  onClose?: () => void;
  isModal?: boolean;
}

export const TransactionFormView: React.FC<TransactionFormViewProps> = ({ onClose, isModal = false }) => {
  const { addTransaction, categories, quickAddType, setActiveTab } = useApp();

  const [amountStr, setAmountStr] = useState<string>('');
  const [type, setType] = useState<TransactionType>(quickAddType || 'expense');
  const [date, setDate] = useState<string>(formatDateISO(new Date()));
  const [time, setTime] = useState<string>(
    new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', hour12: false })
  );
  const [category, setCategory] = useState<string>('');
  const [party, setParty] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [status, setStatus] = useState<TransactionStatus>('paid');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Synchronize quick add type from context
  useEffect(() => {
    if (quickAddType) {
      setType(quickAddType);
    }
  }, [quickAddType]);

  // Filter categories by type
  const availableCategories = categories.filter(c => c.type === type);

  // Set default category when type changes
  useEffect(() => {
    const cats = categories.filter(c => c.type === type);
    if (cats.length > 0) {
      setCategory(cats[0].name);
    }
  }, [type, categories]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amountStr.replace(/,/g, ''));
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('กรุณากรอกจำนวนเงินให้ถูกต้อง');
      return;
    }

    if (!category) {
      alert('กรุณาเลือกหมวดหมู่');
      return;
    }

    setIsSubmitting(true);
    try {
      await addTransaction({
        amount: parsedAmount,
        type,
        category,
        date,
        time,
        party: party.trim() || undefined,
        note: note.trim() || undefined,
        status,
      });

      // Joyful confetti for big wholesale income
      if (type === 'income' && parsedAmount >= 10000) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      // Reset or return to dashboard
      setAmountStr('');
      setNote('');
      setParty('');
      if (onClose) {
        onClose();
      } else {
        setActiveTab('dashboard');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      setActiveTab('dashboard');
    }
  };

  return (
    <div className="max-w-xl mx-auto pb-10">
      {/* Header if embedded as full view */}
      {!isModal && (
        <div className="flex items-center justify-between py-2 mb-4">
          <button 
            onClick={handleClose}
            className="text-[#5b403d] hover:bg-[#eeeee9] p-2 rounded-full transition-colors active:scale-95 flex items-center"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
          <h1 className="font-display text-xl font-bold text-[#af101a] text-center flex-1">
            เพิ่มรายการใหม่
          </h1>
          <div className="w-10"></div>
        </div>
      )}

      {/* Main Glass Form Card */}
      <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-[#e3e3de] p-6 md:p-8 space-y-6">
        
        {/* Amount Hero Input */}
        <div className="flex flex-col items-center border-b border-[#e3e3de] pb-6">
          <label htmlFor="amount-input" className="text-xs md:text-sm font-semibold text-[#5b403d] uppercase tracking-wider mb-2">
            จำนวนเงิน (บาท)
          </label>
          <div className="flex items-center justify-center relative w-full max-w-sm">
            <span className="font-display text-3xl font-bold text-[#5b403d] absolute left-4 select-none">
              ฿
            </span>
            <input 
              id="amount-input"
              type="number"
              step="any"
              min="0"
              required
              autoFocus
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
              placeholder="0.00"
              className="w-full bg-[#fafaf5] border-2 border-[#e4beba] rounded-2xl py-4 pl-12 pr-4 text-center font-display text-3xl md:text-4xl font-bold text-[#af101a] placeholder-[#8f6f6c]/40 focus:ring-4 focus:ring-[#ffdad6] focus:border-[#af101a] outline-none transition-all shadow-inner"
            />
          </div>
        </div>

        {/* Transaction Type Toggle (Income / Expense) */}
        <div className="space-y-2">
          <label className="text-xs md:text-sm font-semibold text-[#5b403d]">
            ประเภทรายการ
          </label>
          <div className="grid grid-cols-2 gap-2 bg-[#f4f4ef] rounded-xl p-1.5 border border-[#e3e3de]">
            {/* Expense Tab */}
            <button
              type="button"
              id="toggle-expense"
              onClick={() => setType('expense')}
              className={`py-3 px-4 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                type === 'expense'
                  ? 'bg-[#af101a] text-white shadow-md'
                  : 'text-[#5b403d] hover:bg-white/60'
              }`}
            >
              <span className="material-symbols-filled text-base">arrow_downward</span>
              <span>รายจ่าย</span>
            </button>

            {/* Income Tab */}
            <button
              type="button"
              id="toggle-income"
              onClick={() => setType('income')}
              className={`py-3 px-4 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                type === 'income'
                  ? 'bg-[#298030] text-white shadow-md'
                  : 'text-[#5b403d] hover:bg-white/60'
              }`}
            >
              <span className="material-symbols-filled text-base">arrow_upward</span>
              <span>รายรับ</span>
            </button>
          </div>
        </div>

        {/* Date and Time Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="tx-date" className="text-xs md:text-sm font-semibold text-[#5b403d] flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">calendar_today</span>
              <span>วันที่</span>
            </label>
            <input 
              id="tx-date"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-[#fafaf5] border border-[#8f6f6c]/40 rounded-xl py-3 px-3.5 text-sm text-[#1a1c19] focus:ring-2 focus:ring-[#af101a] focus:border-[#af101a] outline-none shadow-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="tx-time" className="text-xs md:text-sm font-semibold text-[#5b403d] flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">schedule</span>
              <span>เวลา</span>
            </label>
            <input 
              id="tx-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full bg-[#fafaf5] border border-[#8f6f6c]/40 rounded-xl py-3 px-3.5 text-sm text-[#1a1c19] focus:ring-2 focus:ring-[#af101a] focus:border-[#af101a] outline-none shadow-xs"
            />
          </div>
        </div>

        {/* Category Dropdown */}
        <div className="space-y-1.5">
          <label htmlFor="tx-category" className="text-xs md:text-sm font-semibold text-[#5b403d] flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">category</span>
            <span>หมวดหมู่</span>
          </label>
          <div className="relative">
            <select
              id="tx-category"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#fafaf5] border border-[#8f6f6c]/40 rounded-xl py-3 pl-4 pr-10 text-sm text-[#1a1c19] appearance-none focus:ring-2 focus:ring-[#af101a] focus:border-[#af101a] outline-none shadow-xs cursor-pointer font-medium"
            >
              <option value="" disabled>เลือกหมวดหมู่...</option>
              {availableCategories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#5b403d] pointer-events-none">
              arrow_drop_down
            </span>
          </div>
        </div>

        {/* Customer / Party / Invoice Name */}
        <div className="space-y-1.5">
          <label htmlFor="tx-party" className="text-xs md:text-sm font-semibold text-[#5b403d] flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">storefront</span>
            <span>คู่ค้า / ลูกค้า / ร้านค้า (ถ้ามี)</span>
          </label>
          <input 
            id="tx-party"
            type="text"
            placeholder="เช่น ร้านเจ๊น้อย ตลาดไท, ปั๊มน้ำมัน, โรงงาน"
            value={party}
            onChange={(e) => setParty(e.target.value)}
            className="w-full bg-[#fafaf5] border border-[#8f6f6c]/40 rounded-xl py-3 px-3.5 text-sm text-[#1a1c19] placeholder-[#8f6f6c]/50 focus:ring-2 focus:ring-[#af101a] focus:border-[#af101a] outline-none shadow-xs"
          />
        </div>

        {/* Notes Textarea */}
        <div className="space-y-1.5">
          <label htmlFor="tx-note" className="text-xs md:text-sm font-semibold text-[#5b403d] flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">notes</span>
            <span>โน้ต / หมายเหตุ</span>
          </label>
          <textarea
            id="tx-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="ระบุรายละเอียดเพิ่มเติม เช่น จำนวนกิโลกรัม, บิลเลขที่..."
            className="w-full bg-[#fafaf5] border border-[#8f6f6c]/40 rounded-xl py-3 px-3.5 text-sm text-[#1a1c19] placeholder-[#8f6f6c]/50 focus:ring-2 focus:ring-[#af101a] focus:border-[#af101a] outline-none shadow-xs resize-none"
          ></textarea>
        </div>

        {/* Status selector (Paid vs Pending) */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#fafaf5] border border-[#e3e3de]">
          <div className="text-xs md:text-sm font-medium text-[#5b403d]">
            สถานะการชำระเงิน
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStatus('paid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                status === 'paid'
                  ? 'bg-[#daffd1] text-[#005312] border border-[#82db7e]'
                  : 'bg-white text-[#5b403d] border border-[#e3e3de]'
              }`}
            >
              ✓ ชำระแล้ว
            </button>
            <button
              type="button"
              onClick={() => setStatus('pending')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                status === 'pending'
                  ? 'bg-[#ffdad6] text-[#93000a] border border-[#e4beba]'
                  : 'bg-white text-[#5b403d] border border-[#e3e3de]'
              }`}
            >
              ⏳ ค้างชำระ
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            id="btn-save-transaction"
            disabled={isSubmitting}
            className="w-full bg-[#af101a] hover:bg-[#930010] text-white font-display text-base md:text-lg font-bold py-4 rounded-xl shadow-[0px_8px_20px_rgba(175,16,26,0.25)] active:scale-[0.98] transition-all flex justify-center items-center gap-2 group cursor-pointer disabled:opacity-50"
          >
            <span className="material-symbols-filled text-xl group-hover:scale-110 transition-transform">
              save
            </span>
            <span>{isSubmitting ? 'กำลังบันทึก...' : 'บันทึกข้อมูล'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
