// Fictional operational dataset. Every person, company, number and amount is DEMO data.
export type Level = "standard" | "professional" | "strategic";
export const levelLabel: Record<Level, string> = { standard: "عادی", professional: "حرفه‌ای", strategic: "شریک ویژه" };
export const levelEn: Record<Level, string> = { standard: "Standard", professional: "Professional", strategic: "Strategic Partner" };
export const TODAY = "۱۴۰۵/۰۳/۲۸";

export type Member = { id: string; name: string; company: string; level: Level; city: string; phone: string; email: string; status: "فعال" | "در انتظار تأیید" | "تعلیق"; joined: string; lastActivity: string };
export const members: Member[] = [
  { id: "m1", name: "علیرضا نیک‌پور", company: "صنایع بسته‌بندی پارسا (نمونه)", level: "professional", city: "تهران", phone: "۰۹۱۲-۰۰۰-۰۰۰۱", email: "alireza@example.test", status: "فعال", joined: "۱۴۰۴/۰۸/۱۲", lastActivity: "ثبت درخواست REQ-2026-1039" },
  { id: "m2", name: "مریم فرهادی", company: "گروه بازرگانی آرمان‌سو (نمونه)", level: "strategic", city: "تهران", phone: "۰۹۱۲-۰۰۰-۰۰۰۲", email: "maryam@example.test", status: "فعال", joined: "۱۴۰۴/۰۵/۰۳", lastActivity: "مشاهده پیشنهاد QTN-2026-0810" },
  { id: "m3", name: "حسین توکلی", company: "فروشگاه‌های زنجیره‌ای بامداد (نمونه)", level: "standard", city: "اصفهان", phone: "۰۹۱۳-۰۰۰-۰۰۰۳", email: "hossein@example.test", status: "فعال", joined: "۱۴۰۴/۱۱/۲۰", lastActivity: "ثبت درخواست REQ-2026-1037" },
  { id: "m4", name: "نگار صادقی", company: "تولیدی الکترونیک آوا (نمونه)", level: "professional", city: "تبریز", phone: "۰۹۱۴-۰۰۰-۰۰۰۴", email: "negar@example.test", status: "فعال", joined: "۱۴۰۴/۰۹/۰۱", lastActivity: "پرداخت فاکتور INV-2026-0306" },
  { id: "m5", name: "کامران رحیمی", company: "صنایع فلزی دریا (نمونه)", level: "standard", city: "شیراز", phone: "۰۹۱۷-۰۰۰-۰۰۰۵", email: "kamran@example.test", status: "فعال", joined: "۱۴۰۴/۱۰/۱۴", lastActivity: "تحویل سفارش ORD-7007" },
  { id: "m6", name: "الهام جلالی", company: "ساختمانی پایدار (نمونه)", level: "professional", city: "مشهد", phone: "۰۹۱۵-۰۰۰-۰۰۰۶", email: "elham@example.test", status: "فعال", joined: "۱۴۰۴/۱۲/۰۸", lastActivity: "تأیید پیشنهاد QTN-2026-0808" },
  { id: "m7", name: "بهرام سلطانی", company: "برق‌صنعت نوین (نمونه)", level: "strategic", city: "کرج", phone: "۰۹۱۲-۰۰۰-۰۰۰۷", email: "bahram@example.test", status: "فعال", joined: "۱۴۰۴/۰۴/۲۲", lastActivity: "بستن سفارش ORD-7001" },
  { id: "m8", name: "پرستو منصوری", company: "هلدینگ کاسپین (نمونه)", level: "standard", city: "رشت", phone: "۰۹۱۱-۰۰۰-۰۰۰۸", email: "parastoo@example.test", status: "در انتظار تأیید", joined: "۱۴۰۵/۰۳/۲۵", lastActivity: "ثبت درخواست REQ-2026-1041" },
  { id: "m9", name: "داریوش عزیزی", company: "Gulf Link Trading — Dubai (نمونه)", level: "professional", city: "دبی", phone: "+971-00-000-0009", email: "dariush@example.test", status: "فعال", joined: "۱۴۰۴/۰۷/۱۹", lastActivity: "دریافت فاکتور INV-2026-0302" },
  { id: "m10", name: "Lina Haddad", company: "Al Noor Distribution (نمونه)", level: "standard", city: "شارجه", phone: "+971-00-000-0010", email: "lina@example.test", status: "تعلیق", joined: "۱۴۰۴/۰۹/۲۷", lastActivity: "ثبت درخواست REQ-2026-1040" },
];
export const getMember = (id: string) => members.find((m) => m.id === id);
export const specialists = ["امیر حسینی", "ندا کیانی", "رضا مهرابی"];

export const demoAccounts = [
  { role: "standard" as const, title: "مشتری عادی", memberId: "m3", desc: "مشاهده درخواست‌ها، پیشنهادها و سفارش‌های پایه", tag: "Standard" },
  { role: "professional" as const, title: "شریک حرفه‌ای", memberId: "m1", desc: "مدیریت استعلام‌ها و فرصت‌های همکاری گسترده‌تر", tag: "Professional" },
  { role: "strategic" as const, title: "شریک ویژه", memberId: "m2", desc: "فرصت‌های اختصاصی و مزایای همکاری ویژه", tag: "Strategic" },
  { role: "admin" as const, title: "مدیر سامانه", memberId: "", desc: "داشبورد مدیریت، پیشنهادها، سفارش‌ها و گزارش‌ها", tag: "Admin" },
];

export const levels = [
  { id: "standard" as Level, name: "عادی", en: "Standard", desc: "دسترسی پایه به ثبت استعلام و مشاهده وضعیت سفارش‌ها.", benefits: ["ثبت درخواست تأمین کالا", "پیگیری وضعیت درخواست و سفارش", "مشاهده فاکتورها و پیش‌فاکتورها", "دسترسی به فرصت‌های عمومی"], condition: "ثبت‌نام و تأیید اولیه" },
  { id: "professional" as Level, name: "حرفه‌ای", en: "Professional", desc: "مدیریت پیشرفته‌تر استعلام‌ها، نشانگر کارشناس اختصاصی و فرصت‌های گسترده‌تر.", benefits: ["همه مزایای سطح عادی", "نشانگر کارشناس اختصاصی", "مقایسه چندپیشنهادی", "فرصت‌های همکاری تخصصی", "اولویت در پاسخ‌گویی (نمونه)"], condition: "حداقل ۲ سفارش تکمیل‌شده (نمونه)" },
  { id: "strategic" as Level, name: "شریک ویژه", en: "Strategic Partner", desc: "دید کامل به فرصت‌های اختصاصی و مزایای همکاری ویژه، پس از تأیید مجموعه.", benefits: ["همه مزایای سطح حرفه‌ای", "مشاهده فرصت‌های اختصاصی", "جلسه برنامه‌ریزی فصلی", "گزارش تحلیلی دوره‌ای", "قراردادهای تأمین دوره‌ای"], condition: "ارزیابی و دعوت مجموعه (نمونه)" },
];

export const stages = [
  { title: "درخواست ثبت شد", desc: "درخواست شما در سامانه ثبت و به کارشناس ارجاع شد." },
  { title: "در حال بررسی", desc: "مشخصات فنی و بودجه توسط کارشناس بررسی می‌شود." },
  { title: "استعلام از تأمین‌کننده", desc: "استعلام رسمی برای چند تأمین‌کننده ارسال شده است." },
  { title: "پیشنهاد قیمت آماده شد", desc: "پیشنهاد قیمت برای بررسی و تصمیم شما آماده است." },
  { title: "تأیید مشتری", desc: "پیشنهاد توسط مشتری تأیید و شرایط نهایی شد." },
  { title: "آماده‌سازی سفارش", desc: "تولید یا آماده‌سازی کالا و بازرسی پیش از ارسال." },
  { title: "ارسال و پیگیری", desc: "محموله در مسیر است و وضعیت آن پیگیری می‌شود." },
  { title: "تکمیل همکاری", desc: "سفارش تحویل و پرونده بسته شد." },
];

export type Req = { id: string; customerId: string; product: string; category: string; qty: number; unit: string; origin: string; date: string; priority: "عادی" | "بالا" | "فوری"; stage: number; specialist: string; budget: string };
const R = (n: number, customerId: string, product: string, category: string, qty: number, unit: string, origin: string, date: string, priority: Req["priority"], stage: number, sp: number, budget: string): Req => ({ id: `REQ-2026-${n}`, customerId, product, category, qty, unit, origin, date, priority, stage, specialist: specialists[sp], budget });
export const requests: Req[] = [
  R(1028, "m7", "تابلو برق فشار ضعیف ۴۰۰ آمپر", "electrical", 20, "دست", "چین", "۱۴۰۴/۱۱/۱۲", "عادی", 7, 0, "۵۰ تا ۷۰ هزار دلار"),
  R(1029, "m9", "دستگاه لیبل‌زن اتوماتیک بطری", "packaging", 3, "دستگاه", "چین", "۱۴۰۴/۱۱/۲۶", "عادی", 7, 1, "۲۰ تا ۲۵ هزار دلار"),
  R(1030, "m1", "دستگاه بسته‌بندی عمودی VFFS", "packaging", 2, "دستگاه", "چین", "۱۴۰۴/۱۲/۰۵", "بالا", 7, 0, "۳۰ تا ۳۵ هزار دلار"),
  R(1031, "m2", "تابلو برق فشار ضعیف ۱۶۰۰ آمپر", "electrical", 40, "دست", "چین", "۱۴۰۴/۱۲/۱۸", "بالا", 6, 2, "۱۰۰ تا ۱۲۰ هزار دلار"),
  R(1032, "m3", "ویترین یخچالی چهاردرب تجاری", "refrigeration", 12, "دستگاه", "چین", "۱۴۰۴/۱۲/۲۲", "عادی", 5, 1, "۱۵ تا ۱۸ هزار دلار"),
  R(1033, "m4", "آی‌سی مدیریت توان سری ۳۳۰", "electronics", 5000, "عدد", "چین", "۱۴۰۵/۰۱/۱۰", "فوری", 6, 2, "۸۰ تا ۱۰۰ هزار یوان"),
  R(1034, "m5", "کویل فولادی گالوانیزه", "raw", 60, "تن", "امارات", "۱۴۰۵/۰۱/۱۶", "عادی", 7, 1, "۱۶۰ تا ۱۸۰ هزار درهم"),
  R(1035, "m1", "دستگاه بسته‌بندی عمودی VFFS (خط دوم)", "packaging", 1, "دستگاه", "چین", "۱۴۰۵/۰۲/۲۰", "بالا", 3, 0, "۱۵ تا ۱۶ هزار دلار"),
  R(1036, "m2", "ترانسفورماتور توزیع روغنی ۱۶۰۰ کیلوولت‌آمپر", "electrical", 6, "دستگاه", "چین", "۱۴۰۵/۰۲/۲۴", "بالا", 3, 2, "۵۵ تا ۶۵ هزار دلار"),
  R(1037, "m3", "هواپز دیجیتال خانگی ۶ لیتری", "consumer", 800, "عدد", "چین", "۱۴۰۵/۰۳/۰۵", "عادی", 2, 1, "۲۰ تا ۲۸ هزار دلار"),
  R(1038, "m6", "مرکز ماشین‌کاری عمودی CNC مدل VMC-850", "machinery", 1, "دستگاه", "چین", "۱۴۰۵/۰۱/۲۸", "بالا", 5, 0, "۳۵ تا ۴۰ هزار دلار"),
  R(1039, "m1", "گرانول پلی‌اتیلن سنگین HDPE", "raw", 20, "تن", "امارات", "۱۴۰۵/۰۳/۱۴", "عادی", 1, 1, "۲۴ تا ۳۰ هزار دلار"),
  R(1040, "m10", "ویترین یخچالی چهاردرب تجاری", "refrigeration", 10, "دستگاه", "چین", "۱۴۰۵/۰۳/۱۸", "عادی", 2, 2, "۱۲ تا ۱۵ هزار دلار"),
  R(1041, "m8", "لامپ ال‌ای‌دی کم‌مصرف صنعتی", "consumer", 6000, "عدد", "چین", "۱۴۰۵/۰۳/۲۵", "عادی", 0, 0, "۶ تا ۸ هزار دلار"),
];
export const getRequest = (id: string) => requests.find((r) => r.id === id);

export type Currency = "USD" | "AED" | "CNY";
export const currencyLabel: Record<Currency, string> = { USD: "دلار آمریکا (USD)", AED: "درهم امارات (AED)", CNY: "یوان چین (CNY)" };
export type QStatus = "draft" | "pending" | "approved" | "rejected";
export type Quote = { id: string; requestId: string; customerId: string; product: string; qty: number; unit: string; unitPrice: number; currency: Currency; delivery: string; payment: string; expiry: string; issued: string; notes: string; status: QStatus; supplier: string };
const Q = (n: number, requestId: string, unitPrice: number, currency: Currency, delivery: string, payment: string, issued: string, expiry: string, status: QStatus, supplier: string, notes: string): Quote => {
  const r = requests.find((x) => x.id === requestId)!;
  return { id: `QTN-2026-0${n}`, requestId, customerId: r.customerId, product: r.product, qty: r.qty, unit: r.unit, unitPrice, currency, delivery, payment, issued, expiry, status, supplier, notes };
};
export const quotes: Quote[] = [
  Q(801, "REQ-2026-1028", 2850, "USD", "۳۵ روز پس از دریافت پیش‌پرداخت (FOB)", "۳۰٪ پیش‌پرداخت، ۷۰٪ پیش از بارگیری", "۱۴۰۴/۱۱/۲۰", "۱۴۰۴/۱۲/۰۵", "approved", "تأمین‌کننده نمونه A — گوانگ‌دونگ", "شین‌بندی مسی؛ گارانتی ۱۲ ماهه (نمونه)."),
  Q(802, "REQ-2026-1029", 6400, "USD", "۴۵ روز (CIF جبل‌علی)", "۵۰٪ پیش‌پرداخت، ۵۰٪ قبل از ارسال", "۱۴۰۴/۱۲/۰۲", "۱۴۰۴/۱۲/۱۶", "approved", "تأمین‌کننده نمونه B — ژجیانگ", "شامل آموزش آنلاین اپراتور."),
  Q(803, "REQ-2026-1030", 14800, "USD", "۶۰ روز (FOB شانگهای)", "۳۰٪ با سفارش، ۶۵٪ پیش از ارسال، ۵٪ پس از نصب", "۱۴۰۴/۱۲/۱۲", "۱۴۰۴/۱۲/۲۶", "approved", "تأمین‌کننده نمونه C — جیانگسو", "نمونه‌گیری با محصول خریدار انجام شد."),
  Q(804, "REQ-2026-1031", 2650, "USD", "۵۰ روز (FOB نینگبو)", "۳۰٪ پیش‌پرداخت، ۷۰٪ پیش از بارگیری", "۱۴۰۴/۱۲/۲۷", "۱۴۰۵/۰۱/۱۲", "approved", "تأمین‌کننده نمونه D — ژجیانگ", "تحویل در دو محموله."),
  Q(805, "REQ-2026-1032", 1320, "USD", "۴۰ روز (FOB شنژن)", "۴۰٪ پیش‌پرداخت، ۶۰٪ پیش از بارگیری", "۱۴۰۵/۰۱/۰۵", "۱۴۰۵/۰۱/۲۰", "approved", "تأمین‌کننده نمونه E — گوانگ‌دونگ", "گارانتی کمپرسور ۲ ساله (نمونه)."),
  Q(806, "REQ-2026-1033", 13.2, "CNY", "۲۵ روز (حمل هوایی)", "۵۰٪ پیش‌پرداخت، ۵۰٪ قبل از ارسال", "۱۴۰۵/۰۱/۱۸", "۱۴۰۵/۰۱/۳۰", "approved", "توزیع‌کننده نمونه F — شنژن", "بسته‌بندی ضدرطوبت و گزارش بازرسی ورودی."),
  Q(807, "REQ-2026-1034", 2850, "AED", "۲۱ روز (تحویل درب انبار جبل‌علی)", "پرداخت نقدی پیش از بارگیری", "۱۴۰۵/۰۱/۲۲", "۱۴۰۵/۰۲/۰۵", "approved", "توزیع‌کننده نمونه G — جبل‌علی", "قیمت برای هر تن؛ شامل بارگیری."),
  Q(808, "REQ-2026-1038", 38500, "USD", "۷۵ روز (FOB شانگهای)", "۳۰٪ پیش‌پرداخت، ۶۰٪ پیش از ارسال، ۱۰٪ پس از راه‌اندازی", "۱۴۰۵/۰۲/۱۰", "۱۴۰۵/۰۲/۲۴", "approved", "تأمین‌کننده نمونه H — شاندونگ", "شامل ابزار اولیه و یک سال خدمات پس از فروش (نمونه)."),
  Q(809, "REQ-2026-1035", 15200, "USD", "۶۰ روز (FOB شانگهای)", "۳۰٪ با سفارش، ۷۰٪ پیش از ارسال", "۱۴۰۵/۰۳/۲۰", "۱۴۰۵/۰۴/۰۳", "pending", "تأمین‌کننده نمونه C — جیانگسو", "قیمت با توجه به سفارش قبلی (REQ-2026-1030) تنظیم شده است."),
  Q(810, "REQ-2026-1036", 9800, "USD", "۹۰ روز (FOB تیانجین)", "۲۰٪ پیش‌پرداخت، ۶۰٪ پیش از ارسال، ۲۰٪ پس از تحویل", "۱۴۰۵/۰۳/۲۴", "۱۴۰۵/۰۴/۰۷", "pending", "تأمین‌کننده نمونه I — تیانجین", "شامل آزمون کارخانه‌ای (FAT) به‌صورت ویدیویی."),
];
export const getQuote = (id: string) => quotes.find((q) => q.id === id);
export const quoteTotal = (q: Pick<Quote, "qty" | "unitPrice">) => q.qty * q.unitPrice;
export const qStatusLabel: Record<QStatus, string> = { draft: "پیش‌نویس", pending: "در انتظار تصمیم", approved: "تأیید شده", rejected: "رد شده" };

export type OStatus = "preparing" | "shipping" | "delivered";
export const oStatusLabel: Record<OStatus, string> = { preparing: "در حال آماده‌سازی", shipping: "در حال ارسال", delivered: "تحویل شده" };
export type Order = { id: string; quoteId: string; requestId: string; customerId: string; product: string; qty: number; unit: string; currency: Currency; status: OStatus; freight: number; created: string; eta: string; route: string; done: number };
const O = (n: number, quoteId: string, status: OStatus, freight: number, created: string, eta: string, route: string, done: number): Order => {
  const q = quotes.find((x) => x.id === quoteId)!;
  return { id: `ORD-${n}`, quoteId, requestId: q.requestId, customerId: q.customerId, product: q.product, qty: q.qty, unit: q.unit, currency: q.currency, status, freight, created, eta, route, done };
};
export const orders: Order[] = [
  O(7001, "QTN-2026-0801", "delivered", 3200, "۱۴۰۴/۱۲/۰۸", "۱۴۰۵/۰۲/۰۱", "نینگبو ← بندرعباس ← کرج", 6),
  O(7002, "QTN-2026-0802", "delivered", 1800, "۱۴۰۴/۱۲/۲۰", "۱۴۰۵/۰۲/۱۰", "شانگهای ← جبل‌علی", 6),
  O(7003, "QTN-2026-0803", "delivered", 2400, "۱۴۰۴/۱۲/۲۰", "۱۴۰۵/۰۲/۱۸", "شانگهای ← بندرعباس ← تهران", 6),
  O(7004, "QTN-2026-0804", "shipping", 7600, "۱۴۰۵/۰۱/۰۳", "۱۴۰۵/۰۴/۰۵", "نینگبو ← بندرعباس ← تهران", 5),
  O(7005, "QTN-2026-0805", "preparing", 1900, "۱۴۰۵/۰۱/۱۰", "۱۴۰۵/۰۴/۲۰", "شنژن ← بندرعباس ← اصفهان", 3),
  O(7006, "QTN-2026-0806", "shipping", 900, "۱۴۰۵/۰۱/۲۴", "۱۴۰۵/۰۴/۰۱", "شنژن ← تبریز (هوایی)", 5),
  O(7007, "QTN-2026-0807", "delivered", 2200, "۱۴۰۵/۰۱/۲۶", "۱۴۰۵/۰۳/۱۵", "جبل‌علی ← بندرعباس ← شیراز", 6),
  O(7008, "QTN-2026-0808", "preparing", 3100, "۱۴۰۵/۰۲/۱۶", "۱۴۰۵/۰۵/۱۵", "شانگهای ← بندرعباس ← مشهد", 3),
];
export const getOrder = (id: string) => orders.find((o) => o.id === id);
export const milestoneTitles = ["ثبت سفارش و تأیید پیش‌فاکتور", "دریافت پیش‌پرداخت", "تولید / آماده‌سازی کالا", "بازرسی و بارگیری", "حمل و عبور از مرز", "ترخیص و تحویل در مقصد"];
export const orderTotal = (o: Order) => { const q = quotes.find((x) => x.id === o.quoteId)!; return quoteTotal(q) + o.freight; };

export type Invoice = { id: string; orderId: string; customerId: string; type: "invoice" | "proforma"; issued: string; due: string; status: "paid" | "pending" | "partial"; currency: Currency; paidPct: number; lines: { desc: string; qty: number; unit: number }[] };
const I = (n: number, orderId: string, type: Invoice["type"], issued: string, due: string, status: Invoice["status"], paidPct: number): Invoice => {
  const o = orders.find((x) => x.id === orderId)!; const q = quotes.find((x) => x.id === o.quoteId)!;
  return { id: `INV-2026-${n}`, orderId, customerId: o.customerId, type, issued, due, status, currency: o.currency, paidPct, lines: [{ desc: q.product, qty: q.qty, unit: q.unitPrice }, { desc: "حمل، بیمه و هزینه‌های جانبی (نمونه)", qty: 1, unit: o.freight }] };
};
export const invoices: Invoice[] = [
  I(301, "ORD-7001", "invoice", "۱۴۰۴/۱۲/۰۸", "۱۴۰۵/۰۱/۰۸", "paid", 100),
  I(302, "ORD-7002", "invoice", "۱۴۰۴/۱۲/۲۰", "۱۴۰۵/۰۱/۲۰", "paid", 100),
  I(303, "ORD-7003", "invoice", "۱۴۰۴/۱۲/۲۰", "۱۴۰۵/۰۱/۲۰", "paid", 100),
  I(304, "ORD-7004", "invoice", "۱۴۰۵/۰۱/۰۳", "۱۴۰۵/۰۴/۰۱", "partial", 50),
  I(305, "ORD-7005", "proforma", "۱۴۰۵/۰۱/۱۰", "۱۴۰۵/۰۴/۱۰", "pending", 0),
  I(306, "ORD-7006", "invoice", "۱۴۰۵/۰۱/۲۴", "۱۴۰۵/۰۲/۲۴", "paid", 100),
  I(307, "ORD-7007", "invoice", "۱۴۰۵/۰۱/۲۶", "۱۴۰۵/۰۲/۲۶", "paid", 100),
  I(308, "ORD-7008", "proforma", "۱۴۰۵/۰۲/۱۶", "۱۴۰۵/۰۴/۱۶", "pending", 0),
];
export const getInvoice = (id: string) => invoices.find((i) => i.id === id);
export const invoiceTotal = (i: Pick<Invoice, "lines">) => i.lines.reduce((s, l) => s + l.qty * l.unit, 0);
export const iStatusLabel = { paid: "پرداخت شده", pending: "در انتظار پرداخت", partial: "پرداخت جزئی" } as const;

export type Notice = { id: string; customerId: string; type: "request" | "quotation" | "order" | "invoice" | "opportunity"; title: string; body: string; date: string; read: boolean; href: string };
const N = (n: number, customerId: string, type: Notice["type"], title: string, body: string, date: string, href: string, read = false): Notice => ({ id: `n${n}`, customerId, type, title, body, date, read, href });
export const notices: Notice[] = [
  N(1, "m3", "request", "درخواست شما در مرحله استعلام است", "برای REQ-2026-1037 از سه تأمین‌کننده استعلام گرفته شد.", "۱۴۰۵/۰۳/۲۶", "/portal/requests/REQ-2026-1037"),
  N(2, "m3", "order", "سفارش ORD-7005 در حال آماده‌سازی است", "تولید ویترین‌ها آغاز شد؛ تاریخ تقریبی تحویل: ۱۴۰۵/۰۴/۲۰.", "۱۴۰۵/۰۳/۲۰", "/portal/orders/ORD-7005"),
  N(3, "m3", "invoice", "پیش‌فاکتور جدید صادر شد", "پیش‌فاکتور INV-2026-0305 برای مشاهده آماده است.", "۱۴۰۵/۰۱/۱۰", "/portal/invoices/INV-2026-0305", true),
  N(4, "m3", "opportunity", "فرصت جدید: کالای مصرفی با برند اختصاصی", "یک فرصت عمومی متناسب با فعالیت شما منتشر شد.", "۱۴۰۵/۰۳/۲۴", "/portal/opportunities", true),
  N(5, "m1", "quotation", "پیشنهاد قیمت جدید برای خط دوم VFFS", "QTN-2026-0809 تا ۱۴۰۵/۰۴/۰۳ معتبر است.", "۱۴۰۵/۰۳/۲۰", "/portal/quotations/QTN-2026-0809"),
  N(6, "m1", "request", "درخواست REQ-2026-1039 ثبت شد", "کارشناس ندا کیانی بررسی را آغاز کرد.", "۱۴۰۵/۰۳/۱۴", "/portal/requests/REQ-2026-1039"),
  N(7, "m1", "invoice", "فاکتور INV-2026-0303 تسویه شد", "سپاس از همکاری شما؛ پرونده سفارش ORD-7003 بسته شد.", "۱۴۰۵/۰۲/۱۸", "/portal/invoices/INV-2026-0303", true),
  N(8, "m1", "opportunity", "فرصت جدید: برنامه تأمین قطعات الکترونیک", "ظرفیت این فرصت محدود است.", "۱۴۰۵/۰۳/۱۰", "/portal/opportunities", true),
  N(9, "m2", "quotation", "پیشنهاد ترانسفورماتور آماده تصمیم است", "QTN-2026-0810 تا ۱۴۰۵/۰۴/۰۷ معتبر است.", "۱۴۰۵/۰۳/۲۴", "/portal/quotations/QTN-2026-0810"),
  N(10, "m2", "order", "سفارش ORD-7004 در مسیر است", "محموله از بندر نینگبو حرکت کرد.", "۱۴۰۵/۰۳/۱۸", "/portal/orders/ORD-7004"),
  N(11, "m2", "invoice", "یادآوری پرداخت مرحله دوم", "۵۰٪ باقی‌مانده فاکتور INV-2026-0304 تا ۱۴۰۵/۰۴/۰۱ قابل پرداخت است.", "۱۴۰۵/۰۳/۱۵", "/portal/invoices/INV-2026-0304"),
  N(12, "m2", "opportunity", "فرصت اختصاصی: تأمین مواد پلیمری از امارات", "این فرصت فقط برای شرکای ویژه نمایش داده می‌شود.", "۱۴۰۵/۰۳/۱۲", "/portal/opportunities", true),
];
