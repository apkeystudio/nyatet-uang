import { isSameOriginRequest, type SessionUser } from './auth';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export function fail(message: string, status = 400): never {
  throw new ApiError(message, status);
}

export function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

export function jsonError(message: string, status = 400, extra: Record<string, unknown> = {}) {
  return jsonResponse({ ok: false, error: message, ...extra }, status);
}

/** Tolak request mutasi dari origin lain (CSRF). */
export function guardSameOrigin(request: Request): Response | null {
  if (!isSameOriginRequest(request)) return jsonError('Forbidden', 403);
  return null;
}

export function guardAdmin(user: SessionUser | null | undefined): Response | null {
  if (!user) return jsonError('Unauthorized', 401);
  if (user.level !== 'Admin') return jsonError('Akses ditolak. Hanya Admin yang dapat melakukan aksi ini.', 403);
  return null;
}

export async function readJsonBody(request: Request): Promise<Record<string, unknown>> {
  try {
    const body = await request.json();
    if (body && typeof body === 'object' && !Array.isArray(body)) return body as Record<string, unknown>;
  } catch {
    /* body tidak valid */
  }
  fail('Format permintaan tidak valid.');
}

/** Ubah error tak terduga menjadi respons JSON yang aman (detail hanya di log server). */
export function handleApiError(error: unknown, context: string) {
  if (error instanceof ApiError) return jsonError(error.message, error.status);
  console.error(`[api:${context}]`, error);
  return jsonError('Terjadi kesalahan pada server. Silakan coba lagi.', 500);
}
