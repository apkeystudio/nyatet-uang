import type { APIRoute } from 'astro';
import {
  SESSION_COOKIE,
  createSession,
  homeFor,
  isAdminPath,
  isSameOriginRequest,
  safeNextPath,
  sessionCookieOptions,
  verifyPassword,
} from '../../../lib/auth';
import { prisma } from '../../../lib/prisma';

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  if (!isSameOriginRequest(request)) {
    return new Response('Forbidden', { status: 403 });
  }

  const form = await request.formData().catch(() => null);
  if (!form) return redirect('/login?error=empty', 303);

  const email = String(form.get('email') ?? '').trim();
  const password = String(form.get('password') ?? '');
  const next = safeNextPath(String(form.get('next') ?? ''));

  const backToLogin = (error: string) => {
    const params = new URLSearchParams({ error });
    if (next) params.set('next', next);
    return redirect(`/login?${params.toString()}`, 303);
  };

  if (!email || !password) return backToLogin('empty');

  // Cari email tanpa membedakan huruf besar/kecil.
  const user = await prisma.user.findFirst({
    where: { email: { equals: email, mode: 'insensitive' } },
  });

  if (!user) return backToLogin('invalid');

  const passwordValid = await verifyPassword(password, user.password);
  if (!passwordValid) return backToLogin('invalid');

  if (!user.is_active) return backToLogin('inactive');

  const token = await createSession(user.id);
  cookies.set(SESSION_COOKIE, token, sessionCookieOptions(request));

  // Tentukan halaman tujuan setelah login.
  const roleHome = homeFor(user.level);
  let destination = roleHome;

  if (next) {
    const nextPathname = new URL(next, 'http://localhost').pathname;
    const allowed = user.level === 'Admin' || !isAdminPath(nextPathname);
    if (allowed) destination = next;
  }

  return redirect(destination, 303);
};
