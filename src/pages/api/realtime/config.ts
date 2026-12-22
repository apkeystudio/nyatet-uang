import type { APIRoute } from 'astro';
import { jsonError, jsonResponse } from '../../../lib/api';

export const GET: APIRoute = async ({ locals }) => {
  if (!locals.user) return jsonError('Unauthorized', 401);
  return jsonResponse({ key: process.env.PUSHER_APP_KEY, cluster: process.env.PUSHER_APP_CLUSTER, channel: 'nyatet-uang-public' });
};
