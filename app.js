// KITA Finance PWA — Yellow & Black ZZZ Edition (MAKE by KBank Cloud Pocket 1:1 + Book Editor + Receipt Vault)

const ICONS = {
  receipt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><rect x="3" y="4" width="18" height="16"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5L5 20"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
};

// ไอคอน SVG โทนเดียวตรงตามแต่ละหมวดหมู่ (รองรับทั้งหมวดตั้งต้นและหมวดที่ผู้ใช้เพิ่มเอง)
function getCategoryIconSvg(cat) {
  const id = (cat && cat.id) || '';
  const name = ((cat && cat.name) || '').toLowerCase();
  const s = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

  if (id === 'inc_salary' || /เงินเดือน/.test(name)) return s('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M2 12h20"/>');
  if (id === 'inc_bonus' || /โบนัส|ot/.test(name)) return s('<path d="M12 3l2.4 5 5.6.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.6-.8Z"/>');
  if (id === 'inc_boost' || /รับจ้าง|เล่นเกม/.test(name)) return s('<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>');
  if (id === 'inc_sell_id' || /ขายไอดี|ขายของ/.test(name)) return s('<path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z"/><circle cx="7" cy="7" r="1.2"/>');
  if (id === 'inc_dividend' || id === 'exp_buy_stock' || /หุ้น|ปันผล|กองทุน/.test(name)) return s('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>');
  if (id === 'inc_partner_refund' || /แฟน|โอนคืน/.test(name)) return s('<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>');
  if (id === 'exp_food' || /อาหาร|ข้าว|กาแฟ|เครื่องดื่ม|กิน/.test(name)) return s('<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v3M10 2v3M14 2v3"/>');
  if (id === 'exp_travel' || /เดินทาง|น้ำมัน|รถ/.test(name)) return s('<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/><path d="M10 17h4"/>');
  if (id === 'exp_bills' || /น้ำ|ไฟ|เน็ต|บิล|ห้อง/.test(name)) return s('<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>');
  if (id === 'exp_shop' || /ซื้อของ|ช้อป/.test(name)) return s('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>');
  if (id === 'exp_tax_deduct' || /ลดหย่อน|ประกัน|ภาษี/.test(name)) return s('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>');
  if (id === 'exp_topup' || /เติมเกม|ต้นทุน/.test(name)) return s('<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5a2.5 2.5 0 0 0-5 0c0 2 5 1.5 5 4a2.5 2.5 0 0 1-5 0M12 6v1.5M12 16.5V18"/>');
  if (id === 'exp_tool' || /vpn|โปรแกรม|อุปกรณ์/.test(name)) return s('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>');
  if (id === 'exp_fee' || /ธรรมเนียม|โอน|หนี้/.test(name)) return s('<path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2-3-2Z"/><path d="M8 9h8M8 13h6"/>');
  if (id === 'exp_ads' || /โฆษณา|โปรโมท/.test(name)) return s('<path d="m3 11 18-5v12L3 13v-2Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>');
  if (/ออม|เก็บเงิน/.test(name)) return s('<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5Z"/>');
  return s('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>');
}

// ไอคอนแบรนด์แอปการเงินทรง Squircle (MAKE by KBank, KBank, TrueMoney, Dime/หุ้น, เงินสด) + จุดสีสมุดที่ผูก
function getAccountBrandIcon(acc, linkedColor) {
  const hay = `${(acc && acc.id) || ''} ${(acc && acc.name) || ''}`.toLowerCase();
  const type = (acc && acc.type) || '';
  const cornerDot = linkedColor ? `<span class="brand-corner-dot" style="--dot-color:${linkedColor}"></span>` : '';

  if (hay.includes('make') || type === 'make_pocket') {
    return `<span class="brand-app-icon brand-make brand-photo" aria-hidden="true"><img src="./assets/icons/makebykbank.png" alt="" class="brand-img brand-img-make" onerror="this.remove()" /><svg viewBox="0 0 24 24" fill="none"><path d="M4.5 17.5V7.5a1 1 0 0 1 1.7-.7L12 12.2l5.8-5.4a1 1 0 0 1 1.7.7v10" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="6.5" r="1.6" fill="#e6fff7"/></svg>${cornerDot}</span>`;
  }
  if (hay.includes('kbank') || hay.includes('k+') || hay.includes('กสิกร')) {
    return `<span class="brand-app-icon brand-kbank" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M6 6v12M6 12l6-6M8.8 9.4 13 18" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.5 8.5v5M15 11h5" stroke="#d9f99d" stroke-width="2.2" stroke-linecap="round"/></svg>${cornerDot}</span>`;
  }
  if (hay.includes('true') || hay.includes('ทรู') || type === 'ewallet') {
    return `<span class="brand-app-icon brand-true brand-photo" aria-hidden="true"><img src="./assets/icons/truewallet.jpg" alt="" class="brand-img brand-img-true" onerror="this.remove()" /><svg viewBox="0 0 24 24" fill="none"><rect x="4" y="6.5" width="16" height="11" rx="2.8" stroke="#ffffff" stroke-width="2.1"/><path d="M14.5 12h5.5" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round"/><circle cx="14.5" cy="12" r="1.3" fill="#fff4e6"/></svg>${cornerDot}</span>`;
  }
  if (hay.includes('dime') || hay.includes('stock') || hay.includes('หุ้น') || hay.includes('innovest') || type === 'investment') {
    return `<span class="brand-app-icon brand-stock brand-photo-dark" aria-hidden="true"><img src="./assets/icons/dime.png" alt="" class="brand-img brand-img-dime" onerror="this.remove()" /><svg viewBox="0 0 24 24" fill="none"><path d="M4.5 16.5 9.5 11.5 13 14.8 19.5 7.5" stroke="#6ee7b7" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 7.5h4v4" stroke="#6ee7b7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${cornerDot}</span>`;
  }
  if (hay.includes('cash') || hay.includes('เงินสด') || type === 'cash') {
    return `<span class="brand-app-icon brand-cash" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="7" width="17" height="10" rx="2.2" stroke="#a7f3d0" stroke-width="2"/><circle cx="12" cy="12" r="2.6" stroke="#a7f3d0" stroke-width="2"/></svg>${cornerDot}</span>`;
  }
  return `<span class="brand-app-icon brand-bank" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4.5 9.5 12 5l7.5 4.5M6.5 10.5v7M10.2 10.5v7M13.8 10.5v7M17.5 10.5v7M4 18.5h16" stroke="#d4b475" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>${cornerDot}</span>`;
}

function displayAccountName(acc) {
  if (!acc) return '';
  let name = String(acc.name || '');
  if (acc.type === 'make_pocket') name = name.replace(/^MAKE\s*Pocket\s*:\s*/i, '');
  if (acc.id === 'stock_port' || acc.type === 'investment') name = name.replace(/\s*\(Dime\/InnovestX\)/i, '');
  return name.trim();
}

function getAccountBrandColor(acc) {
  const hay = `${(acc && acc.id) || ''} ${(acc && acc.name) || ''}`.toLowerCase();
  const type = (acc && acc.type) || '';
  if (hay.includes('make') || type === 'make_pocket') return '#00c99d';
  if (hay.includes('kbank') || hay.includes('k+') || hay.includes('กสิกร')) return '#19a838';
  if (hay.includes('true') || hay.includes('ทรู') || type === 'ewallet') return '#ff6a00';
  if (hay.includes('dime') || hay.includes('stock') || hay.includes('หุ้น') || type === 'investment') return '#10b981';
  if (hay.includes('cash') || hay.includes('เงินสด') || type === 'cash') return '#34d399';
  return '#2dd49c';
}

const STORAGE_KEYS = {
  CONFIG: 'kita_fin_config_v1',
  DATA: 'kita_fin_data_v2',
  QUEUE: 'kita_fin_queue_v1',
  LAST_BOOK: 'kita_fin_last_book_v1',
  THEME: 'kita_fin_theme_v1',
  TAX_DEDUCT: 'moonwong_tax_deduct_v1',
  PARTNER_OWE: 'moonwong_partner_owe_v1',
  DAILY_BUDGET: 'lunar_daily_budget_v1',
  GOALS: 'lunar_goals_v1',
  ALBUM_WATCH: 'lunar_album_watch_v1',
};

const ACCOUNT_TYPE_LABELS = {
  make_pocket: 'กระเป๋า MAKE',
  bank: 'บัญชีธนาคาร',
  ewallet: 'วอลเล็ต',
  investment: 'พอร์ตหุ้น',
  cash: 'เงินสด',
};

const PAGE_TITLES = {
  home: 'หน้าหลัก',
  add: 'จดรายการ',
  history: 'รายการทั้งหมด',
  receipts: 'คลังสลิป',
  tax: 'คำนวณภาษี',
  settings: 'ตั้งค่า',
};

const TAX_LABELS = {
  '40(1)': 'เงินเดือนประจำและโบนัส',
  '40(2)': 'งานรับจ้างและรับเล่นเกม',
  '40(8)': 'ค้าขายและฟาร์มไอดีขาย',
  'INVEST': 'ลงทุนหุ้นและปันผล',
  '': 'เงินออมและส่วนตัวทั่วไป',
};

const CATEGORY_COLORS = {
  inc_salary: '#38bdf8',
  inc_bonus: '#0ea5e9',
  inc_boost: '#a855f7',
  inc_sell_id: '#22c55e',
  inc_dividend: '#f59e0b',
  inc_other: '#94a3b8',
  exp_food: '#fb7185',
  exp_travel: '#f97316',
  exp_bills: '#eab308',
  exp_shop: '#ec4899',
  exp_tax_deduct: '#14b8a6',
  exp_topup: '#10b981',
  exp_tool: '#8b5cf6',
  exp_fee: '#ef4444',
  exp_ads: '#d946ef',
  exp_buy_stock: '#f59e0b',
  exp_other: '#64748b',
};

const DEFAULT_DATA = {
  books: [
    { id: 'personal', name: 'ส่วนตัว & เงินเดือน', color: '#38bdf8', default_tax_type: '40(1)', default_account_id: 'make_personal', active: true },
    { id: 'biz_boost', name: 'ธุรกิจ 1: รับเล่นเกม', color: '#a855f7', default_tax_type: '40(2)', default_account_id: 'make_boost', active: true },
    { id: 'biz_farm', name: 'ธุรกิจ 2: ฟาร์มไอดีขาย', color: '#22c55e', default_tax_type: '40(8)', default_account_id: 'make_farm', active: true },
    { id: 'invest', name: 'ลงทุน & หุ้น', color: '#f97316', default_tax_type: 'INVEST', default_account_id: 'make_invest', active: true },
    { id: 'tax_reserve', name: 'ออม & กันเงินภาษี', color: '#ffd400', default_tax_type: '', default_account_id: 'make_tax', active: true },
  ],
  categories: [
    { id: 'inc_salary', name: 'เงินเดือน', type: 'income', book_id: 'personal', color: '#38bdf8', tax_deductible: false },
    { id: 'inc_bonus', name: 'โบนัส / OT', type: 'income', book_id: 'personal', color: '#0ea5e9', tax_deductible: false },
    { id: 'inc_boost', name: 'ค่ารับจ้างเล่นเกม', type: 'income', book_id: 'biz_boost', color: '#a855f7', tax_deductible: false },
    { id: 'inc_sell_id', name: 'ขายไอดีเกม', type: 'income', book_id: 'biz_farm', color: '#22c55e', tax_deductible: false },
    { id: 'inc_dividend', name: 'เงินปันผลหุ้น', type: 'income', book_id: 'invest', color: '#f59e0b', tax_deductible: false },
    { id: 'inc_other', name: 'รายรับอื่นๆ', type: 'income', book_id: 'all', color: '#94a3b8', tax_deductible: false },
    { id: 'exp_food', name: 'อาหาร & เครื่องดื่ม', type: 'expense', book_id: 'personal', color: '#fb7185', tax_deductible: false },
    { id: 'exp_travel', name: 'เดินทาง / น้ำมัน', type: 'expense', book_id: 'personal', color: '#f97316', tax_deductible: false },
    { id: 'exp_bills', name: 'ค่าน้ำ / ค่าไฟ / เน็ต', type: 'expense', book_id: 'personal', color: '#eab308', tax_deductible: false },
    { id: 'exp_shop', name: 'ซื้อของใช้ส่วนตัว', type: 'expense', book_id: 'personal', color: '#ec4899', tax_deductible: false },
    { id: 'exp_tax_deduct', name: 'ลดหย่อน (ประกัน/กองทุน)', type: 'expense', book_id: 'personal', color: '#14b8a6', tax_deductible: true },
    { id: 'exp_topup', name: 'ค่าเติมเกม / ซื้อไอดีต้นทุน', type: 'expense', book_id: 'biz_farm', color: '#10b981', tax_deductible: true },
    { id: 'exp_tool', name: 'ค่า VPN / โปรแกรม / อุปกรณ์', type: 'expense', book_id: 'all', color: '#8b5cf6', tax_deductible: true },
    { id: 'exp_fee', name: 'ค่าธรรมเนียมแพลตฟอร์ม / โอน', type: 'expense', book_id: 'all', color: '#ef4444', tax_deductible: true },
    { id: 'exp_ads', name: 'ค่าโฆษณา / โปรโมท', type: 'expense', book_id: 'all', color: '#d946ef', tax_deductible: true },
    { id: 'exp_buy_stock', name: 'ซื้อหุ้น / กองทุน', type: 'expense', book_id: 'invest', color: '#f59e0b', tax_deductible: false },
    { id: 'exp_other', name: 'รายจ่ายอื่นๆ', type: 'expense', book_id: 'all', color: '#64748b', tax_deductible: false },
  ],
  accounts: [
    { id: 'make_personal', name: 'MAKE Pocket: ใช้ชีวิต & เงินเดือน', type: 'make_pocket', initial_balance: 0 },
    { id: 'make_boost', name: 'MAKE Pocket: รับเล่นเกม', type: 'make_pocket', initial_balance: 0 },
    { id: 'make_farm', name: 'MAKE Pocket: ฟาร์มไอดี', type: 'make_pocket', initial_balance: 0 },
    { id: 'make_invest', name: 'MAKE Pocket: รอลงทุน/หุ้น', type: 'make_pocket', initial_balance: 0 },
    { id: 'make_tax', name: 'MAKE Pocket: กันเงินภาษี', type: 'make_pocket', initial_balance: 0 },
    { id: 'truemoney', name: 'TrueMoney Wallet', type: 'ewallet', initial_balance: 0 },
    { id: 'stock_port', name: 'พอร์ตหุ้น', type: 'investment', initial_balance: 0 },
    { id: 'cash', name: 'เงินสด', type: 'cash', initial_balance: 0 },
  ],
  transactions: [],
};

// ==================== IndexedDB for Receipt Images ====================
const ReceiptDB = {
  db: null,
  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('kita_finance_vault_v1', 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('receipts')) {
          db.createObjectStore('receipts', { keyPath: 'id' });
        }
      };
      req.onsuccess = () => { this.db = req.result; resolve(this.db); };
      req.onerror = () => reject(req.error);
    });
  },
  async put(record) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('receipts', 'readwrite');
      tx.objectStore('receipts').put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },
  async get(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('receipts', 'readonly');
      const req = tx.objectStore('receipts').get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  },
  async getAll() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('receipts', 'readonly');
      const req = tx.objectStore('receipts').getAll();
      req.onsuccess = () => resolve((req.result || []).sort((a, b) => (b.created_at || '').localeCompare(a.created_at || '')));
      req.onerror = () => reject(req.error);
    });
  },
  async remove(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('receipts', 'readwrite');
      tx.objectStore('receipts').delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },
};

// ==================== State ====================
let config = loadJson(STORAGE_KEYS.CONFIG, { apiUrl: '', apiToken: '' });
let state = loadStateWithMigration();
let queue = loadJson(STORAGE_KEYS.QUEUE, []);
let currentType = 'expense';
let selectedBookId = localStorage.getItem(STORAGE_KEYS.LAST_BOOK) || 'personal';
let selectedCatId = '';
let pendingReceiptBase64 = '';
let pendingReceiptMime = '';
let currentLightboxId = null;
let settingsCatFilter = 'expense';

function loadStateWithMigration() {
  const v2 = loadJson(STORAGE_KEYS.DATA, null);
  if (v2) return v2;
  // Migrate transactions from v1 if any exist
  const v1 = loadJson('kita_fin_data_v1', null);
  const fresh = structuredClone(DEFAULT_DATA);
  if (v1 && Array.isArray(v1.transactions) && v1.transactions.length) {
    fresh.transactions = v1.transactions;
  }
  return fresh;
}

function playLaunchIntro() {
  const intro = document.getElementById('launchIntro');
  if (!intro) return;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    intro.remove();
    return;
  }
  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    intro.classList.add('is-exit');
    animatePanelCards('tab-home');
    setTimeout(() => intro.remove(), 380);
  };
  intro.addEventListener('click', dismiss, { once: true });
  setTimeout(dismiss, 1180);
}

// ==================== Init ====================
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  playLaunchIntro();
  initDates();
  bindEvents();
  renderAll();
  moveMobileNotch('home');
  await renderReceipts();
  registerServiceWorker();
  if (config.apiUrl && config.apiToken) {
    await flushQueue(true);
    await pullFromSheet(true);
  }
  initNativeSlipWatcher();
});

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  const isLight = theme === 'light';
  const toggle = document.getElementById('btnThemeToggle');
  if (toggle) {
    toggle.classList.toggle('is-day', isLight);
    toggle.setAttribute('aria-checked', String(isLight));
  }
  const desc = document.getElementById('themeModeDesc');
  if (desc) {
    desc.textContent = isLight ? 'โหมดกลางวัน (Porcelain & Emerald)' : 'โหมดกลางคืน (Obsidian Emerald Velvet)';
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isLight ? '#f1f2ee' : '#090f0d');
  }
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(state));
  localStorage.setItem(STORAGE_KEYS.QUEUE, JSON.stringify(queue));
  document.getElementById('pendingCount').textContent = queue.length;
}

function getNowTimeStr() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function initDates() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  document.getElementById('txDate').value = `${yyyy}-${mm}-${dd}`;
  document.getElementById('txTime').value = getNowTimeStr();
  document.getElementById('dashMonth').value = `${yyyy}-${mm}`;
  document.getElementById('cfgApiUrl').value = config.apiUrl || '';
  document.getElementById('cfgApiToken').value = config.apiToken || '';

  const minStartYear = Math.max(2027, yyyy);
  const yearSel = document.getElementById('taxYearSelect');
  yearSel.innerHTML = [minStartYear, minStartYear + 1, minStartYear + 2]
    .map(y => `<option value="${y}" ${y === minStartYear ? 'selected' : ''}>ปีภาษี ${y + 543} (${y})</option>`)
    .join('');

  // โหลดค่าลดหย่อนที่บันทึกไว้
  const savedDeduct = loadJson(STORAGE_KEYS.TAX_DEDUCT, null);
  if (savedDeduct) {
    document.getElementById('deductSso').value = savedDeduct.sso ?? 0;
    document.getElementById('deductInsure').value = savedDeduct.insure ?? 0;
    document.getElementById('deductFund').value = savedDeduct.fund ?? 0;
    document.getElementById('deductOther').value = savedDeduct.other ?? 0;
  }
}

function moveMobileNotch(tab) {
  const nav = document.getElementById('mobileBottomNav');
  if (!nav) return;
  const tabIndexMap = { home: 0, history: 1, receipts: 1, add: 2, tax: 3, settings: 4 };
  const idx = tabIndexMap[tab] ?? 0;
  // แผ่น SVG กว้าง 200% -> 1 ช่อง (20vw) = 10% ของ SVG
  const shift = (idx - 2) * 10;
  const orbX = `${idx * 20 + 10}vw`;
  nav.style.setProperty('--notch-shift', `${shift}%`);
  nav.style.setProperty('--orb-x', orbX);
}

function switchTab(tab) {
  if (!tab || !document.getElementById(`tab-${tab}`)) return;
  document.querySelectorAll('.nav-item').forEach(b => {
    // บนแถบล่างมือถือ: ถ้าอยู่หน้าคลังสลิป ให้ปุ่ม "รายการ" ไฮไลต์เป็นสีด้วย
    const isBottomNav = !!b.closest('.bottom-nav');
    const active = b.dataset.tab === tab || (isBottomNav && tab === 'receipts' && b.dataset.tab === 'history');
    b.classList.toggle('active', active);
    if (b.getAttribute('role') === 'tab') b.setAttribute('aria-selected', String(active));
  });
  moveMobileNotch(tab);
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tab}`));
  document.getElementById('pageTitle').textContent = PAGE_TITLES[tab] || 'Lunar';
  const quickJump = document.getElementById('btnQuickJumpAdd');
  if (quickJump) quickJump.classList.toggle('hidden', tab === 'add');
  closeMobileSidebar();
  if (tab === 'home') renderHome();
  if (tab === 'history') renderHistory();
  if (tab === 'receipts') renderReceipts();
  if (tab === 'tax') renderTaxCalculator();
  if (tab === 'settings') renderSettingsLists();
  animatePanelCards(`tab-${tab}`);
  const shell = document.querySelector('.app-shell');
  if (shell) shell.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function toggleSidebar() {
  const btn = document.getElementById('btnToggleSidebar');
  if (window.innerWidth >= 900) {
    const collapsed = document.querySelector('.layout').classList.toggle('sidebar-collapsed');
    if (btn) btn.setAttribute('aria-expanded', String(!collapsed));
  } else {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebarBackdrop');
    const isOpen = sb.classList.toggle('mobile-open');
    bd.classList.toggle('hidden', !isOpen);
    if (btn) btn.setAttribute('aria-expanded', String(isOpen));
  }
}

function closeMobileSidebar() {
  const sb = document.getElementById('sidebar');
  const bd = document.getElementById('sidebarBackdrop');
  if (sb) sb.classList.remove('mobile-open');
  if (bd) bd.classList.add('hidden');
}

// Stagger Entrance Animation (เฟดขึ้นนุ่มๆ แล้วคืนเลเยอร์ทันที กันบัคการ์ดดำบน Android Chrome)
function animatePanelCards(panelId) {
  const panel = document.getElementById(panelId);
  if (!panel) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cards = panel.querySelectorAll('.today-budget-hero, .balance-hero, .kpi-card, .card.ef-panel, .partner-owe-bar');
  cards.forEach((el, idx) => {
    el.classList.remove('stagger-card');
    if (el._staggerTimer) clearTimeout(el._staggerTimer);
    void el.offsetWidth;
    const delay = Math.min(idx, 5) * 35;
    el.style.setProperty('--stagger-delay', `${delay}ms`);
    el.classList.add('stagger-card');
    const cleanup = () => {
      el.classList.remove('stagger-card');
      el.style.removeProperty('--stagger-delay');
    };
    el.addEventListener('animationend', cleanup, { once: true });
    el._staggerTimer = setTimeout(cleanup, delay + 460);
  });
}

// Smooth Number Count-Up (ตัวเลขวิ่งนุ่มๆ แบบ Ease-Out)
const _numAnimFrames = new Map();
function animateBaht(elId, targetVal) {
  const el = document.getElementById(elId);
  if (!el) return;
  if (_numAnimFrames.has(elId)) cancelAnimationFrame(_numAnimFrames.get(elId));
  const end = Number(targetVal) || 0;
  if (end === 0 || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    el.textContent = formatBaht(end);
    return;
  }
  const duration = 460;
  const startTime = performance.now();
  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = end * eased;
    el.textContent = formatBaht(progress < 1 ? Math.round(current) : end);
    if (progress < 1) {
      _numAnimFrames.set(elId, requestAnimationFrame(step));
    } else {
      _numAnimFrames.delete(elId);
    }
  };
  _numAnimFrames.set(elId, requestAnimationFrame(step));
}

function bindEvents() {
  const on = (id, ev, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(ev, fn);
  };

  const toTop = document.getElementById('btnToTop');
  const appShell = document.querySelector('.app-shell');
  if (toTop) {
    const syncToTop = () => {
      const y = Math.max(window.scrollY || 0, appShell ? appShell.scrollTop : 0);
      toTop.classList.toggle('hidden', y < 220);
    };
    window.addEventListener('scroll', syncToTop, { passive: true });
    if (appShell) appShell.addEventListener('scroll', syncToTop, { passive: true });
    toTop.addEventListener('click', () => {
      if (appShell && appShell.scrollTop > 0) appShell.scrollTo({ top: 0, behavior: 'smooth' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Pull-to-Refresh บนมือถือ (ลากลงเพื่อรีเฟรช + รีเซ็ตหาย 100% ทุกกรณีไม่ค้างหน้าจอ)
  const ptr = document.getElementById('ptrIndicator');
  const ptrText = document.getElementById('ptrText');
  if (appShell && ptr && ptrText) {
    let startY = 0;
    let pulling = false;
    let refreshing = false;
    let pullDist = 0;
    const THRESHOLD = 68;

    const resetPtr = () => {
      pulling = false;
      pullDist = 0;
      if (refreshing) return;
      ptr.classList.remove('pulling', 'ready', 'refreshing');
      ptr.style.opacity = '0';
      ptr.style.transform = 'translate(-50%, -84px)';
    };

    appShell.addEventListener('touchstart', (e) => {
      if (refreshing || window.innerWidth >= 900 || appShell.scrollTop > 2 || e.touches.length !== 1) return;
      startY = e.touches[0].clientY;
      pulling = true;
      pullDist = 0;
    }, { passive: true });

    appShell.addEventListener('touchmove', (e) => {
      if (!pulling || refreshing) return;
      if (appShell.scrollTop > 2) { resetPtr(); return; }
      const dy = e.touches[0].clientY - startY;
      if (dy <= 8) {
        pullDist = 0;
        ptr.classList.remove('ready');
        ptr.style.opacity = '0';
        ptr.style.transform = 'translate(-50%, -84px)';
        return;
      }
      pullDist = Math.min(115, dy * 0.54);
      ptr.classList.add('pulling');
      ptr.classList.toggle('ready', pullDist >= THRESHOLD);
      ptr.style.opacity = String(Math.min(1, pullDist / 40));
      ptr.style.transform = `translate(-50%, ${Math.round(pullDist - 54)}px)`;
      ptrText.textContent = pullDist >= THRESHOLD ? 'ปล่อยเพื่อรีเฟรช' : 'ลากลงเพื่อรีเฟรช';
    }, { passive: true });

    const endPull = () => {
      if (!pulling && pullDist === 0) return;
      const shouldRefresh = pullDist >= THRESHOLD;
      pulling = false;
      pullDist = 0;
      ptr.classList.remove('pulling');
      if (shouldRefresh && !refreshing) {
        refreshing = true;
        ptr.classList.remove('ready');
        ptr.classList.add('refreshing');
        ptr.style.opacity = '1';
        ptr.style.transform = 'translate(-50%, 6px)';
        ptrText.textContent = 'กำลังรีเฟรช...';
        setTimeout(() => location.reload(), 260);
      } else {
        resetPtr();
      }
    };
    window.addEventListener('touchend', endPull, { passive: true });
    window.addEventListener('touchcancel', resetPtr, { passive: true });
    appShell.addEventListener('scroll', () => {
      if (!refreshing && appShell.scrollTop > 2) resetPtr();
    }, { passive: true });
  }
  on('txAccount', 'change', () => { toggleCashEvidence(); updateTxDetailsSummary(); });
  on('txDate', 'change', updateTxDetailsSummary);
  on('txTime', 'change', updateTxDetailsSummary);

  // แตะตรงไหนก็ได้ในช่องวันที่/เดือน/เวลา ให้เปิดปฏิทินทันที
  ['dashMonth', 'txDate', 'txTime'].forEach(id => {
    const el = document.getElementById(id);
    if (el && typeof el.showPicker === 'function') {
      el.addEventListener('click', () => { try { el.showPicker(); } catch {} });
    }
  });
  on('btnToggleSidebar', 'click', toggleSidebar);
  on('sidebarBackdrop', 'click', closeMobileSidebar);
  const onSheetIconClick = () => {
    if (!config.apiUrl || !config.apiToken) {
      switchTab('settings');
      showToast('ยังไม่ได้เชื่อมต่อชีท กรุณาตั้งค่าก่อนค่ะ');
    } else {
      syncAll();
    }
  };
  on('syncBadge', 'click', onSheetIconClick);
  on('syncBadgeDesktop', 'click', onSheetIconClick);
  on('syncBadgeMobile', 'click', onSheetIconClick);

  document.querySelectorAll('.sub-seg-btn[data-subtab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.subtab));
  });

  const handleThemeToggle = (e) => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = cur === 'dark' ? 'light' : 'dark';
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduceMotion) {
      applyTheme(next);
      return;
    }

    const btn = e.currentTarget;
    const rect = btn ? btn.getBoundingClientRect() : { left: e.clientX, top: e.clientY, width: 0, height: 0 };
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      applyTheme(next);
    });
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 620,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };
  on('btnThemeToggle', 'click', handleThemeToggle);

  // Curated Color Swatches สำหรับสมุดและหมวดหมู่
  document.querySelectorAll('.color-swatch-row').forEach(row => {
    const targetId = row.dataset.swatchTarget;
    const input = document.getElementById(targetId);
    if (!input) return;
    row.querySelectorAll('.color-swatch').forEach(btn => {
      btn.addEventListener('click', () => {
        input.value = btn.dataset.color;
        syncColorSwatches(targetId);
      });
    });
    input.addEventListener('input', () => syncColorSwatches(targetId));
  });

  // วางรูปสลิปด้วย Ctrl+V บนคอมเมื่ออยู่หน้าจดรายการ
  window.addEventListener('paste', async (e) => {
    const addTab = document.getElementById('tab-add');
    if (!addTab || !addTab.classList.contains('active')) return;
    const items = (e.clipboardData && e.clipboardData.items) || [];
    for (const item of items) {
      if (item.type && item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          await loadReceiptFile(file, 'รูปที่วางจากคลิปบอร์ด');
          showToast('วางรูปสลิปจากคลิปบอร์ดแล้วค่ะ');
          break;
        }
      }
    }
  });
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  on('btnQuickJumpAdd', 'click', () => switchTab('add'));
  on('btnTopSettings', 'click', () => switchTab('settings'));
  on('btnSeeAllTx', 'click', () => switchTab('history'));
  on('btnSeeAllTxToday', 'click', () => switchTab('history'));
  document.querySelectorAll('#homeViewSwitch [data-home-view]').forEach(btn => {
    btn.addEventListener('click', () => setHomeView(btn.dataset.homeView));
  });
  on('btnManageBooksShortcut', 'click', () => switchTab('settings'));
  on('btnManageAccShortcut', 'click', () => switchTab('settings'));
  on('btnCancelEditTx', 'click', resetTxForm);

  // คำนวณยอดหักส่วนของแฟนแบบเรียลไทม์ + สวิตช์เปิด-ปิด + ปุ่มหารครึ่ง
  on('txHasPartner', 'change', (e) => {
    const onState = e.target.checked;
    const fields = document.getElementById('partnerSplitFields');
    if (fields) fields.classList.toggle('hidden', !onState);
    const amtEl = document.getElementById('txPartnerAmt');
    if (amtEl) {
      if (!onState) amtEl.value = '';
      else amtEl.focus();
    }
    updatePartnerPreview();
  });
  on('btnPartnerHalf', 'click', () => {
    const full = parseFloat(document.getElementById('txAmount').value) || 0;
    if (full <= 0) {
      showToast('กรุณาใส่ยอดเงินเต็มก่อนกดหารครึ่งค่ะ');
      return;
    }
    const half = Number((full / 2).toFixed(2));
    document.getElementById('txPartnerAmt').value = half;
    updatePartnerPreview();
  });
  on('txAmount', 'input', updatePartnerPreview);
  on('txPartnerAmt', 'input', updatePartnerPreview);
  on('txHasRoomBill', 'change', (e) => {
    const onState = !!e.target.checked;
    const fields = document.getElementById('roomBillFields');
    if (fields) fields.classList.toggle('hidden', !onState);
    if (onState) {
      prefillRoomBillFromLast();
      syncRoomBillToForm();
    } else {
      const sumEl = document.getElementById('roomBillSummary');
      if (sumEl) sumEl.classList.add('hidden');
    }
  });
  ['rbRent', 'rbExtra', 'rbWaterPrev', 'rbWaterCurr', 'rbWaterAmt', 'rbElecPrev', 'rbElecCurr', 'rbElecRate'].forEach(id => {
    on(id, 'input', syncRoomBillToForm);
  });
  document.querySelectorAll('#rbSplitMode .room-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      rbSplitMode = btn.dataset.split || 'all';
      document.querySelectorAll('#rbSplitMode .room-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
      syncRoomBillToForm();
    });
  });
  document.querySelectorAll('#rbPayMode .room-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      rbPayMode = btn.dataset.pay || 'full';
      document.querySelectorAll('#rbPayMode .room-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
      syncRoomBillToForm();
    });
  });
  on('btnSettlePartner', 'click', handleSettlePartner);
  on('txMerchantSelect', 'change', updateCounterpartyField);
  on('txBook', 'change', (e) => {
    selectedBookId = e.target.value;
    localStorage.setItem(STORAGE_KEYS.LAST_BOOK, selectedBookId);
    updateSelectColors();
    renderCategoryChips();
    syncBookDefaults();
  });
  on('txCategory', 'change', (e) => {
    selectedCatId = e.target.value;
    updateSelectColors();
    updateRoomBillVisibility();
  });

  // Tax calculator live inputs (พร้อมเซฟลงเครื่อง)
  ['taxYearSelect', 'deductSso', 'deductInsure', 'deductFund', 'deductOther'].forEach(id => {
    const onTaxInput = () => {
      localStorage.setItem(STORAGE_KEYS.TAX_DEDUCT, JSON.stringify({
        sso: Number(document.getElementById('deductSso').value) || 0,
        insure: Number(document.getElementById('deductInsure').value) || 0,
        fund: Number(document.getElementById('deductFund').value) || 0,
        other: Number(document.getElementById('deductOther').value) || 0,
      }));
      renderTaxCalculator();
    };
    on(id, 'input', onTaxInput);
    on(id, 'change', onTaxInput);
  });

  // Tx Type Switcher
  document.querySelectorAll('#txTypeGroup .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentType = btn.dataset.type;
      document.querySelectorAll('#txTypeGroup .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      updateFormByType();
    });
  });

  // Auto-select destination MAKE pocket when choosing To Book in transfer
  on('txAccount', 'change', (e) => {
    userPickedAccount = true;
    const accId = e.target.value;
    const resolvedBook = resolveBookForAccount(accId);
    if (resolvedBook && resolvedBook !== selectedBookId) {
      selectedBookId = resolvedBook;
      const bSel = document.getElementById('txBook');
      if (bSel) bSel.value = selectedBookId;
      updateSelectColors();
      renderCategoryChips();
    }
    toggleCashEvidence();
    updateTxDetailsSummary();
    syncAllSelectPickers();
  });
  on('txToAccount', 'change', (e) => {
    const resolvedToBook = resolveBookForAccount(e.target.value);
    const toBookSel = document.getElementById('txToBook');
    if (resolvedToBook && toBookSel) {
      toBookSel.value = resolvedToBook;
      syncSelectPickerButton(toBookSel);
    }
  });
  on('txToBook', 'change', (e) => {
    const toBook = state.books.find(b => b.id === e.target.value);
    if (toBook && toBook.default_account_id) {
      document.getElementById('txToAccount').value = toBook.default_account_id;
      syncSelectPickerButton(document.getElementById('txToAccount'));
    }
  });

  // Receipt photo on transaction form
  on('txReceipt', 'change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    await loadReceiptFile(file, file.name);
  });
  on('btnClearReceipt', 'click', clearReceipt);

  // Standalone receipt upload in Vault
  on('standaloneReceiptInput', 'change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file, 1400, 0.82);
      const id = 'rec_' + Date.now();
      await ReceiptDB.put({
        id,
        tx_id: '',
        book_id: selectedBookId,
        title: file.name.replace(/\.[^.]+$/, ''),
        date: new Date().toISOString().slice(0, 10),
        amount: 0,
        dataUrl: compressed,
        drive_url: '',
        created_at: new Date().toISOString(),
      });
      e.target.value = '';
      await renderReceipts();
      showToast('บันทึกรูปเข้าคลังหลักฐานแล้วค่ะ');
    } catch {
      showToast('บันทึกรูปไม่สำเร็จค่ะ');
    }
  });

  // Forms
  on('txForm', 'submit', handleAddTransaction);
  on('bookEditorForm', 'submit', handleSaveBook);
  on('addAccountForm', 'submit', handleAddAccount);
  on('categoryEditorForm', 'submit', handleSaveCat);

  // ปุ่ม + เปิด Popup ในหน้าตั้งค่า & เป้าหมาย
  on('btnOpenAddBook', 'click', () => { resetBookEditor(); openModal('bookModal'); });
  on('btnOpenAddCat', 'click', () => { resetCatEditor(); document.getElementById('newCatType').value = settingsCatFilter; openModal('catModal'); });
  on('btnOpenAddAcc', 'click', () => { resetAccountEditor(); openModal('accModal'); });
  on('btnOpenAddGoal', 'click', () => { resetGoalEditor(); openModal('goalModal'); });
  on('goalEditorForm', 'submit', handleSaveGoal);
  on('btnDeleteGoal', 'click', handleDeleteGoal);
  on('btnSaveAlbumWatch', 'click', handleSaveAlbumWatch);
  on('btnStopAlbumWatch', 'click', handleStopAlbumWatch);
  document.querySelectorAll('#albumLookbackGroup .room-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      albumDraftLookbackDays = Number(btn.dataset.days);
      document.querySelectorAll('#albumLookbackGroup .room-mode-btn').forEach(b => b.classList.toggle('active', b === btn));
    });
  });

  // สลับแท็บ รายจ่าย / รายรับ ในหน้าจัดการหมวดหมู่
  document.querySelectorAll('#catSettingsFilter .sub-seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      settingsCatFilter = btn.dataset.cattype;
      document.querySelectorAll('#catSettingsFilter .sub-seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderSettingsLists();
    });
  });

  // ปิด Popup Modal และ Bottom Sheet ทั้งหมด
  on('btnPickCategory', 'click', () => { renderCategoryChips(); openModal('categorySheet'); });
  initUniversalSelectSheets();
  initThaiDatePickers();
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  ['bookModal', 'catModal', 'accModal', 'budgetModal', 'goalModal', 'albumWatchModal', 'categorySheet', 'selectSheet', 'dateSheet', 'monthSheet'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', (e) => { if (e.target.id === id) closeModal(id); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['bookModal', 'catModal', 'accModal', 'budgetModal', 'goalModal', 'albumWatchModal', 'categorySheet', 'selectSheet', 'dateSheet', 'monthSheet'].forEach(closeModal);
      closeLightbox();
    }
  });

  // Daily Food Budget Modal Events (1 ช่องกรอก · ล็อกเริ่มวันที่ 1 ของทุกเดือน · ค่าเริ่มต้น = ค่ากิน)
  on('budgetConfigForm', 'submit', handleSaveDailyBudget);
  on('btnDisableBudget', 'click', handleDisableDailyBudget);
  on('budgetAmountInput', 'input', updateBudgetLiveCalc);
  on('btnFlipBudgetInputMode', 'click', () => {
    const days = getDaysInMonthYm(getTodayYm());
    const inp = document.getElementById('budgetAmountInput');
    const curVal = parseFloat(inp && inp.value) || 0;
    budgetInputMode = budgetInputMode === 'daily' ? 'monthly' : 'daily';
    if (inp && curVal > 0) {
      inp.value = budgetInputMode === 'monthly'
        ? Math.round(curVal * days)
        : Number((curVal / days).toFixed(0));
    }
    syncBudgetModalModeUI();
  });

  // Filters
  on('dashMonth', 'change', renderHome);
  on('dashBookFilter', 'change', renderHome);
  on('histSearch', 'input', renderHistory);
  on('histBookFilter', 'change', renderHistory);
  on('histTypeFilter', 'change', renderHistory);
  on('recSearch', 'input', renderReceipts);
  on('recBookFilter', 'change', renderReceipts);

  // Settings
  on('btnSaveConfig', 'click', handleSaveConfig);
  on('btnPullSheet', 'click', () => pullFromSheet(false));
  on('btnExportCsv', 'click', exportCsv);
  on('btnExportTaxReport', 'click', exportRdCashReport);
  on('btnSyncQueue', 'click', () => flushQueue(false));

  // Lightbox
  on('lbClose', 'click', closeLightbox);
  on('lightbox', 'click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  on('lbDelete', 'click', handleDeleteLightboxReceipt);

  // Auto Slip Inbox (สแกนสลิปหลายรูป + บันทึกทั้งหมด)
  on('batchSlipInput', 'change', handleBatchSlipUpload);
  on('batchSlipQuickInput', 'change', handleBatchSlipUpload);
  on('batchSlipTodayInput', 'change', handleBatchSlipUpload);
  on('btnApproveAllSlips', 'click', approveAllInboxSlips);
}

// ==================== Render ====================
// ==================== เงินแฟนโอนคืน (ไม่นับเป็นรายได้ ไม่คิดภาษี) ====================
const REFUND_CAT = 'inc_partner_refund';

function isRefund(t) {
  return t.type === 'income' && t.category_id === REFUND_CAT;
}

// รายจ่ายจริงของมาสเตอร์ = ยอดเต็มตามสลิป - ส่วนที่จ่ายแทนแฟน
function ownAmount(t) {
  return Math.max(0, (Number(t.amount) || 0) - (Number(t.partner_amount) || 0));
}

function ensureRefundCategory() {
  if (!state.categories.some(c => c.id === REFUND_CAT)) {
    state.categories.push({ id: REFUND_CAT, name: 'รับเงินโอนคืน (ไม่นับเป็นรายได้)', type: 'income', book_id: 'all', color: '#ec4899', tax_deductible: false });
  }
}

// Signature Move: เส้นคลื่นไหมสีทอง (Gold Silk Cashflow Wave จากยอดรับ-จ่ายจริงของเดือน ไม่มีข้อมูลปลอม)
function renderHeroSilkWave(monthTxs) {
  const lineEl = document.getElementById('heroSilkWaveLine');
  const areaEl = document.getElementById('heroSilkWaveArea');
  const dotEl = document.getElementById('heroSilkWaveDot');
  const glowEl = document.getElementById('heroSilkWaveGlow');
  if (!lineEl || !areaEl) return;

  const W = 320, H = 52, PAD_T = 8, PAD_B = 44;
  const active = (monthTxs || []).filter(t => (t.type === 'income' && !isRefund(t)) || t.type === 'expense');
  if (active.length === 0) {
    lineEl.setAttribute('d', `M0,${PAD_B} L${W},${PAD_B}`);
    lineEl.setAttribute('opacity', '0.32');
    areaEl.setAttribute('d', `M0,${PAD_B} L${W},${PAD_B} L${W},${H} L0,${H} Z`);
    if (dotEl) dotEl.setAttribute('opacity', '0');
    if (glowEl) glowEl.setAttribute('opacity', '0');
    return;
  }

  // รวมกระแสเงินสดสะสมรายวันตามวันที่จริงในเดือน
  const dayNet = new Map();
  active.forEach(t => {
    const day = parseInt(String(t.date || '').slice(8, 10), 10) || 1;
    const delta = t.type === 'income' ? (Number(t.amount) || 0) : -ownAmount(t);
    dayNet.set(day, (dayNet.get(day) || 0) + delta);
  });
  const sortedDays = Array.from(dayNet.keys()).sort((a, b) => a - b);
  const series = [0];
  let running = 0;
  sortedDays.forEach(d => {
    running += dayNet.get(d);
    series.push(running);
  });
  if (series.length < 3) series.push(running);

  const minV = Math.min(...series);
  const maxV = Math.max(...series);
  const span = Math.max(1, maxV - minV);
  const pts = series.map((v, i) => ({
    x: (i / (series.length - 1)) * W,
    y: PAD_B - ((v - minV) / span) * (PAD_B - PAD_T),
  }));

  // แปลงจุดเป็นเส้นโค้ง Cubic Bezier ลื่นเหมือนผืนผ้าไหม
  let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = Math.max(PAD_T - 2, Math.min(PAD_B + 2, p1.y + (p2.y - p0.y) / 6));
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = Math.max(PAD_T - 2, Math.min(PAD_B + 2, p2.y - (p3.y - p1.y) / 6));
    d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  }

  lineEl.setAttribute('d', d);
  lineEl.setAttribute('opacity', '0.95');
  areaEl.setAttribute('d', `${d} L${W},${H} L0,${H} Z`);
  const lastPt = pts[pts.length - 1];
  if (dotEl && lastPt) {
    dotEl.setAttribute('cx', lastPt.x.toFixed(1));
    dotEl.setAttribute('cy', lastPt.y.toFixed(1));
    dotEl.setAttribute('opacity', '1');
  }
  if (glowEl && lastPt) {
    glowEl.setAttribute('cx', lastPt.x.toFixed(1));
    glowEl.setAttribute('cy', lastPt.y.toFixed(1));
    glowEl.setAttribute('opacity', '0.28');
  }
}

function renderAll() {
  ensureRefundCategory();
  if (!state.books.some(b => b.id === selectedBookId)) {
    selectedBookId = state.books[0] ? state.books[0].id : 'personal';
  }
  renderBookPills();
  renderDropdowns();
  updateFormByType();
  renderHome();
  renderHistory();
  renderSettingsLists();
  updateSyncBadge();
  syncAllSelectPickers();
  syncDatePickerButtons();
  document.getElementById('pendingCount').textContent = queue.length;
}

// ==================== Thai Material 3 Calendar & Month Bottom Sheet ====================
const THAI_DAYS_SHORT = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
const THAI_MONTHS_SHORT = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const THAI_MONTHS_FULL = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
const CAL_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`;

function parseIsoDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
  if (!m) return new Date();
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function toIsoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatThaiShortDate(iso) {
  const d = parseIsoDate(iso);
  return `${THAI_DAYS_SHORT[d.getDay()]} ${d.getDate()} ${THAI_MONTHS_SHORT[d.getMonth()]}`;
}

function formatThaiFullDateBtn(iso) {
  const d = parseIsoDate(iso);
  return `${THAI_DAYS_SHORT[d.getDay()]} ${d.getDate()} ${THAI_MONTHS_SHORT[d.getMonth()]} ${d.getFullYear() + 543}`;
}

function formatThaiMonthBtn(ym) {
  const m = /^(\d{4})-(\d{2})$/.exec(String(ym || ''));
  if (!m) return 'เลือกเดือน';
  return `${THAI_MONTHS_FULL[Number(m[2]) - 1]} ${Number(m[1]) + 543}`;
}

function syncDatePickerButtons() {
  const txDate = document.getElementById('txDate');
  const txBtn = document.querySelector('.sheet-picker-btn[data-for-date="txDate"]');
  if (txDate && txBtn) {
    txBtn.querySelector('.picker-val').textContent = formatThaiFullDateBtn(txDate.value);
  }
  const dashMonth = document.getElementById('dashMonth');
  const mBtn = document.querySelector('.sheet-picker-btn[data-for-month="dashMonth"]');
  if (dashMonth && mBtn) {
    mBtn.querySelector('.picker-val').textContent = formatThaiMonthBtn(dashMonth.value);
  }
  const periodLabel = document.getElementById('homeActivePeriodLabel');
  if (dashMonth && periodLabel) {
    const pm = /^(\d{4})-(\d{2})$/.exec(String(dashMonth.value || ''));
    if (pm) periodLabel.textContent = `${THAI_MONTHS_FULL[Number(pm[2]) - 1]} ${Number(pm[1]) + 543}`;
  }
}

function initThaiDatePickers() {
  const on = (id, ev, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(ev, fn);
  };
  // 1. แทนที่ช่องวันที่ (#txDate) ด้วยปุ่มเปิด Thai Material 3 Calendar Bottom Sheet
  const txDate = document.getElementById('txDate');
  if (txDate && !txDate.dataset.sheetBound) {
    txDate.dataset.sheetBound = '1';
    txDate.classList.add('native-select-hidden');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sheet-picker-btn';
    btn.dataset.forDate = 'txDate';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.innerHTML = `
      <span class="sheet-picker-left">
        <span class="picker-cat-ico" style="color:var(--muted);" aria-hidden="true">${CAL_ICON_SVG}</span>
        <span class="picker-val"></span>
      </span>
      <svg class="picker-chevron" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    `;
    txDate.insertAdjacentElement('afterend', btn);
    btn.addEventListener('click', () => openDateSheet(txDate));
  }

  // 2. แทนที่ช่องเดือนหน้าหลัก (#dashMonth) ด้วยปุ่มเปิด Thai Month Bottom Sheet
  const dashMonth = document.getElementById('dashMonth');
  if (dashMonth && !dashMonth.dataset.sheetBound) {
    dashMonth.dataset.sheetBound = '1';
    dashMonth.classList.add('native-select-hidden');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sheet-picker-btn pill-picker-btn';
    btn.dataset.forMonth = 'dashMonth';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.innerHTML = `
      <span class="sheet-picker-left">
        <span class="picker-cat-ico" style="color:var(--muted);" aria-hidden="true">${CAL_ICON_SVG}</span>
        <span class="picker-val"></span>
      </span>
      <svg class="picker-chevron" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    `;
    dashMonth.insertAdjacentElement('afterend', btn);
    btn.addEventListener('click', () => openMonthSheet(dashMonth));
  }

  // State & Handlers ของ Date Sheet
  let activeDateInput = null;
  let draftDate = new Date();
  let viewYear = draftDate.getFullYear();
  let viewMonth = draftDate.getMonth();
  let manualMode = false;
  let jumpMode = false;

  const setDateMode = (isManual) => {
    manualMode = isManual;
    document.getElementById('dateCalView').classList.toggle('hidden', isManual);
    document.getElementById('dateManualView').classList.toggle('hidden', !isManual);
    const toggleBtn = document.getElementById('btnToggleDateMode');
    toggleBtn.querySelector('.ico-pencil').classList.toggle('hidden', isManual);
    toggleBtn.querySelector('.ico-calendar').classList.toggle('hidden', !isManual);
    document.getElementById('dateManualErr').classList.add('hidden');
    if (isManual) {
      const dd = String(draftDate.getDate()).padStart(2, '0');
      const mm = String(draftDate.getMonth() + 1).padStart(2, '0');
      const inp = document.getElementById('dateManualInput');
      inp.value = `${dd}/${mm}/${draftDate.getFullYear()}`;
      setTimeout(() => inp.focus(), 60);
    }
  };

  const renderDateCalendar = () => {
    document.getElementById('dateSheetDisplay').textContent = formatThaiShortDate(toIsoDate(draftDate));
    document.getElementById('calMonthYearLabel').textContent = `${THAI_MONTHS_FULL[viewMonth]} ${viewYear + 543}`;
    document.getElementById('btnCalMonthYear').setAttribute('aria-expanded', String(jumpMode));
    document.getElementById('calMonthJump').classList.toggle('hidden', !jumpMode);
    document.getElementById('calDaysWrap').classList.toggle('hidden', jumpMode);

    if (jumpMode) {
      document.getElementById('calJumpYearLabel').textContent = String(viewYear + 543);
      const mGrid = document.getElementById('calJumpMonthGrid');
      mGrid.innerHTML = THAI_MONTHS_SHORT.map((lbl, idx) => `
        <button type="button" class="cal-month-pill ${idx === viewMonth ? 'active' : ''}" data-jm="${idx}">${lbl}</button>
      `).join('');
      mGrid.querySelectorAll('[data-jm]').forEach(b => {
        b.addEventListener('click', () => {
          viewMonth = Number(b.dataset.jm);
          jumpMode = false;
          renderDateCalendar();
        });
      });
      return;
    }

    const grid = document.getElementById('calDaysGrid');
    const firstDow = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const todayIso = toIsoDate(new Date());
    const selIso = toIsoDate(draftDate);

    let html = '';
    for (let i = 0; i < firstDow; i++) html += `<span class="cal-day-empty" aria-hidden="true"></span>`;
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${viewYear}-${String(monthOneBased(viewMonth)).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const cls = ['cal-day-btn'];
      if (iso === todayIso) cls.push('is-today');
      if (iso === selIso) cls.push('active');
      html += `<button type="button" class="${cls.join(' ')}" data-day="${day}">${day}</button>`;
    }
    grid.innerHTML = html;
    grid.querySelectorAll('[data-day]').forEach(b => {
      b.addEventListener('click', () => {
        draftDate = new Date(viewYear, viewMonth, Number(b.dataset.day));
        renderDateCalendar();
      });
    });
  };

  function monthOneBased(m) { return m + 1; }

  function parseManualDate(raw) {
    const m = /^(\d{1,2})\s*[\/\-\.]\s*(\d{1,2})\s*[\/\-\.]\s*(\d{4})$/.exec(String(raw || '').trim());
    if (!m) return null;
    const dd = Number(m[1]), mm = Number(m[2]);
    let yyyy = Number(m[3]);
    if (yyyy > 2400) yyyy -= 543; // รองรับ พ.ศ. อัตโนมัติ
    if (mm < 1 || mm > 12 || dd < 1 || dd > 31 || yyyy < 1990 || yyyy > 2100) return null;
    const d = new Date(yyyy, mm - 1, dd);
    if (d.getFullYear() !== yyyy || d.getMonth() !== mm - 1 || d.getDate() !== dd) return null;
    return d;
  }

  function openDateSheet(inputEl) {
    activeDateInput = inputEl;
    draftDate = parseIsoDate(inputEl.value);
    viewYear = draftDate.getFullYear();
    viewMonth = draftDate.getMonth();
    jumpMode = false;
    setDateMode(false);
    renderDateCalendar();
    openModal('dateSheet');
  }

  on('btnToggleDateMode', 'click', () => {
    if (manualMode) {
      const parsed = parseManualDate(document.getElementById('dateManualInput').value);
      if (parsed) {
        draftDate = parsed;
        viewYear = parsed.getFullYear();
        viewMonth = parsed.getMonth();
      }
      setDateMode(false);
      renderDateCalendar();
    } else {
      jumpMode = false;
      setDateMode(true);
    }
  });
  on('btnCalMonthYear', 'click', () => { jumpMode = !jumpMode; renderDateCalendar(); });
  on('btnCalPrev', 'click', () => {
    viewMonth--;
    if (viewMonth < 0) { viewMonth = 11; viewYear--; }
    renderDateCalendar();
  });
  on('btnCalNext', 'click', () => {
    viewMonth++;
    if (viewMonth > 11) { viewMonth = 0; viewYear++; }
    renderDateCalendar();
  });
  on('btnCalYearPrev', 'click', () => { viewYear--; renderDateCalendar(); });
  on('btnCalYearNext', 'click', () => { viewYear++; renderDateCalendar(); });
  on('btnDateToday', 'click', () => {
    draftDate = new Date();
    viewYear = draftDate.getFullYear();
    viewMonth = draftDate.getMonth();
    jumpMode = false;
    setDateMode(false);
    renderDateCalendar();
  });
  on('btnDateConfirm', 'click', () => {
    if (manualMode) {
      const parsed = parseManualDate(document.getElementById('dateManualInput').value);
      if (!parsed) {
        document.getElementById('dateManualErr').classList.remove('hidden');
        return;
      }
      draftDate = parsed;
    }
    if (activeDateInput) {
      activeDateInput.value = toIsoDate(draftDate);
      activeDateInput.dispatchEvent(new Event('change', { bubbles: true }));
      syncDatePickerButtons();
    }
    closeModal('dateSheet');
  });

  // Month Sheet (iOS Glass Drum Wheel + Stepper ซ้าย/ขวา)
  const WHEEL_ITEM_H = 44;
  const nowYearBase = Math.max(2027, new Date().getFullYear());
  const WHEEL_YEARS = Array.from({ length: 7 }, (_, i) => 2027 + i); // เริ่มต้นปี 2570 (2027) – 2576
  let wheelSelectedMonth = new Date().getMonth(); // 0-11
  let wheelSelectedYear = nowYearBase;
  let activeMonthInput = null;

  const shiftDashMonth = (delta) => {
    const dm = document.getElementById('dashMonth');
    if (!dm) return;
    const m = /^(\d{4})-(\d{2})$/.exec(String(dm.value || ''));
    const d = m ? new Date(Number(m[1]), Number(m[2]) - 1 + delta, 1) : new Date();
    dm.value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    dm.dispatchEvent(new Event('change', { bubbles: true }));
    syncDatePickerButtons();
  };
  on('btnHomeMonthPrev', 'click', () => shiftDashMonth(-1));
  on('btnHomeMonthNext', 'click', () => shiftDashMonth(1));

  const updateWheelTitle = () => {
    const titleEl = document.getElementById('monthSheetTitle');
    if (titleEl) {
      titleEl.textContent = `${THAI_MONTHS_FULL[wheelSelectedMonth]} ${wheelSelectedYear + 543}`;
    }
  };

  const syncWheelHighlight = (colEl, idx) => {
    if (!colEl) return;
    colEl.querySelectorAll('.wheel-item').forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };

  const buildWheelCols = () => {
    const mCol = document.getElementById('wheelMonthCol');
    const yCol = document.getElementById('wheelYearCol');
    if (!mCol || !yCol || mCol.dataset.built) return;
    mCol.dataset.built = '1';

    mCol.innerHTML = `<div class="wheel-spacer"></div>` +
      THAI_MONTHS_FULL.map((lbl, idx) =>
        `<button type="button" class="wheel-item" role="option" data-m-idx="${idx}">${lbl}</button>`
      ).join('') + `<div class="wheel-spacer"></div>`;

    yCol.innerHTML = `<div class="wheel-spacer"></div>` +
      WHEEL_YEARS.map((yr, idx) =>
        `<button type="button" class="wheel-item is-year" role="option" data-y-idx="${idx}">${yr + 543}</button>`
      ).join('') + `<div class="wheel-spacer"></div>`;

    mCol.querySelectorAll('.wheel-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.mIdx);
        mCol.scrollTo({ top: idx * WHEEL_ITEM_H, behavior: 'smooth' });
      });
    });
    yCol.querySelectorAll('.wheel-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.yIdx);
        yCol.scrollTo({ top: idx * WHEEL_ITEM_H, behavior: 'smooth' });
      });
    });

    mCol.addEventListener('scroll', () => {
      const idx = Math.max(0, Math.min(11, Math.round(mCol.scrollTop / WHEEL_ITEM_H)));
      if (idx !== wheelSelectedMonth) {
        wheelSelectedMonth = idx;
        syncWheelHighlight(mCol, idx);
        updateWheelTitle();
      }
    }, { passive: true });

    yCol.addEventListener('scroll', () => {
      const idx = Math.max(0, Math.min(WHEEL_YEARS.length - 1, Math.round(yCol.scrollTop / WHEEL_ITEM_H)));
      const yr = WHEEL_YEARS[idx];
      if (yr !== wheelSelectedYear) {
        wheelSelectedYear = yr;
        syncWheelHighlight(yCol, idx);
        updateWheelTitle();
      }
    }, { passive: true });
  };

  const scrollWheelsTo = (monthIdx, yearVal, smooth) => {
    const mCol = document.getElementById('wheelMonthCol');
    const yCol = document.getElementById('wheelYearCol');
    wheelSelectedMonth = Math.max(0, Math.min(11, monthIdx));
    let yIdx = WHEEL_YEARS.indexOf(yearVal);
    if (yIdx < 0) yIdx = WHEEL_YEARS.indexOf(nowYearBase);
    wheelSelectedYear = WHEEL_YEARS[yIdx];
    const behavior = smooth ? 'smooth' : 'instant';
    if (mCol) { mCol.scrollTo({ top: wheelSelectedMonth * WHEEL_ITEM_H, behavior }); syncWheelHighlight(mCol, wheelSelectedMonth); }
    if (yCol) { yCol.scrollTo({ top: yIdx * WHEEL_ITEM_H, behavior }); syncWheelHighlight(yCol, yIdx); }
    updateWheelTitle();
  };

  function openMonthSheet(inputEl) {
    activeMonthInput = inputEl;
    buildWheelCols();
    const m = /^(\d{4})-(\d{2})$/.exec(String(inputEl.value || ''));
    const yr = m ? Number(m[1]) : nowYearBase;
    const mo = m ? Number(m[2]) - 1 : new Date().getMonth();
    openModal('monthSheet');
    requestAnimationFrame(() => scrollWheelsTo(mo, yr, false));
  }

  on('btnMonthJumpToday', 'click', () => {
    const now = new Date();
    scrollWheelsTo(now.getMonth(), now.getFullYear(), true);
  });

  on('btnMonthConfirm', 'click', () => {
    const ym = `${wheelSelectedYear}-${String(wheelSelectedMonth + 1).padStart(2, '0')}`;
    if (activeMonthInput) {
      activeMonthInput.value = ym;
      activeMonthInput.dispatchEvent(new Event('change', { bubbles: true }));
      syncDatePickerButtons();
    }
    closeModal('monthSheet');
  });
  syncDatePickerButtons();
}

// ==================== Universal Bottom Sheet Picker (แทน Dropdown ทุกตัวในแอป) ====================
const SELECT_SHEET_TITLES = {
  dashBookFilter: 'เลือกสมุดบัญชี',
  histBookFilter: 'กรองตามสมุดบัญชี',
  histTypeFilter: 'กรองตามประเภท',
  recBookFilter: 'กรองสลิปตามสมุด',
  taxYearSelect: 'เลือกปีภาษี',
  txBook: 'เลือกสมุดบัญชี',
  txToBook: 'โอนไปยังสมุด',
  txToAccount: 'เข้ากระเป๋าเงิน',
  txAccount: 'เลือกกระเป๋าเงิน',
  txMerchantSelect: 'เลือกร้านค้า',
  cashEvidenceType: 'เลือกชนิดหลักฐานเงินสด',
  newBookTax: 'เลือกประเภทรายได้สำหรับภาษี',
  newBookDefaultAcc: 'เลือกกระเป๋า MAKE ที่ผูกคู่กัน',
  newCatType: 'เลือกประเภทหมวดหมู่',
  newCatBook: 'เลือกสมุดที่ใช้หมวดนี้',
  newAccType: 'เลือกประเภทกระเป๋าเงิน',
  budgetTargetAccount: 'เลือกกระเป๋าโยนเงินเหลือ',
  goalLinkSelect: 'นับยอดเพิ่มอัตโนมัติจาก',
};

function getSelectOptionDecoration(selectId, optVal) {
  if (['txBook', 'dashBookFilter', 'histBookFilter', 'recBookFilter', 'txToBook', 'newCatBook'].includes(selectId)) {
    const b = state.books.find(x => x.id === optVal);
    if (b) return `<span class="picker-dot" style="--dot-color:${b.color || '#38bdf8'}"></span>`;
  }
  if (['txAccount', 'txToAccount', 'newBookDefaultAcc', 'budgetTargetAccount'].includes(selectId)) {
    const a = state.accounts.find(x => x.id === optVal);
    if (a) return getAccountBrandIcon(a);
  }
  if (selectId === 'goalLinkSelect' && optVal) {
    if (optVal.startsWith('cat:')) {
      const c = state.categories.find(x => x.id === optVal.slice(4));
      if (c) return `<span class="picker-dot" style="--dot-color:${getCatColor(c)}"></span>`;
    }
    if (optVal.startsWith('acc:')) {
      const a = state.accounts.find(x => x.id === optVal.slice(4));
      if (a) return getAccountBrandIcon(a);
    }
  }
  return '';
}

function initUniversalSelectSheets() {
  document.querySelectorAll('select:not(#txCategory):not(#dashBookFilter)').forEach(sel => {
    if (sel.dataset.sheetBound) return;
    sel.dataset.sheetBound = '1';
    sel.classList.add('native-select-hidden');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sheet-picker-btn' + (sel.closest('.home-pill-bar') ? ' pill-picker-btn' : '');
    btn.dataset.forSelect = sel.id;
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.innerHTML = `
      <span class="sheet-picker-left">
        <span class="picker-deco"></span>
        <span class="picker-val"></span>
      </span>
      <svg class="picker-chevron" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
    `;
    sel.insertAdjacentElement('afterend', btn);

    btn.addEventListener('click', () => openUniversalSelectSheet(sel));
    sel.addEventListener('change', () => syncSelectPickerButton(sel));
  });
  syncAllSelectPickers();
}

function syncSelectPickerButton(sel) {
  if (!sel || !sel.id) return;
  const btn = document.querySelector(`.sheet-picker-btn[data-for-select="${sel.id}"]`);
  if (!btn) return;
  btn.classList.toggle('hidden', sel.classList.contains('hidden'));
  const opt = sel.options[sel.selectedIndex];
  const valEl = btn.querySelector('.picker-val');
  const decoEl = btn.querySelector('.picker-deco');
  if (valEl) valEl.textContent = opt ? opt.textContent : 'เลือก...';
  if (decoEl) {
    const deco = opt ? getSelectOptionDecoration(sel.id, opt.value) : '';
    decoEl.innerHTML = deco;
    decoEl.classList.toggle('hidden', !deco);
  }
}

function syncAllSelectPickers() {
  document.querySelectorAll('select[data-sheet-bound="1"]').forEach(syncSelectPickerButton);
}

function openUniversalSelectSheet(sel) {
  const titleEl = document.getElementById('selectSheetTitle');
  const listEl = document.getElementById('selectSheetList');
  if (!titleEl || !listEl) return;

  titleEl.textContent = SELECT_SHEET_TITLES[sel.id] || 'เลือกรายการ';
  const curVal = sel.value;
  listEl.innerHTML = Array.from(sel.options).map(opt => {
    const isSel = opt.value === curVal;
    const deco = getSelectOptionDecoration(sel.id, opt.value);
    return `
      <button type="button" class="sheet-opt-item ${isSel ? 'active' : ''}" data-opt-val="${escapeHtml(opt.value)}">
        <span class="sheet-cat-left">
          ${deco}
          <span class="sheet-cat-name">${escapeHtml(opt.textContent)}</span>
        </span>
        ${isSel ? `<span class="sheet-cat-check" aria-hidden="true">${ICONS.check}</span>` : ''}
      </button>
    `;
  }).join('');

  listEl.querySelectorAll('[data-opt-val]').forEach(item => {
    item.addEventListener('click', () => {
      sel.value = item.dataset.optVal;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      syncSelectPickerButton(sel);
      closeModal('selectSheet');
    });
  });
  openModal('selectSheet');
}

function getCatColor(cat) {
  if (!cat) return '#ffd400';
  return cat.color || CATEGORY_COLORS[cat.id] || '#ffd400';
}

function updateSelectColors() {
  const bookSel = document.getElementById('txBook');
  const book = state.books.find(b => b.id === selectedBookId);
  if (bookSel) bookSel.style.setProperty('--select-color', (book && book.color) || '#f5c400');

  const catSel = document.getElementById('txCategory');
  const cat = state.categories.find(c => c.id === selectedCatId);
  if (catSel) catSel.style.setProperty('--select-color', getCatColor(cat));
}

function renderBookPills() {
  const sel = document.getElementById('txBook');
  const activeBooks = state.books.filter(b => b.active !== false);
  sel.innerHTML = activeBooks.map(b => `<option value="${b.id}">${escapeHtml(b.name)}</option>`).join('');
  if (activeBooks.some(b => b.id === selectedBookId)) {
    sel.value = selectedBookId;
  } else if (activeBooks[0]) {
    selectedBookId = activeBooks[0].id;
    sel.value = selectedBookId;
  }
  updateSelectColors();
}

function renderCategoryChips() {
  const sel = document.getElementById('txCategory');
  const filtered = state.categories.filter(c =>
    c.type === currentType && (c.book_id === 'all' || c.book_id === selectedBookId)
  );
  if (!filtered.some(c => c.id === selectedCatId)) {
    selectedCatId = filtered[0] ? filtered[0].id : '';
  }
  sel.innerHTML = filtered.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
  sel.value = selectedCatId;
  updateSelectColors();

  // อัปเดตปุ่มเปิด Bottom Sheet + รายการในแผ่นสไลด์เลือกหมวดหมู่ (แถบสีเต็ม + ไอคอนตรงหมวด)
  const activeCat = filtered.find(c => c.id === selectedCatId);
  const triggerBtn = document.getElementById('btnPickCategory');
  const iconEl = document.getElementById('txCatIcon');
  const lblEl = document.getElementById('txCatLabel');
  if (triggerBtn) triggerBtn.style.setProperty('--cat-color', getCatColor(activeCat));
  if (iconEl) iconEl.innerHTML = getCategoryIconSvg(activeCat);
  if (lblEl) lblEl.textContent = activeCat ? activeCat.name : 'เลือกหมวดหมู่';

  const sheetTitle = document.getElementById('catSheetTitle');
  if (sheetTitle) sheetTitle.textContent = currentType === 'income' ? 'เลือกหมวดรายรับ' : 'เลือกหมวดรายจ่าย';

  const grid = document.getElementById('categorySheetGrid');
  if (grid) {
    grid.innerHTML = filtered.map(c => {
      const isSelected = c.id === selectedCatId;
      const color = getCatColor(c);
      return `
        <button type="button" class="sheet-cat-item cat-color-bar ${isSelected ? 'active' : ''}" style="--cat-color:${color}" data-pick-cat="${c.id}">
          <span class="sheet-cat-left">
            <span class="cat-svg-ico" aria-hidden="true">${getCategoryIconSvg(c)}</span>
            <span class="sheet-cat-name">${escapeHtml(c.name)}</span>
          </span>
          ${isSelected ? `<span class="sheet-cat-check" aria-hidden="true">${ICONS.check}</span>` : ''}
        </button>
      `;
    }).join('');
    grid.querySelectorAll('[data-pick-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedCatId = btn.dataset.pickCat;
        sel.value = selectedCatId;
        renderCategoryChips();
        suggestWalletForCategory(selectedCatId);
        closeModal('categorySheet');
      });
    });
  }
  updateRoomBillVisibility();
}

function renderDropdowns() {
  renderCategoryChips();
  const accHtml = state.accounts.map(a => `<option value="${a.id}">${escapeHtml(a.name)}</option>`).join('');
  document.getElementById('txAccount').innerHTML = accHtml;
  document.getElementById('txToAccount').innerHTML = accHtml;
  document.getElementById('newBookDefaultAcc').innerHTML = `<option value="">ไม่ผูก (เลือกเองตอนจด)</option>` + accHtml;
  const budgetTargetSel = document.getElementById('budgetTargetAccount');
  if (budgetTargetSel) {
    const personalAccId = (state.books.find(b => b.id === getPersonalBookId()) || {}).default_account_id || 'make_personal';
    const targetCandidates = state.accounts.filter(a => a.id !== personalAccId);
    const list = targetCandidates.length ? targetCandidates : state.accounts;
    budgetTargetSel.innerHTML = list.map(a => `<option value="${a.id}">${escapeHtml(displayAccountName(a))}</option>`).join('');
    const chosen = getBudgetTargetAccount(loadDailyBudgetConfig());
    if (chosen) budgetTargetSel.value = chosen.id;
  }
  const catBookSel = document.getElementById('newCatBook');
  const keepCatBook = catBookSel.value;
  catBookSel.innerHTML = `<option value="all">ทุกสมุด</option>` + state.books.map(b => `<option value="${b.id}">${escapeHtml(b.name)}</option>`).join('');
  if (keepCatBook) catBookSel.value = keepCatBook;

  const goalLinkSel = document.getElementById('goalLinkSelect');
  if (goalLinkSel) {
    const keepLink = goalLinkSel.value;
    const catOpts = state.categories.filter(c => c.type === 'expense')
      .map(c => `<option value="cat:${c.id}">หมวดรายจ่าย: ${escapeHtml(c.name)}</option>`).join('');
    const accOpts = state.accounts
      .map(a => `<option value="acc:${a.id}">ยอดในกระเป๋า: ${escapeHtml(displayAccountName(a))}</option>`).join('');
    goalLinkSel.innerHTML = `<option value="">อัปเดตยอดเอง (ไม่ผูกอัตโนมัติ)</option>${catOpts}${accOpts}`;
    if (keepLink) goalLinkSel.value = keepLink;
  }

  const bookOpts = state.books.map(b => `<option value="${b.id}">${escapeHtml(b.name)}</option>`).join('');
  document.getElementById('txToBook').innerHTML = bookOpts;
  document.getElementById('dashBookFilter').innerHTML = `<option value="all">ทุกสมุด</option>` + bookOpts;
  document.getElementById('histBookFilter').innerHTML = `<option value="all">ทุกสมุด</option>` + bookOpts;
  document.getElementById('recBookFilter').innerHTML = `<option value="all">ทุกสมุด</option>` + bookOpts;
  syncBookDefaults();
}

let userPickedAccount = false;

function resolveBookForAccount(accId) {
  if (!accId) return getPersonalBookId();
  const exact = state.books.find(b => b.default_account_id === accId);
  if (exact) return exact.id;
  const acc = state.accounts.find(a => a.id === accId);
  if (acc && (acc.type === 'investment' || /หุ้น|dime/i.test(acc.name || ''))) {
    const invBook = state.books.find(b => b.default_tax_type === 'INVEST' || b.id === 'invest');
    if (invBook) return invBook.id;
  }
  return getPersonalBookId();
}

function updateFormByType() {
  const isTransfer = currentType === 'transfer';
  document.getElementById('transferFields').classList.toggle('hidden', !isTransfer);
  document.getElementById('categoryField').classList.toggle('hidden', isTransfer);
  document.getElementById('partnerSplitWrap').classList.toggle('hidden', currentType !== 'expense');
  const toBookWrap = document.getElementById('txToBookWrap');
  if (toBookWrap) toBookWrap.classList.toggle('hidden', !isTransfer);
  const lblBook = document.getElementById('lblBook');
  if (lblBook) lblBook.textContent = isTransfer ? 'โอนจากสมุด (จัดให้อัตโนมัติ)' : 'สมุดบัญชี (จัดให้อัตโนมัติตามกระเป๋า)';
  const lblAcc = document.getElementById('lblAccount');
  if (lblAcc) lblAcc.textContent = isTransfer ? 'โอนออกจากกระเป๋า' : 'กระเป๋าเงิน';
  if (!isTransfer) {
    renderCategoryChips();
  }
  updateRoomBillVisibility();
  updatePartnerPreview();
  updateCounterpartyField();
  syncBookDefaults();
}

function suggestWalletForCategory(catId) {
  if (currentType !== 'expense' || !catId || userPickedAccount) return;
  const cat = state.categories.find(c => c.id === catId);
  const name = `${(cat && cat.name) || ''}`;
  let match = null;
  if (catId === 'exp_food' || /อาหาร|กิน|ข้าว|เครื่องดื่ม/.test(name)) {
    match = state.accounts.find(a => /กิน|อาหาร/.test(a.name || ''));
  } else if (catId === 'exp_bills' || /น้ำ|ไฟ|ห้อง|เน็ต/.test(name)) {
    match = state.accounts.find(a => /ห้อง|บิล/.test(a.name || ''));
  } else if (/หนี้|tiktok/i.test(name)) {
    match = state.accounts.find(a => /หนี้|tiktok/i.test(a.name || ''));
  } else if (/กยศ/.test(name)) {
    match = state.accounts.find(a => /กยศ/.test(a.name || ''));
  } else if (catId === 'exp_buy_stock' || /หุ้น|กองทุน/.test(name)) {
    match = state.accounts.find(a => a.type === 'investment' || /หุ้น|dime/i.test(a.name || ''));
  } else if (selectedBookId === getPersonalBookId() && ['exp_travel', 'exp_shop', 'exp_other'].includes(catId)) {
    match = state.accounts.find(a => /ทั่วไป|ใช้จ่าย/.test(a.name || ''));
  }
  const accSel = document.getElementById('txAccount');
  if (match && accSel) {
    accSel.value = match.id;
    toggleCashEvidence();
    updateTxDetailsSummary();
    syncSelectPickerButton(accSel);
  }
}

function updateCounterpartyField() {
  const sel = document.getElementById('txMerchantSelect');
  const inp = document.getElementById('txCounterparty');
  const lbl = document.getElementById('lblCounterparty');
  if (currentType === 'expense') {
    lbl.textContent = 'ร้านค้า';
    sel.classList.remove('hidden');
    inp.classList.toggle('hidden', sel.value !== '__other__');
  } else {
    lbl.textContent = 'ลูกค้า / คู่ค้า';
    sel.classList.add('hidden');
    inp.classList.remove('hidden');
  }
  syncSelectPickerButton(sel);
}

function getCounterpartyValue() {
  if (currentType === 'expense') {
    const selVal = document.getElementById('txMerchantSelect').value;
    if (selVal === '__other__') return document.getElementById('txCounterparty').value.trim();
    return selVal;
  }
  return document.getElementById('txCounterparty').value.trim();
}

function setCounterpartyValue(val) {
  const v = (val || '').trim();
  const sel = document.getElementById('txMerchantSelect');
  const inp = document.getElementById('txCounterparty');
  if (currentType === 'expense') {
    if (!v) {
      sel.value = '';
      inp.value = '';
    } else if (v === '7-Eleven' || v === 'CJ More') {
      sel.value = v;
      inp.value = '';
    } else {
      sel.value = '__other__';
      inp.value = v;
    }
  } else {
    inp.value = v;
  }
  updateCounterpartyField();
}

function updatePartnerPreview() {
  const preview = document.getElementById('partnerSplitPreview');
  const checked = document.getElementById('txHasPartner').checked;
  const full = parseFloat(document.getElementById('txAmount').value) || 0;
  const partner = checked ? (parseFloat(document.getElementById('txPartnerAmt').value) || 0) : 0;
  if (currentType !== 'expense' || !checked || partner <= 0 || full <= 0) {
    preview.classList.add('hidden');
    return;
  }
  const own = full - partner;
  preview.classList.remove('hidden');
  if (own < 0) {
    preview.innerHTML = `<div class="split-err">ยอดที่จ่ายแทนเกินยอดเต็มค่ะ</div>`;
  } else {
    preview.innerHTML = `
      <div class="split-summary-grid">
        <div class="split-chip">
          <span>ของคุณ</span>
          <strong>${formatBaht(own)}</strong>
        </div>
        <div class="split-chip partner">
          <span>รอโอนคืน</span>
          <strong>${formatBaht(partner)}</strong>
        </div>
      </div>
    `;
  }
}

// ==================== Room Bill & Utility Meter Calculator (บิลค่าห้อง + มิเตอร์น้ำ-ไฟ + โหมดหาร) ====================
let rbSplitMode = 'all'; // 'all' | 'rent_only' | 'none'
let rbPayMode = 'full';  // 'full' (โอนเต็มให้หอ) | 'own_only' (โอนเฉพาะส่วนตัวเอง)

function isBillCategory(catId) {
  if (!catId) return false;
  if (catId === 'exp_bills') return true;
  const cat = state.categories.find(c => c.id === catId);
  return !!(cat && /น้ำ|ไฟ|ห้อง|เช่า|บิล/.test(cat.name || ''));
}

function parseRoomBillFromNote(note) {
  const s = String(note || '');
  if (!/เช่า\s*[\d,.]+|ไฟ\s*[\d.]+→[\d.]+|น้ำ\s*[\d.]+→[\d.]+/.test(s)) return null;
  const num = (v) => (v ? parseFloat(String(v).replace(/,/g, '')) || 0 : 0);
  const rentM = s.match(/เช่า\s*([\d,.]+)/);
  const waterM = s.match(/น้ำ\s*([\d.]+)→([\d.]+)\s*\([^)]*?฿([\d,.]+)\)/);
  const elecM = s.match(/ไฟ\s*([\d.]+)→([\d.]+)\s*\(([\d.]+)น\.×([\d.]+)=฿([\d,.]+)\)/);
  const extraM = s.match(/อื่นๆ\s*฿([\d,.]+)/);
  return {
    rent: rentM ? num(rentM[1]) : 0,
    waterPrev: waterM ? num(waterM[1]) : 0,
    waterCurr: waterM ? num(waterM[2]) : 0,
    waterAmt: waterM ? num(waterM[3]) : 0,
    elecPrev: elecM ? num(elecM[1]) : 0,
    elecCurr: elecM ? num(elecM[2]) : 0,
    elecUnits: elecM ? num(elecM[3]) : 0,
    elecRate: elecM ? num(elecM[4]) : 0,
    elecAmt: elecM ? num(elecM[5]) : 0,
    extra: extraM ? num(extraM[1]) : 0,
  };
}

function getLastRoomBillMeta() {
  const sorted = [...state.transactions]
    .filter(t => t.type === 'expense' && t.note)
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || String(b.created_at || '').localeCompare(String(a.created_at || '')));
  for (const t of sorted) {
    const parsed = parseRoomBillFromNote(t.note);
    if (parsed) return { ...parsed, date: t.date };
  }
  return null;
}

function computeRoomBill({ rent = 0, extra = 0, waterPrev = 0, waterCurr = 0, waterAmt = 0, elecPrev = 0, elecCurr = 0, elecRate = 0, splitMode = 'all', payMode = 'full' }) {
  const r = Math.max(0, Number(rent) || 0);
  const ex = Math.max(0, Number(extra) || 0);
  const wPrev = Math.max(0, Number(waterPrev) || 0);
  const wCurr = Math.max(0, Number(waterCurr) || 0);
  const wUnits = wCurr > wPrev ? Number((wCurr - wPrev).toFixed(2)) : 0;
  const wAmt = Math.max(0, Number(waterAmt) || 0);

  const ePrev = Math.max(0, Number(elecPrev) || 0);
  const eCurr = Math.max(0, Number(elecCurr) || 0);
  const eUnits = eCurr > ePrev ? Number((eCurr - ePrev).toFixed(2)) : 0;
  const eRate = Math.max(0, Number(elecRate) || 0);
  const eAmt = Number((eUnits * eRate).toFixed(2));

  const total = Number((r + wAmt + eAmt + ex).toFixed(2));
  let partnerShare = 0;
  if (splitMode === 'all') {
    partnerShare = Number((total / 2).toFixed(2));
  } else if (splitMode === 'rent_only') {
    partnerShare = Number((r / 2).toFixed(2));
  }
  const myShare = Math.max(0, Number((total - partnerShare).toFixed(2)));
  const txAmount = (splitMode !== 'none' && payMode === 'own_only') ? myShare : total;
  const txPartnerAmt = (splitMode !== 'none' && payMode === 'full') ? partnerShare : 0;

  return {
    rent: r, extra: ex,
    waterPrev: wPrev, waterCurr: wCurr, waterUnits: wUnits, waterAmt: wAmt,
    elecPrev: ePrev, elecCurr: eCurr, elecUnits: eUnits, elecRate: eRate, elecAmt: eAmt,
    total, partnerShare, myShare, txAmount, txPartnerAmt,
    splitMode, payMode,
  };
}

function buildRoomBillNote(c) {
  const parts = [];
  if (c.rent > 0) parts.push(`เช่า ${c.rent}`);
  if (c.waterAmt > 0 || c.waterCurr > 0) {
    parts.push(c.waterCurr > 0
      ? `น้ำ ${c.waterPrev}→${c.waterCurr} (${c.waterUnits}น. ฿${c.waterAmt})`
      : `น้ำ ฿${c.waterAmt}`);
  }
  if (c.elecAmt > 0 || c.elecCurr > 0) {
    parts.push(c.elecCurr > 0
      ? `ไฟ ${c.elecPrev}→${c.elecCurr} (${c.elecUnits}น.×${c.elecRate}=฿${c.elecAmt})`
      : `ไฟ ฿${c.elecAmt}`);
  }
  if (c.extra > 0) parts.push(`อื่นๆ ฿${c.extra}`);
  if (!parts.length) return '';
  let splitTag = '';
  if (c.splitMode === 'all') splitTag = ` [หารทั้งหมด: เรา ฿${c.myShare} / แฟน ฿${c.partnerShare}]`;
  else if (c.splitMode === 'rent_only') splitTag = ` [หารเฉพาะค่าเช่า: เรา ฿${c.myShare} / แฟน ฿${c.partnerShare}]`;
  return `ค่าห้อง · ${parts.join(' | ')} | รวม ฿${c.total}${splitTag}`;
}

function updateRoomBillVisibility() {
  const wrap = document.getElementById('roomBillWrap');
  if (!wrap) return;
  const show = currentType === 'expense' && isBillCategory(selectedCatId);
  wrap.classList.toggle('hidden', !show);
  if (!show) {
    const chk = document.getElementById('txHasRoomBill');
    if (chk && chk.checked) resetRoomBillForm();
  }
}

function prefillRoomBillFromLast() {
  const last = getLastRoomBillMeta();
  const hint = document.getElementById('roomBillPrevHint');
  if (!last) {
    if (hint) hint.classList.add('hidden');
    return;
  }
  const setIfEmpty = (id, val) => {
    const el = document.getElementById(id);
    if (el && !el.value && val > 0) el.value = val;
  };
  setIfEmpty('rbRent', last.rent);
  setIfEmpty('rbWaterPrev', last.waterCurr);
  setIfEmpty('rbElecPrev', last.elecCurr);
  setIfEmpty('rbElecRate', last.elecRate);
  if (hint) {
    const parts = [];
    if (last.elecUnits > 0) parts.push(`ไฟ ${last.elecUnits} หน่วย (${formatBaht(last.elecAmt)})`);
    if (last.waterCurr > 0) parts.push(`มิเตอร์น้ำล่าสุด ${last.waterCurr}`);
    if (parts.length) {
      hint.textContent = `ดึงค่าตั้งต้นจากบิลก่อนแล้วค่ะ · เดือนก่อน: ${parts.join(' · ')}`;
      hint.classList.remove('hidden');
    } else {
      hint.classList.add('hidden');
    }
  }
}

function syncRoomBillToForm() {
  const chk = document.getElementById('txHasRoomBill');
  if (!chk || !chk.checked) return;
  const getVal = (id) => parseFloat((document.getElementById(id) || {}).value) || 0;
  const calc = computeRoomBill({
    rent: getVal('rbRent'),
    extra: getVal('rbExtra'),
    waterPrev: getVal('rbWaterPrev'),
    waterCurr: getVal('rbWaterCurr'),
    waterAmt: getVal('rbWaterAmt'),
    elecPrev: getVal('rbElecPrev'),
    elecCurr: getVal('rbElecCurr'),
    elecRate: getVal('rbElecRate'),
    splitMode: rbSplitMode,
    payMode: rbPayMode,
  });

  const wBadge = document.getElementById('rbWaterUnits');
  if (wBadge) wBadge.textContent = `${calc.waterUnits} หน่วย`;
  const eBadge = document.getElementById('rbElecUnits');
  if (eBadge) eBadge.textContent = `${calc.elecUnits} หน่วย · ${formatBaht(calc.elecAmt)}`;

  const payWrap = document.getElementById('rbPayModeWrap');
  if (payWrap) payWrap.classList.toggle('hidden', calc.splitMode === 'none');

  const last = getLastRoomBillMeta();
  const hint = document.getElementById('roomBillPrevHint');
  if (hint && last && last.elecUnits > 0) {
    const diff = Number((calc.elecUnits - last.elecUnits).toFixed(1));
    const diffTxt = calc.elecUnits > 0
      ? ` · เดือนนี้ ${diff > 0 ? '+' : ''}${diff} หน่วย`
      : '';
    hint.textContent = `เดือนก่อน: ไฟ ${last.elecUnits} หน่วย (${formatBaht(last.elecAmt)})${diffTxt}`;
    hint.classList.remove('hidden');
  }

  const sumEl = document.getElementById('roomBillSummary');
  if (calc.total <= 0) {
    if (sumEl) sumEl.classList.add('hidden');
    return;
  }

  // ซิงก์ยอดเงิน + ช่องจ่ายแทนแฟน + หมายเหตุอัตโนมัติ
  document.getElementById('txAmount').value = calc.txAmount;
  const hasPartnerEl = document.getElementById('txHasPartner');
  const partnerFields = document.getElementById('partnerSplitFields');
  const partnerAmtEl = document.getElementById('txPartnerAmt');
  const usePartner = calc.txPartnerAmt > 0;
  if (hasPartnerEl) hasPartnerEl.checked = usePartner;
  if (partnerFields) partnerFields.classList.toggle('hidden', !usePartner);
  if (partnerAmtEl) partnerAmtEl.value = usePartner ? calc.txPartnerAmt : '';
  updatePartnerPreview();

  const noteStr = buildRoomBillNote(calc);
  if (noteStr) document.getElementById('txNote').value = noteStr;

  if (sumEl) {
    const tipHtml = usePartner
      ? `<div class="room-bill-tip">แอปกรอกยอดเต็ม <strong>${formatBaht(calc.total)}</strong> + จ่ายแทน <strong>${formatBaht(calc.partnerShare)}</strong> ให้แล้ว — สลิปที่แฟนโอนเข้ามาก่อนให้จดเป็น "รายรับ → รับเงินโอนคืน" เพื่อหักล้างเป็น ฿0 ค่ะ</div>`
      : (calc.splitMode !== 'none'
        ? `<div class="room-bill-tip">โหมดโอนเฉพาะส่วนตัวเอง: แอปกรอกยอด <strong>${formatBaht(calc.myShare)}</strong> ให้แล้วค่ะ</div>`
        : '');
    sumEl.innerHTML = `
      <div class="room-summary-row">
        <div class="split-chip">
          <span>รวมทั้งห้อง</span>
          <strong>${formatBaht(calc.total)}</strong>
        </div>
        <div class="split-chip">
          <span>ส่วนของคุณ</span>
          <strong>${formatBaht(calc.myShare)}</strong>
        </div>
        <div class="split-chip partner">
          <span>ส่วนของแฟน</span>
          <strong>${formatBaht(calc.partnerShare)}</strong>
        </div>
      </div>
      ${tipHtml}
    `;
    sumEl.classList.remove('hidden');
  }
}

function resetRoomBillForm() {
  rbSplitMode = 'all';
  rbPayMode = 'full';
  const chk = document.getElementById('txHasRoomBill');
  if (chk) chk.checked = false;
  const fields = document.getElementById('roomBillFields');
  if (fields) fields.classList.add('hidden');
  const sumEl = document.getElementById('roomBillSummary');
  if (sumEl) sumEl.classList.add('hidden');
  const hint = document.getElementById('roomBillPrevHint');
  if (hint) hint.classList.add('hidden');
  ['rbRent', 'rbExtra', 'rbWaterPrev', 'rbWaterCurr', 'rbWaterAmt', 'rbElecPrev', 'rbElecCurr', 'rbElecRate'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  const wBadge = document.getElementById('rbWaterUnits');
  if (wBadge) wBadge.textContent = '0 หน่วย';
  const eBadge = document.getElementById('rbElecUnits');
  if (eBadge) eBadge.textContent = '0 หน่วย · ฿0';
  document.querySelectorAll('#rbSplitMode .room-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.split === 'all'));
  document.querySelectorAll('#rbPayMode .room-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.pay === 'full'));
  const payWrap = document.getElementById('rbPayModeWrap');
  if (payWrap) payWrap.classList.remove('hidden');
}

// ยอดที่แฟนค้าง = ส่วนที่จ่ายแทนทั้งหมด - เงินที่แฟนโอนคืนแล้ว (คำนวณจากรายการจริง ซิงก์ได้ทุกเครื่อง)
function getPartnerOwe() {
  let paid = 0, refunded = 0;
  state.transactions.forEach(t => {
    if (t.type === 'expense') paid += Number(t.partner_amount) || 0;
    if (isRefund(t)) refunded += Number(t.amount) || 0;
  });
  return Math.max(0, Number((paid - refunded).toFixed(2)));
}

function renderPartnerOweBanner() {
  const owe = getPartnerOwe();
  const bar = document.getElementById('partnerOweBanner');
  bar.classList.toggle('hidden', owe <= 0);
  document.getElementById('partnerOweTotal').textContent = formatBaht(owe);
}

// กด "รับโอนคืนแล้ว" = เปิดฟอร์มรายรับที่กรอกไว้ให้แล้ว แค่แนบสลิปเงินเข้าแล้วกดบันทึก
function handleSettlePartner() {
  const owe = getPartnerOwe();
  if (owe <= 0) return;
  resetTxForm();
  switchTab('add');
  currentType = 'income';
  document.querySelectorAll('#txTypeGroup .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.type === 'income'));
  if (state.books.some(b => b.id === 'personal')) selectedBookId = 'personal';
  selectedCatId = REFUND_CAT;
  renderBookPills();
  updateFormByType();
  document.getElementById('txAmount').value = owe;
  document.getElementById('txNote').value = 'รับเงินโอนคืน';
  showToast(`แนบสลิปเงินเข้า ${formatBaht(owe)} แล้วกดบันทึกได้เลยค่ะ`);
}

function syncBookDefaults() {
  if (!userPickedAccount) {
    const book = state.books.find(b => b.id === selectedBookId);
    if (book && book.default_account_id && state.accounts.some(a => a.id === book.default_account_id)) {
      document.getElementById('txAccount').value = book.default_account_id;
    }
  }
  toggleCashEvidence();
  updateTxDetailsSummary();
  syncAllSelectPickers();
}

function updateTxDetailsSummary() {
  const preview = document.getElementById('txDetailsSummaryPreview');
  if (!preview) return;
  const dateVal = document.getElementById('txDate').value;
  const timeVal = document.getElementById('txTime').value;
  const today = new Date().toISOString().slice(0, 10);
  const dateLabel = dateVal === today ? 'วันนี้' : (dateVal || 'วันนี้');
  const book = state.books.find(b => b.id === selectedBookId);
  const merchant = getCounterpartyValue();
  const tail = merchant || (book ? book.name : '');
  preview.textContent = `${dateLabel}${timeVal ? ' ' + timeVal : ''}${tail ? ' · ' + tail : ''}`;
}

async function loadReceiptFile(file, label) {
  try {
    const compressed = await compressImage(file, 1280, 0.8);
    pendingReceiptBase64 = compressed;
    pendingReceiptMime = 'image/jpeg';
    document.getElementById('receiptName').textContent = label || file.name || 'รูปสลิป';
    const preview = document.getElementById('receiptPreview');
    preview.src = compressed;
    preview.classList.remove('hidden');
    document.getElementById('btnClearReceipt').classList.remove('hidden');
    autoParseAttachedSlip(compressed, false);
  } catch {
    showToast('อ่านรูปไม่สำเร็จค่ะ');
  }
}

function formatSlipDestination(parsed) {
  const cp = String((parsed && parsed.counterparty) || '').trim();
  const dest = String((parsed && parsed.destination_account) || '').trim();
  if (cp && dest && !cp.includes(dest)) return `${cp} (${dest})`;
  return cp || dest || '';
}

async function autoParseAttachedSlip(dataUrl, forceOverwrite) {
  const statusEl = document.getElementById('slipParseStatus');
  if (!statusEl || !dataUrl) return;
  if (!config.apiUrl || !config.apiToken) {
    statusEl.className = 'slip-parse-status is-muted';
    statusEl.innerHTML = `<span>เชื่อมต่อ Google Sheet + ใส่ GEMINI_API_KEY ฟรีเพื่อให้อ่านยอดและเวลาจากสลิปอัตโนมัติค่ะ</span>`;
    return;
  }

  statusEl.className = 'slip-parse-status';
  statusEl.innerHTML = `<span>กำลังอ่านยอด เวลา หมายเหตุ และบัญชีปลายทางจากสลิป...</span>`;

  try {
    const res = await fetch(config.apiUrl, {
      method: 'POST',
      redirect: 'follow',
      credentials: 'omit',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'parse_slip',
        token: config.apiToken,
        image_base64: dataUrl,
        image_mime: 'image/jpeg',
      }),
    });
    const json = await res.json();
    if (!json.ok) {
      statusEl.className = 'slip-parse-status is-muted';
      statusEl.innerHTML = `<span>อัปเดตและ Deploy Code.gs ใหม่เพื่อเปิดระบบอ่านสลิปอัตโนมัติในหน้านี้ค่ะ</span>`;
      return;
    }
    if (json.has_api_key === false) {
      statusEl.className = 'slip-parse-status is-muted';
      statusEl.innerHTML = `<span>ยังไม่ได้ใส่ GEMINI_API_KEY ใน Apps Script (กรอกข้อมูลเองได้ปกติ หรือใส่คีย์ฟรีเพื่อให้อ่านสลิปอัตโนมัติค่ะ)</span>`;
      return;
    }
    if (!json.ai_parsed || !json.parsed) {
      statusEl.className = 'slip-parse-status is-muted';
      statusEl.innerHTML = `<span>อ่านรายละเอียดจากรูปนี้ไม่ได้ชัดเจน — ตรวจสอบหรือกรอกเองได้เลยค่ะ</span><button type="button" class="slip-rescan-btn" id="btnRescanSlip">ลองอ่านใหม่</button>`;
      const rb = statusEl.querySelector('#btnRescanSlip');
      if (rb) rb.addEventListener('click', () => autoParseAttachedSlip(pendingReceiptBase64, true));
      return;
    }

    const p = json.parsed;
    const summaryParts = [];
    const amtEl = document.getElementById('txAmount');
    if (Number(p.amount) > 0 && (forceOverwrite || !amtEl.value)) {
      amtEl.value = Number(p.amount);
      updatePartnerPreview();
      summaryParts.push(formatBaht(p.amount));
    } else if (Number(p.amount) > 0) {
      summaryParts.push(formatBaht(p.amount));
    }

    if (/^\d{4}-\d{2}-\d{2}$/.test(String(p.date || ''))) {
      document.getElementById('txDate').value = p.date;
      syncDatePickerButtons();
      summaryParts.push(formatThaiFullDateBtn(p.date));
    }
    if (/^\d{2}:\d{2}$/.test(String(p.time || ''))) {
      document.getElementById('txTime').value = p.time;
      summaryParts.push(p.time);
    }

    const destStr = formatSlipDestination(p);
    if (destStr && (forceOverwrite || !getCounterpartyValue())) {
      setCounterpartyValue(destStr);
    }
    if (destStr) summaryParts.push(`ปลายทาง ${destStr}`);

    const slipMemo = String(p.memo || p.note || '').trim();
    const noteEl = document.getElementById('txNote');
    if (slipMemo && (forceOverwrite || !noteEl.value.trim())) {
      noteEl.value = slipMemo;
    }

    const hintCat = String(p.category_hint || '').trim().toLowerCase();
    if (hintCat && currentType !== 'transfer') {
      const matchedCat = state.categories.find(c =>
        c.type === currentType &&
        (c.book_id === 'all' || c.book_id === selectedBookId) &&
        c.name.toLowerCase().includes(hintCat)
      );
      if (matchedCat) {
        selectedCatId = matchedCat.id;
        renderCategoryChips();
      }
    }

    updateTxDetailsSummary();
    statusEl.className = 'slip-parse-status is-ok';
    statusEl.innerHTML = `<span>อ่านสลิปแล้ว: ${escapeHtml(summaryParts.join(' · ') || 'เติมข้อมูลให้เรียบร้อย')}</span><button type="button" class="slip-rescan-btn" id="btnRescanSlip">อ่านใหม่</button>`;
    const rb = statusEl.querySelector('#btnRescanSlip');
    if (rb) rb.addEventListener('click', () => autoParseAttachedSlip(pendingReceiptBase64, true));
  } catch {
    statusEl.className = 'slip-parse-status is-muted';
    statusEl.innerHTML = `<span>เชื่อมต่ออ่านสลิปไม่สำเร็จ — กรอกเองได้ปกติค่ะ</span><button type="button" class="slip-rescan-btn" id="btnRescanSlip">ลองใหม่</button>`;
    const rb = statusEl.querySelector('#btnRescanSlip');
    if (rb) rb.addEventListener('click', () => autoParseAttachedSlip(pendingReceiptBase64, true));
  }
}

function syncColorSwatches(targetId) {
  const input = document.getElementById(targetId);
  const row = document.querySelector(`.color-swatch-row[data-swatch-target="${targetId}"]`);
  if (!input || !row) return;
  const val = String(input.value || '').toLowerCase();
  row.querySelectorAll('.color-swatch').forEach(btn => {
    btn.classList.toggle('active', String(btn.dataset.color || '').toLowerCase() === val);
  });
}

function isCashAccount(accId) {
  const acc = state.accounts.find(a => a.id === accId);
  return !!acc && acc.type === 'cash';
}

function toggleCashEvidence() {
  const cash = isCashAccount(document.getElementById('txAccount').value);
  document.getElementById('cashEvidenceBox').classList.toggle('hidden', !cash);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}

// ==================== Book & Account Manager (Settings) ====================
function renderSettingsLists() {
  const booksWrap = document.getElementById('manageBooksList');
  booksWrap.innerHTML = '';
  state.books.forEach(b => {
    const acc = state.accounts.find(a => a.id === b.default_account_id);
    const card = document.createElement('div');
    card.className = 'compact-card';
    card.style.setProperty('--row-color', b.color || '#ffd400');
    card.innerHTML = `
      <div>
        <div class="compact-card-title">${escapeHtml(b.name)}</div>
        <div class="compact-card-sub">${acc ? escapeHtml(acc.name) : (TAX_LABELS[b.default_tax_type || ''] || 'ทั่วไป')}</div>
      </div>
      <div class="compact-card-actions">
        <button type="button" class="action-icon-btn" data-edit-book="${b.id}" title="แก้ไขสมุด" aria-label="แก้ไขสมุด">${ICONS.edit}</button>
        <button type="button" class="action-icon-btn danger" data-del-book="${b.id}" title="ลบสมุด" aria-label="ลบสมุด">${ICONS.trash}</button>
      </div>
    `;
    card.querySelector('[data-edit-book]').addEventListener('click', () => startEditBook(b.id));
    card.querySelector('[data-del-book]').addEventListener('click', () => deleteBook(b.id));
    booksWrap.appendChild(card);
  });

  // หมวดหมู่แบบแถบสีเต็มพร้อมไอคอนตรงหมวด แยกตาม รายจ่าย / รายรับ (แตะชื่อเพื่อแก้ไข)
  const catWrap = document.getElementById('manageCategoriesList');
  catWrap.innerHTML = '';
  state.categories.filter(c => c.type === settingsCatFilter).forEach(c => {
    const chip = document.createElement('div');
    chip.className = 'cat-manage-chip cat-color-bar';
    chip.style.setProperty('--cat-color', getCatColor(c));
    chip.innerHTML = `
      <button type="button" class="cat-chip-main" data-edit-cat="${c.id}" title="แตะเพื่อแก้ไขหมวดนี้">
        <span class="cat-svg-ico" aria-hidden="true">${getCategoryIconSvg(c)}</span>
        <span class="cat-chip-name">${escapeHtml(c.name)}</span>
      </button>
      <button type="button" class="cat-chip-del" data-del-cat="${c.id}" title="ลบหมวดหมู่" aria-label="ลบหมวดหมู่">${ICONS.trash}</button>
    `;
    chip.querySelector('[data-edit-cat]').addEventListener('click', () => startEditCat(c.id));
    chip.querySelector('[data-del-cat]').addEventListener('click', () => deleteCat(c.id));
    catWrap.appendChild(chip);
  });

  // กระเป๋า MAKE และบัญชีเงินแบบการ์ด 2-4 คอลัมน์ (แก้ไขชื่อ/ยอดยกมาตั้งต้นได้โดยไม่ต้องใช้สลิป)
  const accWrap = document.getElementById('manageAccountsList');
  accWrap.innerHTML = '';
  state.accounts.forEach(a => {
    const initBal = Number(a.initial_balance) || 0;
    const typeLbl = ACCOUNT_TYPE_LABELS[a.type] || escapeHtml(a.type);
    const card = document.createElement('div');
    card.className = 'compact-card compact-acc-card';
    card.innerHTML = `
      <div class="compact-acc-top">
        ${getAccountBrandIcon(a)}
        <div style="display:inline-flex;gap:5px;">
          <button type="button" class="action-icon-btn" data-edit-acc="${a.id}" title="แก้ไข / ตั้งยอดยกมา" aria-label="แก้ไขกระเป๋าเงิน">${ICONS.edit}</button>
          <button type="button" class="action-icon-btn danger" data-del-acc="${a.id}" title="ลบกระเป๋าเงิน" aria-label="ลบกระเป๋าเงิน">${ICONS.trash}</button>
        </div>
      </div>
      <div>
        <div class="compact-card-title">${escapeHtml(displayAccountName(a))}</div>
        <div class="compact-card-sub">${typeLbl}${initBal !== 0 ? ` · ยกมา ${formatBaht(initBal)}` : ''}</div>
      </div>
    `;
    card.querySelector('[data-edit-acc]').addEventListener('click', () => startEditAccount(a.id));
    card.querySelector('[data-del-acc]').addEventListener('click', () => deleteAccount(a.id));
    accWrap.appendChild(card);
  });
}

function startEditBook(id) {
  const b = state.books.find(x => x.id === id);
  if (!b) return;
  document.getElementById('editBookId').value = b.id;
  document.getElementById('newBookName').value = b.name;
  document.getElementById('newBookColor').value = b.color || '#38bdf8';
  syncColorSwatches('newBookColor');
  document.getElementById('newBookTax').value = b.default_tax_type || '';
  document.getElementById('newBookDefaultAcc').value = b.default_account_id || '';
  document.getElementById('bookEditorTitle').textContent = `แก้ไขสมุด: ${b.name}`;
  document.getElementById('btnSaveBook').textContent = 'บันทึกการแก้ไข';
  syncAllSelectPickers();
  openModal('bookModal');
}

function resetBookEditor() {
  document.getElementById('editBookId').value = '';
  document.getElementById('newBookName').value = '';
  document.getElementById('newBookColor').value = '#38bdf8';
  syncColorSwatches('newBookColor');
  document.getElementById('newBookTax').value = '40(8)';
  document.getElementById('newBookDefaultAcc').value = '';
  document.getElementById('bookEditorTitle').textContent = 'เพิ่มสมุดบัญชีใหม่';
  document.getElementById('btnSaveBook').textContent = 'เพิ่มสมุดใหม่';
  syncAllSelectPickers();
}

async function handleSaveBook(e) {
  e.preventDefault();
  const editId = document.getElementById('editBookId').value;
  const name = document.getElementById('newBookName').value.trim();
  if (!name) return;

  const payload = {
    name,
    color: document.getElementById('newBookColor').value || '#ec4899',
    default_tax_type: document.getElementById('newBookTax').value,
    default_account_id: document.getElementById('newBookDefaultAcc').value,
    active: true,
  };

  if (editId) {
    const idx = state.books.findIndex(b => b.id === editId);
    if (idx > -1) {
      state.books[idx] = { ...state.books[idx], ...payload };
      queue.push({ action: 'update_book', book: state.books[idx] });
      playSuccessBurst('อัปเดตสมุดแล้วค่ะ', name);
    }
  } else {
    const book = { id: 'biz_' + Date.now(), ...payload };
    state.books.push(book);
    queue.push({ action: 'add_book', book });
    playSuccessBurst('เพิ่มสมุดใหม่แล้วค่ะ', name);
  }

  saveState();
  resetBookEditor();
  closeModal('bookModal');
  renderAll();
  if (config.apiUrl && config.apiToken) await flushQueue(true);
}

async function deleteBook(id) {
  if (state.books.length <= 1) {
    showToast('ต้องเหลือสมุดอย่างน้อย 1 เล่มค่ะ');
    return;
  }
  const b = state.books.find(x => x.id === id);
  if (!confirm(`ยืนยันลบสมุด "${b ? b.name : id}" ใช่ไหมคะ?`)) return;
  state.books = state.books.filter(x => x.id !== id);
  queue.push({ action: 'delete_book', id });
  saveState();
  renderAll();
  showToast('ลบสมุดแล้วค่ะ');
  if (config.apiUrl && config.apiToken) await flushQueue(true);
}

// ==================== จัดการหมวดหมู่ ====================
function startEditCat(id) {
  const c = state.categories.find(x => x.id === id);
  if (!c) return;
  document.getElementById('editCatId').value = c.id;
  document.getElementById('newCatName').value = c.name;
  document.getElementById('newCatType').value = c.type;
  document.getElementById('newCatBook').value = c.book_id || 'all';
  document.getElementById('newCatColor').value = getCatColor(c);
  syncColorSwatches('newCatColor');
  document.getElementById('catEditorTitle').textContent = `แก้ไขหมวด: ${c.name}`;
  document.getElementById('btnSaveCat').textContent = 'บันทึกการแก้ไข';
  syncAllSelectPickers();
  openModal('catModal');
}

function resetCatEditor() {
  document.getElementById('editCatId').value = '';
  document.getElementById('newCatName').value = '';
  document.getElementById('newCatType').value = 'expense';
  document.getElementById('newCatBook').value = 'all';
  document.getElementById('newCatColor').value = '#f97316';
  syncColorSwatches('newCatColor');
  document.getElementById('catEditorTitle').textContent = 'เพิ่มหมวดหมู่ใหม่';
  document.getElementById('btnSaveCat').textContent = 'เพิ่มหมวดหมู่';
  syncAllSelectPickers();
}

async function handleSaveCat(e) {
  e.preventDefault();
  const editId = document.getElementById('editCatId').value;
  const name = document.getElementById('newCatName').value.trim();
  if (!name) return;

  const payload = {
    name,
    type: document.getElementById('newCatType').value,
    book_id: document.getElementById('newCatBook').value || 'all',
    color: document.getElementById('newCatColor').value || '#f97316',
  };

  if (editId) {
    const idx = state.categories.findIndex(c => c.id === editId);
    if (idx > -1) {
      state.categories[idx] = { ...state.categories[idx], ...payload };
      queue.push({ action: 'update_category', category: state.categories[idx] });
      playSuccessBurst('แก้ไขหมวดหมู่แล้วค่ะ', name);
    }
  } else {
    const cat = { id: 'cat_' + Date.now(), tax_deductible: false, ...payload };
    state.categories.push(cat);
    queue.push({ action: 'add_category', category: cat });
    playSuccessBurst('เพิ่มหมวดหมู่แล้วค่ะ', name);
  }

  settingsCatFilter = payload.type;
  document.querySelectorAll('#catSettingsFilter .sub-seg-btn').forEach(b => b.classList.toggle('active', b.dataset.cattype === settingsCatFilter));
  saveState();
  resetCatEditor();
  closeModal('catModal');
  renderAll();
  if (config.apiUrl && config.apiToken) await flushQueue(true);
}

async function deleteCat(id) {
  const c = state.categories.find(x => x.id === id);
  if (!c) return;
  const used = state.transactions.filter(t => t.category_id === id).length;
  const warn = used > 0
    ? `หมวด "${c.name}" มีรายการใช้อยู่ ${used} รายการ รายการเหล่านั้นจะแสดงเป็น "ไม่ระบุหมวด" ยืนยันลบใช่ไหมคะ?`
    : `ยืนยันลบหมวด "${c.name}" ใช่ไหมคะ?`;
  if (!confirm(warn)) return;
  state.categories = state.categories.filter(x => x.id !== id);
  queue.push({ action: 'delete_category', id });
  saveState();
  renderAll();
  showToast('ลบหมวดแล้วค่ะ');
  if (config.apiUrl && config.apiToken) await flushQueue(true);
}

function startEditAccount(id) {
  const a = state.accounts.find(x => x.id === id);
  if (!a) return;
  document.getElementById('editAccId').value = a.id;
  document.getElementById('newAccName').value = a.name || '';
  document.getElementById('newAccType').value = a.type || 'make_pocket';
  const balInp = document.getElementById('newAccInitialBalance');
  if (balInp) balInp.value = Number(a.initial_balance) || '';
  document.getElementById('accModalTitle').textContent = `แก้ไขกระเป๋า: ${displayAccountName(a)}`;
  const saveBtn = document.getElementById('btnSaveAcc');
  if (saveBtn) saveBtn.textContent = 'บันทึกการแก้ไข';
  syncAllSelectPickers();
  openModal('accModal');
  if (balInp) setTimeout(() => balInp.focus(), 80);
}

function resetAccountEditor() {
  document.getElementById('editAccId').value = '';
  document.getElementById('newAccName').value = '';
  document.getElementById('newAccType').value = 'make_pocket';
  const balInp = document.getElementById('newAccInitialBalance');
  if (balInp) balInp.value = '';
  document.getElementById('accModalTitle').textContent = 'เพิ่มกระเป๋าเงินใหม่';
  const saveBtn = document.getElementById('btnSaveAcc');
  if (saveBtn) saveBtn.textContent = 'เพิ่มกระเป๋าเงิน';
  syncAllSelectPickers();
}

async function handleAddAccount(e) {
  e.preventDefault();
  const editId = (document.getElementById('editAccId') && document.getElementById('editAccId').value) || '';
  const name = document.getElementById('newAccName').value.trim();
  if (!name) return;
  const type = document.getElementById('newAccType').value;
  const balEl = document.getElementById('newAccInitialBalance');
  const initial_balance = Number((parseFloat(balEl && balEl.value) || 0).toFixed(2));

  if (editId) {
    const idx = state.accounts.findIndex(a => a.id === editId);
    if (idx > -1) {
      state.accounts[idx] = { ...state.accounts[idx], name, type, initial_balance };
      queue = queue.filter(q => !(q.action === 'update_account' && q.account && q.account.id === editId));
      queue.push({ action: 'update_account', account: state.accounts[idx] });
      playSuccessBurst('อัปเดตกระเป๋าเงินแล้วค่ะ', `${displayAccountName(state.accounts[idx])} · ยกมา ${formatBaht(initial_balance)}`);
    }
  } else {
    const acc = { id: 'acc_' + Date.now(), name, type, initial_balance };
    state.accounts.push(acc);
    queue.push({ action: 'add_account', account: acc });
    playSuccessBurst('เพิ่มกระเป๋าเงินแล้วค่ะ', `${displayAccountName(acc)}${initial_balance ? ' · ยกมา ' + formatBaht(initial_balance) : ''}`);
  }

  saveState();
  resetAccountEditor();
  closeModal('accModal');
  renderAll();
  if (config.apiUrl && config.apiToken) await flushQueue(true);
}

async function deleteAccount(id) {
  if (state.accounts.length <= 1) {
    showToast('ต้องเหลือกระเป๋าอย่างน้อย 1 อันค่ะ');
    return;
  }
  if (!confirm('ยืนยันลบกระเป๋าเงินนี้ใช่ไหมคะ?')) return;
  state.accounts = state.accounts.filter(a => a.id !== id);
  queue.push({ action: 'delete_account', id });
  saveState();
  renderAll();
  showToast('ลบกระเป๋าแล้วค่ะ');
  if (config.apiUrl && config.apiToken) await flushQueue(true);
}

// ==================== Transactions (Add & Edit) ====================
async function startEditTx(id) {
  const t = state.transactions.find(x => x.id === id);
  if (!t) return;
  switchTab('add');
  document.getElementById('editTxId').value = t.id;
  document.getElementById('txFormHeading').textContent = 'แก้ไขรายการที่บันทึกไว้';
  document.getElementById('btnSubmitTx').textContent = 'บันทึกการแก้ไข';
  document.getElementById('btnCancelEditTx').classList.remove('hidden');

  currentType = t.type || 'expense';
  document.querySelectorAll('#txTypeGroup .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.type === currentType));
  selectedBookId = t.book_id || selectedBookId;
  selectedCatId = t.category_id || '';
  renderBookPills();
  updateFormByType();

  document.getElementById('txAmount').value = t.amount;
  const hasPartner = Number(t.partner_amount) > 0;
  document.getElementById('txHasPartner').checked = hasPartner;
  document.getElementById('partnerSplitFields').classList.toggle('hidden', !hasPartner);
  document.getElementById('txPartnerAmt').value = hasPartner ? t.partner_amount : '';
  updatePartnerPreview();
  document.getElementById('txDate').value = t.date;
  document.getElementById('txTime').value = t.time || getNowTimeStr();
  document.getElementById('txAccount').value = t.account_id || '';
  if (currentType === 'transfer') {
    document.getElementById('txToBook').value = t.to_book_id || '';
    document.getElementById('txToAccount').value = t.to_account_id || '';
  }
  setCounterpartyValue(t.counterparty || '');
  document.getElementById('txNote').value = t.note || '';
  toggleCashEvidence();
  updateTxDetailsSummary();
  syncDatePickerButtons();

  // โหลดรูปสลิปเดิมมาแสดง (ถ้ามี)
  clearReceipt();
  if (t.local_receipt_id) {
    const rec = await ReceiptDB.get(t.local_receipt_id);
    if (rec && rec.dataUrl) {
      const preview = document.getElementById('receiptPreview');
      preview.src = rec.dataUrl;
      preview.classList.remove('hidden');
      document.getElementById('receiptName').textContent = 'ใช้รูปสลิปเดิม (หรือเลือกรูปใหม่เพื่อเปลี่ยน)';
    }
  }
}

function resetTxForm() {
  document.getElementById('editTxId').value = '';
  document.getElementById('txFormHeading').textContent = 'กรอกยอดและเลือกหมวด';
  document.getElementById('btnSubmitTx').textContent = 'บันทึกรายการ';
  document.getElementById('btnCancelEditTx').classList.add('hidden');
  document.getElementById('txAmount').value = '';
  document.getElementById('txHasPartner').checked = false;
  document.getElementById('partnerSplitFields').classList.add('hidden');
  document.getElementById('txPartnerAmt').value = '';
  document.getElementById('partnerSplitPreview').classList.add('hidden');
  resetRoomBillForm();
  userPickedAccount = false;
  document.getElementById('txTime').value = getNowTimeStr();
  setCounterpartyValue('');
  document.getElementById('txNote').value = '';
  clearReceipt();
  updateTxDetailsSummary();
}

async function handleAddTransaction(e) {
  e.preventDefault();
  const editId = document.getElementById('editTxId').value;
  const existingTx = editId ? state.transactions.find(x => x.id === editId) : null;

  const fullAmount = parseFloat(document.getElementById('txAmount').value);
  if (!fullAmount || fullAmount <= 0) {
    showToast('กรุณาใส่จำนวนเงินมากกว่า 0 ค่ะ');
    return;
  }

  // หักส่วนที่จ่ายแทนแฟนออกให้อัตโนมัติ (เฉพาะรายจ่ายและติ๊กเปิดอยู่)
  const hasPartnerChecked = currentType === 'expense' && document.getElementById('txHasPartner').checked;
  const partnerAmt = hasPartnerChecked ? (parseFloat(document.getElementById('txPartnerAmt').value) || 0) : 0;
  if (partnerAmt < 0 || partnerAmt > fullAmount) {
    showToast('ยอดที่จ่ายแทนต้องไม่เกินยอดเต็มค่ะ');
    return;
  }
  // เก็บยอดเต็มตามสลิป (ตรงสเตทเมนต์) ส่วนรายจ่ายจริงของมาสเตอร์ = ยอดเต็ม - ส่วนแฟน
  const amount = fullAmount;

  // กันโอนจากสมุดและกระเป๋าเดิมไปอันเดิม
  const accVal = document.getElementById('txAccount').value;
  const toBookVal = document.getElementById('txToBook').value;
  const toAccVal = document.getElementById('txToAccount').value;
  if (currentType === 'transfer' && selectedBookId === toBookVal && accVal === toAccVal) {
    showToast('ไม่สามารถโอนไปสมุดและกระเป๋าเดิมได้ค่ะ');
    return;
  }

  // ทุกรายการต้องมีรูปสลิป (กรณีแก้ไขถ้ามีรูปเดิมอยู่แล้วผ่านได้)
  const hasExistingReceipt = existingTx && (existingTx.local_receipt_id || existingTx.receipt_url);
  if (!pendingReceiptBase64 && !hasExistingReceipt) {
    showToast('ต้องแนบรูปสลิปหรือหลักฐานก่อนบันทึกค่ะ');
    return;
  }

  // เงินสดต้องบอกด้วยว่าจ่ายให้ใคร และเพื่ออะไร
  const counterparty = getCounterpartyValue();
  const isCash = isCashAccount(accVal);
  if (isCash && (!counterparty || !document.getElementById('txNote').value.trim())) {
    showToast('เงินสดต้องระบุร้านค้า/ลูกค้า และหมายเหตุให้ครบค่ะ');
    return;
  }

  const txId = existingTx ? existingTx.id : ('tx_' + Date.now() + '_' + Math.floor(Math.random() * 1000));
  const catId = currentType === 'transfer' ? '' : document.getElementById('txCategory').value;
  const catObj = state.categories.find(c => c.id === catId);
  const dateVal = document.getElementById('txDate').value;
  const timeVal = document.getElementById('txTime').value || getNowTimeStr();
  let note = document.getElementById('txNote').value.trim();
  if (partnerAmt > 0 && !note.includes('จ่ายแทน') && !note.includes('แฟน ฿')) {
    note = `${note ? note + ' ' : ''}(จ่ายแทน ${formatBaht(partnerAmt)} ของฉัน ${formatBaht(fullAmount - partnerAmt)})`;
  }
  if (isCash && !note.startsWith('[เงินสด:')) {
    note = `[เงินสด: ${document.getElementById('cashEvidenceType').value}] ${note}`;
  }

  let localReceiptId = (existingTx && existingTx.local_receipt_id) || '';
  if (pendingReceiptBase64) {
    localReceiptId = 'rec_' + txId;
    await ReceiptDB.put({
      id: localReceiptId,
      tx_id: txId,
      book_id: selectedBookId,
      title: counterparty || (catObj ? catObj.name : 'สลิปรายการ'),
      note,
      date: dateVal,
      amount,
      dataUrl: pendingReceiptBase64,
      drive_url: (existingTx && existingTx.receipt_url) || '',
      created_at: new Date().toISOString(),
    });
  }

  const selectedBook = state.books.find(b => b.id === selectedBookId);
  const selectedAcc = state.accounts.find(a => a.id === accVal);
  // ไม่เก็บ receipt_base64 ลง localStorage เพื่อไม่ให้เต็ม 5MB (ดึงจาก IndexedDB ตอนซิงก์แทน)
  const tx = {
    id: txId,
    date: dateVal,
    time: timeVal,
    type: currentType,
    amount,
    partner_amount: partnerAmt,
    book_id: selectedBookId,
    book_name: selectedBook ? selectedBook.name : '',
    category_id: catId,
    category_name: catObj ? catObj.name : (currentType === 'transfer' ? 'โอนข้ามกระเป๋า' : ''),
    account_id: accVal,
    account_name: selectedAcc ? selectedAcc.name : '',
    to_book_id: currentType === 'transfer' ? toBookVal : '',
    to_account_id: currentType === 'transfer' ? toAccVal : '',
    tax_type: (currentType === 'transfer' || catId === REFUND_CAT) ? '' : ((selectedBook && selectedBook.default_tax_type) || ''),
    counterparty,
    note,
    receipt_url: (existingTx && existingTx.receipt_url) || '',
    local_receipt_id: localReceiptId,
    receipt_mime: pendingReceiptMime || 'image/jpeg',
    created_at: (existingTx && existingTx.created_at) || new Date().toISOString(),
    _synced: false,
  };

  const sign = currentType === 'income' ? '+' : (currentType === 'expense' ? '-' : '');
  const subLabel = `${sign}${formatBaht(amount)} · ${tx.category_name || tx.book_name || ''}`;
  if (existingTx) {
    const idx = state.transactions.findIndex(x => x.id === txId);
    state.transactions[idx] = tx;
    queue.push({ action: 'update_transaction', transaction: tx });
    playSuccessBurst('แก้ไขรายการสำเร็จ', subLabel);
  } else {
    state.transactions.unshift(tx);
    queue.push({ action: 'add_transaction', transaction: tx });
    const partnerSub = partnerAmt > 0
      ? `คุณ ${formatBaht(fullAmount - partnerAmt)} · รอโอนคืน ${formatBaht(partnerAmt)}`
      : (catId === REFUND_CAT ? `${formatBaht(amount)} · รับเงินโอนคืน` : subLabel);
    playSuccessBurst('บันทึกรายการสำเร็จ', partnerSub);
  }

  saveState();
  resetTxForm();
  renderHome();
  renderHistory();
  await renderReceipts();

  if (config.apiUrl && config.apiToken) {
    await flushQueue(true);
  }
}

function clearReceipt() {
  pendingReceiptBase64 = '';
  pendingReceiptMime = '';
  document.getElementById('txReceipt').value = '';
  document.getElementById('receiptName').textContent = 'ยังไม่ได้เลือกรูป';
  document.getElementById('receiptPreview').classList.add('hidden');
  document.getElementById('btnClearReceipt').classList.add('hidden');
  const parseEl = document.getElementById('slipParseStatus');
  if (parseEl) { parseEl.className = 'slip-parse-status hidden'; parseEl.innerHTML = ''; }
}

async function deleteTx(id) {
  if (!confirm('ยืนยันลบรายการนี้ใช่ไหมคะมาสเตอร์?')) return;
  const targetId = String(id).trim();
  const target = state.transactions.find(t => String(t.id).trim() === targetId);

  // ลบออกจากหน้าจอทันทีแบบไม่ต้องรอ IndexedDB หรือ Google Sheets
  state.transactions = state.transactions.filter(t => String(t.id).trim() !== targetId);

  const wasUnsyncedOnly = queue.some(q => q.action === 'add_transaction' && q.transaction && String(q.transaction.id).trim() === targetId);
  queue = queue.filter(q => {
    if ((q.action === 'add_transaction' || q.action === 'update_transaction') && q.transaction && String(q.transaction.id).trim() === targetId) {
      return false;
    }
    return true;
  });
  if (!wasUnsyncedOnly) {
    queue.push({ action: 'delete_transaction', id: targetId });
  }

  saveState();
  renderHome();
  renderHistory();
  showToast('ลบรายการเรียบร้อยแล้วค่ะ');

  // ลบรูปในคลังและซิงก์ขึ้นชีทในพื้นหลัง
  if (target && target.local_receipt_id) {
    await ReceiptDB.remove(target.local_receipt_id);
    await renderReceipts();
  }
  if (config.apiUrl && config.apiToken) {
    await flushQueue(true);
  }
}

// ==================== Home, History & Receipt Vault ====================
function renderHome() {
  const month = document.getElementById('dashMonth').value;
  const bookFilter = document.getElementById('dashBookFilter').value;

  const monthTxs = state.transactions.filter(t => {
    const matchMonth = !month || String(t.date || '').startsWith(month);
    const matchBook = bookFilter === 'all' || t.book_id === bookFilter;
    return matchMonth && matchBook;
  });

  // รายรับไม่นับเงินแฟนโอนคืน / รายจ่ายนับเฉพาะส่วนของมาสเตอร์
  let inc = 0, exp = 0;
  monthTxs.forEach(t => {
    if (t.type === 'income' && !isRefund(t)) inc += Number(t.amount) || 0;
    if (t.type === 'expense') exp += ownAmount(t);
  });

  animateBaht('kpiIncome', inc);
  animateBaht('kpiExpense', exp);

  const monthNet = Number((inc - exp).toFixed(2));
  const cfPill = document.getElementById('kpiMonthCashflow');
  if (cfPill) {
    cfPill.classList.remove('is-pos', 'is-neg');
    if (monthNet > 0) {
      cfPill.textContent = `เดือนนี้ +${formatBaht(monthNet)}`;
      cfPill.classList.add('is-pos');
    } else if (monthNet < 0) {
      cfPill.textContent = `เดือนนี้ -${formatBaht(Math.abs(monthNet))}`;
      cfPill.classList.add('is-neg');
    } else {
      cfPill.textContent = 'เดือนนี้ ฿0';
    }
  }

  // อัปเดตแถบสัดส่วนรายรับ-รายจ่ายในการ์ดยอดสุทธิ
  const rInc = document.getElementById('heroRatioInc');
  const rExp = document.getElementById('heroRatioExp');
  if (rInc && rExp) {
    const total = inc + exp;
    if (total <= 0) {
      rInc.style.width = '0%';
      rExp.style.width = '0%';
    } else {
      rInc.style.width = ((inc / total) * 100).toFixed(1) + '%';
      rExp.style.width = ((exp / total) * 100).toFixed(1) + '%';
    }
  }
  renderHeroSilkWave(monthTxs);

  const bookList = document.getElementById('bookSummaryList');
  bookList.innerHTML = '';
  state.books.forEach(b => {
    const mTxs = state.transactions.filter(t => String(t.date || '').startsWith(month));
    const bInc = mTxs.filter(t => t.type === 'income' && !isRefund(t) && t.book_id === b.id).reduce((s, t) => s + Number(t.amount || 0), 0);
    const bExp = mTxs.filter(t => t.type === 'expense' && t.book_id === b.id).reduce((s, t) => s + ownAmount(t), 0);
    const tIn = mTxs.filter(t => t.type === 'transfer' && t.to_book_id === b.id).reduce((s, t) => s + Number(t.amount || 0), 0);
    const tOut = mTxs.filter(t => t.type === 'transfer' && t.book_id === b.id).reduce((s, t) => s + Number(t.amount || 0), 0);
    const net = (bInc + tIn) - (bExp + tOut);
    const netColor = net > 0 ? 'var(--income)' : (net < 0 ? 'var(--expense)' : 'var(--muted)');
    const netText = net > 0 ? `+${formatBaht(net)}` : formatBaht(net);
    const row = document.createElement('div');
    row.className = 'summary-row';
    row.style.setProperty('--row-color', b.color || '#94a3b8');
    row.innerHTML = `
      <div>
        <div class="summary-title"><span class="book-dot" style="background:${b.color || '#94a3b8'}"></span>${escapeHtml(b.name)}</div>
        <div class="summary-sub">รับ ${formatBaht(bInc)}  จ่าย ${formatBaht(bExp)}${(tIn || tOut) ? `  โอนเข้า ${formatBaht(tIn)} ออก ${formatBaht(tOut)}` : ''}</div>
      </div>
      <div class="summary-nums" style="color:${netColor}">
        ${netText}
      </div>
    `;
    bookList.appendChild(row);
  });

  // ยอดคงเหลือสะสมแยกตามกระเป๋า MAKE / บัญชี (เทียบกับแอป MAKE ได้ตรงๆ)
  const accList = document.getElementById('accountBalanceList');
  accList.innerHTML = '';
  let totalWalletBal = 0;
  state.accounts.forEach(a => {
    let bal = Number(a.initial_balance) || 0;
    state.transactions.forEach(t => {
      const amt = Number(t.amount) || 0;
      if (t.type === 'income' && t.account_id === a.id) bal += amt;
      if (t.type === 'expense' && t.account_id === a.id) bal -= amt;
      if (t.type === 'transfer') {
        if (t.account_id === a.id) bal -= amt;
        if (t.to_account_id === a.id) bal += amt;
      }
    });
    totalWalletBal += bal;
    const tile = document.createElement('div');
    tile.className = 'pocket-tile';
    tile.innerHTML = `
      <div class="pocket-tile-top">
        ${getAccountBrandIcon(a)}
        <span class="pocket-tile-type">${ACCOUNT_TYPE_LABELS[a.type] || escapeHtml(a.type)}</span>
      </div>
      <div class="pocket-tile-name">${escapeHtml(displayAccountName(a))}</div>
      <div class="pocket-tile-bal mono" style="color:${bal < 0 ? 'var(--expense)' : (bal > 0 ? 'var(--text)' : 'var(--muted)')}">
        ${formatBaht(bal)}
      </div>
    `;
    accList.appendChild(tile);
  });
  animateBaht('kpiNet', Number(totalWalletBal.toFixed(2)));

  renderTxListInto(document.getElementById('homeRecentList'), state.transactions.slice(0, 5));
  renderTodayView();
  renderGoalsCard();
  renderPartnerOweBanner();
  renderNativeWatchBar();
  renderSlipInbox();
  renderTaxCalculator();
}

// ==================== Goals & Payoff Tracker (เป้าหมาย & ผ่อนครบ · ผูกหมวด/กระเป๋า ปรับระหว่างทางได้) ====================
function loadGoals() {
  const list = loadJson(STORAGE_KEYS.GOALS, []);
  return Array.isArray(list) ? list : [];
}

function saveGoals(list) {
  localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(list));
}

function getAccountLiveBalance(accId) {
  const a = state.accounts.find(x => x.id === accId);
  if (!a) return 0;
  let bal = Number(a.initial_balance) || 0;
  state.transactions.forEach(t => {
    const amt = Number(t.amount) || 0;
    if (t.type === 'income' && t.account_id === a.id) bal += amt;
    if (t.type === 'expense' && t.account_id === a.id) bal -= amt;
    if (t.type === 'transfer') {
      if (t.account_id === a.id) bal -= amt;
      if (t.to_account_id === a.id) bal += amt;
    }
  });
  return Math.max(0, Number(bal.toFixed(2)));
}

function computeGoalProgress(g) {
  const target = Math.max(0, Number(g.target_amount) || 0);
  const prior = Math.max(0, Number(g.prior_amount) || 0);
  const monthly = Math.max(0, Number(g.monthly_pace) || 0);
  const link = String(g.link || '');

  let autoAmt = 0;
  if (link.startsWith('cat:')) {
    const catId = link.slice(4);
    state.transactions.forEach(t => {
      if (t.type === 'expense' && t.category_id === catId) autoAmt += ownAmount(t);
    });
  } else if (link.startsWith('acc:')) {
    autoAmt = getAccountLiveBalance(link.slice(4));
  }

  const done = Number((prior + autoAmt).toFixed(2));
  const remaining = Math.max(0, Number((target - done).toFixed(2)));
  const pct = target > 0 ? Math.min(100, (done / target) * 100) : 0;
  const isDone = target > 0 && remaining <= 0;
  const etaMonths = (!isDone && monthly > 0) ? Math.ceil(remaining / monthly) : 0;
  return { target, done, remaining, pct, isDone, etaMonths };
}

function renderGoalsCard() {
  const wrap = document.getElementById('homeGoalsList');
  if (!wrap) return;
  const goals = loadGoals();
  if (!goals.length) {
    wrap.innerHTML = `<div class="goals-empty">ยังไม่ได้ตั้งเป้าหมาย — กดปุ่ม + ด้านขวาเพื่อเพิ่มเป้าหมายผ่อนชำระหรือเก็บออมค่ะ</div>`;
    return;
  }

  wrap.innerHTML = '';
  goals.forEach(g => {
    const p = computeGoalProgress(g);
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = `goal-tile${p.isDone ? ' is-done' : ''}`;
    tile.innerHTML = `
      <div class="goal-tile-head">
        <span class="goal-tile-name">${escapeHtml(g.name)}</span>
        <span class="goal-pct-pill">${p.isDone ? 'ครบแล้ว' : p.pct.toFixed(1) + '%'}</span>
      </div>
      <div class="goal-progress-track">
        <div class="goal-progress-fill" style="width:${p.pct.toFixed(1)}%"></div>
      </div>
      <div class="goal-tile-foot">
        <span>
          <strong class="goal-remain-val">${p.isDone ? 'ครบเป้าหมายแล้ว' : 'เหลือ ' + formatBaht(p.remaining)}</strong>
          <span> · จาก ${formatBaht(p.target)}</span>
        </span>
        ${p.etaMonths > 0 ? `<span class="goal-eta">อีก ~${p.etaMonths} เดือน</span>` : ''}
      </div>
    `;
    tile.addEventListener('click', () => startEditGoal(g.id));
    wrap.appendChild(tile);
  });
}

function resetGoalEditor() {
  document.getElementById('editGoalId').value = '';
  document.getElementById('goalNameInput').value = '';
  document.getElementById('goalTargetInput').value = '';
  document.getElementById('goalPriorInput').value = '';
  document.getElementById('goalLinkSelect').value = '';
  document.getElementById('goalMonthlyInput').value = '';
  document.getElementById('goalModalTitle').textContent = 'เพิ่มเป้าหมายใหม่';
  document.getElementById('btnSaveGoal').textContent = 'เพิ่มเป้าหมาย';
  document.getElementById('goalDeleteWrap').classList.add('hidden');
  syncAllSelectPickers();
}

function startEditGoal(id) {
  const g = loadGoals().find(x => x.id === id);
  if (!g) return;
  document.getElementById('editGoalId').value = g.id;
  document.getElementById('goalNameInput').value = g.name || '';
  document.getElementById('goalTargetInput').value = g.target_amount || '';
  document.getElementById('goalPriorInput').value = g.prior_amount || '';
  document.getElementById('goalLinkSelect').value = g.link || '';
  document.getElementById('goalMonthlyInput').value = g.monthly_pace || '';
  document.getElementById('goalModalTitle').textContent = `แก้ไข: ${g.name}`;
  document.getElementById('btnSaveGoal').textContent = 'บันทึกการแก้ไข';
  document.getElementById('goalDeleteWrap').classList.remove('hidden');
  syncAllSelectPickers();
  openModal('goalModal');
}

function handleSaveGoal(e) {
  e.preventDefault();
  const editId = document.getElementById('editGoalId').value;
  const name = document.getElementById('goalNameInput').value.trim();
  const target_amount = parseFloat(document.getElementById('goalTargetInput').value) || 0;
  const prior_amount = parseFloat(document.getElementById('goalPriorInput').value) || 0;
  const link = document.getElementById('goalLinkSelect').value || '';
  const monthly_pace = parseFloat(document.getElementById('goalMonthlyInput').value) || 0;
  if (!name || target_amount <= 0) {
    showToast('กรุณากรอกชื่อเป้าหมายและยอดทั้งหมดค่ะ');
    return;
  }

  const goals = loadGoals();
  const payload = {
    name,
    target_amount: Number(target_amount.toFixed(2)),
    prior_amount: Number(prior_amount.toFixed(2)),
    link,
    monthly_pace: Number(monthly_pace.toFixed(2)),
  };

  if (editId) {
    const idx = goals.findIndex(x => x.id === editId);
    if (idx > -1) goals[idx] = { ...goals[idx], ...payload };
    playSuccessBurst('อัปเดตเป้าหมายแล้วค่ะ', name);
  } else {
    goals.push({ id: 'goal_' + Date.now(), ...payload });
    playSuccessBurst('เพิ่มเป้าหมายแล้วค่ะ', name);
  }

  saveGoals(goals);
  resetGoalEditor();
  closeModal('goalModal');
  renderGoalsCard();
}

function handleDeleteGoal() {
  const editId = document.getElementById('editGoalId').value;
  if (!editId) return;
  if (!confirm('ยืนยันลบเป้าหมายนี้ใช่ไหมคะ?')) return;
  const next = loadGoals().filter(x => x.id !== editId);
  saveGoals(next);
  resetGoalEditor();
  closeModal('goalModal');
  renderGoalsCard();
  showToast('ลบเป้าหมายแล้วค่ะ');
}

// ==================== Home View Switch (วันนี้ | ภาพรวม) & Locked Day-1 Daily Food Budget (v71) ====================
let currentHomeView = 'today';

function setHomeView(view) {
  currentHomeView = view === 'overview' ? 'overview' : 'today';
  const todayEl = document.getElementById('homeTodayView');
  const overviewEl = document.getElementById('homeOverviewView');
  if (todayEl) todayEl.classList.toggle('hidden', currentHomeView !== 'today');
  if (overviewEl) overviewEl.classList.toggle('hidden', currentHomeView !== 'overview');
  document.querySelectorAll('#homeViewSwitch [data-home-view]').forEach(btn => {
    const active = btn.dataset.homeView === currentHomeView;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  if (currentHomeView === 'today') renderTodayView();
}

function getTodayYm() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function getDaysInMonthYm(ym) {
  const m = /^(\d{4})-(\d{2})$/.exec(String(ym || ''));
  if (!m) {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  }
  return new Date(Number(m[1]), Number(m[2]), 0).getDate();
}

function loadDailyBudgetConfig() {
  const cfg = loadJson(STORAGE_KEYS.DAILY_BUDGET, null);
  if (cfg && typeof cfg === 'object') {
    if (!cfg.months || typeof cfg.months !== 'object') cfg.months = {};
    if (cfg.scope !== 'food' && cfg.scope !== 'personal') cfg.scope = 'food';
    return cfg;
  }
  return { defaultDaily: 0, scope: 'food', months: {} };
}

function saveDailyBudgetConfig(cfg) {
  localStorage.setItem(STORAGE_KEYS.DAILY_BUDGET, JSON.stringify(cfg));
}

function getPersonalBookId() {
  const b = state.books.find(x => x.id === 'personal')
    || state.books.find(x => x.default_tax_type === '40(1)')
    || state.books[0];
  return b ? b.id : 'personal';
}

function getBudgetTargetAccount(cfg) {
  const personalBook = state.books.find(b => b.id === getPersonalBookId());
  const personalAccId = (personalBook && personalBook.default_account_id) || 'make_personal';
  if (cfg && cfg.targetAccountId) {
    const exact = state.accounts.find(a => a.id === cfg.targetAccountId);
    if (exact) return exact;
  }
  const candidates = state.accounts.filter(a => a.id !== personalAccId);
  const pool = candidates.length ? candidates : state.accounts;
  return pool.find(a => /หนี้|ติ๊กต็อก|tiktok/i.test(a.name))
    || pool.find(a => /ฉุกเฉิน|ออม|a1/i.test(a.name))
    || pool.find(a => a.id === 'make_invest' || /ลงทุน|หุ้น/i.test(a.name))
    || pool.find(a => a.id === 'make_tax')
    || pool[0]
    || null;
}

function isFoodExpense(t) {
  if (!t || t.type !== 'expense') return false;
  if (t.category_id === 'exp_food') return true;
  const cat = state.categories.find(c => c.id === t.category_id);
  const name = `${(cat && cat.name) || ''} ${t.category_name || ''}`.toLowerCase();
  return /อาหาร|ข้าว|กาแฟ|เครื่องดื่ม|กิน|ขนม/.test(name);
}

function getLockedMonthBudgetEntry(cfg, ym) {
  if (Object.prototype.hasOwnProperty.call(cfg.months, ym)) {
    const e = cfg.months[ym] || {};
    return { daily: Math.max(0, Number(e.daily) || 0), startDay: Math.max(1, Number(e.startDay) || 1) };
  }
  return { daily: Math.max(0, Number(cfg.defaultDaily) || 0), startDay: 1 };
}

function computeTodayBudgetSummary() {
  const now = new Date();
  const ym = getTodayYm();
  const todayDay = now.getDate();
  const todayIso = toIsoDate(now);
  const daysInMonth = getDaysInMonthYm(ym);
  const cfg = loadDailyBudgetConfig();
  const entry = getLockedMonthBudgetEntry(cfg, ym);
  const daily = entry.daily;
  const scope = cfg.scope === 'personal' ? 'personal' : 'food';

  if (daily <= 0) {
    return { enabled: false, ym, todayDay, todayIso, daysInMonth, scope, daily: 0, monthBudget: 0 };
  }

  const personalBookId = getPersonalBookId();
  const daySpend = new Map();
  let monthSpentTotal = 0;
  let firstTxDay = null;
  let alreadySavedTotal = 0;

  state.transactions.forEach(t => {
    const dStr = String(t.date || '').slice(0, 10);
    if (!dStr.startsWith(ym)) return;
    if (t.type === 'expense') {
      const matchScope = scope === 'food'
        ? (isFoodExpense(t) && (t.book_id === personalBookId || !t.book_id))
        : (t.book_id === personalBookId);
      if (!matchScope) return;
      const amt = ownAmount(t);
      if (amt <= 0) return;
      const dayNum = parseInt(dStr.slice(8, 10), 10);
      if (dayNum >= 1 && dayNum <= daysInMonth) {
        daySpend.set(dayNum, (daySpend.get(dayNum) || 0) + amt);
        monthSpentTotal += amt;
        if (firstTxDay === null || dayNum < firstTxDay) firstTxDay = dayNum;
      }
    } else if (t.type === 'transfer' && t.book_id === personalBookId && String(t.note || '').includes('งบรายวัน')) {
      alreadySavedTotal += Number(t.amount) || 0;
    }
  });

  // ล็อกเริ่มรอบวันที่ 1 ของเดือน (แต่ถ้าเพิ่งเปิดใช้งบกลางเดือนและยังไม่มีรายการก่อนหน้า จะไม่นับวันก่อนเป็นเงินเหลือปลอม)
  const simStart = Math.max(1, Math.min(daysInMonth, firstTxDay !== null ? Math.min(entry.startDay, firstTxDay) : entry.startDay));
  let debtCarry = 0;
  let rawSurplus = 0;
  for (let d = simStart; d <= todayDay - 1; d++) {
    const spent = daySpend.get(d) || 0;
    const net = (daily - debtCarry) - spent;
    if (net >= 0) {
      debtCarry = 0;
      rawSurplus += net;
    } else {
      debtCarry = Math.abs(net);
    }
  }

  const monthBudget = Math.round(daily * daysInMonth);
  const saveableSurplus = Math.max(0, Number((rawSurplus - alreadySavedTotal).toFixed(2)));
  const earlySavedToday = Math.max(0, Number((alreadySavedTotal - rawSurplus).toFixed(2)));
  const todaySpent = Number((daySpend.get(todayDay) || 0).toFixed(2));
  const todayAllowedRaw = Number((daily - debtCarry).toFixed(2));
  const todayAllowedDisplay = Math.max(0, todayAllowedRaw);
  const todayRemaining = Number((todayAllowedRaw - todaySpent).toFixed(2));
  const nextDayPenalty = todayRemaining < 0 ? Number(Math.abs(todayRemaining).toFixed(2)) : 0;
  const canSaveToday = todayRemaining > 0 && todaySpent > 0
    ? Math.max(0, Number((todayRemaining - earlySavedToday).toFixed(2)))
    : 0;
  const remainingDaysAfterToday = Math.max(0, daysInMonth - todayDay);

  return {
    enabled: true,
    ym,
    todayDay,
    todayIso,
    daysInMonth,
    scope,
    daily,
    monthBudget,
    monthSpentTotal: Number(monthSpentTotal.toFixed(2)),
    debtCarry: Number(debtCarry.toFixed(2)),
    alreadySavedTotal: Number(alreadySavedTotal.toFixed(2)),
    saveableSurplus,
    earlySavedToday,
    todaySpent,
    todayAllowedRaw,
    todayAllowedDisplay,
    todayRemaining,
    nextDayPenalty,
    canSaveToday,
    remainingDaysAfterToday,
  };
}

function renderTodayView() {
  const hero = document.getElementById('todayBudgetHero');
  const meta = document.getElementById('todayCycleMeta');
  const listEl = document.getElementById('todayTxList');
  const s = computeTodayBudgetSummary();

  // รายการวันนี้
  if (listEl) {
    const todayTxs = state.transactions.filter(t => String(t.date || '').slice(0, 10) === s.todayIso);
    if (!todayTxs.length) {
      listEl.innerHTML = `<div class="empty-state">วันนี้ยังไม่มีรายการค่ะ กดปุ่ม "จดเงิน" เพื่อเริ่มบันทึกได้เลยค่ะ</div>`;
    } else {
      renderTxListInto(listEl, todayTxs);
    }
  }

  if (!hero) return;
  hero.classList.remove('is-over');
  const dateFull = formatThaiFullDateBtn(s.todayIso);

  if (!s.enabled) {
    hero.innerHTML = `
      <div class="today-hero-head">
        <span class="today-date-label">${dateFull}</span>
      </div>
      <div class="today-setup-title">ตั้งงบค่ากินรายวัน</div>
      <div class="today-setup-sub">กรอกงบต่อวันเพื่อเช็กทันทีว่าวันนี้กินได้อีกเท่าไร</div>
      <button type="button" id="btnOpenBudgetSetup" class="btn-primary">ตั้งงบค่ากิน</button>
    `;
    if (meta) { meta.classList.add('hidden'); meta.innerHTML = ''; }
    const btn = hero.querySelector('#btnOpenBudgetSetup');
    if (btn) btn.addEventListener('click', openDailyBudgetModal);
    return;
  }

  const isFood = s.scope === 'food';
  const effRemaining = Number((s.todayRemaining - s.earlySavedToday).toFixed(2));
  const isOver = s.todayRemaining < 0;
  let kickerText = isFood ? 'กินได้วันนี้' : 'ใช้ได้วันนี้';
  let bigText = formatBaht(Math.max(0, effRemaining));
  let stateCls = 'ok';
  let pct = 0;

  if (isOver) {
    hero.classList.add('is-over');
    kickerText = isFood ? 'กินเกินงบวันนี้' : 'ใช้เกินงบวันนี้';
    bigText = `-${formatBaht(s.nextDayPenalty)}`;
    stateCls = 'over';
    pct = 100;
  } else if (effRemaining <= 0 && s.earlySavedToday > 0) {
    kickerText = 'ครบงบวันนี้ (โยนออมแล้ว)';
    bigText = '฿0';
    stateCls = 'ok';
    pct = 100;
  } else {
    const ratioLeft = s.todayAllowedDisplay > 0 ? (effRemaining / s.todayAllowedDisplay) : 0;
    stateCls = ratioLeft <= 0.25 ? 'caution' : 'ok';
    pct = s.todayAllowedDisplay > 0 ? Math.min(100, ((s.todaySpent + s.earlySavedToday) / s.todayAllowedDisplay) * 100) : 100;
  }

  const cfgNow = loadDailyBudgetConfig();
  const targetAcc = getBudgetTargetAccount(cfgNow);
  const targetName = targetAcc ? displayAccountName(targetAcc) : 'กระเป๋าออม';
  const saveAmt = s.saveableSurplus > 0 ? s.saveableSurplus : s.canSaveToday;
  const saveLabel = s.saveableSurplus > 0
    ? `โยนเหลือ ${formatBaht(saveAmt)} เข้า "${targetName}"`
    : `จบวันแล้ว · โยน ${formatBaht(saveAmt)} เข้า "${targetName}"`;
  const saveIco = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5Z"/></svg>`;

  hero.innerHTML = `
    <div class="today-hero-head">
      <span class="today-date-label">${dateFull} · ${isFood ? 'งบค่ากิน' : 'ส่วนตัวทั้งหมด'}</span>
      <button type="button" id="btnEditDailyBudget" class="today-rate-btn" aria-label="แก้ไขงบรายวัน">
        ${ICONS.edit}
        <span>${formatBaht(s.daily)}/วัน</span>
      </button>
    </div>

    <div class="today-hero-kicker">${kickerText}</div>
    <div class="today-hero-big ${stateCls}">${bigText}</div>

    <div class="today-progress-track">
      <div class="today-progress-fill ${stateCls === 'ok' ? '' : stateCls}" style="width:${pct.toFixed(1)}%"></div>
    </div>

    <div class="today-wells">
      <div class="today-well">
        <div class="today-well-lbl">${isFood ? 'กินไปแล้ว' : 'ใช้ไปแล้ว'}</div>
        <div class="today-well-val">${formatBaht(s.todaySpent)}</div>
      </div>
      <div class="today-well">
        <div class="today-well-lbl">งบวันนี้</div>
        <div class="today-well-val gold">${formatBaht(s.todayAllowedDisplay)}</div>
      </div>
    </div>

    ${s.debtCarry > 0 ? `<div class="today-note-warn">หักยอดเกินจากวันก่อน -${formatBaht(s.debtCarry)}</div>` : ''}
    ${s.nextDayPenalty > 0 ? `<div class="today-note-warn">พรุ่งนี้จะหักงบออก -${formatBaht(s.nextDayPenalty)} อัตโนมัติ</div>` : ''}
    ${saveAmt > 0 ? `<button type="button" class="today-save-btn" data-save-surplus="${saveAmt}">${saveIco}<span>${saveLabel}</span></button>` : ''}
  `;

  if (meta) {
    const leftText = s.alreadySavedTotal > 0
      ? `${formatThaiMonthBtn(s.ym)} · โยนออมแล้ว ${formatBaht(s.alreadySavedTotal)}`
      : `${formatThaiMonthBtn(s.ym)} · เหลืออีก ${s.remainingDaysAfterToday} วัน`;
    meta.innerHTML = `<span>${leftText}</span><strong>${formatBaht(s.monthSpentTotal)} / ${formatBaht(s.monthBudget)}</strong>`;
    meta.classList.remove('hidden');
  }

  const editBtn = hero.querySelector('#btnEditDailyBudget');
  if (editBtn) editBtn.addEventListener('click', openDailyBudgetModal);
  const saveBtn = hero.querySelector('[data-save-surplus]');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => handleTransferBudgetSurplus(Number(saveBtn.dataset.saveSurplus) || 0));
  }
}

let budgetInputMode = 'daily'; // 'daily' | 'monthly'

function syncBudgetModalModeUI() {
  const lbl = document.getElementById('budgetInputLabel');
  const flip = document.getElementById('btnFlipBudgetInputMode');
  const inp = document.getElementById('budgetAmountInput');
  if (lbl) lbl.textContent = budgetInputMode === 'daily' ? 'งบค่ากินต่อวัน (บาท)' : 'งบค่ากินทั้งเดือน (บาท)';
  if (flip) flip.textContent = budgetInputMode === 'daily' ? 'ใส่เป็นยอดทั้งเดือนแทน' : 'ใส่เป็นยอดต่อวันแทน';
  if (inp) inp.placeholder = budgetInputMode === 'daily' ? 'เช่น 120' : 'เช่น 4000';
  updateBudgetLiveCalc();
}

function updateBudgetLiveCalc() {
  const ym = getTodayYm();
  const days = getDaysInMonthYm(ym);
  const inp = document.getElementById('budgetAmountInput');
  const out = document.getElementById('budgetLiveCalcLine');
  if (!out) return;
  const v = parseFloat(inp && inp.value) || 0;
  if (budgetInputMode === 'daily') {
    out.textContent = `${formatThaiMonthBtn(ym)} (${days} วัน) = ${formatBaht(Math.round(v * days))}`;
  } else {
    const perDay = v > 0 ? Number((v / days).toFixed(0)) : 0;
    out.textContent = `เฉลี่ยวันละ ${formatBaht(perDay)} (${days} วัน)`;
  }
}

function openDailyBudgetModal() {
  const ym = getTodayYm();
  const cfg = loadDailyBudgetConfig();
  const entry = getLockedMonthBudgetEntry(cfg, ym);
  budgetInputMode = 'daily';

  const inp = document.getElementById('budgetAmountInput');
  if (inp) inp.value = entry.daily > 0 ? entry.daily : '';
  const chk = document.getElementById('budgetIncludeAllPersonal');
  if (chk) chk.checked = cfg.scope === 'personal';

  const targetSel = document.getElementById('budgetTargetAccount');
  const targetAcc = getBudgetTargetAccount(cfg);
  if (targetSel && targetAcc) {
    targetSel.value = targetAcc.id;
    syncSelectPickerButton(targetSel);
  }

  syncBudgetModalModeUI();
  openModal('budgetModal');
  if (inp) setTimeout(() => inp.focus(), 80);
}

function handleSaveDailyBudget(e) {
  e.preventDefault();
  const ym = getTodayYm();
  const days = getDaysInMonthYm(ym);
  const raw = parseFloat(document.getElementById('budgetAmountInput').value) || 0;
  const daily = budgetInputMode === 'monthly' ? Number((raw / days).toFixed(2)) : Number(raw.toFixed(2));
  if (daily <= 0) {
    showToast('กรุณากรอกงบมากกว่า 0 ค่ะ');
    return;
  }

  const cfg = loadDailyBudgetConfig();
  const chk = document.getElementById('budgetIncludeAllPersonal');
  cfg.scope = (chk && chk.checked) ? 'personal' : 'food';
  const targetSel = document.getElementById('budgetTargetAccount');
  if (targetSel && targetSel.value) cfg.targetAccountId = targetSel.value;
  const existing = cfg.months[ym];
  const startDay = existing && existing.startDay ? existing.startDay : new Date().getDate();
  cfg.months[ym] = { daily, startDay };
  cfg.defaultDaily = daily;
  saveDailyBudgetConfig(cfg);
  closeModal('budgetModal');
  renderTodayView();

  const targetAcc = getBudgetTargetAccount(cfg);
  const targetLabel = targetAcc ? ` · เหลือโยนเข้า "${displayAccountName(targetAcc)}"` : '';
  playSuccessBurst('ตั้งงบค่ากินแล้วค่ะ', `วันละ ${formatBaht(daily)}${targetLabel}`);
}

function handleDisableDailyBudget() {
  const ym = getTodayYm();
  const cfg = loadDailyBudgetConfig();
  cfg.months[ym] = { daily: 0, startDay: 1 };
  cfg.defaultDaily = 0;
  saveDailyBudgetConfig(cfg);
  closeModal('budgetModal');
  renderTodayView();
  showToast('ปิดการใช้งบรายวันแล้วค่ะ');
}

function handleTransferBudgetSurplus(amount) {
  if (!amount || amount <= 0) return;
  const cfg = loadDailyBudgetConfig();
  const personalBookId = getPersonalBookId();
  const targetAcc = getBudgetTargetAccount(cfg);
  const targetName = targetAcc ? displayAccountName(targetAcc) : 'กระเป๋าออม';
  const matchedBook = (targetAcc && state.books.find(b => b.default_account_id === targetAcc.id))
    || state.books.find(b => b.id === 'invest')
    || state.books.find(b => b.id === 'tax_reserve')
    || state.books.find(b => b.id !== personalBookId)
    || state.books[0];

  resetTxForm();
  switchTab('add');
  currentType = 'transfer';
  document.querySelectorAll('#txTypeGroup .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.type === 'transfer'));
  selectedBookId = personalBookId;
  renderBookPills();
  updateFormByType();

  document.getElementById('txAmount').value = Number(amount.toFixed(2));
  if (matchedBook) document.getElementById('txToBook').value = matchedBook.id;
  if (targetAcc && state.accounts.some(a => a.id === targetAcc.id)) {
    document.getElementById('txToAccount').value = targetAcc.id;
  }
  document.getElementById('txNote').value = `โยนเงินเหลือจากงบรายวัน → ${targetName}`;
  syncAllSelectPickers();
  updateTxDetailsSummary();
  showToast(`เตรียมโอน ${formatBaht(amount)} เข้า "${targetName}" แล้วค่ะ แนบสลิปแล้วกดบันทึกได้เลยค่ะ`);
}

// ==================== Auto Slip Inbox (กล่องสลิปรอตรวจจาก Android MacroDroid / อัปโหลดเหมาวัน) ====================
function matchSlipDefaults(slip) {
  const hintCat = String(slip.category_hint || '').toLowerCase();
  const hintAcc = String(slip.account_hint || '').toLowerCase();
  const slipType = ['expense', 'income', 'transfer'].includes(slip.type) ? slip.type : 'expense';

  const catObj = state.categories.find(c => c.type === slipType && hintCat && c.name.toLowerCase().includes(hintCat))
    || state.categories.find(c => c.type === slipType)
    || state.categories[0];

  const accObj = state.accounts.find(a => hintAcc && (
    a.name.toLowerCase().includes(hintAcc) ||
    (hintAcc.includes('true') && a.id === 'truemoney') ||
    ((hintAcc.includes('make') || hintAcc.includes('kbank')) && a.type === 'make_pocket')
  )) || state.accounts[0];

  const bookObj = (catObj && catObj.book_id && catObj.book_id !== 'all'
    ? state.books.find(b => b.id === catObj.book_id)
    : null) || state.books[0];

  return {
    type: slipType,
    book_id: slip.book_id || (bookObj ? bookObj.id : 'personal'),
    category_id: slip.category_id || (catObj ? catObj.id : ''),
    account_id: slip.account_id || (accObj ? accObj.id : 'make_personal'),
  };
}

function renderSlipInbox() {
  const card = document.getElementById('slipInboxCard');
  const list = document.getElementById('slipInboxList');
  const countEl = document.getElementById('slipInboxCount');
  if (!card || !list) return;

  const slips = Array.isArray(state.slip_inbox) ? state.slip_inbox : [];
  if (countEl) countEl.textContent = String(slips.length);
  card.classList.toggle('hidden', slips.length === 0);
  if (slips.length === 0) {
    list.innerHTML = '';
    return;
  }

  list.innerHTML = '';
  slips.forEach((slip) => {
    const def = matchSlipDefaults(slip);
    const imgSrc = slip.local_data_url || slip.thumb_url || '';
    const item = document.createElement('div');
    item.className = 'slip-draft-item';
    item.dataset.slipId = slip.id;
    item.dataset.slipType = def.type === 'income' ? 'income' : 'expense';

    const bookOpts = state.books.map(b =>
      `<option value="${b.id}" ${b.id === def.book_id ? 'selected' : ''}>${escapeHtml(b.name)}</option>`
    ).join('');
    const buildCatOpts = (tp, selId) => state.categories.filter(c => c.type === tp).map(c =>
      `<option value="${c.id}" ${c.id === selId ? 'selected' : ''}>${escapeHtml(c.name)}</option>`
    ).join('');
    const accOpts = state.accounts.map(a =>
      `<option value="${a.id}" ${a.id === def.account_id ? 'selected' : ''}>${escapeHtml(displayAccountName(a))}</option>`
    ).join('');

    item.innerHTML = `
      <img class="slip-draft-thumb" src="${escapeHtml(imgSrc)}" alt="สลิป" onerror="this.style.opacity='0.2'" />
      <div class="slip-draft-body">
        <div class="slip-type-row">
          <button type="button" class="slip-type-pill is-exp ${item.dataset.slipType === 'expense' ? 'active' : ''}" data-set-type="expense">รายจ่าย</button>
          <button type="button" class="slip-type-pill is-inc ${item.dataset.slipType === 'income' ? 'active' : ''}" data-set-type="income">รายรับ</button>
        </div>
        <div class="slip-draft-row">
          <input type="number" step="0.01" class="slip-draft-input amt" data-f="amount" value="${Number(slip.amount) || ''}" placeholder="ยอดเงิน (฿)" />
          <input type="text" class="slip-draft-input" data-f="counterparty" value="${escapeHtml(slip.counterparty || '')}" placeholder="ร้านค้า / ผู้รับ" />
        </div>
        <div class="slip-draft-row">
          <input type="date" class="slip-draft-input" data-f="date" value="${escapeHtml(slip.date || new Date().toISOString().slice(0, 10))}" />
          <select class="slip-draft-select" data-f="book_id">${bookOpts}</select>
        </div>
        <div class="slip-draft-row">
          <select class="slip-draft-select" data-f="category_id">${buildCatOpts(item.dataset.slipType, def.category_id)}</select>
          <select class="slip-draft-select" data-f="account_id">${accOpts}</select>
        </div>
        <div class="slip-draft-actions">
          <button type="button" class="slip-btn-del" data-act="discard">✕ ลบทิ้ง</button>
          <button type="button" class="slip-btn-ok" data-act="approve">✓ บันทึก</button>
        </div>
      </div>
    `;

    item.querySelectorAll('[data-set-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextTp = btn.dataset.setType === 'income' ? 'income' : 'expense';
        item.dataset.slipType = nextTp;
        item.querySelectorAll('[data-set-type]').forEach(b => b.classList.toggle('active', b === btn));
        const catSel = item.querySelector('[data-f="category_id"]');
        if (catSel) catSel.innerHTML = buildCatOpts(nextTp, '');
      });
    });

    item.querySelector('.slip-draft-thumb').addEventListener('click', () => {
      if (imgSrc) {
        document.getElementById('lbImage').src = imgSrc;
        document.getElementById('lbTitle').textContent = slip.counterparty || 'สลิปรอตรวจ';
        document.getElementById('lbMeta').textContent = `${slip.date || ''} ${slip.time || ''} · ${formatBaht(slip.amount || 0)}`;
        document.getElementById('lbDownload').href = imgSrc;
        const driveA = document.getElementById('lbDriveLink');
        if (slip.receipt_url) { driveA.href = slip.receipt_url; driveA.classList.remove('hidden'); }
        else driveA.classList.add('hidden');
        document.getElementById('lbDelete').classList.add('hidden');
        document.getElementById('lightbox').classList.remove('hidden');
      }
    });

    item.querySelector('[data-act="discard"]').addEventListener('click', () => discardInboxSlip(slip.id));
    item.querySelector('[data-act="approve"]').addEventListener('click', () => approveInboxSlip(slip.id, item));
    list.appendChild(item);
  });
}

async function handleBatchSlipUpload(e) {
  const files = Array.from((e.target && e.target.files) || []);
  e.target.value = '';
  if (!files.length) return;

  showToast(`กำลังสแกนสลิป ${files.length} รูป...`, 'info');
  if (!Array.isArray(state.slip_inbox)) state.slip_inbox = [];

  for (const file of files) {
    try {
      const dataUrl = await compressImage(file, 1280, 0.82);
      if (config.apiUrl && config.apiToken) {
        const res = await fetch(config.apiUrl, {
          method: 'POST',
          redirect: 'follow',
          credentials: 'omit',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'ingest_slip',
            token: config.apiToken,
            filename: file.name,
            image_base64: dataUrl,
            image_mime: 'image/jpeg',
          }),
        });
        const json = await res.json();
        if (json.ok && json.slip) {
          state.slip_inbox.unshift({ ...json.slip, local_data_url: dataUrl });
          continue;
        }
      }
      state.slip_inbox.unshift({
        id: 'slip_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        date: new Date().toISOString().slice(0, 10),
        time: getNowTimeStr(),
        amount: 0,
        type: 'expense',
        counterparty: '',
        note: file.name.replace(/\.[^.]+$/, ''),
        local_data_url: dataUrl,
        receipt_url: '',
        status: 'pending',
      });
    } catch {}
  }

  saveState();
  renderSlipInbox();
  showToast(`เพิ่มสลิปเข้ากล่องรอตรวจ ${files.length} ใบแล้วค่ะ`);
}

async function discardInboxSlip(slipId) {
  state.slip_inbox = (state.slip_inbox || []).filter(s => s.id !== slipId);
  queue.push({ action: 'resolve_slip', id: slipId, status: 'discarded' });
  saveState();
  renderSlipInbox();
  showToast('ลบสลิปออกจากคิวแล้วค่ะ');
  if (config.apiUrl && config.apiToken) flushQueue(true);
}

async function approveInboxSlip(slipId, itemEl, silent) {
  const slip = (state.slip_inbox || []).find(s => s.id === slipId);
  if (!slip) return false;
  const readVal = (sel, fallback) => {
    const el = itemEl ? itemEl.querySelector(sel) : null;
    return el ? el.value : fallback;
  };
  const def = matchSlipDefaults(slip);
  const amount = parseFloat(readVal('[data-f="amount"]', slip.amount)) || 0;
  if (amount <= 0) {
    if (!silent) showToast('กรุณาใส่ยอดเงินก่อนบันทึกค่ะ');
    return false;
  }

  const dateVal = readVal('[data-f="date"]', slip.date || new Date().toISOString().slice(0, 10));
  const bookId = readVal('[data-f="book_id"]', def.book_id);
  const catId = readVal('[data-f="category_id"]', def.category_id);
  const accId = readVal('[data-f="account_id"]', def.account_id);
  const counterparty = String(readVal('[data-f="counterparty"]', slip.counterparty || '')).trim();

  const bookObj = state.books.find(b => b.id === bookId);
  const catObj = state.categories.find(c => c.id === catId);
  const accObj = state.accounts.find(a => a.id === accId);
  const txId = 'tx_' + Date.now() + '_' + Math.floor(Math.random() * 1000);

  let localReceiptId = '';
  if (slip.local_data_url) {
    localReceiptId = 'rec_' + txId;
    await ReceiptDB.put({
      id: localReceiptId,
      tx_id: txId,
      book_id: bookId,
      title: counterparty || (catObj ? catObj.name : 'สลิปรายการ'),
      note: slip.note || '',
      date: dateVal,
      amount,
      dataUrl: slip.local_data_url,
      drive_url: slip.receipt_url || '',
      created_at: new Date().toISOString(),
    });
  }

  const finalType = (itemEl && itemEl.dataset && itemEl.dataset.slipType) || def.type;
  const tx = {
    id: txId,
    date: dateVal,
    time: slip.time || getNowTimeStr(),
    type: finalType,
    amount,
    partner_amount: 0,
    book_id: bookId,
    book_name: bookObj ? bookObj.name : '',
    category_id: catId,
    category_name: catObj ? catObj.name : '',
    account_id: accId,
    account_name: accObj ? accObj.name : '',
    to_book_id: '',
    to_account_id: '',
    tax_type: catId === REFUND_CAT ? '' : ((bookObj && bookObj.default_tax_type) || ''),
    counterparty,
    note: slip.note || '',
    receipt_url: slip.receipt_url || '',
    local_receipt_id: localReceiptId,
    receipt_mime: 'image/jpeg',
    created_at: new Date().toISOString(),
    _synced: false,
  };

  state.transactions.unshift(tx);
  state.slip_inbox = (state.slip_inbox || []).filter(s => s.id !== slipId);
  queue.push({ action: 'add_transaction', transaction: tx });
  queue.push({ action: 'resolve_slip', id: slipId, status: 'approved' });
  saveState();

  if (!silent) {
    renderHome();
    renderHistory();
    playSuccessBurst('บันทึกจากสลิปสำเร็จ', `${formatBaht(amount)} · ${tx.category_name || counterparty}`);
    if (config.apiUrl && config.apiToken) flushQueue(true);
  }
  return true;
}

async function approveAllInboxSlips() {
  const items = Array.from(document.querySelectorAll('#slipInboxList .slip-draft-item'));
  if (!items.length) return;
  let saved = 0;
  for (const el of items) {
    const ok = await approveInboxSlip(el.dataset.slipId, el, true);
    if (ok) saved++;
  }
  renderHome();
  renderHistory();
  if (saved > 0) {
    playSuccessBurst(`บันทึกครบ ${saved} รายการแล้วค่ะ`, 'สลิปทั้งหมดลงสมุดเรียบร้อย');
    if (config.apiUrl && config.apiToken) flushQueue(true);
  } else {
    showToast('กรุณากรอกยอดเงินในสลิปก่อนบันทึกค่ะ');
  }
}

// ==================== Native Android Slip Album Watcher (Lunar.apk) ====================
let nativeScanBusy = false;
let nativeScanSilent = true;
let nativeLastAutoScanAt = 0;
let albumDraftSelected = new Map(); // id -> name
let albumDraftLookbackDays = 3;
let albumCachedList = [];

function hasLunarNative() {
  return Boolean(window.LunarNative && typeof window.LunarNative.listAlbums === 'function');
}

function loadAlbumWatchConfig() {
  const def = { enabled: false, albums: [], lookbackDays: 3, sinceEpochSec: 0, seenIds: [], lastScanTime: '' };
  const raw = loadJson(STORAGE_KEYS.ALBUM_WATCH, null);
  if (!raw || typeof raw !== 'object') return def;
  return {
    enabled: Boolean(raw.enabled),
    albums: Array.isArray(raw.albums) ? raw.albums : [],
    lookbackDays: Number.isFinite(Number(raw.lookbackDays)) ? Number(raw.lookbackDays) : 3,
    sinceEpochSec: Number(raw.sinceEpochSec) || 0,
    seenIds: Array.isArray(raw.seenIds) ? raw.seenIds.slice(-500) : [],
    lastScanTime: String(raw.lastScanTime || ''),
  };
}

function saveAlbumWatchConfig(cfg) {
  const clean = { ...cfg, seenIds: Array.isArray(cfg.seenIds) ? cfg.seenIds.slice(-500) : [] };
  localStorage.setItem(STORAGE_KEYS.ALBUM_WATCH, JSON.stringify(clean));
}

function initNativeSlipWatcher() {
  renderNativeWatchBar();
  if (!hasLunarNative()) return;
  const cfg = loadAlbumWatchConfig();
  if (cfg.enabled && cfg.albums.length) {
    nativeLastAutoScanAt = Date.now();
    setTimeout(() => runNativeSlipScan(true), 1200);
  }
}

function renderNativeWatchBar() {
  const bar = document.getElementById('nativeSlipWatchBar');
  if (!bar) return;
  if (!hasLunarNative()) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  const cfg = loadAlbumWatchConfig();

  if (!cfg.enabled || !cfg.albums.length) {
    bar.innerHTML = `
      <div class="native-watch-info">
        <div class="native-watch-title">ติดตามสลิปอัตโนมัติ</div>
        <div class="native-watch-sub">เลือกอัลบั้มสลิป (เช่น MAKE) เพื่อดึงสลิปใหม่เข้าคิวอัตโนมัติ</div>
      </div>
      <div class="native-watch-actions">
        <button type="button" id="btnOpenAlbumWatch" class="native-watch-btn">เลือกอัลบั้ม</button>
      </div>
    `;
    const btn = bar.querySelector('#btnOpenAlbumWatch');
    if (btn) btn.addEventListener('click', openAlbumWatchModal);
    return;
  }

  const albumNames = cfg.albums.map(a => a.name).join(', ');
  const scanStatus = nativeScanBusy
    ? 'กำลังสแกนหาสลิปใหม่...'
    : (cfg.lastScanTime ? `สแกนล่าสุด ${cfg.lastScanTime}` : 'พร้อมสแกนอัตโนมัติ');

  bar.innerHTML = `
    <div class="native-watch-info">
      <div class="native-watch-title"><span class="native-watch-dot" aria-hidden="true"></span><span>ติดตาม: ${escapeHtml(albumNames)}</span></div>
      <div class="native-watch-sub">${escapeHtml(scanStatus)}</div>
    </div>
    <div class="native-watch-actions">
      <button type="button" id="btnNativeScanNow" class="native-watch-btn" ${nativeScanBusy ? 'disabled' : ''}>${nativeScanBusy ? 'กำลังสแกน' : 'สแกนตอนนี้'}</button>
      <button type="button" id="btnOpenAlbumWatch" class="native-watch-btn ghost">อัลบั้ม</button>
    </div>
  `;
  const scanBtn = bar.querySelector('#btnNativeScanNow');
  if (scanBtn) scanBtn.addEventListener('click', () => runNativeSlipScan(false));
  const cfgBtn = bar.querySelector('#btnOpenAlbumWatch');
  if (cfgBtn) cfgBtn.addEventListener('click', openAlbumWatchModal);
}

function openAlbumWatchModal() {
  if (!hasLunarNative()) return;
  const cfg = loadAlbumWatchConfig();
  albumDraftSelected = new Map(cfg.albums.map(a => [String(a.id), String(a.name)]));
  albumDraftLookbackDays = [0, 3, 7].includes(cfg.lookbackDays) ? cfg.lookbackDays : 3;

  document.querySelectorAll('#albumLookbackGroup .room-mode-btn').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.days) === albumDraftLookbackDays);
  });
  const stopWrap = document.getElementById('albumStopWrap');
  if (stopWrap) stopWrap.classList.toggle('hidden', !cfg.enabled);

  openModal('albumWatchModal');

  const perm = String(window.LunarNative.getPermissionStatus ? window.LunarNative.getPermissionStatus() : 'denied');
  renderAlbumPermBanner(perm);
  const listEl = document.getElementById('albumWatchList');
  if (perm === 'denied') {
    if (listEl) listEl.innerHTML = `<div class="muted-text">กรุณากดอนุญาตเข้าถึงรูปภาพด้านบนก่อน เพื่อแสดงรายชื่ออัลบั้มในเครื่องค่ะ</div>`;
  } else {
    if (listEl) listEl.innerHTML = `<div class="muted-text">กำลังโหลดรายชื่ออัลบั้มในเครื่อง...</div>`;
    window.LunarNative.listAlbums();
  }
}

function renderAlbumPermBanner(status) {
  const banner = document.getElementById('albumPermBanner');
  if (!banner) return;
  if (status === 'granted') {
    banner.classList.add('hidden');
    banner.innerHTML = '';
    return;
  }
  banner.classList.remove('hidden');
  if (status === 'limited') {
    banner.innerHTML = `
      <div>ตอนนี้เลือกสิทธิ์แบบ "เฉพาะบางรูป" — แนะนำเปิด <strong>อนุญาตทั้งหมด</strong> เพื่อให้เห็นสลิปใหม่ในวันถัดไปอัตโนมัติค่ะ</div>
      <button type="button" id="btnAlbumOpenSettings" class="btn-outline">เปิดตั้งค่าสิทธิ์แอป</button>
    `;
    const btn = banner.querySelector('#btnAlbumOpenSettings');
    if (btn) btn.addEventListener('click', () => window.LunarNative.openAppSettings());
  } else {
    banner.innerHTML = `
      <div>Lunar ต้องขอสิทธิ์เข้าถึงอัลบั้มรูปภาพ (เลือก <strong>อนุญาตทั้งหมด</strong> เพื่อดึงสลิปใหม่อัตโนมัติค่ะ)</div>
      <button type="button" id="btnAlbumReqPerm" class="btn-primary">อนุญาตเข้าถึงรูปภาพ</button>
    `;
    const btn = banner.querySelector('#btnAlbumReqPerm');
    if (btn) btn.addEventListener('click', () => window.LunarNative.requestMediaPermission());
  }
}

function renderAlbumListIntoModal(albums) {
  albumCachedList = Array.isArray(albums) ? albums : [];
  const listEl = document.getElementById('albumWatchList');
  if (!listEl) return;
  if (!albumCachedList.length) {
    listEl.innerHTML = `<div class="muted-text">ยังไม่พบอัลบั้มรูปภาพในเครื่องค่ะ</div>`;
    return;
  }
  listEl.innerHTML = '';
  albumCachedList.forEach(alb => {
    const id = String(alb.id);
    const name = String(alb.name || 'อัลบั้ม');
    const isSel = albumDraftSelected.has(id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `album-watch-tile${isSel ? ' active' : ''}`;
    btn.innerHTML = `
      <span class="album-watch-name">${escapeHtml(name)}</span>
      <span class="album-watch-count">${Number(alb.count) || 0} รูป</span>
    `;
    btn.addEventListener('click', () => {
      if (albumDraftSelected.has(id)) albumDraftSelected.delete(id);
      else albumDraftSelected.set(id, name);
      btn.classList.toggle('active', albumDraftSelected.has(id));
    });
    listEl.appendChild(btn);
  });
}

function handleSaveAlbumWatch() {
  if (!hasLunarNative()) return;
  const selected = Array.from(albumDraftSelected.entries()).map(([id, name]) => ({ id, name }));
  if (!selected.length) {
    showToast('กรุณาเลือกอย่างน้อย 1 อัลบั้มสลิปค่ะ');
    return;
  }
  const prev = loadAlbumWatchConfig();
  const nowSec = Math.floor(Date.now() / 1000);
  const sinceEpochSec = albumDraftLookbackDays > 0 ? (nowSec - albumDraftLookbackDays * 86400) : nowSec;
  const nextCfg = {
    ...prev,
    enabled: true,
    albums: selected,
    lookbackDays: albumDraftLookbackDays,
    sinceEpochSec,
  };
  saveAlbumWatchConfig(nextCfg);
  closeModal('albumWatchModal');
  renderNativeWatchBar();

  if (albumDraftLookbackDays === 0) {
    showToast(`เริ่มติดตาม ${selected.map(a => a.name).join(', ')} ตั้งแต่ตอนนี้เป็นต้นไปค่ะ`);
  } else {
    runNativeSlipScan(false);
  }
}

function handleStopAlbumWatch() {
  const prev = loadAlbumWatchConfig();
  saveAlbumWatchConfig({ ...prev, enabled: false });
  closeModal('albumWatchModal');
  renderNativeWatchBar();
  showToast('หยุดติดตามอัลบั้มสลิปแล้วค่ะ');
}

function runNativeSlipScan(silent) {
  if (!hasLunarNative() || nativeScanBusy) return;
  const cfg = loadAlbumWatchConfig();
  if (!cfg.enabled || !cfg.albums.length) return;
  const perm = String(window.LunarNative.getPermissionStatus ? window.LunarNative.getPermissionStatus() : 'denied');
  if (perm === 'denied') {
    if (!silent) openAlbumWatchModal();
    return;
  }
  nativeScanBusy = true;
  nativeScanSilent = Boolean(silent);
  renderNativeWatchBar();
  if (!silent) showToast('กำลังสแกนสลิปใหม่จากอัลบั้ม...', 'info');

  const albumIds = cfg.albums.map(a => String(a.id));
  const sinceSec = cfg.sinceEpochSec || (Math.floor(Date.now() / 1000) - 3 * 86400);
  window.LunarNative.scanSlips(
    JSON.stringify(albumIds),
    sinceSec,
    JSON.stringify(cfg.seenIds || []),
    15
  );
}

async function ingestNativeScannedItems(items, silent) {
  const cfg = loadAlbumWatchConfig();
  const seenSet = new Set(cfg.seenIds || []);
  if (!Array.isArray(state.slip_inbox)) state.slip_inbox = [];
  let added = 0;

  for (const item of items) {
    const mediaId = String(item.mediaId || '');
    if (!mediaId || seenSet.has(mediaId)) continue;
    seenSet.add(mediaId);
    cfg.seenIds = Array.from(seenSet).slice(-500);
    saveAlbumWatchConfig(cfg);

    const dataUrl = String(item.base64DataUrl || '');
    if (!dataUrl) continue;

    let pushed = false;
    if (config.apiUrl && config.apiToken) {
      try {
        const res = await fetch(config.apiUrl, {
          method: 'POST',
          redirect: 'follow',
          credentials: 'omit',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'ingest_slip',
            token: config.apiToken,
            filename: item.displayName || ('slip_' + mediaId + '.jpg'),
            image_base64: dataUrl,
            image_mime: 'image/jpeg',
          }),
        });
        const json = await res.json();
        if (json.ok && json.slip) {
          state.slip_inbox.unshift({
            ...json.slip,
            date: json.slip.date || item.dateIso || new Date().toISOString().slice(0, 10),
            time: json.slip.time || item.timeStr || getNowTimeStr(),
            account_hint: json.slip.account_hint || item.albumName || '',
            local_data_url: dataUrl,
          });
          pushed = true;
          added++;
        }
      } catch {}
    }

    if (!pushed) {
      state.slip_inbox.unshift({
        id: 'slip_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        date: item.dateIso || new Date().toISOString().slice(0, 10),
        time: item.timeStr || getNowTimeStr(),
        amount: 0,
        type: 'expense',
        counterparty: '',
        account_hint: item.albumName || '',
        note: item.albumName ? `สลิปจาก ${item.albumName}` : '',
        local_data_url: dataUrl,
        receipt_url: '',
        status: 'pending',
      });
      added++;
    }
  }

  cfg.lastScanTime = getNowTimeStr();
  saveAlbumWatchConfig(cfg);
  saveState();
  renderSlipInbox();
  renderNativeWatchBar();

  if (added > 0) {
    showToast(`พบสลิปใหม่ ${added} ใบ เข้ากล่องรอตรวจแล้วค่ะ`);
  } else if (!silent) {
    showToast('ยังไม่มีสลิปใหม่ในอัลบั้มที่เลือกค่ะ', 'info');
  }
}

window.__onLunarPermissionResult = (status) => {
  renderAlbumPermBanner(status);
  if (status !== 'denied' && hasLunarNative()) {
    window.LunarNative.listAlbums();
  }
};

window.__onLunarAlbumsResult = (res) => {
  if (!res || !res.ok) {
    const listEl = document.getElementById('albumWatchList');
    if (listEl) listEl.innerHTML = `<div class="muted-text">อ่านรายชื่ออัลบั้มไม่ได้: ${escapeHtml((res && res.error) || 'กรุณาตรวจสอบสิทธิ์รูปภาพ')}</div>`;
    return;
  }
  if (res.permission) renderAlbumPermBanner(res.permission);
  renderAlbumListIntoModal(res.albums || []);
};

window.__onLunarScanResult = async (res) => {
  try {
    if (!res || !res.ok) {
      if (!nativeScanSilent) showToast('สแกนสลิปไม่สำเร็จ: ' + ((res && res.error) || 'ตรวจสอบสิทธิ์รูปภาพ'));
      return;
    }
    const items = Array.isArray(res.items) ? res.items : [];
    if (items.length > 0) {
      await ingestNativeScannedItems(items, nativeScanSilent);
    } else {
      const cfg = loadAlbumWatchConfig();
      cfg.lastScanTime = getNowTimeStr();
      saveAlbumWatchConfig(cfg);
      if (!nativeScanSilent) showToast('ยังไม่มีสลิปใหม่ในอัลบั้มที่เลือกค่ะ', 'info');
    }
  } finally {
    nativeScanBusy = false;
    renderNativeWatchBar();
  }
};

window.__onLunarAppResume = () => {
  if (!hasLunarNative()) return;
  const cfg = loadAlbumWatchConfig();
  if (!cfg.enabled || !cfg.albums.length) return;
  if (Date.now() - nativeLastAutoScanAt < 20000) return;
  nativeLastAutoScanAt = Date.now();
  runNativeSlipScan(true);
};

// ==================== หน้าคำนวณภาษี (อัตโนมัติ + ขั้นบันไดไทย) ====================
function renderTaxCalculator() {
  const year = document.getElementById('taxYearSelect').value || String(new Date().getFullYear());
  const yearTxs = state.transactions.filter(t => String(t.date || '').startsWith(year));

  const groups = [
    { code: '40(1)', label: 'เงินเดือนประจำและโบนัส', color: '#38bdf8' },
    { code: '40(2)', label: 'งานรับจ้างและรับเล่นเกม', color: '#a855f7' },
    { code: '40(8)', label: 'ค้าขายและฟาร์มไอดีขาย', color: '#22c55e' },
    { code: 'INVEST', label: 'ลงทุนหุ้นและปันผล', color: '#f97316' },
  ];

  const sums = { '40(1)': { inc: 0, exp: 0 }, '40(2)': { inc: 0, exp: 0 }, '40(8)': { inc: 0, exp: 0 }, INVEST: { inc: 0, exp: 0 } };
  const taxWrap = document.getElementById('taxBreakdown');
  taxWrap.innerHTML = '';

  groups.forEach(g => {
    const gInc = yearTxs.filter(t => t.type === 'income' && !isRefund(t) && t.tax_type === g.code).reduce((s, t) => s + Number(t.amount || 0), 0);
    const gExp = yearTxs.filter(t => t.type === 'expense' && t.tax_type === g.code).reduce((s, t) => s + ownAmount(t), 0);
    sums[g.code] = { inc: gInc, exp: gExp };

    const row = document.createElement('div');
    row.className = 'summary-row';
    row.style.setProperty('--row-color', g.color);
    row.innerHTML = `
      <div>
        <div class="summary-title">${g.label}</div>
        <div class="summary-sub">รายจ่ายที่จดไว้ ${formatBaht(gExp)}</div>
      </div>
      <div class="summary-nums">${formatBaht(gInc)}</div>
    `;
    taxWrap.appendChild(row);
  });

  // คำนวณภาษีเบื้องต้นตามขั้นบันไดบุคคลธรรมดาไทย
  const totalIncome = sums['40(1)'].inc + sums['40(2)'].inc + sums['40(8)'].inc;
  const exp4012 = Math.min((sums['40(1)'].inc + sums['40(2)'].inc) * 0.5, 100000);
  const exp408 = Math.max(sums['40(8)'].inc * 0.6, sums['40(8)'].exp); // เทียบเหมา 60% กับตามจริง

  const sso = Math.min(Number(document.getElementById('deductSso').value) || 0, 9000);
  const insure = Number(document.getElementById('deductInsure').value) || 0;
  const fund = Number(document.getElementById('deductFund').value) || 0;
  const other = Number(document.getElementById('deductOther').value) || 0;
  const totalDeduction = 60000 + sso + insure + fund + other;

  const netIncome = Math.max(0, totalIncome - exp4012 - exp408 - totalDeduction);
  const { tax, bracket } = calcThaiTax(netIncome);

  animateBaht('taxTotalIncome', totalIncome);
  animateBaht('taxNetIncome', netIncome);
  animateBaht('taxEstimated', tax);
  document.getElementById('taxBracketLabel').textContent = bracket;
  document.getElementById('taxPerMonth').textContent = formatBaht(Math.ceil(tax / 12));

  // VAT threshold (40(2) + 40(8))
  const vatRevenue = sums['40(2)'].inc + sums['40(8)'].inc;
  const vatPct = Math.min(100, (vatRevenue / 1800000) * 100);
  document.getElementById('vatPercent').textContent = vatPct.toFixed(1) + '%';
  document.getElementById('vatBar').style.width = vatPct + '%';
  document.getElementById('vatAmountText').textContent = `${formatBaht(vatRevenue)} จาก ฿1,800,000`;

  // ตารางลอกลงเว็บ ภ.ง.ด.90 (สิ้นปี)
  const flat408 = sums['40(8)'].inc * 0.6;
  const actual408 = sums['40(8)'].exp;
  const best408Text = actual408 > flat408
    ? `แนะนำหักตามจริง (${formatBaht(actual408)}) คุ้มกว่าแบบเหมา (${formatBaht(flat408)})`
    : `แนะนำหักแบบเหมา 60% (${formatBaht(flat408)}) คุ้มกว่าตามจริง (${formatBaht(actual408)})`;

  const pnd90Rows = [
    { title: 'ช่องเงินเดือนและโบนัส 40(1)', sub: 'ตรวจสอบยอดให้ตรงใบ 50 ทวิ จากที่ทำงาน', raw: sums['40(1)'].inc, val: formatBaht(sums['40(1)'].inc), color: '#38bdf8' },
    { title: 'ช่องงานรับจ้าง/รับเล่นเกม 40(2)', sub: 'หักเหมารวมกับเงินเดือนไม่เกิน 100,000 บาท', raw: sums['40(2)'].inc, val: formatBaht(sums['40(2)'].inc), color: '#a855f7' },
    { title: 'ช่องค้าขาย/ฟาร์มไอดี 40(8)', sub: sums['40(8)'].inc > 0 ? best408Text : 'ยังไม่มีรายได้ส่วนนี้', raw: sums['40(8)'].inc, val: formatBaht(sums['40(8)'].inc), color: '#22c55e' },
    { title: 'ช่องเงินปันผลหุ้น 40(4)', sub: 'เลือกนำมารวมขอเครดิตภาษี หรือปล่อยหัก 10% จบ', raw: sums['INVEST'].inc, val: formatBaht(sums['INVEST'].inc), color: '#f97316' },
    { title: 'ยอดรวมค่าลดหย่อนทั้งหมด', sub: 'รวมส่วนตัว 60,000 + ที่กรอกด้านบน', raw: totalDeduction, val: formatBaht(totalDeduction), color: '#94a3b8' },
  ];
  const pnd90El = document.getElementById('pnd90Guide');
  pnd90El.innerHTML = pnd90Rows.map(r => `
    <div class="summary-row" style="--row-color:${r.color}">
      <div>
        <div class="summary-title">${r.title}</div>
        <div class="summary-sub">${r.sub}</div>
      </div>
      <div class="tax-num-wrap">
        <div class="summary-nums">${r.val}</div>
        <button type="button" class="copy-mini-btn" data-copy="${Number(r.raw || 0).toFixed(2)}" title="คัดลอกตัวเลข" aria-label="คัดลอก ${r.title}">${ICONS.copy}</button>
      </div>
    </div>
  `).join('');
  pnd90El.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyTaxNum(btn.dataset.copy));
  });

  // ตาราง ภ.ง.ด.94 (ครึ่งปี ม.ค. - มิ.ย. เฉพาะ 40(8))
  const h1Txs = yearTxs.filter(t => {
    const m = parseInt(String(t.date || '').slice(5, 7), 10);
    return m >= 1 && m <= 6;
  });
  const h1Inc408 = h1Txs.filter(t => t.type === 'income' && !isRefund(t) && t.tax_type === '40(8)').reduce((s, t) => s + Number(t.amount || 0), 0);
  const h1Exp408 = h1Txs.filter(t => t.type === 'expense' && t.tax_type === '40(8)').reduce((s, t) => s + ownAmount(t), 0);
  const needPnd94 = h1Inc408 > 60000;
  const pnd94El = document.getElementById('pnd94Guide');
  pnd94El.innerHTML = `
    <div class="summary-row" style="--row-color:${needPnd94 ? '#f43f5e' : '#22c55e'}">
      <div>
        <div class="summary-title">สถานะการยื่นครึ่งปี (ม.ค. - มิ.ย.)</div>
        <div class="summary-sub">${needPnd94 ? 'รายได้ธุรกิจครึ่งปีเกิน 60,000 บาท ต้องยื่น ภ.ง.ด.94 ภายใน ก.ย.' : 'รายได้ธุรกิจครึ่งปียังไม่เกิน 60,000 บาท ยังไม่ต้องยื่นค่ะ'}</div>
      </div>
      <div class="summary-nums" style="color:${needPnd94 ? 'var(--expense)' : 'var(--income)'}">${needPnd94 ? 'ต้องยื่น' : 'ยังไม่ถึงเกณฑ์'}</div>
    </div>
    <div class="summary-row" style="--row-color:#22c55e">
      <div>
        <div class="summary-title">รายได้ค้าขาย/ฟาร์มไอดี (ม.ค. - มิ.ย.)</div>
        <div class="summary-sub">รายจ่ายธุรกิจครึ่งปีแรก ${formatBaht(h1Exp408)}</div>
      </div>
      <div class="tax-num-wrap">
        <div class="summary-nums">${formatBaht(h1Inc408)}</div>
        <button type="button" class="copy-mini-btn" data-copy="${Number(h1Inc408 || 0).toFixed(2)}" title="คัดลอกตัวเลข" aria-label="คัดลอกรายได้ครึ่งปี">${ICONS.copy}</button>
      </div>
    </div>
  `;
  pnd94El.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyTaxNum(btn.dataset.copy));
  });
}

// ส่งออกรายงานเงินสดรับ-จ่ายตามแบบกรมสรรพากร (เฉพาะรายการธุรกิจ 40(2) และ 40(8))
function exportRdCashReport() {
  const year = document.getElementById('taxYearSelect').value || String(new Date().getFullYear());
  const bizTxs = state.transactions
    .filter(t => String(t.date || '').startsWith(year) && !isRefund(t) && (t.tax_type === '40(2)' || t.tax_type === '40(8)'))
    .sort((a, b) => `${a.date} ${a.time || ''}`.localeCompare(`${b.date} ${b.time || ''}`));

  if (!bizTxs.length) {
    showToast(`ปี ${Number(year) + 543} ยังไม่มีรายการธุรกิจสำหรับส่งออกค่ะ`);
    return;
  }

  const headers = ['วันที่', 'เวลา', 'ประเภทเงินได้', 'สมุดธุรกิจ', 'รายการ/หมวดหมู่', 'คู่ค้า/ลูกค้า', 'หมายเหตุ', 'รายรับ (บาท)', 'รายจ่าย (บาท)', 'ยอดสุทธิสะสม (บาท)', 'ลิงก์สลิปหลักฐาน'];
  const rows = [headers.join(',')];
  let running = 0;

  bizTxs.forEach(t => {
    const book = state.books.find(b => b.id === t.book_id);
    const cat = state.categories.find(c => c.id === t.category_id);
    const incVal = t.type === 'income' ? Number(t.amount || 0) : 0;
    const expVal = t.type === 'expense' ? ownAmount(t) : 0;
    running += incVal - expVal;

    const cols = [
      t.date || '',
      t.time || '',
      t.tax_type || '',
      (book && book.name) || t.book_name || '',
      (cat && cat.name) || t.category_name || '',
      t.counterparty || '',
      t.note || '',
      incVal ? incVal.toFixed(2) : '',
      expVal ? expVal.toFixed(2) : '',
      running.toFixed(2),
      t.receipt_url || '',
    ];
    rows.push(cols.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
  });

  const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `รายงานรับจ่ายสรรพากร_ปี${Number(year) + 543}.csv`;
  a.click();
  showToast(`ส่งออกรายงานรับ-จ่ายปี ${Number(year) + 543} แล้วค่ะ`);
}

function calcThaiTax(net) {
  const brackets = [
    { limit: 150000, rate: 0, label: 'ได้รับการยกเว้น (0%)' },
    { limit: 300000, rate: 0.05, label: 'ขั้น 5%' },
    { limit: 500000, rate: 0.10, label: 'ขั้น 10%' },
    { limit: 750000, rate: 0.15, label: 'ขั้น 15%' },
    { limit: 1000000, rate: 0.20, label: 'ขั้น 20%' },
    { limit: 2000000, rate: 0.25, label: 'ขั้น 25%' },
    { limit: 5000000, rate: 0.30, label: 'ขั้น 30%' },
    { limit: Infinity, rate: 0.35, label: 'ขั้น 35%' },
  ];
  let tax = 0, prev = 0, topLabel = brackets[0].label;
  for (const b of brackets) {
    if (net <= prev) break;
    const taxable = Math.min(net, b.limit) - prev;
    tax += taxable * b.rate;
    topLabel = b.label;
    prev = b.limit;
  }
  return { tax: Math.round(tax), bracket: topLabel };
}

function renderHistory() {
  const q = (document.getElementById('histSearch').value || '').toLowerCase();
  const bf = document.getElementById('histBookFilter').value;
  const tf = document.getElementById('histTypeFilter').value;

  const items = state.transactions.filter(t => {
    if (bf !== 'all' && t.book_id !== bf) return false;
    if (tf !== 'all' && t.type !== tf) return false;
    if (q) {
      const hay = `${t.note || ''} ${t.counterparty || ''} ${t.date || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  renderTxListInto(document.getElementById('txList'), items.slice(0, 150));
}

function renderTxListInto(container, items) {
  if (!items.length) {
    container.innerHTML = `<div class="empty-state">ยังไม่มีรายการค่ะมาสเตอร์ กดปุ่ม "จดเงิน" เพื่อเริ่มบันทึกได้เลยค่ะ</div>`;
    return;
  }

  container.innerHTML = '';
  items.forEach(t => {
    const book = state.books.find(b => b.id === t.book_id);
    const cat = state.categories.find(c => c.id === t.category_id);
    const acc = state.accounts.find(a => a.id === t.account_id);
    const itemColor = t.type === 'transfer' ? '#38bdf8' : getCatColor(cat);
    const title = t.type === 'transfer'
      ? `โอนไป ${(state.books.find(b => b.id === t.to_book_id) || {}).name || t.to_book_id}`
      : (cat ? cat.name : 'ไม่ระบุหมวด');
    const sign = t.type === 'income' ? '+' : (t.type === 'expense' ? '-' : '⇄');

    const el = document.createElement('div');
    el.className = 'tx-item';
    el.style.setProperty('--item-color', itemColor);
    el.innerHTML = `
      <div class="tx-left">
        <div class="tx-badge-dot"></div>
        <div style="min-width:0;">
          <div class="tx-title">${escapeHtml(title)}${t.counterparty ? ' · ' + escapeHtml(t.counterparty) : ''}</div>
          <div class="tx-meta">
            <span>${t.date}${t.time ? ' ' + escapeHtml(t.time) + ' น.' : ''}</span>
            ${book ? `<span class="cat-tag" style="--tag-color:${book.color || '#ffd400'}">${escapeHtml(book.name)}</span>` : ''}
            ${acc ? `<span>${escapeHtml(acc.name)}</span>` : ''}
            ${t._synced === false ? `<span>รอซิงก์</span>` : ''}
          </div>
          ${t.note ? `<div class="tx-meta">${escapeHtml(t.note)}</div>` : ''}
        </div>
      </div>
      <div class="tx-right">
        <div class="tx-amt ${t.type}">${sign}${formatBaht(t.amount)}</div>
        <div class="tx-actions">
          ${t.local_receipt_id ? `<button type="button" class="action-icon-btn" data-rec="${t.local_receipt_id}" title="ดูรูปสลิป" aria-label="ดูรูปสลิป">${ICONS.receipt}</button>` : (t.receipt_url ? `<a class="action-icon-btn" href="${t.receipt_url}" target="_blank" rel="noopener" title="เปิดสลิปใน Drive" aria-label="เปิดสลิปใน Drive">${ICONS.receipt}</a>` : '')}
          <button type="button" class="action-icon-btn" data-edit-tx="${t.id}" title="แก้ไขรายการ" aria-label="แก้ไขรายการ">${ICONS.edit}</button>
          <button type="button" class="action-icon-btn danger" data-del="${t.id}" title="ลบรายการ" aria-label="ลบรายการ">${ICONS.trash}</button>
        </div>
      </div>
    `;
    const recBtn = el.querySelector('[data-rec]');
    if (recBtn) recBtn.addEventListener('click', () => openReceiptById(recBtn.dataset.rec));
    el.querySelector('[data-edit-tx]').addEventListener('click', () => startEditTx(t.id));
    el.querySelector('[data-del]').addEventListener('click', () => deleteTx(t.id));
    container.appendChild(el);
  });
}

async function renderReceipts() {
  const all = await ReceiptDB.getAll();
  const q = (document.getElementById('recSearch').value || '').toLowerCase();
  const bf = document.getElementById('recBookFilter').value;

  const filtered = all.filter(r => {
    if (bf !== 'all' && r.book_id !== bf) return false;
    if (q) {
      const hay = `${r.title || ''} ${r.note || ''} ${r.date || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  document.getElementById('receiptTotalCount').textContent = filtered.length;
  const grid = document.getElementById('receiptGrid');
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">ยังไม่มีรูปสลิปในคลังค่ะ แนบรูปตอนจดรายการ หรือกดปุ่ม + มุมขวาบนได้เลยค่ะ</div>`;
    return;
  }

  grid.innerHTML = '';
  filtered.forEach(r => {
    const book = state.books.find(b => b.id === r.book_id);
    const card = document.createElement('div');
    card.className = 'receipt-card';
    card.style.borderTop = `4px solid ${(book && book.color) || '#ffd400'}`;
    card.innerHTML = `
      <img class="receipt-thumb" src="${r.dataUrl}" alt="${escapeHtml(r.title)}" loading="lazy" />
      <div class="receipt-card-info">
        <div class="receipt-card-title">${escapeHtml(r.title || 'สลิปหลักฐาน')}</div>
        <div class="receipt-card-sub">${r.date || ''} ${r.amount ? '· ' + formatBaht(r.amount) : ''}</div>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(r));
    grid.appendChild(card);
  });
}

async function openReceiptById(id) {
  const rec = await ReceiptDB.get(id);
  if (!rec) { showToast('ไม่พบรูปในเครื่องนี้ค่ะ'); return; }
  openLightbox(rec);
}

function openLightbox(rec) {
  currentLightboxId = rec.id;
  const book = state.books.find(b => b.id === rec.book_id);
  document.getElementById('lbTitle').textContent = rec.title || 'หลักฐานสลิป';
  document.getElementById('lbImage').src = rec.dataUrl;
  document.getElementById('lbMeta').textContent =
    `${rec.date || '-'} · ${book ? book.name : 'ทั่วไป'}${rec.amount ? ' · ' + formatBaht(rec.amount) : ''}${rec.note ? ' · ' + rec.note : ''}`;
  const dl = document.getElementById('lbDownload');
  dl.href = rec.dataUrl;
  dl.download = `slip_${rec.date || 'img'}_${rec.id}.jpg`;

  const driveBtn = document.getElementById('lbDriveLink');
  if (rec.drive_url) {
    driveBtn.href = rec.drive_url;
    driveBtn.classList.remove('hidden');
  } else {
    driveBtn.classList.add('hidden');
  }
  document.getElementById('lightbox').classList.remove('hidden');
}

function closeLightbox() {
  currentLightboxId = null;
  document.getElementById('lightbox').classList.add('hidden');
}

async function handleDeleteLightboxReceipt() {
  if (!currentLightboxId) return;
  if (!confirm('ยืนยันลบรูปหลักฐานนี้ออกจากคลังใช่ไหมคะ?')) return;
  await ReceiptDB.remove(currentLightboxId);
  state.transactions.forEach(t => {
    if (t.local_receipt_id === currentLightboxId) t.local_receipt_id = '';
  });
  saveState();
  closeLightbox();
  await renderReceipts();
  renderHome();
  renderHistory();
  showToast('ลบรูปออกจากคลังแล้วค่ะ');
}

// ==================== Google Sheets Sync ====================
async function handleSaveConfig() {
  const rawUrl = document.getElementById('cfgApiUrl').value.trim();
  config.apiUrl = rawUrl ? rawUrl.split('?')[0].trim() : '';
  config.apiToken = document.getElementById('cfgApiToken').value.trim();
  document.getElementById('cfgApiUrl').value = config.apiUrl;
  localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));

  if (!config.apiUrl || !config.apiToken) {
    updateSyncBadge();
    showToast('บันทึกค่าว่างแล้ว (โหมดเครื่อง)');
    return;
  }

  try {
    showToast('กำลังทดสอบเชื่อมต่อ...');
    const url = `${config.apiUrl}?action=ping&token=${encodeURIComponent(config.apiToken)}`;
    const res = await fetch(url, { redirect: 'follow', credentials: 'omit' });
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch {
      updateSyncBadge(false);
      showToast('ตอบกลับไม่ใช่ JSON (เช็กสิทธิ์ Web App ต้องเป็น "ทุกคน")');
      console.error('Ping non-JSON response:', text.slice(0, 300));
      return;
    }
    if (json.ok) {
      updateSyncBadge(true);
      showToast('เชื่อมต่อ Google Sheets สำเร็จค่ะ');
      await syncAll();
    } else {
      updateSyncBadge(false);
      showToast('เชื่อมต่อไม่ได้: ' + (json.error || 'รหัสลับไม่ตรง'));
    }
  } catch (err) {
    console.error('Ping error:', err);
    updateSyncBadge(false);
    showToast('เชื่อมต่อไม่สำเร็จ: ' + (err && err.message ? err.message : 'เช็ก URL หรือเน็ต'));
  }
}

async function syncAll() {
  if (!config.apiUrl || !config.apiToken) {
    showToast('ยังไม่ได้ตั้งค่า Google Sheets ค่ะ');
    return;
  }
  await flushQueue(true);
  await pullFromSheet(false);
}

async function flushQueue(silent) {
  if (!config.apiUrl || !config.apiToken || queue.length === 0) return;
  const remaining = [];
  for (const item of queue) {
    try {
      const payload = structuredClone(item);
      // ดึงรูปสลิปจาก IndexedDB ตอนส่งซิงก์ (แทนการเก็บใน localStorage)
      if ((payload.action === 'add_transaction' || payload.action === 'update_transaction') && payload.transaction && payload.transaction.local_receipt_id && !payload.transaction.receipt_url) {
        const rec = await ReceiptDB.get(payload.transaction.local_receipt_id);
        if (rec && rec.dataUrl) {
          payload.transaction.receipt_base64 = rec.dataUrl;
        }
      }
      const res = await fetch(config.apiUrl, {
        method: 'POST',
        redirect: 'follow',
        credentials: 'omit',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ ...payload, token: config.apiToken }),
      });
      const json = await res.json();
      if (json.ok) {
        if (item.action === 'add_transaction' || item.action === 'update_transaction') {
          const found = state.transactions.find(t => t.id === item.transaction.id);
          if (found) {
            found._synced = true;
            if (json.receipt_url) {
              found.receipt_url = json.receipt_url;
              if (found.local_receipt_id) {
                const rec = await ReceiptDB.get(found.local_receipt_id);
                if (rec) {
                  rec.drive_url = json.receipt_url;
                  await ReceiptDB.put(rec);
                }
              }
            }
          }
        }
      } else {
        const errMsg = String(json.error || '');
        const isStaleMissing = /not found/i.test(errMsg) && /^(update_|delete_|resolve_)/.test(item.action || '');
        if (!isStaleMissing) remaining.push(item);
      }
    } catch {
      remaining.push(item);
    }
  }
  queue = remaining;
  saveState();
  renderHistory();
  if (!silent) showToast(queue.length === 0 ? 'ซิงก์ครบทุกรายการแล้วค่ะ' : `ยังมีค้าง ${queue.length} รายการค่ะ`);
}

async function pullFromSheet(silent) {
  if (!config.apiUrl || !config.apiToken) return;
  const shouldShowSkel = !silent || state.transactions.length === 0;
  if (shouldShowSkel) setSyncSkeleton(true);
  try {
    const url = `${config.apiUrl}?action=bootstrap&token=${encodeURIComponent(config.apiToken)}`;
    const res = await fetch(url, { redirect: 'follow', credentials: 'omit' });
    const json = await res.json();
    if (json.ok) {
      if (json.books && json.books.length) state.books = json.books;
      if (json.categories && json.categories.length) {
        state.categories = json.categories.map(c => ({ ...c, color: c.color || CATEGORY_COLORS[c.id] || '#ffd400' }));
      }
      if (json.accounts && json.accounts.length) {
        const pendingAccUpdates = new Map(
          queue.filter(q => q.action === 'update_account' && q.account).map(q => [String(q.account.id), q.account])
        );
        state.accounts = json.accounts.map(a => pendingAccUpdates.get(String(a.id)) || a);
      }
      if (Array.isArray(json.slip_inbox)) {
        const pendingResolvedIds = new Set(
          queue.filter(q => q.action === 'resolve_slip').map(q => String(q.id).trim())
        );
        const localThumbs = new Map((state.slip_inbox || []).map(s => [String(s.id).trim(), s.local_data_url || '']));
        state.slip_inbox = json.slip_inbox
          .filter(s => !pendingResolvedIds.has(String(s.id).trim()))
          .map(s => ({ ...s, local_data_url: localThumbs.get(String(s.id).trim()) || '' }))
          .reverse();
      }
      if (Array.isArray(json.transactions)) {
        const pendingDeleteIds = new Set(
          queue.filter(q => q.action === 'delete_transaction').map(q => String(q.id).trim())
        );
        const localMap = new Map(state.transactions.map(t => [String(t.id).trim(), t]));
        const remote = json.transactions
          .filter(t => !pendingDeleteIds.has(String(t.id).trim()))
          .map(t => ({
            ...t,
            local_receipt_id: (localMap.get(String(t.id).trim()) || {}).local_receipt_id || '',
            _synced: true,
          })).reverse();
        const unsynced = state.transactions.filter(t => t._synced === false && !pendingDeleteIds.has(String(t.id).trim()));
        state.transactions = [...unsynced, ...remote];
      }
      saveState();
      setSyncSkeleton(false);
      renderAll();
      updateSyncBadge(true);
      if (!silent) showToast('ดึงข้อมูลล่าสุดจาก Sheet แล้วค่ะ');
    } else {
      setSyncSkeleton(false);
      if (shouldShowSkel) renderAll();
      updateSyncBadge(false);
      if (!silent) showToast('ดึงข้อมูลไม่ได้: ' + (json.error || 'เกิดข้อผิดพลาด'));
    }
  } catch (err) {
    console.error('Pull error:', err);
    setSyncSkeleton(false);
    if (shouldShowSkel) renderAll();
    updateSyncBadge(false);
    if (!silent) showToast('ดึงข้อมูลไม่สำเร็จ: ' + (err && err.message ? err.message : 'เช็กการเชื่อมต่อ'));
  }
}

function updateSyncBadge(connected) {
  const badges = [
    document.getElementById('syncBadge'),
    document.getElementById('syncBadgeDesktop'),
    document.getElementById('syncBadgeMobile'),
  ];
  let status = 'offline';
  let label = 'ยังไม่เชื่อมต่อชีท (แตะเพื่อตั้งค่า)';
  if (connected === true || connected === 'online') {
    status = 'online';
    label = 'เชื่อมต่อชีทปกติ (แตะเพื่อซิงก์)';
  } else if (connected === false || connected === 'error') {
    status = (config.apiUrl && config.apiToken) ? 'error' : 'offline';
    label = status === 'error' ? 'เชื่อมต่อชีทมีปัญหา (แตะเพื่อลองใหม่)' : 'ยังไม่เชื่อมต่อชีท (แตะเพื่อตั้งค่า)';
  } else if (config.apiUrl && config.apiToken) {
    status = 'offline';
    label = 'รอซิงก์กับชีท (แตะเพื่อซิงก์)';
  }

  document.documentElement.setAttribute('data-sync', status);
  badges.forEach(el => {
    if (!el) return;
    el.classList.remove('online', 'offline', 'error');
    el.classList.add(status);
    el.title = label;
    el.setAttribute('aria-label', label);
  });

  // พับส่วนเชื่อมต่อชีทในหน้าตั้งค่าอัตโนมัติเมื่อเชื่อมแล้ว (ถ้ายังไม่เชื่อมให้เปิดค้างไว้)
  const details = document.getElementById('sheetConfigDetails');
  const pill = document.getElementById('sheetStatusPill');
  if (pill) {
    pill.textContent = status === 'online' ? 'เชื่อมต่อแล้ว' : (status === 'error' ? 'มีปัญหา' : 'ยังไม่เชื่อม');
    pill.classList.toggle('connected', status === 'online');
  }
  if (details) {
    if (status === 'online') details.removeAttribute('open');
    else details.setAttribute('open', '');
  }
}

// ==================== Utils ====================
function exportCsv() {
  const headers = ['id','date','time','type','amount','partner_amount','book_name','category_name','account_name','tax_type','counterparty','note','receipt_url'];
  const rows = [headers.join(',')];
  state.transactions.forEach(t => {
    rows.push(headers.map(h => `"${String(t[h] ?? '').replace(/"/g, '""')}"`).join(','));
  });
  const blob = new Blob(['\uFEFF' + rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `lunar_ledger_${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
}

function compressImage(file, maxWidth, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function formatBaht(n) {
  return '฿' + Number(n || 0).toLocaleString('th-TH', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

async function copyTaxNum(val) {
  const clean = String(Number(val || 0));
  try {
    await navigator.clipboard.writeText(clean);
    showToast(`คัดลอก ${formatBaht(clean)} แล้วค่ะ`);
  } catch {
    showToast(`ตัวเลข: ${clean}`);
  }
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, s => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[s]));
}

let successTimer;
let successHideTimer;
function playSuccessBurst(title, subtitle) {
  const overlay = document.getElementById('successOverlay');
  if (!overlay) { showToast(title); return; }
  const titleEl = document.getElementById('successTitle');
  const subEl = document.getElementById('successSub');
  if (titleEl) titleEl.textContent = title || 'บันทึกสำเร็จ';
  if (subEl) subEl.textContent = subtitle || '';

  clearTimeout(successTimer);
  clearTimeout(successHideTimer);
  overlay.classList.remove('hidden', 'is-leaving');
  // รีสตาร์ตแอนิเมชัน SVG ให้เล่นใหม่ทุกครั้ง
  const card = overlay.querySelector('.success-card');
  if (card) {
    card.style.animation = 'none';
    void card.offsetWidth;
    card.style.animation = '';
    card.querySelectorAll('.success-ring, .success-circle, .success-check').forEach(el => {
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = '';
    });
  }

  const dismiss = () => {
    clearTimeout(successTimer);
    clearTimeout(successHideTimer);
    overlay.classList.add('is-leaving');
    successHideTimer = setTimeout(() => {
      overlay.classList.add('hidden');
      overlay.classList.remove('is-leaving');
    }, 220);
  };
  overlay.onclick = dismiss;
  successTimer = setTimeout(dismiss, 1150);
}

function setSyncSkeleton(isLoading) {
  const hero = document.querySelector('.balance-hero');
  if (hero) hero.classList.toggle('is-loading-skel', isLoading);
  if (!isLoading) return;

  const skelRowHtml = (count) => Array.from({ length: count }, () => `
    <div class="skel-row" aria-hidden="true">
      <div class="skel-row-left">
        <div class="skel-shimmer skel-line"></div>
        <div class="skel-shimmer skel-line-sm"></div>
      </div>
      <div class="skel-shimmer skel-amt"></div>
    </div>
  `).join('');

  const bookWrap = document.getElementById('homeBookSummary');
  if (bookWrap) bookWrap.innerHTML = skelRowHtml(4);

  const accWrap = document.getElementById('homeAccountList');
  if (accWrap) {
    accWrap.innerHTML = Array.from({ length: 4 }, () => `
      <div class="skel-pocket" aria-hidden="true">
        <div class="skel-pocket-top">
          <div class="skel-shimmer skel-ico"></div>
          <div class="skel-shimmer" style="width:46px;height:10px;"></div>
        </div>
        <div class="skel-shimmer" style="width:72%;height:12px;"></div>
        <div class="skel-shimmer" style="width:52%;height:17px;"></div>
      </div>
    `).join('');
  }

  const recentWrap = document.getElementById('homeRecentList');
  if (recentWrap) recentWrap.innerHTML = skelRowHtml(4);

  const histWrap = document.getElementById('historyList');
  if (histWrap) histWrap.innerHTML = skelRowHtml(6);
}

let toastTimer;
function showToast(msg, forceType) {
  const el = document.getElementById('toast');
  if (!el) return;

  let type = forceType;
  if (!type) {
    if (/ไม่สำเร็จ|ไม่ได้|ต้อง|กรุณา|เกิน|ไม่สามารถ|ไม่พบ|ผิด|ค้าง/.test(msg)) type = 'error';
    else if (/กำลัง|แนบสลิป/.test(msg)) type = 'info';
    else type = 'success';
  }

  const cls = type === 'error' ? 'is-error' : (type === 'info' ? 'is-info' : 'is-success');
  const iconSvg = type === 'error'
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>`
    : type === 'info'
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

  el.className = 'toast hidden';
  void el.offsetWidth;
  el.className = `toast ${cls}`;
  el.innerHTML = `<span class="live-pill-icon" aria-hidden="true">${iconSvg}</span><span class="live-pill-msg">${escapeHtml(msg)}</span>`;
  el.onclick = () => el.classList.add('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

// คีย์บอร์ด: label ที่ทำหน้าที่เป็นปุ่มเลือกรูป กด Enter/Space ได้
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const lbl = e.target.closest && e.target.closest('label[role="button"][for]');
  if (!lbl) return;
  e.preventDefault();
  const input = document.getElementById(lbl.getAttribute('for'));
  if (input) input.click();
});
