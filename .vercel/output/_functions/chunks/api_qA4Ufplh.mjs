import { i as isSameOriginRequest } from './auth_IPnGz9JB.mjs';

class ApiError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}
function fail(message, status = 400) {
  throw new ApiError(message, status);
}
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}
function jsonError(message, status = 400, extra = {}) {
  return jsonResponse({ ok: false, error: message, ...extra }, status);
}
function guardSameOrigin(request) {
  if (!isSameOriginRequest(request)) return jsonError("Forbidden", 403);
  return null;
}
function guardAdmin(user) {
  if (!user) return jsonError("Unauthorized", 401);
  if (user.level !== "Admin") return jsonError("Akses ditolak. Hanya Admin yang dapat melakukan aksi ini.", 403);
  return null;
}
async function readJsonBody(request) {
  try {
    const body = await request.json();
    if (body && typeof body === "object" && !Array.isArray(body)) return body;
  } catch {
  }
  fail("Format permintaan tidak valid.");
}
function handleApiError(error, context) {
  if (error instanceof ApiError) return jsonError(error.message, error.status);
  console.error(`[api:${context}]`, error);
  return jsonError("Terjadi kesalahan pada server. Silakan coba lagi.", 500);
}

export { guardSameOrigin as a, jsonError as b, fail as f, guardAdmin as g, handleApiError as h, jsonResponse as j, readJsonBody as r };
