import { CategoryItem, CompanyInfo, Transaction } from '../types';

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  // รายรับ (Income)
  { id: 'chicken_wholesale', name: 'ขายส่งไก่สด', type: 'income', icon: 'local_shipping', color: '#016619' },
  { id: 'chicken_retail', name: 'ลูกค้าปลีกหน้าร้าน', type: 'income', icon: 'storefront', color: '#016619' },
  { id: 'chicken_parts', name: 'ชิ้นส่วนไก่ / เครื่องใน', type: 'income', icon: 'egg', color: '#016619' },
  { id: 'chicken_processed', name: 'ไก่แปรรูป / ไก่หมัก', type: 'income', icon: 'inventory_2', color: '#016619' },
  { id: 'income_other', name: 'รายรับอื่นๆ', type: 'income', icon: 'payments', color: '#016619' },

  // รายจ่าย (Expense)
  { id: 'chicken_feed', name: 'ค่าอาหารไก่ / วัตถุดิบ', type: 'expense', icon: 'grass', color: '#af101a' },
  { id: 'transport', name: 'ค่าขนส่ง (รถห้องเย็น)', type: 'expense', icon: 'local_shipping', color: '#af101a' },
  { id: 'utilities', name: 'ค่าน้ำ / ค่าไฟ โรงงาน', type: 'expense', icon: 'water_drop', color: '#af101a' },
  { id: 'salary', name: 'เงินเดือน / ค่าแรงพนักงาน', type: 'expense', icon: 'badge', color: '#af101a' },
  { id: 'packaging', name: 'ค่าบรรจุภัณฑ์ / ถุงน้ำแข็ง', type: 'expense', icon: 'shopping_bag', color: '#af101a' },
  { id: 'maintenance', name: 'ซ่อมบำรุงโรงเชือด / ห้องเย็น', type: 'expense', icon: 'build', color: '#af101a' },
  { id: 'misc', name: 'จิปาถะ / เบ็ดเตล็ด', type: 'expense', icon: 'category', color: '#af101a' },
];

export const DEFAULT_COMPANY: CompanyInfo = {
  name: 'ไก่นำโชค',
  nameEn: 'Lucky Chicken Co., Ltd.',
  branch: 'สาขาใหญ่ ตลาดไท',
  phone: '081-234-5678',
  taxId: '0105566012345',
  targetSalesMonthly: 500000,
};

// Helper for today's date formatted as YYYY-MM-DD
const today = new Date();
export const formatDateISO = (d: Date): string => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const getRelativeDate = (offsetDays: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return formatDateISO(d);
};

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    amount: 12500,
    type: 'income',
    category: 'ขายส่งไก่สด',
    date: getRelativeDate(0),
    time: '14:30',
    party: 'ขายส่งไก่สด (เจ๊ต่าย)',
    note: 'ไก่สดตัดแต่ง 200 กก.',
    status: 'paid',
    createdAt: Date.now() - 3600000 * 2,
  },
  {
    id: 'tx-2',
    amount: 3200,
    type: 'expense',
    category: 'ค่าขนส่ง (รถห้องเย็น)',
    date: getRelativeDate(0),
    time: '10:15',
    party: 'ค่าขนส่ง (รถห้องเย็น)',
    note: 'ส่งสาขาตลาดไท - มีนบุรี',
    status: 'paid',
    createdAt: Date.now() - 3600000 * 6,
  },
  {
    id: 'tx-3',
    amount: 2700,
    type: 'income',
    category: 'ลูกค้าปลีกหน้าร้าน',
    date: getRelativeDate(0),
    time: '08:45',
    party: 'ลูกค้าปลีกหน้าร้าน',
    note: 'อกไก่ ปีกไก่บน 45 กก.',
    status: 'paid',
    createdAt: Date.now() - 3600000 * 8,
  },
  {
    id: 'tx-4',
    amount: 1600,
    type: 'expense',
    category: 'ค่าบรรจุภัณฑ์ / ถุงน้ำแข็ง',
    date: getRelativeDate(0),
    time: '07:30',
    party: 'โรงน้ำแข็งเพชร',
    note: 'น้ำแข็งบดสำหรับแพ็คไก่สด',
    status: 'paid',
    createdAt: Date.now() - 3600000 * 9,
  },
  {
    id: 'tx-5',
    amount: 22500,
    type: 'income',
    category: 'ขายส่งไก่สด',
    date: getRelativeDate(-1),
    time: '15:20',
    party: 'ร้านเจ๊น้อย ตลาดไท',
    note: 'ขายส่งไก่สด 500 กก.',
    invoiceNo: 'INV-1043',
    status: 'paid',
    createdAt: Date.now() - 86400000,
  },
  {
    id: 'tx-6',
    amount: 8900,
    type: 'income',
    category: 'ขายส่งไก่สด',
    date: getRelativeDate(-1),
    time: '11:00',
    party: 'ร้านอาหารแสงชัย',
    note: 'บิล #INV-1042 สั่งเนื้อน่องติดสะโพก',
    invoiceNo: 'INV-1042',
    status: 'paid',
    createdAt: Date.now() - 86400000 - 3600000 * 4,
  },
  {
    id: 'tx-7',
    amount: 4500,
    type: 'expense',
    category: 'ค่าน้ำ / ค่าไฟ โรงงาน',
    date: getRelativeDate(-2),
    time: '09:00',
    party: 'ค่าน้ำ/ค่าไฟ โรงงาน',
    note: 'บิลค่าไฟฟ้าห้องเย็นประจำเดือน',
    status: 'pending',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'tx-8',
    amount: 45000,
    type: 'income',
    category: 'ขายส่งไก่สด',
    date: getRelativeDate(-3),
    time: '16:00',
    party: 'สหกรณ์เนื้อสัตว์ อยุธยา',
    note: 'ไก่เนื้อ 1,000 กก.',
    status: 'paid',
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 'tx-9',
    amount: 18000,
    type: 'expense',
    category: 'ค่าอาหารไก่ / วัตถุดิบ',
    date: getRelativeDate(-4),
    time: '13:10',
    party: 'ฟาร์มอาหารสัตว์เจริญผล',
    note: 'อาหารสำเร็จรูป 40 กระสอบ',
    status: 'paid',
    createdAt: Date.now() - 86400000 * 4,
  },
  {
    id: 'tx-10',
    amount: 32000,
    type: 'income',
    category: 'ขายส่งไก่สด',
    date: getRelativeDate(-5),
    time: '10:00',
    party: 'ตลาดสดสี่มุมเมือง',
    note: 'เครื่องในและชิ้นส่วนไก่',
    status: 'paid',
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: 'tx-11',
    amount: 6500,
    type: 'expense',
    category: 'ค่าขนส่ง (รถห้องเย็น)',
    date: getRelativeDate(-6),
    time: '06:30',
    party: 'บ. ขนส่งสปีดทรานสปอร์ต',
    note: 'ค่าน้ำมันและเที่ยววิ่งส่งไก่',
    status: 'paid',
    createdAt: Date.now() - 86400000 * 6,
  }
];
