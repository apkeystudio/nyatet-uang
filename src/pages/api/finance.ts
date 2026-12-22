import type { APIRoute } from 'astro';
import { guardSameOrigin, handleApiError, jsonError, jsonResponse, readJsonBody } from '../../lib/api';
import { getSessionUser } from '../../lib/auth';
import { getUserFinance, handleFinanceAction } from '../../lib/finance';
import { triggerRealtime } from '../../lib/realtime';

export const GET: APIRoute = async ({ locals }) => {
  const user = locals.user ?? (await getSessionUser(undefined));
  if (!user) return jsonError('Unauthorized', 401);

  try {
    const finance = await getUserFinance(user.id);
    return jsonResponse({ ok: true, finance });
  } catch (error) {
    return handleApiError(error, 'finance.get');
  }
};

export const POST: APIRoute = async ({ request, locals }) => {
  const user = locals.user;
  if (!user) return jsonError('Unauthorized', 401);

  const guard = guardSameOrigin(request);
  if (guard) return guard;

  try {
    const body = await readJsonBody(request);
    await handleFinanceAction(user.id, body);
    const finance = await getUserFinance(user.id);
    await triggerRealtime('data-updated', { ownerId: user.id, action: body.action ?? 'finance.updated' });
    return jsonResponse({ ok: true, finance });
  } catch (error) {
    return handleApiError(error, 'finance.post');
  }
};
