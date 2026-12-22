import type { APIRoute } from 'astro';
import bcrypt from 'bcryptjs';
import { fail, guardAdmin, guardSameOrigin, handleApiError, jsonResponse, readJsonBody } from '../../../lib/api';
import { prisma } from '../../../lib/prisma';
import { triggerRealtime } from '../../../lib/realtime';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PATCH: APIRoute = async ({ request, params, locals }) => {
  const guard = guardAdmin(locals.user) ?? guardSameOrigin(request);
  if (guard) return guard;

  try {
    const id = Number(params.id);
    if (!Number.isInteger(id) || id <= 0) fail('Pengguna tidak ditemukan.', 404);

    const target = await prisma.user.findUnique({ where: { id } });
    if (!target) fail('Pengguna tidak ditemukan.', 404);

    const body = await readJsonBody(request);
    const data: {
      full_name?: string;
      email?: string;
      level?: 'Member' | 'Admin';
      is_active?: boolean;
      password?: string;
    } = {};

    if (body.full_name !== undefined) {
      const fullName = String(body.full_name ?? '').trim().slice(0, 120);
      if (!fullName) fail('Nama lengkap wajib diisi.');
      data.full_name = fullName;
    }

    if (body.email !== undefined) {
      const email = String(body.email ?? '').trim().toLowerCase().slice(0, 191);
      if (!EMAIL_PATTERN.test(email)) fail('Format email tidak valid.');
      const duplicate = await prisma.user.findFirst({
        where: { email: { equals: email, mode: 'insensitive' }, NOT: { id } },
        select: { id: true },
      });
      if (duplicate) fail('Email sudah terdaftar.');
      data.email = email;
    }

    if (body.level !== undefined) {
      const level = body.level === 'Admin' ? 'Admin' : 'Member';
      if (id === locals.user!.id && level !== 'Admin') {
        fail('Anda tidak dapat menurunkan level akun sendiri.');
      }
      data.level = level;
    }

    if (body.active !== undefined) {
      const active = body.active === true;
      if (id === locals.user!.id && !active) fail('Anda tidak dapat menonaktifkan akun sendiri.');
      data.is_active = active;
    }

    if (body.password !== undefined && String(body.password) !== '') {
      const password = String(body.password);
      if (password.length < 8) fail('Kata sandi minimal 8 karakter.');
      data.password = await bcrypt.hash(password, 10);
    }

    const updated = await prisma.user.update({
      where: { id },
      data,
      select: { id: true, uuid: true, full_name: true, email: true, level: true, is_active: true, create_at: true },
    });

    // Nonaktifkan berarti sesi login pengguna tersebut langsung tidak berlaku.
    if (data.is_active === false) {
      await prisma.session.deleteMany({ where: { user_id: id } });
    }
    await triggerRealtime('data-updated', { action: 'user.updated' });

    return jsonResponse({
      ok: true,
      user: {
        id: updated.id,
        full_name: updated.full_name,
        email: updated.email,
        level: updated.level,
        is_active: updated.is_active,
        create_at: updated.create_at.toISOString(),
      },
    });
  } catch (error) {
    return handleApiError(error, 'users.patch');
  }
};
