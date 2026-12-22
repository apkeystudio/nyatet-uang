import type { APIRoute } from 'astro';
import bcrypt from 'bcryptjs';
import { fail, guardAdmin, guardSameOrigin, handleApiError, jsonResponse, readJsonBody } from '../../../lib/api';
import { prisma } from '../../../lib/prisma';
import { getUserOverviews } from '../../../lib/finance';
import { triggerRealtime } from '../../../lib/realtime';

export const GET: APIRoute = async ({ locals }) => {
  const guard = guardAdmin(locals.user);
  if (guard) return guard;
  try {
    const [users, overviews] = await Promise.all([
      prisma.user.findMany({ select: { id: true, full_name: true, email: true, level: true, is_active: true, create_at: true }, orderBy: { create_at: 'desc' } }),
      getUserOverviews(),
    ]);
    return jsonResponse({ ok: true, users: users.map((user) => ({ ...user, create_at: user.create_at.toISOString(), transactions: overviews[user.id]?.transactions ?? 0, balance: overviews[user.id]?.balance ?? 0 })) });
  } catch (error) { return handleApiError(error, 'users.get'); }
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request, locals }) => {
  const guard = guardAdmin(locals.user) ?? guardSameOrigin(request);
  if (guard) return guard;

  try {
    const body = await readJsonBody(request);
    const fullName = String(body.full_name ?? '').trim().slice(0, 120);
    const email = String(body.email ?? '').trim().toLowerCase().slice(0, 191);
    const password = String(body.password ?? '');
    const level = body.level === 'Admin' ? 'Admin' : 'Member';
    const active = body.active !== false;

    if (!fullName) fail('Nama lengkap wajib diisi.');
    if (!EMAIL_PATTERN.test(email)) fail('Format email tidak valid.');
    if (password.length < 8) fail('Kata sandi minimal 8 karakter.');

    const existing = await prisma.user.findFirst({
      where: { email: { equals: email, mode: 'insensitive' } },
      select: { id: true },
    });
    if (existing) fail('Email sudah terdaftar.');

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { full_name: fullName, email, password: passwordHash, level, is_active: active },
      select: { id: true, uuid: true, full_name: true, email: true, level: true, is_active: true, create_at: true },
    });
    await triggerRealtime('data-updated', { action: 'user.created' });

    return jsonResponse(
      {
        ok: true,
        user: {
          id: user.id,
          full_name: user.full_name,
          email: user.email,
          level: user.level,
          is_active: user.is_active,
          create_at: user.create_at.toISOString(),
        },
      },
      201,
    );
  } catch (error) {
    return handleApiError(error, 'users.post');
  }
};
