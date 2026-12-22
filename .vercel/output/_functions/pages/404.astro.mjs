import { e as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_CUplVPgS.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_CxJEy5d7.mjs';
export { renderers } from '../renderers.mjs';

const $$404 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Halaman Tidak Ditemukan \u2014 DompetHijau" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="flex min-h-screen w-full items-center justify-center bg-[#f5f7f6] px-5 py-12"> <section class="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-xl shadow-slate-900/[0.05] sm:p-10"> <div class="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-brand-50 text-brand-600"> <span class="text-3xl font-extrabold">404</span> </div> <p class="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Halaman tidak ditemukan</p> <h1 class="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">Sepertinya halaman ini hilang</h1> <p class="mt-3 text-sm leading-relaxed text-slate-500">
Alamat yang Anda buka tidak tersedia atau sudah dipindahkan. Silakan kembali ke halaman utama.
</p> <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center"> <a href="/" class="inline-flex h-11 items-center justify-center rounded-xl bg-brand-600 px-5 text-xs font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700">
Kembali ke Beranda
</a> <a href="/login" class="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-xs font-bold text-slate-600 transition hover:bg-slate-50">
Masuk
</a> </div> </section> </main> ` })}`;
}, "/Volumes/Project/astro/nyatet-uang/src/pages/404.astro", void 0);

const $$file = "/Volumes/Project/astro/nyatet-uang/src/pages/404.astro";
const $$url = "/404";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$404,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
