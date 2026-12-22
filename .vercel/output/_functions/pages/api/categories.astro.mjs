import { b as jsonError, j as jsonResponse, h as handleApiError, g as guardAdmin, a as guardSameOrigin, r as readJsonBody } from '../../chunks/api_qA4Ufplh.mjs';
import { b as getCategoriesWithStats, c as getUserFinance, e as createCategory } from '../../chunks/finance_DiwW2KYU.mjs';
import { t as triggerRealtime } from '../../chunks/realtime_CDvmxAPg.mjs';
export { renderers } from '../../renderers.mjs';

const GET = async ({ locals }) => {
  const user = locals.user;
  if (!user) return jsonError("Unauthorized", 401);
  try {
    if (user.level === "Admin") {
      const categories = await getCategoriesWithStats();
      return jsonResponse({ ok: true, categories });
    }
    const finance = await getUserFinance(user.id);
    return jsonResponse({ ok: true, categories: finance.categories });
  } catch (error) {
    return handleApiError(error, "categories.get");
  }
};
const POST = async ({ request, locals }) => {
  const guard = guardAdmin(locals.user) ?? guardSameOrigin(request);
  if (guard) return guard;
  try {
    const body = await readJsonBody(request);
    await createCategory(body);
    await triggerRealtime("data-updated", { action: "category.created" });
    const categories = await getCategoriesWithStats();
    return jsonResponse({ ok: true, categories }, 201);
  } catch (error) {
    return handleApiError(error, "categories.post");
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
