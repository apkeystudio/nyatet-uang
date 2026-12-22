import { e as defineMiddleware, s as sequence } from './chunks/render-context_C0B9yhwW.mjs';
import { S as SESSION_COOKIE, g as getSessionUser, h as homeFor, b as isAdminPath } from './chunks/auth_IPnGz9JB.mjs';
import 'es-module-lexer';
import './chunks/astro-designed-error-pages_BOQqi0p8.mjs';
import 'piccolore';
import './chunks/astro/server_CUplVPgS.mjs';
import 'clsx';

const escapeHTML = (value) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] || char);
function forbiddenResponse(user, pathname) {
  const name = escapeHTML(user.full_name);
  const email = escapeHTML(user.email);
  const role = escapeHTML(user.level);
  const target = escapeHTML(pathname);
  const html = `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>403 — Akses Ditolak · DompetHijau</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <style>
      * { box-sizing: border-box; }
      html, body { margin: 0; padding: 0; }
      body {
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 24px;
        background: #f5f7f6;
        color: #0f172a;
        font-family: "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .card {
        width: 100%;
        max-width: 460px;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 28px;
        padding: 40px 32px 32px;
        text-align: center;
        box-shadow: 0 24px 60px -28px rgba(15, 23, 42, 0.25);
      }
      .brand {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 28px;
        text-decoration: none;
        color: #0f172a;
      }
      .brand-icon {
        width: 38px;
        height: 38px;
        display: grid;
        place-items: center;
        border-radius: 13px;
        background: #059669;
        color: #ffffff;
        box-shadow: 0 10px 22px -8px rgba(5, 150, 105, 0.6);
      }
      .brand-name { font-size: 15px; font-weight: 800; letter-spacing: -0.01em; }
      .brand-sub { display: block; font-size: 9px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #94a3b8; margin-top: 1px; }
      .icon-wrap {
        position: relative;
        width: 84px;
        height: 84px;
        margin: 0 auto 22px;
        display: grid;
        place-items: center;
        border-radius: 26px;
        background: #fff1f2;
        color: #e11d48;
        border: 1px solid #ffe4e6;
      }
      .code {
        position: absolute;
        top: -9px;
        right: -16px;
        padding: 3px 9px;
        border-radius: 999px;
        background: #0f172a;
        color: #ffffff;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.06em;
      }
      h1 { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }
      p { margin: 10px 0 0; font-size: 13px; line-height: 1.65; color: #64748b; }
      .meta {
        margin-top: 22px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 14px;
        border-radius: 16px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        text-align: left;
      }
      .meta-label { display: block; font-size: 10px; font-weight: 600; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.08em; }
      .meta-value { display: block; margin-top: 2px; font-size: 12px; font-weight: 700; color: #334155; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .badge {
        flex-shrink: 0;
        padding: 5px 10px;
        border-radius: 999px;
        background: #f1f5f9;
        color: #475569;
        font-size: 10px;
        font-weight: 800;
      }
      .actions { margin-top: 26px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
      .btn {
        height: 44px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border-radius: 12px;
        font-family: inherit;
        font-size: 12px;
        font-weight: 700;
        text-decoration: none;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
      }
      .btn-primary { background: #059669; color: #ffffff; border: 1px solid #059669; box-shadow: 0 12px 24px -12px rgba(5, 150, 105, 0.6); }
      .btn-primary:hover { background: #047857; border-color: #047857; }
      .btn-ghost { background: #ffffff; color: #475569; border: 1px solid #e2e8f0; }
      .btn-ghost:hover { background: #fff1f2; border-color: #fecdd3; color: #e11d48; }
      .path { margin-top: 18px; font-size: 10px; color: #94a3b8; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; word-break: break-all; }
      @media (max-width: 420px) {
        .card { padding: 32px 20px 24px; }
        .actions { grid-template-columns: 1fr; }
      }
    </style>
  </head>
  <body>
    <main class="card">
      <a class="brand" href="/">
        <span class="brand-icon" aria-hidden="true">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>
        </span>
        <span>
          <span class="brand-name">DompetHijau</span>
          <span class="brand-sub">Admin Panel</span>
        </span>
      </a>

      <div class="icon-wrap" aria-hidden="true">
        <span class="code">403</span>
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m14.5 9.5-5 5"/><path d="m9.5 9.5 5 5"/></svg>
      </div>

      <h1>Akses ditolak</h1>
      <p>
        Halaman ini hanya dapat diakses oleh pengguna dengan level <strong>Admin</strong>.
        Akun Anda tidak memiliki izin untuk membuka halaman ini.
      </p>

      <div class="meta">
        <div style="min-width: 0">
          <span class="meta-label">Masuk sebagai</span>
          <span class="meta-value">${name} · ${email}</span>
        </div>
        <span class="badge">${role}</span>
      </div>

      <div class="actions">
        <a class="btn btn-primary" href="/">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          Kembali ke Beranda
        </a>
        <form method="POST" action="/api/auth/logout" style="margin: 0">
          <button class="btn btn-ghost" type="submit" style="width: 100%">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
            Keluar
          </button>
        </form>
      </div>

      <p class="path">${target}</p>
    </main>
  </body>
</html>`;
  return new Response(html, {
    status: 403,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

const AUTH_ENDPOINTS = /* @__PURE__ */ new Set(["/api/auth/login", "/api/auth/logout"]);
function isAssetRequest(pathname) {
  if (/^\/(?:_astro|@vite|@fs|@id|src|node_modules)\//.test(pathname)) return true;
  const lastSegment = pathname.split("/").pop() ?? "";
  return lastSegment.includes(".");
}
const onRequest$1 = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);
  const { pathname } = url;
  if (isAssetRequest(pathname)) return next();
  const token = context.cookies.get(SESSION_COOKIE)?.value;
  if (pathname === "/login") {
    const existing = await getSessionUser(token);
    if (existing) return context.redirect(homeFor(existing.level), 303);
    context.locals.user = null;
    return next();
  }
  if (AUTH_ENDPOINTS.has(pathname)) {
    context.locals.user = await getSessionUser(token) ?? null;
    return next();
  }
  const user = await getSessionUser(token);
  context.locals.user = user;
  if (!user) {
    if (pathname.startsWith("/api/")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
      });
    }
    const nextTarget = pathname === "/" ? "" : pathname + url.search;
    const location = nextTarget ? `/login?next=${encodeURIComponent(nextTarget)}` : "/login";
    return context.redirect(location, 302);
  }
  if (isAdminPath(pathname) && user.level !== "Admin") {
    return forbiddenResponse(user, pathname);
  }
  const response = await next();
  response.headers.set("Cache-Control", "private, no-store");
  return response;
});

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
