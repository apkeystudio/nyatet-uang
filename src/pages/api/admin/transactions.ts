import type { APIRoute } from 'astro';
import { guardAdmin, handleApiError, jsonResponse } from '../../../lib/api';
import { getAdminTransactions } from '../../../lib/finance';

export const GET: APIRoute = async ({ locals }) => {
  const guard = guardAdmin(locals.user);
  if (guard) return guard;
  try { return jsonResponse({ ok: true, ...(await getAdminTransactions()) }); }
  catch (error) { return handleApiError(error, 'admin.transactions.get'); }
};
