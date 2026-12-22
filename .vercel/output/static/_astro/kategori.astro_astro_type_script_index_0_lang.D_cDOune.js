import{s as r,c as P,r as A,o as j}from"./admin-ui.Cv8UdRaL.js";import"./lucide.vt6dtIWG.js";import"./tags.BHiVtTjy.js";import"./zap.DP8a3MLn.js";const p={food:{icon:"utensils",bg:"bg-orange-50",text:"text-orange-500"},transport:{icon:"car",bg:"bg-blue-50",text:"text-blue-500"},shopping:{icon:"shopping-bag",bg:"bg-purple-50",text:"text-purple-500"},bill:{icon:"zap",bg:"bg-amber-50",text:"text-amber-500"},health:{icon:"heart-pulse",bg:"bg-rose-50",text:"text-rose-500"},education:{icon:"graduation-cap",bg:"bg-sky-50",text:"text-sky-500"},salary:{icon:"banknote",bg:"bg-brand-50",text:"text-brand-600"},gift:{icon:"gift",bg:"bg-pink-50",text:"text-pink-500"},invest:{icon:"landmark",bg:"bg-teal-50",text:"text-teal-600"},other:{icon:"tag",bg:"bg-slate-100",text:"text-slate-500"}};let s=[],m="all",v="";const b=document.getElementById("category-rows"),H=document.getElementById("category-modal"),k=document.getElementById("category-form"),E=document.getElementById("category-name"),I=document.getElementById("category-type"),g=document.getElementById("category-icon"),u=document.getElementById("category-color"),w=document.getElementById("category-desc"),y=document.getElementById("category-id"),$=document.getElementById("category-modal-title"),B=document.getElementById("category-modal-subtitle"),C=document.getElementById("category-submit-label"),L=document.getElementById("category-icon-picker"),T=document.getElementById("category-color-picker"),q=document.getElementById("category-color-value");function x(a){g.value=a,L.querySelectorAll("[data-icon]").forEach(t=>{const e=t.dataset.icon===a;t.classList.toggle("bg-brand-100",e),t.classList.toggle("text-brand-700",e),t.classList.toggle("ring-2",e),t.classList.toggle("ring-brand-500",e)})}function h(a){u.value=a,q.textContent=a,T.querySelectorAll("[data-color]").forEach(t=>{const e=t.dataset.color===a;t.classList.toggle("ring-2",e),t.classList.toggle("ring-brand-600",e)})}L.addEventListener("click",a=>{const t=a.target.closest("[data-icon]");t?.dataset.icon&&x(t.dataset.icon)});T.addEventListener("click",a=>{const t=a.target.closest("[data-color]");t?.dataset.color&&h(t.dataset.color)});const d=a=>a.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]||t);function l(){const a=v.toLowerCase(),t=s.filter(e=>{const o=m==="all"||e.type===m,n=`${e.name} ${e.desc}`.toLowerCase().includes(a);return o&&n});t.length?b.innerHTML=t.map(e=>{const o=p[e.style]||p.other,n=e.type==="income";return`
            <tr class="transition hover:bg-slate-50/60">
              <td class="py-3.5 pl-6 pr-3">
                <div class="flex items-center gap-3">
                  <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl ${o.bg} ${o.text}">
                    <i data-lucide="${e.icon||o.icon}" style="color: ${e.color||""}" class="h-[18px] w-[18px]"></i>
                  </span>
                  <div class="min-w-0">
                    <p class="truncate text-xs font-bold text-slate-800">${d(e.name)}</p>
                    <p class="mt-0.5 truncate text-[10px] text-slate-400">${d(e.desc||"Tanpa deskripsi")}</p>
                  </div>
                </div>
              </td>
              <td class="px-3 py-3.5">
                <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${n?"bg-brand-50 text-brand-700":"bg-rose-50 text-rose-600"}">
                  <span class="h-1.5 w-1.5 rounded-full ${n?"bg-brand-500":"bg-rose-400"}"></span>
                  ${n?"Pemasukan":"Pengeluaran"}
                </span>
              </td>
              <td class="px-3 py-3.5">
                <button
                  type="button"
                  role="switch"
                  aria-checked="${e.active}"
                  aria-label="Ubah status ${d(e.name)}"
                  data-action="toggle"
                  data-id="${e.id}"
                  class="relative h-6 w-11 rounded-full transition ${e.active?"bg-brand-600":"bg-slate-200"}"
                >
                  <span class="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${e.active?"left-[22px]":"left-0.5"}"></span>
                </button>
              </td>
              <td class="py-3.5 pl-3 pr-6">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    data-action="edit"
                    data-id="${e.id}"
                    title="Edit kategori"
                    aria-label="Edit ${d(e.name)}"
                    class="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-brand-50 hover:text-brand-600"
                  >
                    <i data-lucide="pencil" class="h-4 w-4"></i>
                  </button>
                  <button
                    type="button"
                    data-action="delete"
                    data-id="${e.id}"
                    title="Hapus kategori"
                    aria-label="Hapus ${d(e.name)}"
                    class="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-500"
                  >
                    <i data-lucide="trash-2" class="h-4 w-4"></i>
                  </button>
                </div>
              </td>
            </tr>
          `}).join(""):b.innerHTML=`
        <tr>
          <td colspan="4" class="px-6 py-16 text-center">
            <span class="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400"><i data-lucide="inbox" class="h-5 w-5"></i></span>
            <p class="mt-3 text-sm font-bold text-slate-700">Kategori tidak ditemukan</p>
            <p class="mt-1 text-xs text-slate-400">Coba kata kunci lain atau tambahkan kategori baru.</p>
          </td>
        </tr>
      `,document.getElementById("stat-total").textContent=String(s.length),document.getElementById("stat-active").textContent=`${s.filter(e=>e.active).length} kategori aktif`,document.getElementById("stat-expense").textContent=String(s.filter(e=>e.type==="expense").length),document.getElementById("stat-income").textContent=String(s.filter(e=>e.type==="income").length),document.getElementById("category-count").textContent=`Menampilkan ${t.length} dari ${s.length} kategori`,A()}function M(){k.reset(),y.value="",x("tag"),h("#64748b"),$.textContent="Tambah Kategori",B.textContent="Buat kategori baru untuk pengguna",C.textContent="Simpan Kategori"}function N(a){const t=s.find(e=>e.id===a);t&&(y.value=String(t.id),E.value=t.name,I.value=t.type,g.value=t.icon||p[t.style]?.icon||"tag",u.value=t.color||"#64748b",x(g.value),h(u.value),w.value=t.desc,$.textContent="Edit Kategori",B.textContent="Perbarui informasi kategori",C.textContent="Simpan Perubahan",j("category-modal"))}document.getElementById("add-category-btn")?.addEventListener("click",M);k.addEventListener("submit",async a=>{a.preventDefault();const t=E.value.trim();if(!t)return;const e=I.value,o={name:t,desc:w.value.trim(),type:e,icon:g.value,color:u.value};try{const n=y.value,i=await fetch(n?`/api/categories/${encodeURIComponent(n)}`:"/api/categories",{method:n?"PATCH":"POST",headers:{"content-type":"application/json"},body:JSON.stringify(o)}),c=await i.json();if(!i.ok){r(c.error||"Kategori gagal disimpan");return}s=c.categories,r(n?`Kategori "${t}" berhasil diperbarui`:`Kategori "${t}" berhasil ditambahkan`)}catch{r("Tidak dapat terhubung ke server. Perubahan belum disimpan.");return}P(H),l()});b.addEventListener("click",async a=>{const t=a.target.closest("[data-action]");if(!t)return;const e=t.dataset.id||"",o=s.find(n=>n.id===e);if(o){if(t.dataset.action==="toggle"){const n=await fetch(`/api/categories/${e}`,{method:"PATCH",headers:{"content-type":"application/json"},body:JSON.stringify({active:!o.active})}),i=await n.json();if(!n.ok)return r(i.error||"Status kategori gagal diubah");s=i.categories;const c=s.find(K=>K.id===e);l(),r(`Kategori "${o.name}" ${c?.active?"diaktifkan":"dinonaktifkan"}`)}if(t.dataset.action==="edit"&&N(e),t.dataset.action==="delete"){if(!window.confirm(`Hapus kategori "${o.name}"? Tindakan ini tidak dapat dibatalkan.`))return;const i=await fetch(`/api/categories/${e}`,{method:"DELETE"}),c=await i.json();if(!i.ok)return r(c.error||"Kategori gagal dihapus");s=c.categories,l(),r(`Kategori "${o.name}" dihapus`)}}});const f=document.getElementById("category-tabs"),O="rounded-lg bg-white px-3.5 py-1.5 text-[11px] font-bold text-slate-800 shadow-sm transition",D="rounded-lg px-3.5 py-1.5 text-[11px] font-bold text-slate-400 transition hover:text-slate-600";f.querySelectorAll("[data-type]").forEach(a=>{a.addEventListener("click",()=>{m=a.dataset.type||"all",f.querySelectorAll("[data-type]").forEach(t=>{t.className=t===a?O:D}),l()})});document.getElementById("category-search").addEventListener("input",a=>{v=a.target.value.trim(),l()});async function S(){const a=await fetch("/api/categories"),t=await a.json();if(!a.ok){r(t.error||"Kategori gagal dimuat");return}s=t.categories,l()}S();window.addEventListener("nyatet-uang:refresh-data",S);
