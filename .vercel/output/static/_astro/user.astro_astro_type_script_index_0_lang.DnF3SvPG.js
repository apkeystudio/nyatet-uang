import{s as u,c as P,r as A,o as M}from"./admin-ui.Cv8UdRaL.js";import"./lucide.vt6dtIWG.js";import"./tags.BHiVtTjy.js";import"./zap.DP8a3MLn.js";const T={brand:"bg-brand-100 text-brand-700",rose:"bg-rose-50 text-rose-600",sky:"bg-sky-50 text-sky-600",violet:"bg-violet-50 text-violet-600",amber:"bg-amber-50 text-amber-600",cyan:"bg-cyan-50 text-cyan-600",pink:"bg-pink-50 text-pink-600",slate:"bg-slate-100 text-slate-500"},j={superadmin:{label:"Super Admin",classes:"bg-brand-50 text-brand-700"},admin:{label:"Admin",classes:"bg-violet-50 text-violet-700"},user:{label:"Pengguna",classes:"bg-slate-100 text-slate-600"}},y=["brand","rose","sky","violet","amber","cyan","pink"];let m=[],b="all",w="",d=1;const p=10,x=document.getElementById("user-rows"),D=document.getElementById("user-modal"),E=document.getElementById("user-form"),r=document.getElementById("user-id"),$=document.getElementById("user-name"),I=document.getElementById("user-email"),g=document.getElementById("user-password"),v=document.getElementById("user-role"),B=document.getElementById("user-status"),S=document.getElementById("user-modal-title"),L=document.getElementById("user-modal-subtitle"),C=document.getElementById("user-submit-label"),N=e=>"Rp "+e.toLocaleString("id-ID"),c=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]||t),H=e=>e.split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0]?.toUpperCase()||"").join("")||"US";function o(){const e=w.toLowerCase(),t=m.filter(s=>{const i=b==="all"||(b==="active"?s.active:!s.active),a=`${s.name} ${s.email}`.toLowerCase().includes(e);return i&&a});if(!t.length)x.innerHTML=`
        <tr>
          <td colspan="7" class="px-6 py-16 text-center">
            <span class="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400"><i data-lucide="inbox" class="h-5 w-5"></i></span>
            <p class="mt-3 text-sm font-bold text-slate-700">Pengguna tidak ditemukan</p>
            <p class="mt-1 text-xs text-slate-400">Coba kata kunci lain atau ubah filter status.</p>
          </td>
        </tr>
      `;else{const s=Math.max(1,Math.ceil(t.length/p));d=Math.min(d,s);const i=t.slice((d-1)*p,d*p);x.innerHTML=i.map(a=>{const h=j[a.role];return`
            <tr class="transition hover:bg-slate-50/60">
              <td class="py-3.5 pl-6 pr-3">
                <div class="flex items-center gap-3">
                  <span class="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[10px] font-bold ${T[a.tone]}">
                    ${c(H(a.name))}
                  </span>
                  <div class="min-w-0">
                    <p class="truncate text-xs font-bold text-slate-800">${c(a.name)}</p>
                    <p class="mt-0.5 truncate text-[10px] text-slate-400">${c(a.email)}</p>
                  </div>
                </div>
              </td>
              <td class="px-3 py-3.5">
                <span class="inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold ${h.classes}">${h.label}</span>
              </td>
              <td class="px-3 py-3.5">
                <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${a.active?"bg-brand-50 text-brand-700":"bg-slate-100 text-slate-500"}">
                  <span class="h-1.5 w-1.5 rounded-full ${a.active?"bg-brand-500":"bg-slate-400"}"></span>
                  ${a.active?"Aktif":"Nonaktif"}
                </span>
              </td>
              <td class="whitespace-nowrap px-3 py-3.5 text-xs font-medium text-slate-500">${a.joined}</td>
              <td class="whitespace-nowrap px-3 py-3.5 text-right text-xs font-semibold text-slate-600">${a.transactions.toLocaleString("id-ID")}</td>
              <td class="whitespace-nowrap px-3 py-3.5 text-right text-xs font-extrabold text-slate-800">${N(a.balance)}</td>
              <td class="py-3.5 pl-3 pr-6">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    data-action="edit"
                    data-id="${a.id}"
                    title="Edit pengguna"
                    aria-label="Edit ${c(a.name)}"
                    class="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-brand-50 hover:text-brand-600"
                  >
                    <i data-lucide="pencil" class="h-4 w-4"></i>
                  </button>
                  <button
                    type="button"
                    data-action="toggle"
                    data-id="${a.id}"
                    title="${a.active?"Nonaktifkan pengguna":"Aktifkan pengguna"}"
                    aria-label="${a.active?"Nonaktifkan":"Aktifkan"} ${c(a.name)}"
                    class="grid h-8 w-8 place-items-center rounded-lg transition ${a.active?"text-slate-400 hover:bg-rose-50 hover:text-rose-500":"text-brand-600 hover:bg-brand-50"}"
                  >
                    <i data-lucide="power" class="h-4 w-4"></i>
                  </button>
                </div>
              </td>
            </tr>
          `}).join("")}document.getElementById("user-count").textContent=`Menampilkan ${t.length} dari ${m.length} pengguna`;const n=document.getElementById("user-pagination"),l=Math.max(1,Math.ceil(t.length/p));n.innerHTML=Array.from({length:l},(s,i)=>`<button type="button" data-user-page="${i+1}" class="grid h-8 min-w-8 place-items-center rounded-lg px-2 text-[11px] font-bold ${d===i+1?"bg-brand-600 text-white":"text-slate-500 hover:bg-slate-100"}">${i+1}</button>`).join(""),n.querySelectorAll("[data-user-page]").forEach(s=>s.addEventListener("click",()=>{d=Number(s.dataset.userPage),o()})),A()}function q(){E.reset(),r.value="",S.textContent="Tambah Pengguna",L.textContent="Undang pengguna baru ke DompetHijau",C.textContent="Simpan Pengguna"}function _(e){const t=m.find(n=>n.id===e);t&&(r.value=String(t.id),$.value=t.name,I.value=t.email,g.value="",v.value=t.role,B.value=t.active?"active":"inactive",S.textContent="Edit Pengguna",L.textContent="Perbarui data dan akses pengguna",C.textContent="Simpan Perubahan",M("user-modal"))}document.getElementById("add-user-btn")?.addEventListener("click",q);E.addEventListener("submit",async e=>{e.preventDefault();const t=$.value.trim(),n=I.value.trim();if(!t||!n)return;if(!r.value&&g.value.length<8){u("Kata sandi minimal 8 karakter");return}const l={full_name:t,email:n,level:v.value==="admin"||v.value==="superadmin"?"Admin":"Member",active:B.value==="active",...g.value?{password:g.value}:{}},s=await fetch(r.value?`/api/users/${r.value}`:"/api/users",{method:r.value?"PATCH":"POST",headers:{"content-type":"application/json"},body:JSON.stringify(l)}),i=await s.json();if(!s.ok){u(i.error||"Pengguna gagal disimpan");return}u(`Pengguna "${t}" berhasil disimpan`),await f(),P(D),o()});x.addEventListener("click",e=>{const t=e.target.closest("[data-action]");if(!t)return;const n=Number(t.dataset.id),l=m.find(s=>s.id===n);l&&(t.dataset.action==="edit"&&_(n),t.dataset.action==="toggle"&&(l.active=!l.active,o(),u(`Pengguna "${l.name}" ${l.active?"diaktifkan":"dinonaktifkan"}`)))});const k=document.getElementById("user-tabs"),U="rounded-lg bg-white px-3.5 py-1.5 text-[11px] font-bold text-slate-800 shadow-sm transition",F="rounded-lg px-3.5 py-1.5 text-[11px] font-bold text-slate-400 transition hover:text-slate-600";k.querySelectorAll("[data-status]").forEach(e=>{e.addEventListener("click",()=>{b=e.dataset.status||"all",k.querySelectorAll("[data-status]").forEach(t=>{t.className=t===e?U:F}),o()})});document.getElementById("user-search").addEventListener("input",e=>{w=e.target.value.trim(),o()});async function f(){const e=await fetch("/api/users"),t=await e.json();if(!e.ok){u(t.error||"Data pengguna gagal dimuat"),o();return}m=t.users.map((n,l)=>({id:n.id,name:n.full_name,email:n.email,role:n.level==="Admin"?"admin":"user",active:n.is_active,joined:new Date(n.create_at).toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"}),transactions:n.transactions,balance:n.balance,tone:y[l%y.length]})),o()}f();window.addEventListener("nyatet-uang:refresh-data",f);
