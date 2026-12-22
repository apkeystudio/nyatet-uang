import { g as guardAdmin, a as guardSameOrigin, j as jsonResponse, h as handleApiError, r as readJsonBody } from '../../../chunks/api_qA4Ufplh.mjs';
import { d as deleteCategory, b as getCategoriesWithStats, u as updateCategory } from '../../../chunks/finance_DiwW2KYU.mjs';
import { t as triggerRealtime } from '../../../chunks/realtime_CDvmxAPg.mjs';
export { renderers } from '../../../renderers.mjs';

const PATCH = async ({ request, params, locals }) => {
  const guard = guardAdmin(locals.user) ?? guardSameOrigin(request);
  if (guard) return guard;
  try {
    const body = await readJsonBody(request);
    await updateCategory(params.id, body);
    await triggerRealtime("data-updated", { action: "category.updated" });
    const categories = await getCategoriesWithStats();
    return jsonResponse({ ok: true, categories });
  } catch (error) {
    return handleApiError(error, "categories.patch");
  }
};
const DELETE = async ({ request, params, locals }) => {
  const guard = guardAdmin(locals.user) ?? guardSameOrigin(request);
  if (guard) return guard;
  try {
    await deleteCategory(params.id);
    await triggerRealtime("data-updated", { action: "category.deleted" });
    const categories = await getCategoriesWithStats();
    return jsonResponse({ ok: true, categories });
  } catch (error) {
    return handleApiError(error, "categories.delete");
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  DELETE,
  PATCH
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
