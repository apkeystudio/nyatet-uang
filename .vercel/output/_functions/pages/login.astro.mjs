import { e as createComponent, o as renderHead, g as addAttribute, r as renderTemplate, l as renderScript, h as createAstro } from '../chunks/astro/server_CUplVPgS.mjs';
import 'piccolore';
import 'clsx';
/* empty css                                     */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Login = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Login;
  const next = Astro2.url.searchParams.get("next") ?? "";
  const error = Astro2.url.searchParams.get("error");
  const errorMessage = error === "empty" ? "Email dan kata sandi wajib diisi." : error === "invalid" ? "Email atau kata sandi salah. Periksa kembali akun Anda." : error === "inactive" ? "Akun Anda sedang dinonaktifkan. Hubungi Admin untuk mengaktifkannya kembali." : error ? "Login gagal. Silakan coba lagi." : null;
  const features = [
    { icon: "layout-dashboard", title: "Dashboard keuangan", desc: "Pantau arus kas dan anggaran secara ringkas." },
    { icon: "receipt-text", title: "Data transaksi", desc: "Filter, telusuri, dan ekspor seluruh transaksi." },
    { icon: "tags", title: "Kategori", desc: "Atur kategori pemasukan dan pengeluaran." }
  ];
  return renderTemplate`<html lang="id"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="description" content="Masuk ke DompetHijau untuk mengelola keuangan Anda."><meta name="robots" content="noindex"><title>Masuk — DompetHijau</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">${renderHead()}</head> <body class="min-h-screen bg-[#f5f7f6] font-sans text-slate-800 antialiased"> <div class="grid min-h-screen grid-cols-[1.05fr_1fr] max-lg:grid-cols-1"> <!-- ================= PANEL KIRI (desktop) ================= --> <aside class="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-brand-900 p-12 text-white lg:flex xl:p-16"> <!-- Dekorasi --> <div class="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl"></div> <div class="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-emerald-300/10 blur-3xl"></div> <div class="pointer-events-none absolute inset-0 opacity-[0.07]" style="background-image: linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px); background-size: 44px 44px;"></div> <!-- Brand --> <div class="relative flex items-center gap-3"> <span class="grid h-11 w-11 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/20 backdrop-blur"> <i data-lucide="wallet" class="h-5 w-5"></i> </span> <span> <span class="block text-base font-extrabold tracking-tight">DompetHijau</span> <span class="block text-[10px] font-bold uppercase tracking-[0.18em] text-brand-200">Keuangan Pribadi</span> </span> </div> <!-- Headline --> <div class="relative max-w-xl"> <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold text-brand-50 ring-1 ring-white/15"> <span class="h-1.5 w-1.5 rounded-full bg-emerald-300"></span>
Catat lebih rapi, kelola lebih tenang
</span> <h1 class="mt-5 text-4xl font-extrabold leading-[1.15] tracking-tight xl:text-[44px]">
Satu tempat untuk memahami keuangan Anda.
</h1> <p class="mt-4 max-w-md text-sm leading-relaxed text-brand-100">
Masuk untuk melanjutkan pencatatan transaksi dan mengelola keuangan Anda dengan lebih teratur.
</p> <ul class="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-2"> ${features.map((feature) => renderTemplate`<li class="rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10 backdrop-blur-sm"> <span class="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-brand-50"> <i${addAttribute(feature.icon, "data-lucide")} class="h-[18px] w-[18px]"></i> </span> <p class="mt-3 text-[13px] font-bold text-white">${feature.title}</p> <p class="mt-1 text-[11px] leading-relaxed text-brand-100/90">${feature.desc}</p> </li>`)} </ul> </div> <!-- Footer panel --> <div class="relative flex items-center justify-between gap-4 text-[11px] font-medium text-brand-100/80"> <span>© 2026 DompetHijau</span> <span class="inline-flex items-center gap-2"> <span class="h-1.5 w-1.5 rounded-full bg-emerald-300"></span>
Sesi terenkripsi &amp; aman
</span> </div> </aside> <!-- ================= PANEL KANAN (form) ================= --> <main class="flex items-center justify-center px-8 py-12 max-sm:px-5"> <div class="w-full max-w-[420px]"> <!-- Brand untuk layar kecil --> <div class="mb-8 flex items-center gap-3 lg:hidden"> <span class="grid h-10 w-10 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/25"> <i data-lucide="wallet" class="h-5 w-5"></i> </span> <span class="block text-[15px] font-extrabold tracking-tight text-slate-900">DompetHijau</span> </div> <h2 class="text-[26px] font-extrabold leading-tight tracking-tight text-slate-900">Selamat datang kembali</h2> <p class="mt-2 text-sm leading-relaxed text-slate-500">
Masuk dengan akun DompetHijau Anda untuk melanjutkan.
</p> ${errorMessage && renderTemplate`<div role="alert" class="mt-6 flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5"> <span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-500 text-white"> <i data-lucide="x" class="h-3 w-3"></i> </span> <p class="text-xs font-semibold leading-relaxed text-rose-700">${errorMessage}</p> </div>`} <form method="POST" action="/api/auth/login" class="mt-7 space-y-5"> ${next && renderTemplate`<input type="hidden" name="next"${addAttribute(next, "value")}>`} <div> <label for="email" class="mb-2 block text-xs font-bold text-slate-600">Email</label> <div class="relative"> <i data-lucide="mail" class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"></i> <input id="email" name="email" type="email" required autofocus autocomplete="email" placeholder="nama@email.com" class="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-11 pr-4 text-sm font-medium text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"> </div> </div> <div> <label for="password" class="mb-2 block text-xs font-bold text-slate-600">Kata Sandi</label> <div class="relative"> <i data-lucide="lock-keyhole" class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"></i> <input id="password" name="password" type="password" required autocomplete="current-password" placeholder="Masukkan kata sandi" class="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-11 pr-24 text-sm font-medium text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"> <button id="toggle-password" type="button" aria-pressed="false" aria-label="Tampilkan kata sandi" class="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-slate-500 transition hover:bg-slate-100 hover:text-brand-700">
Tampilkan
</button> </div> </div> <button type="submit" class="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 active:scale-[0.99]">
Masuk
<i data-lucide="arrow-right" class="h-4 w-4"></i> </button> </form> <div class="mt-8 flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5"> <i data-lucide="shield-check" class="mt-0.5 h-4 w-4 shrink-0 text-brand-600"></i> <p class="text-[11px] font-medium leading-relaxed text-slate-500">
Data Anda terlindungi dan hanya dapat diakses setelah Anda berhasil masuk ke akun.
</p> </div> <p class="mt-8 text-center text-[11px] font-medium text-slate-400 lg:hidden">© 2026 DompetHijau</p> </div> </main> </div> ${renderScript($$result, "/Volumes/Project/astro/nyatet-uang/src/pages/login.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "/Volumes/Project/astro/nyatet-uang/src/pages/login.astro", void 0);

const $$file = "/Volumes/Project/astro/nyatet-uang/src/pages/login.astro";
const $$url = "/login";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Login,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
