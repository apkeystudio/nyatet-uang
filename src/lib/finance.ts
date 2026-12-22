import { ObjectId, type Collection, type Db } from 'mongodb';
import { fail } from './api';
import {
  SHORT_MONTHS_ID,
  formatCompactRupiah,
  formatDateID,
  formatMonthYearID,
  formatRelativeDateID,
  formatRupiah,
  monthKeyWIB,
  monthRangeWIB,
  parseDateInputValue,
  parseRupiahInput,
  toWibParts,
} from './format';
import { getDb } from './mongo';
import { prisma } from './prisma';

// ================= Tipe dokumen MongoDB =================

export type TxType = 'income' | 'expense' | 'transfer';
export type CategoryType = 'income' | 'expense';
export type WalletKind = 'bank' | 'ewallet' | 'cash';
export type DebtKind = 'debt' | 'receivable';

export const CATEGORY_STYLE_KEYS = [
  'food',
  'transport',
  'shopping',
  'bill',
  'health',
  'education',
  'salary',
  'gift',
  'invest',
  'savings',
  'flag',
  'transfer',
  'other',
] as const;

export interface CategoryDoc {
  _id: ObjectId;
  name: string;
  type: CategoryType;
  style: string;
  icon?: string;
  color?: string;
  description: string;
  budget: number;
  active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface WalletDoc {
  _id: ObjectId;
  owner_id: number;
  name: string;
  kind: WalletKind;
  initial_balance: number;
  is_primary: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface TransactionDoc {
  _id: ObjectId;
  owner_id: number;
  type: TxType;
  title: string;
  amount: number;
  category_id: ObjectId | null;
  wallet_id: ObjectId;
  to_wallet_id: ObjectId | null;
  date: Date;
  note: string;
  image_url?: string;
  status: string;
  created_at: Date;
  updated_at: Date;
}

export interface DebtDoc {
  _id: ObjectId;
  owner_id: number;
  kind: DebtKind;
  counterparty: string;
  amount: number;
  paid_amount: number;
  due_date: Date | null;
  note: string;
  created_at: Date;
  updated_at: Date;
}

export interface DebtPaymentDoc {
  _id: ObjectId;
  debt_id: ObjectId;
  owner_id: number;
  amount: number;
  date: Date;
  note: string;
  created_at: Date;
}

export interface GoalDoc {
  _id: ObjectId;
  owner_id: number;
  name: string;
  target_amount: number;
  saved_amount: number;
  deadline: Date | null;
  note: string;
  style: string;
  created_at: Date;
  updated_at: Date;
}

export interface GoalContributionDoc {
  _id: ObjectId;
  goal_id: ObjectId;
  owner_id: number;
  amount: number;
  date: Date;
  note: string;
  created_at: Date;
}

export interface SavingDoc {
  _id: ObjectId;
  owner_id: number;
  name: string;
  target_amount: number;
  balance: number;
  note: string;
  style: string;
  created_at: Date;
  updated_at: Date;
}

export interface SavingEntryDoc {
  _id: ObjectId;
  saving_id: ObjectId;
  owner_id: number;
  type: 'deposit' | 'withdraw';
  amount: number;
  date: Date;
  note: string;
  created_at: Date;
}

export interface SettingsDoc {
  _id: ObjectId;
  owner_id: number;
  app_name: string;
  currency: string;
  language: string;
  timezone: string;
  date_format: string;
  week_start: string;
  phone: string;
  notif_weekly_report: boolean;
  notif_suspicious_tx: boolean;
  notif_backup_reminder: boolean;
  notif_product_updates: boolean;
  updated_at: Date;
}

export interface SettingsData {
  app_name: string;
  currency: string;
  language: string;
  timezone: string;
  date_format: string;
  week_start: string;
  phone: string;
  notif_weekly_report: boolean;
  notif_suspicious_tx: boolean;
  notif_backup_reminder: boolean;
  notif_product_updates: boolean;
}

// ================= Data bawaan =================

const DEFAULT_CATEGORIES: Array<Omit<CategoryDoc, '_id' | 'created_at' | 'updated_at'>> = [
  { name: 'Makanan & Minuman', type: 'expense', style: 'food', description: 'Restoran, kafe, dan bahan pokok', budget: 1_500_000, active: true },
  { name: 'Transportasi', type: 'expense', style: 'transport', description: 'Bensin, ojek online, dan transportasi umum', budget: 800_000, active: true },
  { name: 'Belanja & Hiburan', type: 'expense', style: 'shopping', description: 'Pakaian, elektronik, dan hiburan', budget: 1_000_000, active: true },
  { name: 'Tagihan & Utilitas', type: 'expense', style: 'bill', description: 'Listrik, air, internet, dan pulsa', budget: 1_000_000, active: true },
  { name: 'Kesehatan', type: 'expense', style: 'health', description: 'Obat, dokter, dan asuransi kesehatan', budget: 500_000, active: true },
  { name: 'Pendidikan', type: 'expense', style: 'education', description: 'Kursus, buku, dan biaya sekolah', budget: 500_000, active: true },
  { name: 'Lainnya', type: 'expense', style: 'other', description: 'Transaksi di luar kategori utama', budget: 0, active: true },
  { name: 'Gaji & Pendapatan', type: 'income', style: 'salary', description: 'Gaji bulanan dan tunjangan', budget: 0, active: true },
  { name: 'Bonus & Proyek', type: 'income', style: 'gift', description: 'Bonus, freelance, dan proyek sampingan', budget: 0, active: true },
  { name: 'Investasi', type: 'income', style: 'invest', description: 'Dividen, bunga, dan imbal hasil', budget: 0, active: true },
];

const DEFAULT_WALLETS: Array<Pick<WalletDoc, 'name' | 'kind' | 'initial_balance' | 'is_primary'>> = [
  { name: 'Bank BCA', kind: 'bank', initial_balance: 0, is_primary: true },
  { name: 'GoPay', kind: 'ewallet', initial_balance: 0, is_primary: false },
  { name: 'Uang Tunai', kind: 'cash', initial_balance: 0, is_primary: false },
];

const DEFAULT_SETTINGS: SettingsData = {
  app_name: 'DompetHijau',
  currency: 'IDR',
  language: 'id',
  timezone: 'Asia/Jakarta',
  date_format: 'DD/MM/YYYY',
  week_start: 'monday',
  phone: '',
  notif_weekly_report: true,
  notif_suspicious_tx: true,
  notif_backup_reminder: true,
  notif_product_updates: false,
};

// ================= Koleksi & indeks =================

interface Collections {
  categories: Collection<CategoryDoc>;
  wallets: Collection<WalletDoc>;
  transactions: Collection<TransactionDoc>;
  debts: Collection<DebtDoc>;
  debtPayments: Collection<DebtPaymentDoc>;
  goals: Collection<GoalDoc>;
  goalContributions: Collection<GoalContributionDoc>;
  savings: Collection<SavingDoc>;
  savingEntries: Collection<SavingEntryDoc>;
  settings: Collection<SettingsDoc>;
}

function collections(db: Db): Collections {
  return {
    categories: db.collection<CategoryDoc>('categories'),
    wallets: db.collection<WalletDoc>('wallets'),
    transactions: db.collection<TransactionDoc>('transactions'),
    debts: db.collection<DebtDoc>('debts'),
    debtPayments: db.collection<DebtPaymentDoc>('debt_payments'),
    goals: db.collection<GoalDoc>('goals'),
    goalContributions: db.collection<GoalContributionDoc>('goal_contributions'),
    savings: db.collection<SavingDoc>('savings'),
    savingEntries: db.collection<SavingEntryDoc>('saving_entries'),
    settings: db.collection<SettingsDoc>('user_settings'),
  };
}

const globalForIndexes = globalThis as unknown as { __dhMongoIndexes?: Promise<void> };

async function ensureIndexes(db: Db) {
  if (!globalForIndexes.__dhMongoIndexes) {
    globalForIndexes.__dhMongoIndexes = (async () => {
      await Promise.all([
        db.collection('categories').createIndex({ name: 1 }),
        db.collection('wallets').createIndex({ owner_id: 1 }),
        db.collection('transactions').createIndex({ owner_id: 1, date: -1 }),
        db.collection('transactions').createIndex({ category_id: 1 }),
        db.collection('transactions').createIndex({ wallet_id: 1 }),
        db.collection('debts').createIndex({ owner_id: 1 }),
        db.collection('debt_payments').createIndex({ debt_id: 1 }),
        db.collection('goals').createIndex({ owner_id: 1 }),
        db.collection('goal_contributions').createIndex({ goal_id: 1 }),
        db.collection('savings').createIndex({ owner_id: 1 }),
        db.collection('saving_entries').createIndex({ saving_id: 1 }),
        db.collection('user_settings').createIndex({ owner_id: 1 }, { unique: true }),
      ]);
    })().catch((error) => {
      globalForIndexes.__dhMongoIndexes = undefined;
      throw error;
    });
  }
  return globalForIndexes.__dhMongoIndexes;
}

async function cols(): Promise<Collections> {
  const db = await getDb();
  await ensureIndexes(db);
  return collections(db);
}

// ================= Helper validasi =================

const MAX_AMOUNT = 999_999_999_999;

const asString = (value: unknown, max = 200) => String(value ?? '').trim().slice(0, max);

export function parseObjectId(value: unknown): ObjectId | null {
  if (value instanceof ObjectId) return value;
  if (typeof value === 'string' && /^[a-f\d]{24}$/i.test(value)) return new ObjectId(value);
  return null;
}

function toAmount(value: unknown, label: string, options: { allowZero?: boolean } = {}): number {
  const numeric = typeof value === 'number' ? value : parseRupiahInput(String(value ?? ''));
  if (!Number.isFinite(numeric)) fail(`${label} tidak valid.`);
  const rounded = Math.round(numeric);
  if (options.allowZero) {
    if (rounded < 0) fail(`${label} tidak boleh negatif.`);
  } else if (rounded < 1) {
    fail(`${label} harus lebih dari 0.`);
  }
  if (rounded > MAX_AMOUNT) fail(`${label} terlalu besar.`);
  return rounded;
}

function parseOptionalDate(value: unknown, label: string): Date | null {
  if (value === null || value === undefined || value === '') return null;
  const parsed = parseDateInputValue(value);
  if (!parsed) fail(`${label} tidak valid.`);
  return parsed;
}

function normalizeStyle(value: unknown): string {
  const style = String(value ?? '');
  return (CATEGORY_STYLE_KEYS as readonly string[]).includes(style) ? style : 'other';
}

async function ensureDefaults(ownerId: number) {
  const c = await cols();
  const now = new Date();

  const categoryCount = await c.categories.estimatedDocumentCount();
  if (categoryCount === 0) {
    await c.categories.insertMany(
      DEFAULT_CATEGORIES.map((category) => ({ ...category, created_at: now, updated_at: now })) as never[],
    );
  }

  const walletCount = await c.wallets.countDocuments({ owner_id: ownerId });
  if (walletCount === 0) {
    await c.wallets.insertMany(
      DEFAULT_WALLETS.map((wallet) => ({ ...wallet, owner_id: ownerId, created_at: now, updated_at: now })) as never[],
    );
  }
}

async function normalizePrimaryWallet(ownerId: number) {
  const c = await cols();
  const wallets = await c.wallets.find({ owner_id: ownerId }).sort({ created_at: 1 }).toArray();
  if (!wallets.length) return;
  const primary = wallets.filter((wallet) => wallet.is_primary);
  if (primary.length === 1) return;
  const keep = primary[0] ?? wallets[0];
  await c.wallets.updateMany({ owner_id: ownerId, _id: { $ne: keep._id } }, { $set: { is_primary: false } });
  if (!keep.is_primary) await c.wallets.updateOne({ _id: keep._id }, { $set: { is_primary: true } });
}

function debtStatus(amount: number, paid: number): 'paid' | 'partial' | 'unpaid' {
  if (paid >= amount && amount > 0) return 'paid';
  return paid > 0 ? 'partial' : 'unpaid';
}

// ================= Data keuangan pengguna (bootstrap) =================

export async function getUserFinance(ownerId: number) {
  await ensureDefaults(ownerId);
  const c = await cols();
  const now = new Date();
  const { start: monthStart, end: monthEnd } = monthRangeWIB(now, 0);

  const [
    categoryDocs,
    walletDocs,
    txDocs,
    debtDocs,
    paymentDocs,
    goalDocs,
    contribDocs,
    savingDocs,
    entryDocs,
  ] = await Promise.all([
    c.categories.find().sort({ type: 1, name: 1 }).toArray(),
    c.wallets.find({ owner_id: ownerId }).sort({ is_primary: -1, created_at: 1 }).toArray(),
    c.transactions.find({ owner_id: ownerId }).sort({ date: -1, created_at: -1 }).toArray(),
    c.debts.find({ owner_id: ownerId }).sort({ created_at: -1 }).toArray(),
    c.debtPayments.find({ owner_id: ownerId }).sort({ date: -1, created_at: -1 }).toArray(),
    c.goals.find({ owner_id: ownerId }).sort({ created_at: -1 }).toArray(),
    c.goalContributions.find({ owner_id: ownerId }).sort({ date: -1, created_at: -1 }).toArray(),
    c.savings.find({ owner_id: ownerId }).sort({ created_at: -1 }).toArray(),
    c.savingEntries.find({ owner_id: ownerId }).sort({ date: -1, created_at: -1 }).toArray(),
  ]);

  // ----- Saldo dompet & ringkasan arus kas -----
  const balanceMap = new Map<string, number>();
  walletDocs.forEach((wallet) => balanceMap.set(wallet._id.toString(), wallet.initial_balance));

  let totalIncome = 0;
  let totalExpense = 0;
  let monthIncome = 0;
  let monthExpense = 0;

  for (const tx of txDocs) {
    const inMonth = tx.date >= monthStart && tx.date < monthEnd;
    const fromKey = tx.wallet_id?.toString() ?? '';
    if (tx.type === 'income') {
      totalIncome += tx.amount;
      if (inMonth) monthIncome += tx.amount;
      balanceMap.set(fromKey, (balanceMap.get(fromKey) ?? 0) + tx.amount);
    } else if (tx.type === 'expense') {
      totalExpense += tx.amount;
      if (inMonth) monthExpense += tx.amount;
      balanceMap.set(fromKey, (balanceMap.get(fromKey) ?? 0) - tx.amount);
    } else if (tx.type === 'transfer') {
      const toKey = tx.to_wallet_id?.toString() ?? '';
      balanceMap.set(fromKey, (balanceMap.get(fromKey) ?? 0) - tx.amount);
      balanceMap.set(toKey, (balanceMap.get(toKey) ?? 0) + tx.amount);
    }
  }

  const categoryById = new Map(categoryDocs.map((category) => [category._id.toString(), category]));
  const walletById = new Map(walletDocs.map((wallet) => [wallet._id.toString(), wallet]));

  const wallets = walletDocs.map((wallet) => ({
    id: wallet._id.toString(),
    name: wallet.name,
    kind: wallet.kind,
    initial_balance: wallet.initial_balance,
    is_primary: wallet.is_primary,
    balance: balanceMap.get(wallet._id.toString()) ?? 0,
  }));

  const totalBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0);

  // ----- Transaksi -----
  const transactions = txDocs.map((tx) => {
    const category = tx.category_id ? categoryById.get(tx.category_id.toString()) ?? null : null;
    const wallet = walletById.get(tx.wallet_id?.toString() ?? '');
    const toWallet = tx.to_wallet_id ? walletById.get(tx.to_wallet_id.toString()) ?? null : null;
    return {
      id: tx._id.toString(),
      type: tx.type,
      title: tx.title,
      amount: tx.amount,
      category_id: tx.category_id ? tx.category_id.toString() : null,
      category_name: tx.type === 'transfer' ? 'Transfer' : category?.name ?? 'Tanpa Kategori',
      category_style: tx.type === 'transfer' ? 'transfer' : category?.style ?? 'other',
      wallet_id: tx.wallet_id ? tx.wallet_id.toString() : null,
      wallet_name: wallet?.name ?? 'Dompet',
      to_wallet_id: tx.to_wallet_id ? tx.to_wallet_id.toString() : null,
      to_wallet_name: toWallet?.name ?? null,
      note: tx.note ?? '',
      date: tx.date.toISOString(),
      date_label: formatRelativeDateID(tx.date, now),
      status: tx.status ?? 'Berhasil',
    };
  });

  // ----- Anggaran kategori (pengeluaran bulan berjalan) -----
  const spentByCategory = new Map<string, number>();
  for (const tx of txDocs) {
    if (tx.type !== 'expense' || tx.date < monthStart || tx.date >= monthEnd) continue;
    const key = tx.category_id?.toString() ?? 'none';
    spentByCategory.set(key, (spentByCategory.get(key) ?? 0) + tx.amount);
  }

  const expenseCategories = categoryDocs.filter((category) => category.type === 'expense' && category.active);
  const budgets = expenseCategories
    .filter((category) => category.budget > 0)
    .map((category) => {
      const spent = spentByCategory.get(category._id.toString()) ?? 0;
      return {
        id: category._id.toString(),
        name: category.name,
        style: category.style,
        budget: category.budget,
        spent,
        percent: Math.round((spent / category.budget) * 100),
      };
    })
    .sort((a, b) => b.percent - a.percent);

  const totalBudget = expenseCategories.reduce((sum, category) => sum + category.budget, 0);

  // ----- Utang & piutang -----
  const paymentsByDebt = new Map<string, DebtPaymentDoc[]>();
  for (const payment of paymentDocs) {
    const key = payment.debt_id.toString();
    const list = paymentsByDebt.get(key) ?? [];
    list.push(payment);
    paymentsByDebt.set(key, list);
  }

  const debts = debtDocs.map((debt) => {
    const paid = Math.min(debt.paid_amount, debt.amount);
    const remaining = Math.max(0, debt.amount - paid);
    const payments = (paymentsByDebt.get(debt._id.toString()) ?? []).map((payment) => ({
      id: payment._id.toString(),
      amount: payment.amount,
      date: payment.date.toISOString(),
      date_label: formatDateID(payment.date),
      note: payment.note ?? '',
    }));
    return {
      id: debt._id.toString(),
      kind: debt.kind,
      counterparty: debt.counterparty,
      amount: debt.amount,
      paid_amount: paid,
      remaining,
      status: debtStatus(debt.amount, paid),
      due_date: debt.due_date ? debt.due_date.toISOString() : null,
      due_label: debt.due_date ? formatDateID(debt.due_date) : null,
      note: debt.note ?? '',
      created_at: debt.created_at.toISOString(),
      payments,
    };
  });

  let totalDebt = 0;
  let remainingDebt = 0;
  let totalReceivable = 0;
  let remainingReceivable = 0;
  for (const debt of debts) {
    if (debt.kind === 'debt') {
      totalDebt += debt.amount;
      remainingDebt += debt.remaining;
    } else {
      totalReceivable += debt.amount;
      remainingReceivable += debt.remaining;
    }
  }

  // ----- Target (goal) -----
  const contributionsByGoal = new Map<string, GoalContributionDoc[]>();
  for (const contribution of contribDocs) {
    const key = contribution.goal_id.toString();
    const list = contributionsByGoal.get(key) ?? [];
    list.push(contribution);
    contributionsByGoal.set(key, list);
  }

  const todayParts = toWibParts(now);
  const goals = goalDocs.map((goal) => {
    const percent = goal.target_amount > 0 ? Math.min(100, Math.round((goal.saved_amount / goal.target_amount) * 100)) : 0;
    let daysLeft: number | null = null;
    if (goal.deadline) {
      const dl = toWibParts(goal.deadline);
      daysLeft = Math.round(
        (Date.UTC(dl.year, dl.month, dl.day) - Date.UTC(todayParts.year, todayParts.month, todayParts.day)) / 86_400_000,
      );
    }
    return {
      id: goal._id.toString(),
      name: goal.name,
      target_amount: goal.target_amount,
      saved_amount: goal.saved_amount,
      percent,
      remaining: Math.max(0, goal.target_amount - goal.saved_amount),
      achieved: goal.saved_amount >= goal.target_amount,
      deadline: goal.deadline ? goal.deadline.toISOString() : null,
      deadline_label: goal.deadline ? formatDateID(goal.deadline) : null,
      days_left: daysLeft,
      note: goal.note ?? '',
      style: goal.style,
      created_at: goal.created_at.toISOString(),
      contributions: (contributionsByGoal.get(goal._id.toString()) ?? []).slice(0, 10).map((item) => ({
        id: item._id.toString(),
        amount: item.amount,
        date: item.date.toISOString(),
        date_label: formatDateID(item.date),
        note: item.note ?? '',
      })),
    };
  });

  const goalsTotalTarget = goals.reduce((sum, goal) => sum + goal.target_amount, 0);
  const goalsTotalSaved = goals.reduce((sum, goal) => sum + goal.saved_amount, 0);

  // ----- Tabungan -----
  const entriesBySaving = new Map<string, SavingEntryDoc[]>();
  for (const entry of entryDocs) {
    const key = entry.saving_id.toString();
    const list = entriesBySaving.get(key) ?? [];
    list.push(entry);
    entriesBySaving.set(key, list);
  }

  const savings = savingDocs.map((saving) => ({
    id: saving._id.toString(),
    name: saving.name,
    target_amount: saving.target_amount,
    balance: saving.balance,
    percent:
      saving.target_amount > 0 ? Math.min(100, Math.round((saving.balance / saving.target_amount) * 100)) : 0,
    note: saving.note ?? '',
    style: saving.style,
    created_at: saving.created_at.toISOString(),
    entries: (entriesBySaving.get(saving._id.toString()) ?? []).slice(0, 15).map((entry) => ({
      id: entry._id.toString(),
      type: entry.type,
      amount: entry.amount,
      date: entry.date.toISOString(),
      date_label: formatDateID(entry.date),
      note: entry.note ?? '',
    })),
  }));

  const savingsTotal = savings.reduce((sum, saving) => sum + saving.balance, 0);

  const categories = categoryDocs
    .filter((category) => category.active)
    .map((category) => ({
      id: category._id.toString(),
      name: category.name,
      type: category.type,
      style: category.style,
      description: category.description ?? '',
      budget: category.budget,
    }));

  return {
    generated_at: now.toISOString(),
    categories,
    wallets,
    transactions,
    budgets,
    summary: {
      total_balance: totalBalance,
      total_income: totalIncome,
      total_expense: totalExpense,
      month_income: monthIncome,
      month_expense: monthExpense,
      total_budget: totalBudget,
      month_label: formatMonthYearID(now),
      month_key: monthKeyWIB(now),
      month_budget_percent: totalBudget > 0 ? Math.round((monthExpense / totalBudget) * 100) : 0,
      budget_remaining: totalBudget - monthExpense,
      debt_total: totalDebt,
      debt_remaining: remainingDebt,
      receivable_total: totalReceivable,
      receivable_remaining: remainingReceivable,
      goals_total_target: goalsTotalTarget,
      goals_total_saved: goalsTotalSaved,
      savings_total: savingsTotal,
    },
    debts,
    goals,
    savings,
  };
}

export type UserFinance = Awaited<ReturnType<typeof getUserFinance>>;

// ================= Mutasi data keuangan =================

export async function handleFinanceAction(ownerId: number, body: Record<string, unknown>) {
  const action = String(body.action ?? '');
  const data = (body.data && typeof body.data === 'object' && !Array.isArray(body.data) ? body.data : body) as Record<
    string,
    unknown
  >;

  switch (action) {
    case 'transaction.create':
      await saveTransaction(ownerId, data);
      return;
    case 'transaction.update':
      await saveTransaction(ownerId, data, String(data.id ?? ''));
      return;
    case 'transaction.delete':
      await deleteTransaction(ownerId, data.id);
      return;
    case 'wallet.create':
      await saveWallet(ownerId, data);
      return;
    case 'wallet.update':
      await saveWallet(ownerId, data, String(data.id ?? ''));
      return;
    case 'wallet.delete':
      await deleteWallet(ownerId, data.id);
      return;
    case 'debt.create':
      await saveDebt(ownerId, data);
      return;
    case 'debt.update':
      await saveDebt(ownerId, data, String(data.id ?? ''));
      return;
    case 'debt.delete':
      await deleteDebt(ownerId, data.id);
      return;
    case 'debt.payment':
      await addDebtPayment(ownerId, data);
      return;
    case 'goal.create':
      await saveGoal(ownerId, data);
      return;
    case 'goal.update':
      await saveGoal(ownerId, data, String(data.id ?? ''));
      return;
    case 'goal.delete':
      await deleteGoal(ownerId, data.id);
      return;
    case 'goal.contribute':
      await contributeGoal(ownerId, data);
      return;
    case 'saving.create':
      await saveSaving(ownerId, data);
      return;
    case 'saving.update':
      await saveSaving(ownerId, data, String(data.id ?? ''));
      return;
    case 'saving.delete':
      await deleteSaving(ownerId, data.id);
      return;
    case 'saving.entry':
      await addSavingEntry(ownerId, data);
      return;
    default:
      fail('Aksi tidak dikenal.');
  }
}

async function saveTransaction(ownerId: number, data: Record<string, unknown>, id?: string) {
  const c = await cols();
  const type = data.type;
  if (type !== 'income' && type !== 'expense' && type !== 'transfer') fail('Tipe transaksi tidak valid.');

  const amount = toAmount(data.amount, 'Nominal');
  let title = asString(data.title, 120);
  if (type !== 'transfer' && !title) fail('Keterangan transaksi wajib diisi.');
  if (type === 'transfer' && !title) title = 'Transfer antar dompet';
  const note = asString(data.note, 300);
  const imageUrl = asString(data.image_url, 500);
  const date = parseDateInputValue(data.date) ?? new Date();

  const walletId = parseObjectId(data.wallet_id);
  if (!walletId) fail('Dompet wajib dipilih.');
  const wallet = await c.wallets.findOne({ _id: walletId, owner_id: ownerId });
  if (!wallet) fail('Dompet tidak ditemukan.', 404);

  let categoryId: ObjectId | null = null;
  let toWalletId: ObjectId | null = null;

  if (type === 'transfer') {
    toWalletId = parseObjectId(data.to_wallet_id);
    if (!toWalletId) fail('Dompet tujuan wajib dipilih.');
    if (toWalletId.equals(walletId)) fail('Dompet tujuan harus berbeda dengan dompet sumber.');
    const toWallet = await c.wallets.findOne({ _id: toWalletId, owner_id: ownerId });
    if (!toWallet) fail('Dompet tujuan tidak ditemukan.', 404);
  } else if (data.category_id && data.category_id !== 'none') {
    categoryId = parseObjectId(data.category_id);
    if (!categoryId) fail('Kategori tidak valid.');
    const category = await c.categories.findOne({ _id: categoryId });
    if (!category) fail('Kategori tidak ditemukan.', 404);
    if (category.type !== type) fail('Kategori tidak sesuai dengan tipe transaksi.');
  }

  const now = new Date();

  if (id) {
    const txId = parseObjectId(id);
    if (!txId) fail('Transaksi tidak ditemukan.', 404);
    const result = await c.transactions.updateOne(
      { _id: txId, owner_id: ownerId },
      {
        $set: {
          type,
          title,
          amount,
          note,
          image_url: imageUrl,
          date,
          wallet_id: walletId,
          to_wallet_id: toWalletId,
          category_id: categoryId,
          updated_at: now,
        },
      },
    );
    if (!result.matchedCount) fail('Transaksi tidak ditemukan.', 404);
    return;
  }

  await c.transactions.insertOne({
    _id: new ObjectId(),
    owner_id: ownerId,
    type,
    title,
    amount,
    note,
    image_url: imageUrl,
    date,
    wallet_id: walletId,
    to_wallet_id: toWalletId,
    category_id: categoryId,
    status: 'Berhasil',
    created_at: now,
    updated_at: now,
  });
}

async function deleteTransaction(ownerId: number, rawId: unknown) {
  const id = parseObjectId(rawId);
  if (!id) fail('Transaksi tidak ditemukan.', 404);
  const c = await cols();
  const result = await c.transactions.deleteOne({ _id: id, owner_id: ownerId });
  if (!result.deletedCount) fail('Transaksi tidak ditemukan.', 404);
}

async function saveWallet(ownerId: number, data: Record<string, unknown>, id?: string) {
  const c = await cols();
  const name = asString(data.name, 60);
  if (!name) fail('Nama dompet wajib diisi.');
  const kind: WalletKind = data.kind === 'bank' || data.kind === 'ewallet' || data.kind === 'cash' ? data.kind : 'cash';
  const initialBalance = toAmount(data.initial_balance, 'Saldo awal', { allowZero: true });
  const isPrimary = data.is_primary === true;
  const now = new Date();

  if (id) {
    const walletId = parseObjectId(id);
    if (!walletId) fail('Dompet tidak ditemukan.', 404);
    const existing = await c.wallets.findOne({ _id: walletId, owner_id: ownerId });
    if (!existing) fail('Dompet tidak ditemukan.', 404);

    if (isPrimary) {
      await c.wallets.updateMany({ owner_id: ownerId, _id: { $ne: walletId } }, { $set: { is_primary: false } });
    }
    await c.wallets.updateOne(
      { _id: walletId },
      { $set: { name, kind, initial_balance: initialBalance, is_primary: isPrimary, updated_at: now } },
    );
    await normalizePrimaryWallet(ownerId);
    return;
  }

  const existingCount = await c.wallets.countDocuments({ owner_id: ownerId });
  const makePrimary = isPrimary || existingCount === 0;
  if (makePrimary) {
    await c.wallets.updateMany({ owner_id: ownerId }, { $set: { is_primary: false } });
  }
  await c.wallets.insertOne({
    _id: new ObjectId(),
    owner_id: ownerId,
    name,
    kind,
    initial_balance: initialBalance,
    is_primary: makePrimary,
    created_at: now,
    updated_at: now,
  });
  await normalizePrimaryWallet(ownerId);
}

async function deleteWallet(ownerId: number, rawId: unknown) {
  const id = parseObjectId(rawId);
  if (!id) fail('Dompet tidak ditemukan.', 404);
  const c = await cols();
  const wallet = await c.wallets.findOne({ _id: id, owner_id: ownerId });
  if (!wallet) fail('Dompet tidak ditemukan.', 404);

  const walletCount = await c.wallets.countDocuments({ owner_id: ownerId });
  if (walletCount <= 1) fail('Minimal harus ada satu dompet.');

  const used = await c.transactions.countDocuments({
    owner_id: ownerId,
    $or: [{ wallet_id: id }, { to_wallet_id: id }],
  });
  if (used > 0) fail('Dompet tidak dapat dihapus karena memiliki riwayat transaksi.');

  await c.wallets.deleteOne({ _id: id, owner_id: ownerId });
  await normalizePrimaryWallet(ownerId);
}

async function saveDebt(ownerId: number, data: Record<string, unknown>, id?: string) {
  const c = await cols();
  const kind: DebtKind = data.kind === 'receivable' ? 'receivable' : 'debt';
  const counterparty = asString(data.counterparty, 80);
  if (!counterparty) fail('Nama orang/lembaga wajib diisi.');
  const amount = toAmount(data.amount, 'Nominal');
  const dueDate = parseOptionalDate(data.due_date, 'Tanggal jatuh tempo');
  const note = asString(data.note, 200);
  const now = new Date();

  if (id) {
    const debtId = parseObjectId(id);
    if (!debtId) fail('Catatan tidak ditemukan.', 404);
    const existing = await c.debts.findOne({ _id: debtId, owner_id: ownerId });
    if (!existing) fail('Catatan tidak ditemukan.', 404);
    if (amount < existing.paid_amount) {
      fail(`Nominal tidak boleh lebih kecil dari yang sudah dibayar (${formatRupiah(existing.paid_amount)}).`);
    }
    await c.debts.updateOne(
      { _id: debtId },
      { $set: { kind, counterparty, amount, due_date: dueDate, note, updated_at: now } },
    );
    return;
  }

  await c.debts.insertOne({
    _id: new ObjectId(),
    owner_id: ownerId,
    kind,
    counterparty,
    amount,
    paid_amount: 0,
    due_date: dueDate,
    note,
    created_at: now,
    updated_at: now,
  });
}

async function deleteDebt(ownerId: number, rawId: unknown) {
  const id = parseObjectId(rawId);
  if (!id) fail('Catatan tidak ditemukan.', 404);
  const c = await cols();
  const result = await c.debts.deleteOne({ _id: id, owner_id: ownerId });
  if (!result.deletedCount) fail('Catatan tidak ditemukan.', 404);
  await c.debtPayments.deleteMany({ debt_id: id, owner_id: ownerId });
}

async function addDebtPayment(ownerId: number, data: Record<string, unknown>) {
  const c = await cols();
  const debtId = parseObjectId(data.id);
  if (!debtId) fail('Catatan tidak ditemukan.', 404);
  const debt = await c.debts.findOne({ _id: debtId, owner_id: ownerId });
  if (!debt) fail('Catatan tidak ditemukan.', 404);

  const remaining = debt.amount - debt.paid_amount;
  if (remaining <= 0) fail('Catatan ini sudah lunas.');
  const amount = toAmount(data.amount, 'Nominal pembayaran');
  if (amount > remaining) fail(`Nominal melebihi sisa tagihan (${formatRupiah(remaining)}).`);
  const date = parseOptionalDate(data.date, 'Tanggal pembayaran') ?? new Date();
  const note = asString(data.note, 200);
  const now = new Date();

  await c.debtPayments.insertOne({
    _id: new ObjectId(),
    debt_id: debtId,
    owner_id: ownerId,
    amount,
    date,
    note,
    created_at: now,
  });
  await c.debts.updateOne({ _id: debtId }, { $inc: { paid_amount: amount }, $set: { updated_at: now } });
}

async function saveGoal(ownerId: number, data: Record<string, unknown>, id?: string) {
  const c = await cols();
  const name = asString(data.name, 80);
  if (!name) fail('Nama target wajib diisi.');
  const targetAmount = toAmount(data.target_amount, 'Nominal target');
  const deadline = parseOptionalDate(data.deadline, 'Tanggal target');
  const note = asString(data.note, 200);
  const style = normalizeStyle(data.style);
  const now = new Date();

  if (id) {
    const goalId = parseObjectId(id);
    if (!goalId) fail('Target tidak ditemukan.', 404);
    const existing = await c.goals.findOne({ _id: goalId, owner_id: ownerId });
    if (!existing) fail('Target tidak ditemukan.', 404);
    if (targetAmount < existing.saved_amount) {
      fail(`Nominal target tidak boleh lebih kecil dari dana terkumpul (${formatRupiah(existing.saved_amount)}).`);
    }
    await c.goals.updateOne(
      { _id: goalId },
      { $set: { name, target_amount: targetAmount, deadline, note, style, updated_at: now } },
    );
    return;
  }

  await c.goals.insertOne({
    _id: new ObjectId(),
    owner_id: ownerId,
    name,
    target_amount: targetAmount,
    saved_amount: 0,
    deadline,
    note,
    style,
    created_at: now,
    updated_at: now,
  });
}

async function deleteGoal(ownerId: number, rawId: unknown) {
  const id = parseObjectId(rawId);
  if (!id) fail('Target tidak ditemukan.', 404);
  const c = await cols();
  const result = await c.goals.deleteOne({ _id: id, owner_id: ownerId });
  if (!result.deletedCount) fail('Target tidak ditemukan.', 404);
  await c.goalContributions.deleteMany({ goal_id: id, owner_id: ownerId });
}

async function contributeGoal(ownerId: number, data: Record<string, unknown>) {
  const c = await cols();
  const goalId = parseObjectId(data.id);
  if (!goalId) fail('Target tidak ditemukan.', 404);
  const goal = await c.goals.findOne({ _id: goalId, owner_id: ownerId });
  if (!goal) fail('Target tidak ditemukan.', 404);

  const amount = toAmount(data.amount, 'Nominal setoran');
  const date = parseOptionalDate(data.date, 'Tanggal setoran') ?? new Date();
  const note = asString(data.note, 200);
  const now = new Date();

  await c.goalContributions.insertOne({
    _id: new ObjectId(),
    goal_id: goalId,
    owner_id: ownerId,
    amount,
    date,
    note,
    created_at: now,
  });
  await c.goals.updateOne({ _id: goalId }, { $inc: { saved_amount: amount }, $set: { updated_at: now } });
}

async function saveSaving(ownerId: number, data: Record<string, unknown>, id?: string) {
  const c = await cols();
  const name = asString(data.name, 80);
  if (!name) fail('Nama tabungan wajib diisi.');
  const targetAmount = data.target_amount === '' || data.target_amount === null || data.target_amount === undefined
    ? 0
    : toAmount(data.target_amount, 'Target tabungan', { allowZero: true });
  const note = asString(data.note, 200);
  const style = normalizeStyle(data.style);
  const now = new Date();

  if (id) {
    const savingId = parseObjectId(id);
    if (!savingId) fail('Tabungan tidak ditemukan.', 404);
    const existing = await c.savings.findOne({ _id: savingId, owner_id: ownerId });
    if (!existing) fail('Tabungan tidak ditemukan.', 404);
    await c.savings.updateOne(
      { _id: savingId },
      { $set: { name, target_amount: targetAmount, note, style, updated_at: now } },
    );
    return;
  }

  await c.savings.insertOne({
    _id: new ObjectId(),
    owner_id: ownerId,
    name,
    target_amount: targetAmount,
    balance: 0,
    note,
    style,
    created_at: now,
    updated_at: now,
  });
}

async function deleteSaving(ownerId: number, rawId: unknown) {
  const id = parseObjectId(rawId);
  if (!id) fail('Tabungan tidak ditemukan.', 404);
  const c = await cols();
  const result = await c.savings.deleteOne({ _id: id, owner_id: ownerId });
  if (!result.deletedCount) fail('Tabungan tidak ditemukan.', 404);
  await c.savingEntries.deleteMany({ saving_id: id, owner_id: ownerId });
}

async function addSavingEntry(ownerId: number, data: Record<string, unknown>) {
  const c = await cols();
  const savingId = parseObjectId(data.id);
  if (!savingId) fail('Tabungan tidak ditemukan.', 404);
  const saving = await c.savings.findOne({ _id: savingId, owner_id: ownerId });
  if (!saving) fail('Tabungan tidak ditemukan.', 404);

  const type = data.type === 'withdraw' ? 'withdraw' : data.type === 'deposit' ? 'deposit' : null;
  if (!type) fail('Jenis transaksi tabungan tidak valid.');
  const amount = toAmount(data.amount, 'Nominal');
  const date = parseOptionalDate(data.date, 'Tanggal transaksi') ?? new Date();
  const note = asString(data.note, 200);
  const now = new Date();

  if (type === 'withdraw') {
    if (amount > saving.balance) fail(`Saldo tabungan tidak mencukupi (tersedia ${formatRupiah(saving.balance)}).`);
    const result = await c.savings.updateOne(
      { _id: savingId, owner_id: ownerId, balance: { $gte: amount } },
      { $inc: { balance: -amount }, $set: { updated_at: now } },
    );
    if (!result.modifiedCount) fail('Saldo tabungan tidak mencukupi.');
  } else {
    await c.savings.updateOne(
      { _id: savingId, owner_id: ownerId },
      { $inc: { balance: amount }, $set: { updated_at: now } },
    );
  }

  await c.savingEntries.insertOne({
    _id: new ObjectId(),
    saving_id: savingId,
    owner_id: ownerId,
    type,
    amount,
    date,
    note,
    created_at: now,
  });
}

// ================= Pengaturan pengguna =================

export async function getUserSettings(ownerId: number): Promise<SettingsData> {
  const c = await cols();
  const doc = await c.settings.findOne({ owner_id: ownerId });
  if (!doc) return { ...DEFAULT_SETTINGS };
  return {
    app_name: doc.app_name ?? DEFAULT_SETTINGS.app_name,
    currency: doc.currency ?? DEFAULT_SETTINGS.currency,
    language: doc.language ?? DEFAULT_SETTINGS.language,
    timezone: doc.timezone ?? DEFAULT_SETTINGS.timezone,
    date_format: doc.date_format ?? DEFAULT_SETTINGS.date_format,
    week_start: doc.week_start ?? DEFAULT_SETTINGS.week_start,
    phone: doc.phone ?? '',
    notif_weekly_report: doc.notif_weekly_report ?? true,
    notif_suspicious_tx: doc.notif_suspicious_tx ?? true,
    notif_backup_reminder: doc.notif_backup_reminder ?? true,
    notif_product_updates: doc.notif_product_updates ?? false,
  };
}

export async function saveUserSettings(ownerId: number, data: Record<string, unknown>): Promise<SettingsData> {
  const c = await cols();
  const pick = (value: unknown, allowed: readonly string[], fallback: string) => {
    const text = String(value ?? '');
    return allowed.includes(text) ? text : fallback;
  };

  const next: SettingsData = {
    app_name: asString(data.app_name, 60) || DEFAULT_SETTINGS.app_name,
    currency: pick(data.currency, ['IDR', 'USD', 'SGD'], DEFAULT_SETTINGS.currency),
    language: pick(data.language, ['id', 'en'], DEFAULT_SETTINGS.language),
    timezone: pick(
      data.timezone,
      ['Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura'],
      DEFAULT_SETTINGS.timezone,
    ),
    date_format: pick(data.date_format, ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'], DEFAULT_SETTINGS.date_format),
    week_start: pick(data.week_start, ['monday', 'sunday'], DEFAULT_SETTINGS.week_start),
    phone: asString(data.phone, 30),
    notif_weekly_report: data.notif_weekly_report === true,
    notif_suspicious_tx: data.notif_suspicious_tx === true,
    notif_backup_reminder: data.notif_backup_reminder === true,
    notif_product_updates: data.notif_product_updates === true,
  };

  await c.settings.updateOne(
    { owner_id: ownerId },
    { $set: { ...next, updated_at: new Date() }, $setOnInsert: { owner_id: ownerId } },
    { upsert: true },
  );
  return next;
}

// ================= Kategori global (admin) =================

export interface CategoryWithStats {
  id: string;
  name: string;
  desc: string;
  type: CategoryType;
  style: string;
  icon: string;
  color: string;
  transactions: number;
  amount: number;
  monthAmount: number;
  budget: number;
  active: boolean;
}

export async function getCategoriesWithStats(): Promise<CategoryWithStats[]> {
  const c = await cols();
  const now = new Date();
  const { start, end } = monthRangeWIB(now, 0);
  const [categories, txDocs] = await Promise.all([
    c.categories.find().sort({ type: 1, created_at: 1 }).toArray(),
    c.transactions
      .find({ type: { $in: ['income', 'expense'] } }, { projection: { category_id: 1, amount: 1, date: 1 } })
      .toArray(),
  ]);

  const stats = new Map<string, { count: number; amount: number; monthAmount: number }>();
  for (const tx of txDocs) {
    if (!tx.category_id) continue;
    const key = tx.category_id.toString();
    const entry = stats.get(key) ?? { count: 0, amount: 0, monthAmount: 0 };
    entry.count += 1;
    entry.amount += tx.amount;
    if (tx.date >= start && tx.date < end) entry.monthAmount += tx.amount;
    stats.set(key, entry);
  }

  return categories.map((category) => {
    const entry = stats.get(category._id.toString()) ?? { count: 0, amount: 0, monthAmount: 0 };
    return {
      id: category._id.toString(),
      name: category.name,
      desc: category.description ?? '',
      type: category.type,
      style: category.style ?? 'other',
      icon: category.icon ?? '',
      color: category.color ?? '',
      transactions: entry.count,
      amount: entry.amount,
      monthAmount: entry.monthAmount,
      budget: category.budget ?? 0,
      active: category.active,
    };
  });
}

async function assertUniqueCategoryName(name: string, excludeId?: ObjectId) {
  const c = await cols();
  const existing = await c.categories.find({}).project({ name: 1 }).toArray();
  const duplicate = existing.some(
    (category) => category.name.toLowerCase() === name.toLowerCase() && (!excludeId || !category._id.equals(excludeId)),
  );
  if (duplicate) fail(`Kategori "${name}" sudah ada.`);
}

export async function createCategory(data: Record<string, unknown>) {
  const c = await cols();
  const name = asString(data.name, 60);
  if (!name) fail('Nama kategori wajib diisi.');
  await assertUniqueCategoryName(name);
  const type: CategoryType = data.type === 'income' ? 'income' : 'expense';
  const budget = type === 'income' ? 0 : toAmount(data.budget ?? 0, 'Batas anggaran', { allowZero: true });
  const now = new Date();

  await c.categories.insertOne({
    _id: new ObjectId(),
    name,
    type,
    style: normalizeStyle(data.style),
    icon: asString(data.icon, 40) || 'tag',
    color: asString(data.color, 20) || '#64748b',
    description: asString(data.desc, 160),
    budget,
    active: data.active !== false,
    created_at: now,
    updated_at: now,
  });
}

export async function updateCategory(rawId: unknown, data: Record<string, unknown>) {
  const id = parseObjectId(rawId);
  if (!id) fail('Kategori tidak ditemukan.', 404);
  const c = await cols();
  const existing = await c.categories.findOne({ _id: id });
  if (!existing) fail('Kategori tidak ditemukan.', 404);

  const update: Partial<CategoryDoc> = { updated_at: new Date() };

  if (data.name !== undefined) {
    const name = asString(data.name, 60);
    if (!name) fail('Nama kategori wajib diisi.');
    await assertUniqueCategoryName(name, id);
    update.name = name;
  }
  if (data.type !== undefined) {
    update.type = data.type === 'income' ? 'income' : 'expense';
  }
  if (data.style !== undefined) update.style = normalizeStyle(data.style);
  if (data.icon !== undefined) update.icon = asString(data.icon, 40) || 'tag';
  if (data.color !== undefined) update.color = asString(data.color, 20) || '#64748b';
  if (data.desc !== undefined) update.description = asString(data.desc, 160);
  if (data.active !== undefined) update.active = data.active === true;
  if (data.budget !== undefined) {
    update.budget = toAmount(data.budget ?? 0, 'Batas anggaran', { allowZero: true });
  }

  // Kategori pemasukan tidak memiliki batas anggaran.
  const finalType = update.type ?? existing.type;
  if (finalType === 'income') update.budget = 0;

  await c.categories.updateOne({ _id: id }, { $set: update });
}

export async function deleteCategory(rawId: unknown) {
  const id = parseObjectId(rawId);
  if (!id) fail('Kategori tidak ditemukan.', 404);
  const c = await cols();
  const existing = await c.categories.findOne({ _id: id });
  if (!existing) fail('Kategori tidak ditemukan.', 404);

  const used = await c.transactions.countDocuments({ category_id: id });
  if (used > 0) fail('Kategori tidak dapat dihapus karena sudah digunakan pada transaksi.');
  await c.categories.deleteOne({ _id: id });
}

// ================= Statistik admin =================

const growthPercent = (current: number, previous: number): number | null => {
  if (previous <= 0) return current > 0 ? null : 0;
  return Math.round(((current - previous) / previous) * 1000) / 10;
};

interface UserLite {
  id: number;
  full_name: string;
  email: string;
  level: string;
}

export async function getAdminDashboard() {
  const c = await cols();
  const now = new Date();
  const cur = monthRangeWIB(now, 0);
  const prev = monthRangeWIB(now, -1);

  const [users, txDocs, categoryDocs, walletDocs] = await Promise.all([
    prisma.user.findMany({
      select: { id: true, full_name: true, email: true, level: true, is_active: true, create_at: true },
    }),
    c.transactions.find().sort({ date: -1, created_at: -1 }).toArray(),
    c.categories.find().toArray(),
    c.wallets.find().toArray(),
  ]);

  const categoryById = new Map(categoryDocs.map((category) => [category._id.toString(), category]));
  const userById = new Map<number, UserLite>(users.map((user) => [user.id, user]));

  let totalIncome = 0;
  let totalExpense = 0;
  let monthIncome = 0;
  let monthExpense = 0;
  let prevIncome = 0;
  let prevExpense = 0;
  const openingBalance = walletDocs.reduce((sum, wallet) => sum + wallet.initial_balance, 0);

  for (const tx of txDocs) {
    if (tx.type === 'income') totalIncome += tx.amount;
    if (tx.type === 'expense') totalExpense += tx.amount;

    if (tx.date >= cur.start && tx.date < cur.end) {
      if (tx.type === 'income') monthIncome += tx.amount;
      if (tx.type === 'expense') monthExpense += tx.amount;
    } else if (tx.date >= prev.start && tx.date < prev.end) {
      if (tx.type === 'income') prevIncome += tx.amount;
      if (tx.type === 'expense') prevExpense += tx.amount;
    }
  }

  const totalBalance = openingBalance + totalIncome - totalExpense;

  // Arus kas 12 bulan terakhir (WIB)
  const series: Array<{ key: string; label: string; income: number; expense: number }> = [];
  for (let i = 11; i >= 0; i -= 1) {
    const range = monthRangeWIB(now, -i);
    const parts = toWibParts(range.start);
    let income = 0;
    let expense = 0;
    for (const tx of txDocs) {
      if (tx.date < range.start || tx.date >= range.end) continue;
      if (tx.type === 'income') income += tx.amount;
      if (tx.type === 'expense') expense += tx.amount;
    }
    series.push({ key: monthKeyWIB(range.start), label: SHORT_MONTHS_ID[parts.month], income, expense });
  }

  // Pengeluaran bulan ini per kategori
  const spendByCategory = new Map<string, number>();
  let monthExpenseTotal = 0;
  for (const tx of txDocs) {
    if (tx.type !== 'expense' || tx.date < cur.start || tx.date >= cur.end) continue;
    monthExpenseTotal += tx.amount;
    const key = tx.category_id ? tx.category_id.toString() : 'none';
    spendByCategory.set(key, (spendByCategory.get(key) ?? 0) + tx.amount);
  }

  const sortedSpend = [...spendByCategory.entries()]
    .map(([key, amount]) => {
      const category = key === 'none' ? null : categoryById.get(key);
      return { name: category?.name ?? 'Tanpa Kategori', style: category?.style ?? 'other', amount };
    })
    .sort((a, b) => b.amount - a.amount);

  const categoryBreakdown = sortedSpend.slice(0, 5).map((item) => ({
    ...item,
    percent: monthExpenseTotal > 0 ? Math.round((item.amount / monthExpenseTotal) * 100) : 0,
  }));
  if (sortedSpend.length > 5) {
    const rest = sortedSpend.slice(5).reduce((sum, item) => sum + item.amount, 0);
    categoryBreakdown.push({
      name: 'Lainnya',
      style: 'other',
      amount: rest,
      percent: monthExpenseTotal > 0 ? Math.round((rest / monthExpenseTotal) * 100) : 0,
    });
  }

  // Penggunaan anggaran bulan ini (seluruh pengguna)
  const budgetUsage = categoryDocs
    .filter((category) => category.type === 'expense' && category.active && category.budget > 0)
    .map((category) => {
      const spent = spendByCategory.get(category._id.toString()) ?? 0;
      return {
        name: category.name,
        style: category.style,
        spent,
        budget: category.budget,
        percent: Math.round((spent / category.budget) * 100),
      };
    })
    .sort((a, b) => b.percent - a.percent)
    .slice(0, 4);

  // Transaksi terbaru (6)
  const recentTransactions = txDocs.slice(0, 6).map((tx) => {
    const category = tx.category_id ? categoryById.get(tx.category_id.toString()) ?? null : null;
    const user = userById.get(tx.owner_id);
    const name = user?.full_name ?? 'Pengguna';
    const initials =
      name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('') || 'PG';
    return {
      id: tx._id.toString(),
      user_name: name,
      user_email: user?.email ?? '-',
      initials,
      tone: (tx.owner_id % 7) + 1,
      category_name: tx.type === 'transfer' ? 'Transfer' : category?.name ?? 'Tanpa Kategori',
      category_style: tx.type === 'transfer' ? 'transfer' : category?.style ?? 'other',
      type: tx.type,
      amount: tx.amount,
      date_label: formatDateID(tx.date, true),
      status: tx.status ?? 'Berhasil',
    };
  });

  const nowParts = toWibParts(now);
  const newUsersThisMonth = users.filter((user) => {
    const p = toWibParts(user.create_at);
    return p.year === nowParts.year && p.month === nowParts.month;
  }).length;

  return {
    stats: {
      totalBalance,
      monthIncome,
      monthExpense,
      incomeGrowth: growthPercent(monthIncome, prevIncome),
      expenseGrowth: growthPercent(monthExpense, prevExpense),
      usersTotal: users.length,
      usersActive: users.filter((user) => user.is_active).length,
      newUsersThisMonth,
    },
    series,
    categoryBreakdown,
    monthExpenseTotal,
    monthLabel: formatMonthYearID(now),
    recentTransactions,
    budgetUsage,
  };
}

export type AdminDashboardData = Awaited<ReturnType<typeof getAdminDashboard>>;

export interface AdminTransactionRow {
  id: string;
  user: string;
  initials: string;
  tone: number;
  categoryId: string;
  categoryName: string;
  categoryStyle: string;
  type: TxType;
  amount: number;
  wallet: string;
  date: string;
  timestamp: number;
  status: string;
}

export async function getAdminTransactions() {
  const c = await cols();
  const [txDocs, users, categoryDocs, walletDocs] = await Promise.all([
    c.transactions.find().sort({ date: -1, created_at: -1 }).limit(2000).toArray(),
    prisma.user.findMany({ select: { id: true, full_name: true, email: true } }),
    c.categories.find().toArray(),
    c.wallets.find().toArray(),
  ]);

  const userById = new Map(users.map((user) => [user.id, user]));
  const categoryById = new Map(categoryDocs.map((category) => [category._id.toString(), category]));
  const walletById = new Map(walletDocs.map((wallet) => [wallet._id.toString(), wallet]));

  const rows: AdminTransactionRow[] = txDocs.map((tx) => {
    const user = userById.get(tx.owner_id);
    const name = user?.full_name ?? 'Pengguna';
    const initials =
      name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('') || 'PG';
    const category = tx.category_id ? categoryById.get(tx.category_id.toString()) ?? null : null;
    const wallet = tx.wallet_id ? walletById.get(tx.wallet_id.toString()) : undefined;
    const toWallet = tx.to_wallet_id ? walletById.get(tx.to_wallet_id.toString()) : undefined;
    const isTransfer = tx.type === 'transfer';

    return {
      id: `TRX-${tx._id.toString().slice(-6).toUpperCase()}`,
      user: name,
      initials,
      tone: (tx.owner_id % 7) + 1,
      categoryId: isTransfer ? 'transfer' : tx.category_id ? tx.category_id.toString() : 'none',
      categoryName: isTransfer ? 'Transfer' : category?.name ?? 'Tanpa Kategori',
      categoryStyle: isTransfer ? 'transfer' : category?.style ?? 'other',
      type: tx.type,
      amount: tx.amount,
      wallet: isTransfer ? `${wallet?.name ?? 'Dompet'} → ${toWallet?.name ?? 'Dompet'}` : wallet?.name ?? 'Dompet',
      date: formatDateID(tx.date, true),
      timestamp: tx.date.getTime(),
      status: tx.status ?? 'Berhasil',
    };
  });

  const categoryOptions = [...new Map(rows.map((row) => [row.categoryId, row.categoryName])).entries()].map(
    ([id, name]) => ({ id, name }),
  );

  return { rows, categoryOptions, total: rows.length };
}

export type AdminTransactionsData = Awaited<ReturnType<typeof getAdminTransactions>>;

export async function getUserOverviews(): Promise<Record<number, { transactions: number; balance: number }>> {
  const c = await cols();
  const [wallets, txs] = await Promise.all([
    c.wallets.find({}, { projection: { owner_id: 1, initial_balance: 1 } }).toArray(),
    c.transactions
      .find({}, { projection: { owner_id: 1, type: 1, amount: 1 } })
      .toArray(),
  ]);

  const overview: Record<number, { transactions: number; balance: number }> = {};
  const ensure = (ownerId: number) => (overview[ownerId] ??= { transactions: 0, balance: 0 });

  for (const wallet of wallets) ensure(wallet.owner_id).balance += wallet.initial_balance;
  for (const tx of txs) {
    const entry = ensure(tx.owner_id);
    entry.transactions += 1;
    if (tx.type === 'income') entry.balance += tx.amount;
    else if (tx.type === 'expense') entry.balance -= tx.amount;
  }
  return overview;
}

export async function getSystemStats() {
  const c = await cols();
  const [transactions, categories, wallets, goals, savings, debts, users] = await Promise.all([
    c.transactions.estimatedDocumentCount(),
    c.categories.estimatedDocumentCount(),
    c.wallets.estimatedDocumentCount(),
    c.goals.estimatedDocumentCount(),
    c.savings.estimatedDocumentCount(),
    c.debts.estimatedDocumentCount(),
    prisma.user.count(),
  ]);
  return { transactions, categories, wallets, goals, savings, debts, users };
}

/** Ringkasan singkat untuk dipakai di halaman pengaturan admin. */
export async function getFinanceTotals(ownerId: number) {
  const finance = await getUserFinance(ownerId);
  return finance.summary;
}

/** Format angka untuk keperluan teks (dipakai halaman admin). */
export { formatCompactRupiah, formatRupiah };
