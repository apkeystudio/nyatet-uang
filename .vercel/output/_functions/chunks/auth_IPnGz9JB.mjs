import { randomBytes, createHash } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? new PrismaClient();

const SESSION_COOKIE = "dh_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;
const ADMIN_ROUTES = ["/dashboard", "/data", "/kategori", "/setting", "/user"];
function isAdminPath(pathname) {
  return ADMIN_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}
function homeFor(level) {
  return level === "Admin" ? "/dashboard" : "/";
}
function safeNextPath(value) {
  if (!value) return null;
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return null;
  if (value === "/login" || value.startsWith("/login?") || value.startsWith("/api/")) return null;
  return value;
}
function isHttpsRequest(request) {
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedProto) return forwardedProto.split(",")[0].trim() === "https";
  return new URL(request.url).protocol === "https:";
}
function sessionCookieOptions(request) {
  return {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    maxAge: SESSION_TTL_SECONDS
  };
}
function isSameOriginRequest(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host.split(",")[0].trim().toLowerCase();
  } catch {
    return false;
  }
}
const hashToken = (token) => createHash("sha256").update(token).digest("hex");
async function createSession(userId) {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1e3);
  await prisma.session.create({
    data: { token_hash: hashToken(token), user_id: userId, expires_at: expiresAt }
  });
  prisma.session.deleteMany({ where: { expires_at: { lt: /* @__PURE__ */ new Date() } } }).catch(() => {
  });
  return token;
}
async function getSessionUser(token) {
  if (!token) return null;
  const session = await prisma.session.findUnique({
    where: { token_hash: hashToken(token) },
    include: {
      user: { select: { id: true, uuid: true, full_name: true, email: true, level: true, is_active: true } }
    }
  });
  if (!session) return null;
  if (session.expires_at.getTime() <= Date.now() || !session.user.is_active) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {
    });
    return null;
  }
  const { id, uuid, full_name, email, level } = session.user;
  return { id, uuid, full_name, email, level };
}
async function destroySessionByToken(token) {
  if (!token) return;
  await prisma.session.deleteMany({ where: { token_hash: hashToken(token) } });
}
async function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export { SESSION_COOKIE as S, sessionCookieOptions as a, isAdminPath as b, createSession as c, destroySessionByToken as d, getSessionUser as g, homeFor as h, isSameOriginRequest as i, prisma as p, safeNextPath as s, verifyPassword as v };
