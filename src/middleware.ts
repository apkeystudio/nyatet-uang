import { defineMiddleware } from 'astro:middleware';
import { SESSION_COOKIE, getSessionUser, homeFor, isAdminPath } from './lib/auth';
import { forbiddenResponse } from './lib/forbidden';

/** Rute yang bisa diakses tanpa login. */
const AUTH_ENDPOINTS = new Set(['/api/auth/login', '/api/auth/logout']);

/** Lewati request aset (CSS/JS/gambar/font) agar tidak terkena redirect login. */
function isAssetRequest(pathname: string) {
  if (/^\/(?:_astro|@vite|@fs|@id|src|node_modules)\//.test(pathname)) return true;
  const lastSegment = pathname.split('/').pop() ?? '';
  return lastSegment.includes('.');
}

export const onRequest = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);
  const { pathname } = url;

  if (isAssetRequest(pathname)) return next();

  const token = context.cookies.get(SESSION_COOKIE)?.value;

  // ===== Halaman login =====
  if (pathname === '/login') {
    const existing = await getSessionUser(token);
    if (existing) return context.redirect(homeFor(existing.level), 303);
    context.locals.user = null;
    return next();
  }

  // ===== Endpoint login/logout ditangani oleh endpoint masing-masing =====
  if (AUTH_ENDPOINTS.has(pathname)) {
    context.locals.user = (await getSessionUser(token)) ?? null;
    return next();
  }

  // ===== Wajib login untuk semua halaman lain (termasuk "/") =====
  const user = await getSessionUser(token);
  context.locals.user = user;

  if (!user) {
    if (pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
      });
    }

    // Simpan tujuan awal agar bisa diarahkan kembali setelah login (kecuali beranda "/").
    const nextTarget = pathname === '/' ? '' : pathname + url.search;
    const location = nextTarget ? `/login?next=${encodeURIComponent(nextTarget)}` : '/login';
    return context.redirect(location, 302);
  }

  // ===== Area admin hanya untuk level Admin =====
  if (isAdminPath(pathname) && user.level !== 'Admin') {
    return forbiddenResponse(user, pathname);
  }

  const response = await next();
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
});
