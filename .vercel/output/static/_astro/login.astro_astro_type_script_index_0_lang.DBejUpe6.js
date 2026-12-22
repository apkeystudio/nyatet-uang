import{d as s,c as o,X as n,W as r}from"./lucide.vt6dtIWG.js";import{T as i,R as d,L as c,S as l,A as p,a as m}from"./tags.BHiVtTjy.js";/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=["svg",s,[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}]]];o({icons:{Wallet:r,Mail:u,LockKeyhole:m,ArrowRight:p,ShieldCheck:l,LayoutDashboard:c,ReceiptText:d,Tags:i,X:n}});const a=document.getElementById("toggle-password"),e=document.getElementById("password");a?.addEventListener("click",()=>{if(!e)return;const t=e.type==="password";e.type=t?"text":"password",a.textContent=t?"Sembunyikan":"Tampilkan",a.setAttribute("aria-pressed",String(t)),a.setAttribute("aria-label",t?"Sembunyikan kata sandi":"Tampilkan kata sandi"),e.focus()});
