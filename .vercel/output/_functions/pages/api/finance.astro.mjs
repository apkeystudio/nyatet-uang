import { b as jsonError, j as jsonResponse, h as handleApiError, a as guardSameOrigin, r as readJsonBody } from '../../chunks/api_qA4Ufplh.mjs';
import { g as getSessionUser } from '../../chunks/auth_IPnGz9JB.mjs';
import { c as getUserFinance, h as handleFinanceAction } from '../../chunks/finance_DiwW2KYU.mjs';
import { t as triggerRealtime } from '../../chunks/realtime_CDvmxAPg.mjs';
export { renderers } from '../../renderers.mjs';

const GET = async ({ locals }) => {
  const user = locals.user ?? await getSessionUser(void 0);
  if (!user) return jsonError("Unauthorized", 401);
  try {
    const finance = await getUserFinance(user.id);
    return jsonResponse({ ok: true, finance });
  } catch (error) {
    return handleApiError(error, "finance.get");
  }
};
const POST = async ({ request, locals }) => {
  const user = locals.user;
  if (!user) return jsonError("Unauthorized", 401);
  const guard = guardSameOrigin(request);
  if (guard) return guard;
  try {
    const body = await readJsonBody(request);
    await handleFinanceAction(user.id, body);
    const finance = await getUserFinance(user.id);
    await triggerRealtime("data-updated", { ownerId: user.id, action: body.action ?? "finance.updated" });
    return jsonResponse({ ok: true, finance });
  } catch (error) {
    return handleApiError(error, "finance.post");
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
