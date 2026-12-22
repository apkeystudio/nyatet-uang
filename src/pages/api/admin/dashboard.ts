import type { APIRoute } from 'astro';
import { guardAdmin, handleApiError, jsonError } from '../../../lib/api';
import { getAdminDashboard } from '../../../lib/finance';

export const GET: APIRoute = async ({ locals }) => {
  const guard = guardAdmin(locals.user);
  if (guard) return guard;
  try {
    return new Response(JSON.stringify({ ok: true, dashboard: await getAdminDashboard() }), {
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  } catch (error) {
    return handleApiError(error, 'admin.dashboard.get');
  }
};
