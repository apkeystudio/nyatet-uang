import{s as b,r as M}from"./admin-ui.Cv8UdRaL.js";import"./lucide.vt6dtIWG.js";import"./tags.BHiVtTjy.js";import"./zap.DP8a3MLn.js";const v={food:{label:"Makanan",icon:"utensils",bg:"bg-orange-50",text:"text-orange-500"},transport:{label:"Transportasi",icon:"car",bg:"bg-blue-50",text:"text-blue-500"},shopping:{label:"Belanja",icon:"shopping-bag",bg:"bg-purple-50",text:"text-purple-500"},bill:{label:"Tagihan",icon:"zap",bg:"bg-amber-50",text:"text-amber-500"},health:{label:"Kesehatan",icon:"heart-pulse",bg:"bg-rose-50",text:"text-rose-500"},salary:{label:"Gaji",icon:"banknote",bg:"bg-brand-50",text:"text-brand-600"},bonus:{label:"Bonus",icon:"gift",bg:"bg-pink-50",text:"text-pink-500"},invest:{label:"Investasi",icon:"landmark",bg:"bg-teal-50",text:"text-teal-600"},other:{label:"Lainnya",icon:"tag",bg:"bg-slate-100",text:"text-slate-500"}},j={brand:"bg-brand-100 text-brand-700",rose:"bg-rose-50 text-rose-600",sky:"bg-sky-50 text-sky-600",violet:"bg-violet-50 text-violet-600",amber:"bg-amber-50 text-amber-600",cyan:"bg-cyan-50 text-cyan-600",pink:"bg-pink-50 text-pink-600",slate:"bg-slate-100 text-slate-500"},B={"Bank BCA":"landmark",GoPay:"smartphone",OVO:"smartphone",DANA:"smartphone",Tunai:"banknote"},P={Berhasil:{badge:"bg-brand-50 text-brand-700",dot:"bg-brand-500"},Pending:{badge:"bg-amber-50 text-amber-600",dot:"bg-amber-500"},Gagal:{badge:"bg-rose-50 text-rose-600",dot:"bg-rose-500"}};let c=[];const g=8,H=new URLSearchParams(window.location.search),m=document.getElementById("data-search"),w=document.getElementById("filter-type"),h=document.getElementById("filter-category"),L=document.getElementById("filter-status"),E=document.getElementById("data-rows"),I=document.getElementById("data-info"),T=document.getElementById("data-pagination");let d=H.get("q")||"",y="all",x="all",f="all",o=1;d&&(m.value=d);const u=e=>"Rp "+e.toLocaleString("id-ID"),R=e=>e.replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]||a);function S(){const e=d.toLowerCase();return c.filter(a=>{const t=v[a.category].label.toLowerCase(),n=`${a.id} ${a.user} ${t} ${a.wallet}`.toLowerCase().includes(e),i=y==="all"||a.type===y,s=x==="all"||a.category===x,r=f==="all"||a.status===f;return n&&i&&s&&r})}function D(){const e=c.filter(t=>t.type==="income").reduce((t,n)=>t+n.amount,0),a=c.filter(t=>t.type==="expense").reduce((t,n)=>t+n.amount,0);document.getElementById("data-count").textContent=c.length.toLocaleString("id-ID"),document.getElementById("data-income").textContent=u(e),document.getElementById("data-expense").textContent=u(a),document.getElementById("data-net").textContent=u(e-a)}function F(e){const a=v[e.category],t=P[e.status],n=e.type==="income";return`
      <tr class="transition hover:bg-slate-50/60">
        <td class="whitespace-nowrap py-3.5 pl-6 pr-3 text-[11px] font-bold text-slate-400">${e.id}</td>
        <td class="px-3 py-3.5">
          <div class="flex items-center gap-2.5">
            <span class="grid h-8 w-8 shrink-0 place-items-center rounded-xl text-[10px] font-bold ${j[e.tone]}">${e.initials}</span>
            <p class="truncate text-xs font-bold text-slate-800">${R(e.user)}</p>
          </div>
        </td>
        <td class="px-3 py-3.5">
          <span class="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
            <span class="grid h-7 w-7 shrink-0 place-items-center rounded-lg ${a.bg} ${a.text}">
              <i data-lucide="${a.icon}" class="h-3.5 w-3.5"></i>
            </span>
            ${a.label}
          </span>
        </td>
        <td class="whitespace-nowrap px-3 py-3.5">
          <span class="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
            <i data-lucide="${B[e.wallet]}" class="h-3.5 w-3.5 text-slate-400"></i>
            ${e.wallet}
          </span>
        </td>
        <td class="whitespace-nowrap px-3 py-3.5 text-xs font-medium text-slate-500">${e.date}</td>
        <td class="whitespace-nowrap px-3 py-3.5 text-right text-xs font-extrabold ${n?"text-brand-600":"text-slate-800"}">
          ${n?"+":"-"} ${u(e.amount)}
        </td>
        <td class="whitespace-nowrap py-3.5 pl-3 pr-6">
          <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${t.badge}">
            <span class="h-1.5 w-1.5 rounded-full ${t.dot}"></span>
            ${e.status}
          </span>
        </td>
      </tr>
    `}function $(e,a,t={}){const n="inline-flex h-9 min-w-9 items-center justify-center rounded-xl px-3 text-[11px] font-bold transition",i=t.active?`${n} bg-brand-600 text-white shadow-lg shadow-brand-600/25`:`${n} border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700`,s=t.disabled?" pointer-events-none opacity-40":"";return`
      <button type="button" data-page="${a}" ${t.disabled?"disabled":""} aria-label="${t.ariaLabel||`Halaman ${a}`}" class="${i}${s}">
        ${t.icon?`<i data-lucide="${t.icon}" class="h-3.5 w-3.5"></i>`:e}
      </button>
    `}function k(){const e=S(),a=Math.max(1,Math.ceil(e.length/g));o=Math.min(Math.max(o,1),a);const t=(o-1)*g,n=e.slice(t,t+g);if(!n.length)E.innerHTML=`
        <tr>
          <td colspan="7" class="px-6 py-16 text-center">
            <span class="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400"><i data-lucide="inbox" class="h-5 w-5"></i></span>
            <p class="mt-3 text-sm font-bold text-slate-700">Transaksi tidak ditemukan</p>
            <p class="mt-1 text-xs text-slate-400">Coba ubah kata kunci atau reset filter yang aktif.</p>
          </td>
        </tr>
      `,I.textContent=`Menampilkan 0 dari ${e.length} transaksi`;else{E.innerHTML=n.map(F).join("");const s=t+1,r=Math.min(t+g,e.length);I.textContent=`Menampilkan ${s}–${r} dari ${e.length} transaksi`}let i=$("",o-1,{icon:"chevron-left",disabled:o===1,ariaLabel:"Halaman sebelumnya"});for(let s=1;s<=a;s+=1)i+=$(String(s),s,{active:s===o});i+=$("",o+1,{icon:"chevron-right",disabled:o===a,ariaLabel:"Halaman berikutnya"}),T.innerHTML=i,M()}function p(){o=1,k()}m.addEventListener("input",()=>{d=m.value.trim(),p()});w.addEventListener("change",()=>{y=w.value,p()});h.addEventListener("change",()=>{x=h.value,p()});L.addEventListener("change",()=>{f=L.value,p()});document.getElementById("reset-filters").addEventListener("click",()=>{m.value="",w.value="all",h.value="all",L.value="all",d="",y="all",x="all",f="all",p(),b("Filter transaksi berhasil direset")});T.addEventListener("click",e=>{const a=e.target.closest("[data-page]");!a||a.disabled||(o=Number(a.dataset.page)||1,k(),document.getElementById("data-table-card")?.scrollIntoView({behavior:"smooth",block:"start"}))});document.getElementById("export-csv-btn").addEventListener("click",()=>{const e=S();if(!e.length){b("Tidak ada transaksi untuk diekspor");return}const a=["ID Transaksi","Pengguna","Kategori","Tipe","Nominal","Dompet","Tanggal","Status"],t=l=>`"${String(l).replace(/"/g,'""')}"`,n=[a.map(t).join(","),...e.map(l=>[l.id,l.user,v[l.category].label,l.type==="income"?"Pemasukan":"Pengeluaran",l.amount,l.wallet,l.date,l.status].map(t).join(","))],i=new Blob(["\uFEFF"+n.join(`\r
`)],{type:"text/csv;charset=utf-8;"}),s=URL.createObjectURL(i),r=document.createElement("a");r.href=s,r.download="transaksi-dompethijau-desember-2026.csv",document.body.appendChild(r),r.click(),r.remove(),URL.revokeObjectURL(s),b(`${e.length} transaksi berhasil diekspor ke CSV`)});D();async function C(){const e=await fetch("/api/admin/transactions"),a=await e.json();if(!e.ok){b(a.error||"Data transaksi gagal dimuat"),k();return}c=a.rows.map((t,n)=>({id:t.id,user:t.user,initials:t.initials,tone:["brand","rose","sky","violet","amber","cyan","pink","slate"][n%8],category:t.categoryStyle in v?t.categoryStyle:"other",type:t.type==="income"?"income":"expense",amount:t.amount,wallet:t.wallet in B?t.wallet:"Tunai",date:t.date,status:t.status==="Pending"||t.status==="Gagal"?t.status:"Berhasil"})),h.innerHTML='<option value="all">Semua Kategori</option>'+a.categoryOptions.map(t=>`<option value="${t.id}">${t.name}</option>`).join(""),k()}C();window.addEventListener("nyatet-uang:refresh-data",C);
