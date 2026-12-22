/**
 * Helper format angka & tanggal (bisa dipakai di server maupun browser).
 * Semua uang disimpan sebagai integer rupiah (tanpa desimal).
 */

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

export const SHORT_MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
export const LONG_MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const pad2 = (value: number) => String(value).padStart(2, '0');

/** 1250000 -> "1.250.000" (format ribuan Indonesia). */
export function formatNumberID(value: number): string {
  const rounded = Math.round(Number.isFinite(value) ? value : 0);
  const sign = rounded < 0 ? '-' : '';
  return sign + String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** 1250000 -> "Rp 1.250.000". */
export function formatRupiah(value: number): string {
  const rounded = Math.round(Number.isFinite(value) ? value : 0);
  return (rounded < 0 ? '-Rp ' : 'Rp ') + formatNumberID(Math.abs(rounded));
}

/** 1250000 -> "Rp 1,3 jt" (ringkas untuk grafik / kartu kecil). */
export function formatCompactRupiah(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  const compact = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 1 });
  if (abs >= 1_000_000_000) return `${sign}Rp ${compact(abs / 1_000_000_000)} M`;
  if (abs >= 1_000_000) return `${sign}Rp ${compact(abs / 1_000_000)} jt`;
  if (abs >= 1_000) return `${sign}Rp ${compact(abs / 1_000)} rb`;
  return `${sign}Rp ${formatNumberID(abs)}`;
}

/**
 * Format angka untuk input teks: hanya digit, dikelompokkan per 3 digit.
 * "1250000" -> "1.250.000", "Rp 50.000" -> "50.000", "00012" -> "12".
 */
export function formatRupiahInput(raw: string | number | null | undefined): string {
  const digits = String(raw ?? '')
    .replace(/\D/g, '')
    .replace(/^0+(?=\d)/, '')
    .slice(0, 15);
  if (!digits) return '';
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** "1.250.000" -> 1250000. */
export function parseRupiahInput(value: string | number | null | undefined): number {
  if (typeof value === 'number') return Number.isFinite(value) ? Math.round(value) : 0;
  const digits = String(value ?? '').replace(/\D/g, '').slice(0, 18);
  if (!digits) return 0;
  const parsed = Number.parseInt(digits, 10);
  return Number.isFinite(parsed) ? parsed : 0;
}

// ================= Tanggal (zona WIB / Asia/Jakarta) =================

export interface WibParts {
  year: number;
  month: number; // 0-11
  day: number;
  hour: number;
  minute: number;
  weekday: number; // 0 = Minggu
}

export function toWibParts(input: Date | string | number): WibParts {
  const date = input instanceof Date ? input : new Date(input);
  const shifted = new Date(date.getTime() + WIB_OFFSET_MS);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth(),
    day: shifted.getUTCDate(),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
    weekday: shifted.getUTCDay(),
  };
}

/** "22 Des 2026" atau "22 Des 2026, 12:30". */
export function formatDateID(input: Date | string | number, withTime = false): string {
  const p = toWibParts(input);
  const base = `${p.day} ${SHORT_MONTHS_ID[p.month]} ${p.year}`;
  return withTime ? `${base}, ${pad2(p.hour)}:${pad2(p.minute)}` : base;
}

/** "Desember 2026". */
export function formatMonthYearID(input: Date | string | number, short = false): string {
  const p = toWibParts(input);
  return `${(short ? SHORT_MONTHS_ID : LONG_MONTHS_ID)[p.month]} ${p.year}`;
}

/** "2026-12-22" sesuai kalender WIB (untuk <input type="date">). */
export function toDateInputValue(input: Date | string | number = new Date()): string {
  const p = toWibParts(input);
  return `${p.year}-${pad2(p.month + 1)}-${pad2(p.day)}`;
}

/** "Hari ini, 14:05" / "Kemarin, 09:10" / "20 Des 2026". */
export function formatRelativeDateID(input: Date | string | number, now: Date = new Date()): string {
  const date = input instanceof Date ? input : new Date(input);
  const p = toWibParts(date);
  const n = toWibParts(now);
  const dayStamp = (x: WibParts) => Date.UTC(x.year, x.month, x.day);
  const diffDays = Math.round((dayStamp(n) - dayStamp(p)) / 86_400_000);
  if (diffDays === 0) return `Hari ini, ${pad2(p.hour)}:${pad2(p.minute)}`;
  if (diffDays === 1) return `Kemarin, ${pad2(p.hour)}:${pad2(p.minute)}`;
  if (p.year === n.year) return `${p.day} ${SHORT_MONTHS_ID[p.month]}`;
  return `${p.day} ${SHORT_MONTHS_ID[p.month]} ${p.year}`;
}

/** Parse nilai <input type="date"> ("YYYY-MM-DD") menjadi Date (tengah malam WIB). */
export function parseDateInputValue(value: unknown): Date | null {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (match) {
    const date = new Date(`${trimmed}T00:00:00+07:00`);
    if (Number.isNaN(date.getTime())) return null;
    // Tolak tanggal yang tidak valid seperti 2026-02-31.
    if (toDateInputValue(date) !== trimmed) return null;
    return date;
  }
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/** Awal bulan (00:00 WIB) dengan offset bulan relatif terhadap `date`. */
export function startOfMonthWIB(date: Date = new Date(), offsetMonths = 0): Date {
  const p = toWibParts(date);
  return new Date(Date.UTC(p.year, p.month + offsetMonths, 1, 0, 0, 0) - WIB_OFFSET_MS);
}

/** Rentang [start, end) satu bulan penuh dalam WIB. */
export function monthRangeWIB(date: Date = new Date(), offsetMonths = 0) {
  const start = startOfMonthWIB(date, offsetMonths);
  const end = startOfMonthWIB(date, offsetMonths + 1);
  return { start, end };
}

/** Kunci bulan WIB: "2026-12". */
export function monthKeyWIB(input: Date | string | number): string {
  const p = toWibParts(input);
  return `${p.year}-${pad2(p.month + 1)}`;
}

/** "2026-12" -> { year, month } (month 0-11). */
export function parseMonthKey(key: string): { year: number; month: number } | null {
  const match = /^(\d{4})-(\d{2})$/.exec(key);
  if (!match) return null;
  const month = Number(match[2]) - 1;
  if (month < 0 || month > 11) return null;
  return { year: Number(match[1]), month };
}

/** Tanggal default hari ini (WIB) untuk input tanggal. */
export function todayInputValue(): string {
  return toDateInputValue(new Date());
}
