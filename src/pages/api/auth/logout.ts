import type { APIRoute } from 'astro';
import { SESSION_COOKIE, destroySessionByToken, isSameOriginRequest } from '../../../lib/auth';

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  if (!isSameOriginRequest(request)) {
    return new Response('Forbidden', { status: 403 });
  }

  const token = cookies.get(SESSION_COOKIE)?.value;
  await destroySessionByToken(token);
  cookies.delete(SESSION_COOKIE, { path: '/' });
  return redirect('/login', 303);
};

export const GET: APIRoute = () =>
  new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
