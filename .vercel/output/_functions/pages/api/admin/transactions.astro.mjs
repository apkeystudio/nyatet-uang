import { g as guardAdmin, j as jsonResponse, h as handleApiError } from '../../../chunks/api_qA4Ufplh.mjs';
import { a as getAdminTransactions } from '../../../chunks/finance_DiwW2KYU.mjs';
export { renderers } from '../../../renderers.mjs';

const GET = async ({ locals }) => {
  const guard = guardAdmin(locals.user);
  if (guard) return guard;
  try {
    return jsonResponse({ ok: true, ...await getAdminTransactions() });
  } catch (error) {
    return handleApiError(error, "admin.transactions.get");
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
