import type { APIRoute } from 'astro';
import { guardAdmin, guardSameOrigin, handleApiError, jsonError, jsonResponse, readJsonBody } from '../../../lib/api';
import { createCategory, getCategoriesWithStats, getUserFinance } from '../../../lib/finance';
import { triggerRealtime } from '../../../lib/realtime';

export const GET: APIRoute = async ({ locals }) => {
  const user = locals.user;
  if (!user) return jsonError('Unauthorized', 401);

  try {
    if (user.level === 'Admin') {
      const categories = await getCategoriesWithStats();
      return jsonResponse({ ok: true, categories });
    }
    const finance = await getUserFinance(user.id);
    return jsonResponse({ ok: true, categories: finance.categories });
  } catch (error) {
    return handleApiError(error, 'categories.get');
  }
};

export const POST: APIRoute = async ({ request, locals }) => {
  const guard = guardAdmin(locals.user) ?? guardSameOrigin(request);
  if (guard) return guard;

  try {
    const body = await readJsonBody(request);
    await createCategory(body);
    await triggerRealtime('data-updated', { action: 'category.created' });
    const categories = await getCategoriesWithStats();
    return jsonResponse({ ok: true, categories }, 201);
  } catch (error) {
    return handleApiError(error, 'categories.post');
  }
};
