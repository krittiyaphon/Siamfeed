import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CategoryItem } from '../types';

export const SettingsView: React.FC = () => {
  const {
    company,
    updateCompany,
    categories,
    addCategory,
    clearAllData,
    resetDemoData,
    user,
    handleGoogleLogin,
    handleGoogleLogout,
    transactions,
    showToast
  } = useApp();

  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showDangerModal, setShowDangerModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  // Company Form state
  const [compName, setCompName] = useState(company.name);
  const [compNameEn, setCompNameEn] = useState(company.nameEn);
  const [compBranch, setCompBranch] = useState(company.branch);
  const [compPhone, setCompPhone] = useState(company.phone);
  const [compTaxId, setCompTaxId] = useState(company.taxId);
  const [compTarget, setCompTarget] = useState(company.targetSalesMonthly.toString());

  // New category form
  const [newCatName, setNewCatName] = useState('');
  const [newCatType, setNewCatType] = useState<'income' | 'expense'>('income');

  const handleSaveCompany = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompany({
      name: compName,
      nameEn: compNameEn,
      branch: compBranch,
      phone: compPhone,
      taxId: compTaxId,
      targetSalesMonthly: parseFloat(compTarget) || 500000,
    });
    setShowCompanyModal(false);
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const newCat: CategoryItem = {
      id: 'cat_' + Date.now(),
      name: newCatName.trim(),
      type: newCatType,
      icon: newCatType === 'income' ? 'payments' : 'shopping_bag',
      color: newCatType === 'income' ? '#016619' : '#af101a',
    };
    addCategory(newCat);
    setNewCatName('');
  };

  const exportCSV = () => {
    if (transactions.length === 0) {
      alert('ไม่มีข้อมูลสำหรับส่งออก');
      return;
    }
    const headers = ['วันที่', 'เวลา', 'ประเภท', 'หมวดหมู่', 'คู่ค้า/ลูกค้า', 'จำนวนเงิน', 'สถานะ', 'หมายเหตุ'];
    const rows = transactions.map(t => [
      t.date,
      t.time || '',
      t.type === 'income' ? 'รายรับ' : 'รายจ่าย',
      t.category,
      t.party || '',
      t.amount,
      t.status === 'paid' ? 'ชำระแล้ว' : 'ค้างชำระ',
      `"${(t.note || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `KaiNumChok_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('ดาวน์โหลดรายงาน CSV เรียบร้อยแล้ว');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Company Info Card (Exact match to Image 5) */}
      <section>
        <div className="bg-white rounded-2xl p-5 shadow-[0px_4px_14px_rgba(0,0,0,0.04)] border border-[#e3e3de] flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#fafaf5] border border-[#e3e3de] flex items-center justify-center shrink-0">
            <span className="material-symbols-filled text-2xl text-[#af101a]">storefront</span>
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="font-display font-bold text-base md:text-lg text-[#1a1c19] truncate">
              {company.nameEn || 'Lucky Chicken Co., Ltd.'}
            </h2>
            <p className="text-xs text-[#8f6f6c]">ข้อมูลบริษัท • {company.name} ({company.branch})</p>
          </div>

          <button 
            onClick={() => setShowCompanyModal(true)}
            className="p-2.5 rounded-full hover:bg-[#fafaf5] text-[#5b403d] transition-colors active:scale-95"
            title="แก้ไขข้อมูลบริษัท"
          >
            <span className="material-symbols-outlined text-[20px]">edit</span>
          </button>
        </div>
      </section>

      {/* Main Settings Group (Exact match to Image 5) */}
      <section className="bg-white rounded-2xl overflow-hidden shadow-[0px_4px_14px_rgba(0,0,0,0.04)] border border-[#e3e3de]">
        {/* 1. Category Management */}
        <button 
          onClick={() => setShowCategoryModal(true)}
          className="w-full flex items-center gap-4 p-4.5 hover:bg-[#fafaf5] transition-colors text-left border-b border-[#e3e3de]/60 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-[#fec330] flex items-center justify-center shrink-0 text-[#6f5100]">
            <span className="material-symbols-outlined text-[20px]">category</span>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-[#1a1c19]">หมวดหมู่รายรับ/รายจ่าย</h3>
            <p className="text-xs text-[#8f6f6c]">จัดการหมวดหมู่ของธุรกรรมธุรกิจไก่</p>
          </div>
          <span className="material-symbols-outlined text-[#8f6f6c]">chevron_right</span>
        </button>

        {/* 2. Export Data */}
        <button 
          onClick={() => setShowExportModal(true)}
          className="w-full flex items-center gap-4 p-4.5 hover:bg-[#fafaf5] transition-colors text-left border-b border-[#e3e3de]/60 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-[#298030] text-white flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]">download</span>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-[#1a1c19]">ส่งออกข้อมูล</h3>
            <p className="text-xs text-[#8f6f6c]">ส่งออกรายงานเป็น Excel, CSV หรือพิมพ์เอกสาร</p>
          </div>
          <span className="material-symbols-outlined text-[#8f6f6c]">chevron_right</span>
        </button>

        {/* 3. Notifications */}
        <div className="w-full flex items-center gap-4 p-4.5 text-left border-b border-[#e3e3de]/60">
          <div className="w-10 h-10 rounded-full bg-[#eeeee9] flex items-center justify-center shrink-0 text-[#5b403d]">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-[#1a1c19]">การแจ้งเตือนยอดขาย</h3>
            <p className="text-xs text-[#8f6f6c]">แจ้งเตือนเมื่อยอดขายถึง 75% และครบเป้าหมาย</p>
          </div>
          <span className="px-2 py-0.5 bg-[#daffd1] text-[#005312] rounded-full text-[11px] font-bold">เปิดใช้งาน</span>
        </div>

        {/* 4. Security & Firebase / Gmail Sign In */}
        <div className="w-full flex items-center gap-4 p-4.5 text-left">
          <div className="w-10 h-10 rounded-full bg-[#ffdad6] flex items-center justify-center shrink-0 text-[#af101a]">
            <span className="material-symbols-outlined text-[20px]">security</span>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-[#1a1c19]">การเชื่อมต่อระบบ & Firebase</h3>
            <p className="text-xs text-[#8f6f6c]">
              {user ? `เข้าสู่ระบบด้วย ${user.email}` : 'โปรเจกต์ KaiNumChock-Server'}
            </p>
          </div>
          {user ? (
            <button 
              onClick={handleGoogleLogout}
              className="px-3 py-1 bg-[#ffdad6] hover:bg-[#ffb3ac] text-[#ba1a1a] text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              ออกจากระบบ
            </button>
          ) : (
            <button 
              onClick={handleGoogleLogin}
              className="px-3 py-1 bg-[#af101a] hover:bg-[#930010] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              Sign In Gmail
            </button>
          )}
        </div>
      </section>

      {/* Danger Zone (Exact match to Image 5) */}
      <section className="bg-[#ffdad6] rounded-2xl p-5 border border-[#e4beba]">
        <h3 className="font-display font-bold text-base text-[#93000a] mb-1">
          พื้นที่อันตราย
        </h3>
        <p className="text-xs text-[#93000a]/90 mb-4 leading-relaxed">
          การล้างข้อมูลจะลบรายการที่บันทึกไว้ทั้งหมดและไม่สามารถกู้คืนกลับมาได้ กรุณาตรวจสอบให้แน่ใจ
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button 
            onClick={() => setShowDangerModal(true)}
            className="flex-1 py-3 px-4 bg-[#ba1a1a] text-white rounded-xl text-xs md:text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#93000a] active:scale-95 transition-all shadow-sm cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">delete_forever</span>
            <span>ล้างข้อมูลทั้งหมด</span>
          </button>

          <button 
            onClick={resetDemoData}
            className="py-3 px-4 bg-white/70 hover:bg-white text-[#93000a] border border-[#ba1a1a]/30 rounded-xl text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            <span>โหลดข้อมูลตัวอย่าง</span>
          </button>
        </div>
      </section>

      {/* Version */}
      <div className="text-center pt-2">
        <p className="text-xs font-medium text-[#8f6f6c]">
          ไก่นำโชค • เวอร์ชั่น 1.0.0
        </p>
        <p className="text-[10px] text-[#8f6f6c]/60 mt-0.5">
          Kai Num Chok Chicken Company • KaiNumChock-Server
        </p>
      </div>

      {/* Edit Company Modal */}
      {showCompanyModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#e3e3de] pb-3">
              <h3 className="font-bold text-base text-[#1a1c19]">แก้ไขข้อมูลบริษัท</h3>
              <button onClick={() => setShowCompanyModal(false)} className="text-[#8f6f6c] hover:text-[#af101a]">✕</button>
            </div>

            <form onSubmit={handleSaveCompany} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-[#5b403d]">ชื่อบริษัท (ไทย)</label>
                <input 
                  type="text" 
                  value={compName} 
                  onChange={e => setCompName(e.target.value)}
                  className="w-full mt-1 bg-[#fafaf5] border border-[#e4beba] rounded-xl p-2.5 text-sm"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#5b403d]">ชื่อบริษัท (อังกฤษ)</label>
                <input 
                  type="text" 
                  value={compNameEn} 
                  onChange={e => setCompNameEn(e.target.value)}
                  className="w-full mt-1 bg-[#fafaf5] border border-[#e4beba] rounded-xl p-2.5 text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#5b403d]">สาขา / ที่ตั้ง</label>
                <input 
                  type="text" 
                  value={compBranch} 
                  onChange={e => setCompBranch(e.target.value)}
                  className="w-full mt-1 bg-[#fafaf5] border border-[#e4beba] rounded-xl p-2.5 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#5b403d]">เบอร์โทร</label>
                  <input 
                    type="text" 
                    value={compPhone} 
                    onChange={e => setCompPhone(e.target.value)}
                    className="w-full mt-1 bg-[#fafaf5] border border-[#e4beba] rounded-xl p-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#5b403d]">เป้าหมายยอดขาย/เดือน (฿)</label>
                  <input 
                    type="number" 
                    value={compTarget} 
                    onChange={e => setCompTarget(e.target.value)}
                    className="w-full mt-1 bg-[#fafaf5] border border-[#e4beba] rounded-xl p-2.5 text-sm font-bold text-[#af101a]"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#e3e3de] flex gap-2">
                <button 
                  type="button" 
                  onClick={() => setShowCompanyModal(false)}
                  className="flex-1 py-2.5 text-xs text-[#5b403d] border border-[#e3e3de] rounded-xl hover:bg-[#fafaf5]"
                >
                  ยกเลิก
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-2.5 bg-[#af101a] text-white text-xs font-bold rounded-xl hover:bg-[#930010]"
                >
                  บันทึก
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Management Modal */}
      {showCategoryModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#e3e3de] pb-3">
              <h3 className="font-bold text-base text-[#1a1c19]">หมวดหมู่รายรับ/รายจ่าย</h3>
              <button onClick={() => setShowCategoryModal(false)} className="text-[#8f6f6c] hover:text-[#af101a]">✕</button>
            </div>

            {/* Add New Category */}
            <form onSubmit={handleCreateCategory} className="bg-[#fafaf5] p-3.5 rounded-2xl border border-[#e3e3de] space-y-2.5">
              <div className="text-xs font-bold text-[#5b403d]">เพิ่มหมวดหมู่ใหม่</div>
              <div className="flex gap-2">
                <input 
                  type="text"
                  placeholder="ชื่อหมวดหมู่ เช่น ไก่ต้มน้ำปลา..."
                  value={newCatName}
                  onChange={e => setNewCatName(e.target.value)}
                  className="flex-1 bg-white border border-[#e4beba] rounded-xl px-3 py-2 text-xs"
                  required
                />
                <select
                  value={newCatType}
                  onChange={e => setNewCatType(e.target.value as any)}
                  className="bg-white border border-[#e4beba] rounded-xl px-2 py-2 text-xs font-bold"
                >
                  <option value="income">รายรับ</option>
                  <option value="expense">รายจ่าย</option>
                </select>
                <button 
                  type="submit"
                  className="px-3 py-2 bg-[#af101a] text-white rounded-xl text-xs font-bold hover:bg-[#930010]"
                >
                  เพิ่ม
                </button>
              </div>
            </form>

            {/* Categories List */}
            <div className="space-y-1.5 max-h-64 overflow-y-auto">
              {categories.map((c) => (
                <div key={c.id} className="flex items-center justify-between p-2.5 rounded-xl bg-[#fafaf5] border border-[#eeeee9]">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-filled text-[#5b403d] text-base">{c.icon}</span>
                    <span className="text-xs font-semibold text-[#1a1c19]">{c.name}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    c.type === 'income' ? 'bg-[#daffd1] text-[#016619]' : 'bg-[#ffdad6] text-[#af101a]'
                  }`}>
                    {c.type === 'income' ? 'รายรับ' : 'รายจ่าย'}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button 
                onClick={() => setShowCategoryModal(false)}
                className="w-full py-2.5 bg-[#af101a] text-white text-xs font-bold rounded-xl"
              >
                เสร็จสิ้น
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#e3e3de] pb-3">
              <h3 className="font-bold text-base text-[#1a1c19]">ส่งออกข้อมูลรายงาน</h3>
              <button onClick={() => setShowExportModal(false)} className="text-[#8f6f6c] hover:text-[#af101a]">✕</button>
            </div>

            <p className="text-xs text-[#5b403d]">
              ดาวน์โหลดบันทึกรายรับรายจ่ายทั้งหมด ({transactions.length} รายการ) เป็นไฟล์ CSV สำหรับนำไปเปิดใน Microsoft Excel หรือ Google Sheets
            </p>

            <div className="space-y-2">
              <button 
                onClick={() => { exportCSV(); setShowExportModal(false); }}
                className="w-full py-3 bg-[#298030] hover:bg-[#016619] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">table_view</span>
                <span>ส่งออกไฟล์ Excel / CSV</span>
              </button>

              <button 
                onClick={() => { window.print(); setShowExportModal(false); }}
                className="w-full py-3 bg-[#fafaf5] hover:bg-[#eeeee9] text-[#1a1c19] border border-[#e3e3de] rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">print</span>
                <span>พิมพ์หน้ารายงาน (Print PDF)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Danger Modal */}
      {showDangerModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl space-y-4 text-center">
            <div className="w-14 h-14 rounded-full bg-[#ffdad6] text-[#ba1a1a] flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-3xl">warning</span>
            </div>

            <h3 className="font-bold text-base text-[#1a1c19]">ยืนยันการล้างข้อมูลทั้งหมด?</h3>
            <p className="text-xs text-[#5b403d] leading-relaxed">
              การกระทำนี้จะลบรายการบัญชีทั้งหมดในเครื่องและบนเซิร์ฟเวอร์ และไม่สามารถย้อนกลับได้
            </p>

            <div className="flex gap-2 pt-2">
              <button 
                onClick={() => setShowDangerModal(false)}
                className="flex-1 py-2.5 text-xs text-[#5b403d] border border-[#e3e3de] rounded-xl hover:bg-[#fafaf5] font-semibold"
              >
                ยกเลิก
              </button>
              <button 
                onClick={() => { clearAllData(); setShowDangerModal(false); }}
                className="flex-1 py-2.5 bg-[#ba1a1a] hover:bg-[#93000a] text-white text-xs font-bold rounded-xl shadow-md"
              >
                ล้างข้อมูลทันที
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
