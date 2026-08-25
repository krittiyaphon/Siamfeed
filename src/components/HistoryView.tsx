import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Transaction } from '../types';
import { formatDateISO } from '../data/defaultData';

export const HistoryView: React.FC = () => {
  const {
    transactions,
    deleteTransaction,
    updateTransaction,
    historySearch,
    setHistorySearch,
    historyFilter,
    setHistoryFilter,
    categories,
  } = useApp();

  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editAmount, setEditAmount] = useState('');
  const [editNote, setEditNote] = useState('');
  const [editParty, setEditParty] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editStatus, setEditStatus] = useState<'paid' | 'pending'>('paid');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all');

  const todayStr = useMemo(() => formatDateISO(new Date()), []);
  const yesterdayStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return formatDateISO(d);
  }, []);

  // Filter transactions
  const filteredList = useMemo(() => {
    return transactions.filter((t) => {
      // Type filter
      if (historyFilter === 'income' && t.type !== 'income') return false;
      if (historyFilter === 'expense' && t.type !== 'expense') return false;
      if (historyFilter === 'pending' && t.status !== 'pending') return false;

      // Category filter
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;

      // Search keyword
      if (historySearch.trim()) {
        const q = historySearch.toLowerCase();
        const partyMatch = t.party?.toLowerCase().includes(q);
        const catMatch = t.category?.toLowerCase().includes(q);
        const noteMatch = t.note?.toLowerCase().includes(q);
        const invMatch = t.invoiceNo?.toLowerCase().includes(q);
        const amountMatch = t.amount.toString().includes(q);
        return partyMatch || catMatch || noteMatch || invMatch || amountMatch;
      }

      return true;
    });
  }, [transactions, historyFilter, categoryFilter, historySearch]);

  // Group by date
  const groupedTransactions = useMemo(() => {
    const groups: { [key: string]: { label: string; items: Transaction[] } } = {};

    filteredList.forEach((t) => {
      let label = t.date;
      if (t.date === todayStr) {
        label = 'วันนี้';
      } else if (t.date === yesterdayStr) {
        label = 'เมื่อวาน';
      } else {
        // Format to Thai Date e.g. "25 ส.ค. 2569"
        try {
          const parts = t.date.split('-');
          const year = parseInt(parts[0]) + 543;
          const monthIndex = parseInt(parts[1]) - 1;
          const day = parseInt(parts[2]);
          const thaiMonths = [
            'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
            'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
          ];
          label = `${day} ${thaiMonths[monthIndex] || ''} ${year}`;
        } catch {
          label = t.date;
        }
      }

      if (!groups[label]) {
        groups[label] = { label, items: [] };
      }
      groups[label].items.push(t);
    });

    return Object.values(groups);
  }, [filteredList, todayStr, yesterdayStr]);

  const handleOpenEdit = (tx: Transaction) => {
    setSelectedTx(tx);
    setEditAmount(tx.amount.toString());
    setEditNote(tx.note || '');
    setEditParty(tx.party || '');
    setEditCategory(tx.category);
    setEditStatus(tx.status);
    setIsEditing(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedTx) return;
    const num = parseFloat(editAmount);
    if (isNaN(num) || num <= 0) {
      alert('จำนวนเงินไม่ถูกต้อง');
      return;
    }
    await updateTransaction(selectedTx.id, {
      amount: num,
      note: editNote.trim() || undefined,
      party: editParty.trim() || undefined,
      category: editCategory,
      status: editStatus,
    });
    setIsEditing(false);
    setSelectedTx(null);
  };

  const handleDelete = async (id: string) => {
    if (confirm('คุณต้องการลบรายการนี้ใช่หรือไม่?')) {
      await deleteTransaction(id);
      setIsEditing(false);
      setSelectedTx(null);
    }
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Top Search & Filter Bar */}
      <section className="sticky top-16 bg-[#fafaf5]/95 backdrop-blur-md pt-2 pb-3 z-20 space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#8f6f6c]">
              search
            </span>
            <input 
              type="text"
              value={historySearch}
              onChange={(e) => setHistorySearch(e.target.value)}
              placeholder="ค้นหารายการ (ชื่อร้าน, สินค้า, จำนวนเงิน)..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#e4beba] rounded-xl font-medium text-sm text-[#1a1c19] focus:outline-none focus:border-[#af101a] focus:ring-2 focus:ring-[#ffdad6] transition-all placeholder:text-[#8f6f6c]/50 shadow-xs"
            />
            {historySearch && (
              <button 
                onClick={() => setHistorySearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8f6f6c] hover:text-[#af101a]"
              >
                ✕
              </button>
            )}
          </div>

          <button 
            onClick={() => setShowFilterModal(true)}
            className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-center transition-colors shadow-xs cursor-pointer ${
              categoryFilter !== 'all'
                ? 'bg-[#af101a] text-white border-[#af101a]'
                : 'bg-white border-[#e4beba] text-[#5b403d] hover:bg-[#f4f4ef]'
            }`}
            title="ตัวกรองขั้นสูง"
          >
            <span className="material-symbols-outlined text-[20px]">filter_list</span>
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
          <button
            onClick={() => setHistoryFilter('all')}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs cursor-pointer ${
              historyFilter === 'all'
                ? 'bg-[#af101a] text-white shadow-sm'
                : 'bg-white border border-[#e4beba] text-[#5b403d] hover:bg-[#f4f4ef]'
            }`}
          >
            ทั้งหมด ({transactions.length})
          </button>

          <button
            onClick={() => setHistoryFilter('income')}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs cursor-pointer ${
              historyFilter === 'income'
                ? 'bg-[#298030] text-white shadow-sm'
                : 'bg-white border border-[#e4beba] text-[#5b403d] hover:bg-[#f4f4ef]'
            }`}
          >
            รายรับ
          </button>

          <button
            onClick={() => setHistoryFilter('expense')}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs cursor-pointer ${
              historyFilter === 'expense'
                ? 'bg-[#af101a] text-white shadow-sm'
                : 'bg-white border border-[#e4beba] text-[#5b403d] hover:bg-[#f4f4ef]'
            }`}
          >
            รายจ่าย
          </button>

          <button
            onClick={() => setHistoryFilter('pending')}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs cursor-pointer ${
              historyFilter === 'pending'
                ? 'bg-[#795900] text-white shadow-sm'
                : 'bg-white border border-[#e4beba] text-[#5b403d] hover:bg-[#f4f4ef]'
            }`}
          >
            ค้างชำระ
          </button>
        </div>
      </section>

      {/* Filter modal */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#e3e3de] pb-3">
              <h3 className="font-bold text-base text-[#1a1c19]">กรองตามหมวดหมู่</h3>
              <button 
                onClick={() => setShowFilterModal(false)}
                className="text-[#8f6f6c] hover:text-[#af101a]"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1.5 max-h-60 overflow-y-auto">
              <button
                onClick={() => { setCategoryFilter('all'); setShowFilterModal(false); }}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium ${
                  categoryFilter === 'all' ? 'bg-[#ffdad6] text-[#af101a] font-bold' : 'hover:bg-[#f4f4ef]'
                }`}
              >
                ทุกหมวดหมู่
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { setCategoryFilter(c.name); setShowFilterModal(false); }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium flex items-center justify-between ${
                    categoryFilter === c.name ? 'bg-[#ffdad6] text-[#af101a] font-bold' : 'hover:bg-[#f4f4ef]'
                  }`}
                >
                  <span>{c.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    c.type === 'income' ? 'bg-[#daffd1] text-[#016619]' : 'bg-[#ffdad6] text-[#af101a]'
                  }`}>
                    {c.type === 'income' ? 'รับ' : 'จ่าย'}
                  </span>
                </button>
              ))}
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={() => { setCategoryFilter('all'); setShowFilterModal(false); }}
                className="flex-1 py-2 text-xs text-[#5b403d] border border-[#e3e3de] rounded-xl hover:bg-[#f4f4ef]"
              >
                ล้างตัวกรอง
              </button>
              <button
                onClick={() => setShowFilterModal(false)}
                className="flex-1 py-2 text-xs bg-[#af101a] text-white rounded-xl font-bold hover:bg-[#930010]"
              >
                ตกลง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transaction List grouped by date */}
      {groupedTransactions.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center text-[#8f6f6c] shadow-xs border border-[#e3e3de]">
          <span className="material-symbols-outlined text-5xl block mx-auto mb-2 opacity-30 text-[#af101a]">
            search_off
          </span>
          <p className="font-bold text-base text-[#1a1c19]">ไม่พบรายการที่ค้นหา</p>
          <p className="text-xs mt-1">ลองเปลี่ยนคำค้นหา หรือเลือกตัวกรอง "ทั้งหมด"</p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedTransactions.map((group) => (
            <div key={group.label} className="space-y-2.5">
              <h2 className="text-xs md:text-sm font-bold text-[#5b403d] uppercase tracking-wider pl-1">
                {group.label}
              </h2>

              <div className="space-y-2.5">
                {group.items.map((tx) => {
                  const isIncome = tx.type === 'income';
                  const isPending = tx.status === 'pending';

                  return (
                    <div
                      key={tx.id}
                      onClick={() => handleOpenEdit(tx)}
                      className={`bg-white rounded-2xl p-4 flex items-center gap-3.5 shadow-[0px_4px_12px_rgba(0,0,0,0.04)] relative overflow-hidden active:scale-[0.99] hover:shadow-md transition-all cursor-pointer border border-[#e3e3de]/50 ${
                        isPending ? 'opacity-85' : ''
                      }`}
                    >
                      {/* Left vertical accent color bar */}
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                          isPending
                            ? 'bg-[#8f6f6c]'
                            : isIncome
                            ? 'bg-[#016619]'
                            : 'bg-[#af101a]'
                        }`}
                      ></div>

                      {/* Icon */}
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                          isPending
                            ? 'bg-[#eeeee9] text-[#5b403d]'
                            : isIncome
                            ? 'bg-[#daffd1] text-[#016619]'
                            : 'bg-[#ffdad6] text-[#af101a]'
                        }`}
                      >
                        <span className="material-symbols-filled text-[22px]">
                          {tx.category.includes('ส่ง') || tx.category.includes('ขนส่ง')
                            ? 'local_shipping'
                            : tx.category.includes('น้ำ') || tx.category.includes('ไฟ')
                            ? 'water_drop'
                            : tx.category.includes('อาหาร')
                            ? 'grass'
                            : isIncome
                            ? 'storefront'
                            : 'inventory_2'}
                        </span>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm md:text-base text-[#1a1c19] truncate">
                          {tx.party || tx.category}
                        </p>
                        <div className="text-xs text-[#8f6f6c] flex items-center gap-2 mt-0.5 flex-wrap">
                          {tx.time && (
                            <span className="flex items-center gap-0.5">
                              <span className="material-symbols-outlined text-[13px]">schedule</span>
                              {tx.time}
                            </span>
                          )}
                          {tx.invoiceNo && (
                            <span className="flex items-center gap-0.5 bg-[#f4f4ef] px-1.5 py-0.5 rounded text-[11px]">
                              <span className="material-symbols-outlined text-[12px]">receipt_long</span>
                              {tx.invoiceNo}
                            </span>
                          )}
                          {tx.note && !tx.invoiceNo && (
                            <span className="truncate max-w-[150px]">{tx.note}</span>
                          )}
                          {isPending && (
                            <span className="px-2 py-0.5 bg-[#eeeee9] text-[#5b403d] rounded-full text-[10px] font-bold">
                              รอชำระ
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Amount */}
                      <div className="text-right shrink-0">
                        <p
                          className={`font-display text-base md:text-lg font-bold ${
                            isPending
                              ? 'text-[#5b403d]'
                              : isIncome
                              ? 'text-[#016619]'
                              : 'text-[#af101a]'
                          }`}
                        >
                          {isIncome ? '+' : '-'}฿{tx.amount.toLocaleString('th-TH')}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit / Detail Modal Sheet */}
      {isEditing && selectedTx && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#e3e3de] pb-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-filled text-[#af101a]">edit_document</span>
                <h3 className="font-bold text-base text-[#1a1c19]">รายละเอียด / แก้ไขรายการ</h3>
              </div>
              <button 
                onClick={() => { setIsEditing(false); setSelectedTx(null); }}
                className="text-[#8f6f6c] hover:text-[#af101a] p-1"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#5b403d]">จำนวนเงิน (บาท)</label>
                <input 
                  type="number"
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                  className="w-full mt-1 bg-[#fafaf5] border border-[#e4beba] rounded-xl p-3 text-xl font-bold text-[#af101a]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#5b403d]">ชื่อคู่ค้า / ลูกค้า / ร้านค้า</label>
                <input 
                  type="text"
                  value={editParty}
                  onChange={(e) => setEditParty(e.target.value)}
                  className="w-full mt-1 bg-[#fafaf5] border border-[#e4beba] rounded-xl p-2.5 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#5b403d]">หมวดหมู่</label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="w-full mt-1 bg-[#fafaf5] border border-[#e4beba] rounded-xl p-2.5 text-sm font-medium"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name} ({c.type === 'income' ? 'รายรับ' : 'รายจ่าย'})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#5b403d]">สถานะ</label>
                <div className="flex gap-2 mt-1">
                  <button
                    type="button"
                    onClick={() => setEditStatus('paid')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                      editStatus === 'paid' ? 'bg-[#daffd1] text-[#016619] border border-[#82db7e]' : 'bg-[#fafaf5] text-[#5b403d]'
                    }`}
                  >
                    ✓ ชำระแล้ว
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditStatus('pending')}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold ${
                      editStatus === 'pending' ? 'bg-[#ffdad6] text-[#93000a] border border-[#e4beba]' : 'bg-[#fafaf5] text-[#5b403d]'
                    }`}
                  >
                    ⏳ รอชำระ
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#5b403d]">โน้ต / หมายเหตุ</label>
                <textarea 
                  rows={2}
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  className="w-full mt-1 bg-[#fafaf5] border border-[#e4beba] rounded-xl p-2.5 text-sm"
                ></textarea>
              </div>
            </div>

            <div className="pt-3 border-t border-[#e3e3de] flex gap-2">
              <button
                type="button"
                onClick={() => handleDelete(selectedTx.id)}
                className="py-2.5 px-4 bg-[#ffdad6] hover:bg-[#ffb3ac] text-[#ba1a1a] rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors"
              >
                <span className="material-symbols-outlined text-base">delete</span>
                ลบ
              </button>

              <button
                type="button"
                onClick={handleSaveEdit}
                className="flex-1 py-2.5 bg-[#af101a] hover:bg-[#930010] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1 shadow-md transition-colors"
              >
                <span className="material-symbols-outlined text-base">save</span>
                บันทึกการแก้ไข
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
