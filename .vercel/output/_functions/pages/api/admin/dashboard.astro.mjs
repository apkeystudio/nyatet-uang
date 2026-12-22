import { g as guardAdmin, h as handleApiError } from '../../../chunks/api_qA4Ufplh.mjs';
import { g as getAdminDashboard } from '../../../chunks/finance_DiwW2KYU.mjs';
export { renderers } from '../../../renderers.mjs';

const GET = async ({ locals }) => {
  const guard = guardAdmin(locals.user);
  if (guard) return guard;
  try {
    return new Response(JSON.stringify({ ok: true, dashboard: await getAdminDashboard() }), {
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
    });
  } catch (error) {
    return handleApiError(error, "admin.dashboard.get");
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
