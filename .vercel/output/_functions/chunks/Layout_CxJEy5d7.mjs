import { e as createComponent, r as renderTemplate, l as renderScript, k as renderComponent, n as renderSlot, o as renderHead, h as createAstro } from './astro/server_CUplVPgS.mjs';
import 'piccolore';
/* empty css                             */
import { $ as $$Index } from './index_CR7fq1BG.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title = "DompetHijau - Money Tracker" } = Astro2.props;
  return renderTemplate(_a || (_a = __template(['<html lang="id"> <head><meta charset="UTF-8"><!-- Viewport khusus untuk mengoptimalkan tampilan di iOS & Android termasuk area notch --><meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"><meta name="description" content="DompetHijau - catat keuangan pribadi dengan mudah."><meta name="theme-color" content="#16a34a"><link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/icon.png"><title>', '</title><!-- Memuat Google Font: Plus Jakarta Sans untuk tampilan modern & bersih --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">', '</head> <body class="font-sans text-slate-800 antialiased flex justify-center min-h-screen"> ', ' <div id="pwa-install-popup" class="fixed inset-x-4 bottom-5 z-[100] hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/20 sm:left-auto sm:right-5 sm:max-w-sm"> <div class="flex items-start gap-3"><img src="/icon.png" alt="Nyatet Uang" class="h-12 w-12 rounded-2xl"><div class="min-w-0 flex-1"><p class="text-sm font-extrabold text-slate-900">Install Nyatet Uang</p><p class="mt-1 text-xs leading-relaxed text-slate-500">Akses lebih cepat dari layar utama perangkat Anda.</p></div><button id="pwa-install-close" type="button" class="text-slate-400" aria-label="Tutup">\xD7</button></div> <button id="pwa-install-button" type="button" class="mt-3 w-full rounded-xl bg-brand-600 py-2.5 text-xs font-bold text-white">Install Aplikasi</button> <p id="pwa-install-help" class="mt-2 hidden text-[11px] leading-relaxed text-slate-500">iPhone/iPad: tekan tombol Bagikan di Safari, lalu pilih <strong>Tambahkan ke Layar Utama</strong>.</p> </div> ', ' <script src="/pwa.js"><\/script> ', ' <script src="/realtime.js"><\/script> </body> </html>'])), title, renderHead(), renderSlot($$result, $$slots["default"]), renderComponent($$result, "SpeedInsights", $$Index, {}), renderScript($$result, "/Volumes/Project/astro/nyatet-uang/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts"));
}, "/Volumes/Project/astro/nyatet-uang/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };
