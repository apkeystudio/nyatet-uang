import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_Bsno8f7O.mjs';
import { manifest } from './manifest_BaawpkSI.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/404.astro.mjs');
const _page2 = () => import('./pages/api/admin/dashboard.astro.mjs');
const _page3 = () => import('./pages/api/admin/transactions.astro.mjs');
const _page4 = () => import('./pages/api/auth/login.astro.mjs');
const _page5 = () => import('./pages/api/auth/logout.astro.mjs');
const _page6 = () => import('./pages/api/categories/_id_.astro.mjs');
const _page7 = () => import('./pages/api/categories.astro.mjs');
const _page8 = () => import('./pages/api/finance.astro.mjs');
const _page9 = () => import('./pages/api/realtime/config.astro.mjs');
const _page10 = () => import('./pages/api/settings.astro.mjs');
const _page11 = () => import('./pages/api/upload.astro.mjs');
const _page12 = () => import('./pages/api/users/_id_.astro.mjs');
const _page13 = () => import('./pages/api/users.astro.mjs');
const _page14 = () => import('./pages/dashboard.astro.mjs');
const _page15 = () => import('./pages/data.astro.mjs');
const _page16 = () => import('./pages/kategori.astro.mjs');
const _page17 = () => import('./pages/login.astro.mjs');
const _page18 = () => import('./pages/setting.astro.mjs');
const _page19 = () => import('./pages/user.astro.mjs');
const _page20 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/404.astro", _page1],
    ["src/pages/api/admin/dashboard.ts", _page2],
    ["src/pages/api/admin/transactions.ts", _page3],
    ["src/pages/api/auth/login.ts", _page4],
    ["src/pages/api/auth/logout.ts", _page5],
    ["src/pages/api/categories/[id].ts", _page6],
    ["src/pages/api/categories/index.ts", _page7],
    ["src/pages/api/finance.ts", _page8],
    ["src/pages/api/realtime/config.ts", _page9],
    ["src/pages/api/settings.ts", _page10],
    ["src/pages/api/upload.ts", _page11],
    ["src/pages/api/users/[id].ts", _page12],
    ["src/pages/api/users/index.ts", _page13],
    ["src/pages/dashboard.astro", _page14],
    ["src/pages/data.astro", _page15],
    ["src/pages/kategori.astro", _page16],
    ["src/pages/login.astro", _page17],
    ["src/pages/setting.astro", _page18],
    ["src/pages/user.astro", _page19],
    ["src/pages/index.astro", _page20]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./noop-entrypoint.mjs'),
    middleware: () => import('./_astro-internal_middleware.mjs')
});
const _args = {
    "middlewareSecret": "3b26b74d-bae0-4724-b55a-14577e4965fc",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) ;

export { __astrojsSsrVirtualEntry as default, pageMap };
