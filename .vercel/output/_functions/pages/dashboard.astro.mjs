import { e as createComponent, k as renderComponent, l as renderScript, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_CUplVPgS.mjs';
import 'piccolore';
import { $ as $$AdminLayout } from '../chunks/AdminLayout_nlU5BVG6.mjs';
export { renderers } from '../renderers.mjs';

const $$Dashboard = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Dashboard", "active": "dashboard" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div id="dashboard-root" class="space-y-6"> <div class="flex items-end justify-between"><div><h1 class="text-2xl font-extrabold text-slate-900">Dashboard</h1><p class="mt-1 text-sm text-slate-500">Ringkasan keuangan dan aktivitas pengguna.</p></div><a href="/data" class="rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-bold text-white">Lihat Transaksi</a></div> <section class="grid grid-cols-4 gap-4 max-xl:grid-cols-2 max-sm:grid-cols-1">${["Total Saldo Pengguna", "Pemasukan Bulan Ini", "Pengeluaran Bulan Ini", "Pengguna Aktif"].map((label) => renderTemplate`<article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p class="text-xs font-semibold text-slate-500">${label}</p><p${addAttribute(label, "data-stat")} class="mt-3 h-7 w-40 animate-pulse rounded bg-slate-100"></p><p${addAttribute(label, "data-growth")} class="mt-4 h-4 w-28 animate-pulse rounded bg-slate-100 text-[11px] text-slate-400"></p></article>`)}</section> <section class="grid grid-cols-12 gap-6"><article class="col-span-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm max-md:col-span-12"><h2 class="text-[15px] font-bold">Arus Kas</h2><div class="mt-5 h-[300px]"><canvas id="cashflowChart"></canvas></div></article><article class="col-span-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm max-md:col-span-12"><h2 class="text-[15px] font-bold">Pengeluaran per Kategori</h2><p id="month-label" class="mt-1 text-xs text-slate-400">Memuat...</p><div class="mx-auto mt-4 h-[190px] w-[190px]"><canvas id="categoryChart"></canvas></div><ul id="category-list" class="mt-5 space-y-3"></ul></article></section> <section class="grid grid-cols-12 gap-6"><article class="col-span-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm max-xl:col-span-12"><div class="p-6"><h2 class="text-[15px] font-bold">Transaksi Terbaru</h2></div><table class="w-full text-left"><thead><tr class="border-y bg-slate-50 text-[10px] font-bold uppercase text-slate-400"><th class="py-3 pl-6">Pengguna</th><th>Kategori</th><th>Tanggal</th><th class="text-right">Nominal</th><th class="pr-6">Status</th></tr></thead><tbody id="recent-transactions" class="divide-y"></tbody></table></article><article class="col-span-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm max-xl:col-span-12"><h2 class="text-[15px] font-bold">Anggaran Kategori</h2><div id="budget-list" class="mt-6 space-y-5"></div></article></section> </div> ` })} ${renderScript($$result, "/Volumes/Project/astro/nyatet-uang/src/pages/dashboard.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Volumes/Project/astro/nyatet-uang/src/pages/dashboard.astro", void 0);

const $$file = "/Volumes/Project/astro/nyatet-uang/src/pages/dashboard.astro";
const $$url = "/dashboard";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Dashboard,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
