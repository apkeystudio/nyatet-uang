import type { APIRoute } from 'astro';
import { guardAdmin, guardSameOrigin, handleApiError, jsonResponse, readJsonBody } from '../../../lib/api';
import { deleteCategory, getCategoriesWithStats, updateCategory } from '../../../lib/finance';
import { triggerRealtime } from '../../../lib/realtime';

export const PATCH: APIRoute = async ({ request, params, locals }) => {
  const guard = guardAdmin(locals.user) ?? guardSameOrigin(request);
  if (guard) return guard;

  try {
    const body = await readJsonBody(request);
    await updateCategory(params.id, body);
    await triggerRealtime('data-updated', { action: 'category.updated' });
    const categories = await getCategoriesWithStats();
    return jsonResponse({ ok: true, categories });
  } catch (error) {
    return handleApiError(error, 'categories.patch');
  }
};

export const DELETE: APIRoute = async ({ request, params, locals }) => {
  const guard = guardAdmin(locals.user) ?? guardSameOrigin(request);
  if (guard) return guard;

  try {
    await deleteCategory(params.id);
    await triggerRealtime('data-updated', { action: 'category.deleted' });
    const categories = await getCategoriesWithStats();
    return jsonResponse({ ok: true, categories });
  } catch (error) {
    return handleApiError(error, 'categories.delete');
  }
};
