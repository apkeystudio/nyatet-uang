import { createHash, randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { prisma } from './prisma';

export const SESSION_COOKIE = 'dh_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 hari

export type UserLevel = 'Member' | 'Admin';

export interface SessionUser {
  id: number;
  uuid: string;
  full_name: string;
  email: string;
  level: UserLevel;
}

/** Semua rute yang hanya boleh diakses oleh level Admin. */
export const ADMIN_ROUTES = ['/dashboard', '/data', '/kategori', '/setting', '/user'] as const;

export function isAdminPath(pathname: string) {
  return ADMIN_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

/** Halaman tujuan default setelah login berdasarkan level. */
export function homeFor(level: UserLevel) {
  return level === 'Admin' ? '/dashboard' : '/';
}

/** Validasi parameter `next` agar tidak bisa dipakai untuk open redirect. */
export function safeNextPath(value: string | null | undefined): string | null {
  if (!value) return null;
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) return null;
  if (value === '/login' || value.startsWith('/login?') || value.startsWith('/api/')) return null;
  return value;
}

export function isHttpsRequest(request: Request) {
  const forwardedProto = request.headers.get('x-forwarded-proto');
  if (forwardedProto) return forwardedProto.split(',')[0].trim() === 'https';
  return new URL(request.url).protocol === 'https:';
}

export function sessionCookieOptions(request: Request) {
  return {
    path: '/',
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: isHttpsRequest(request),
    maxAge: SESSION_TTL_SECONDS,
  };
}

/**
 * Cek same-origin untuk request POST (pengganti checkOrigin bawaan Astro yang
 * membandingkan dengan Astro.url.origin — tidak andal di balik reverse proxy).
 * Membandingkan header Origin dengan Host / X-Forwarded-Host.
 */
export function isSameOriginRequest(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return true; // bukan request browser form (mis. curl) — tidak membawa cookie korban
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  if (!host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host.split(',')[0].trim().toLowerCase();
  } catch {
    return false;
  }
}

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');

export async function createSession(userId: number) {
  const token = randomBytes(32).toString('hex');
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000);

  await prisma.session.create({
    data: { token_hash: hashToken(token), user_id: userId, expires_at: expiresAt },
  });

  // Bersihkan sesi kedaluwarsa secara berkala (tidak mengganggu proses login).
  prisma.session
    .deleteMany({ where: { expires_at: { lt: new Date() } } })
    .catch(() => {});

  return token;
}

export async function getSessionUser(token: string | undefined): Promise<SessionUser | null> {
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { token_hash: hashToken(token) },
    include: {
      user: { select: { id: true, uuid: true, full_name: true, email: true, level: true, is_active: true } },
    },
  });

  if (!session) return null;

  if (session.expires_at.getTime() <= Date.now() || !session.user.is_active) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }

  const { id, uuid, full_name, email, level } = session.user;
  return { id, uuid, full_name, email, level: level as UserLevel };
}

export async function destroySessionByToken(token: string | undefined) {
  if (!token) return;
  await prisma.session.deleteMany({ where: { token_hash: hashToken(token) } });
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}
