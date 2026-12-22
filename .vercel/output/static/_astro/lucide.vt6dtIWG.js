/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=(e,n,t=[])=>{const r=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(n).forEach(o=>{r.setAttribute(o,String(n[o]))}),t.length&&t.forEach(o=>{const c=u(...o);r.appendChild(c)}),r};var g=([e,n,t])=>u(e,n,t);/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=e=>Array.from(e.attributes).reduce((n,t)=>(n[t.name]=t.value,n),{}),y=e=>typeof e=="string"?e:!e||!e.class?"":e.class&&typeof e.class=="string"?e.class.split(" "):e.class&&Array.isArray(e.class)?e.class:"",v=e=>e.flatMap(y).map(t=>t.trim()).filter(Boolean).filter((t,r,o)=>o.indexOf(t)===r).join(" "),A=e=>e.replace(/(\w)(\w*)(_|-|\s*)/g,(n,t,r)=>t.toUpperCase()+r.toLowerCase()),d=(e,{nameAttr:n,icons:t,attrs:r})=>{const o=e.getAttribute(n);if(o==null)return;const c=A(o),s=t[c];if(!s)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);const a=b(e),[f,p,h]=s,i={...p,"data-lucide":o,...r,...a},l=v(["lucide",`lucide-${o}`,a,r]);l&&Object.assign(i,{class:l});const w=g([f,i,h]);return e.parentNode?.replaceChild(w,e)};/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=["svg",m,[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=["svg",m,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=({icons:e={},nameAttr:n="data-lucide",attrs:t={}}={})=>{if(!Object.values(e).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");const r=document.querySelectorAll(`[${n}]`);if(Array.from(r).forEach(o=>d(o,{nameAttr:n,icons:e,attrs:t})),n==="data-lucide"){const o=document.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(c=>d(c,{nameAttr:"icon-name",icons:e,attrs:t})))}};export{E as W,N as X,C as c,m as d};
