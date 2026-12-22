import { formatRupiahInput, parseRupiahInput } from '../lib/format';

/**
 * Pasang pemformatan ribuan Indonesia otomatis (1.250.000) pada input teks.
 * Input wajib `type="text"` dengan `inputmode="numeric"` dan atribut `data-rupiah`.
 */
export function attachRupiahInput(input: HTMLInputElement) {
  if (input.dataset.rupiahBound === '1') return;
  input.dataset.rupiahBound = '1';

  // Pastikan tipe teks (& inputmode numeric) agar titik tidak ditolak browser.
  input.type = 'text';
  input.inputMode = 'numeric';
  input.autocomplete = 'off';
  if (!input.getAttribute('placeholder')) input.placeholder = '0';

  const reformat = () => {
    const raw = input.value;
    const caret = input.selectionStart ?? raw.length;
    const digitsBeforeCaret = raw.slice(0, caret).replace(/\D/g, '').length;
    const leadingZeros = raw.replace(/\D/g, '').length - raw.replace(/\D/g, '').replace(/^0+/, '').length;
    const formatted = formatRupiahInput(raw);

    if (formatted !== raw) input.value = formatted;

    // Kembalikan posisi kursor setelah jumlah digit yang sama.
    const targetDigits = Math.max(0, digitsBeforeCaret - leadingZeros);
    let pos = 0;
    let counted = 0;
    while (pos < formatted.length && counted < targetDigits) {
      if (/\d/.test(formatted[pos])) counted += 1;
      pos += 1;
    }
    if (document.activeElement === input) {
      try {
        input.setSelectionRange(pos, pos);
      } catch {
        /* abaikan (input tidak mendukung selection) */
      }
    }
  };

  input.addEventListener('input', reformat);
  input.addEventListener('blur', () => {
    if (input.value !== formatRupiahInput(input.value)) input.value = formatRupiahInput(input.value);
  });
}

/** Inisialisasi semua input `[data-rupiah]` di dalam root. */
export function initRupiahInputs(root: ParentNode = document) {
  root.querySelectorAll<HTMLInputElement>('input[data-rupiah]').forEach(attachRupiahInput);
}

/** Isi nilai awal input rupiah dari angka (0 / kosong -> string kosong). */
export function setRupiahValue(input: HTMLInputElement, amount: number | null | undefined) {
  input.value = amount && amount > 0 ? formatRupiahInput(amount) : '';
}

/** Ambil nilai angka dari input rupiah. */
export function getRupiahValue(input: HTMLInputElement): number {
  return parseRupiahInput(input.value);
}
