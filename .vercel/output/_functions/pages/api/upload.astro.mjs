import { b as jsonError, a as guardSameOrigin, j as jsonResponse, h as handleApiError } from '../../chunks/api_qA4Ufplh.mjs';
export { renderers } from '../../renderers.mjs';

const POST = async ({ request, locals }) => {
  if (!locals.user) return jsonError("Unauthorized", 401);
  const guard = guardSameOrigin(request);
  if (guard) return guard;
  try {
    const body = await request.formData();
    const file = body.get("file");
    if (!(file instanceof File)) return jsonError("File gambar wajib dipilih.", 400);
    if (!file.type.startsWith("image/")) return jsonError("File harus berupa gambar.", 400);
    if (file.size > 5 * 1024 * 1024) return jsonError("Ukuran gambar maksimal 5 MB.", 400);
    const endpoint = process.env.IMAGEKIT_URL_ENDPOINT;
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!endpoint || !privateKey) return jsonError("Konfigurasi ImageKit belum tersedia.", 500);
    const upload = new FormData();
    upload.append("file", new Blob([await file.arrayBuffer()], { type: file.type }), file.name);
    upload.append("fileName", `transaction-${locals.user.id}-${Date.now()}-${file.name}`);
    upload.append("folder", "/dompethijau/transactions");
    const response = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: { Authorization: `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}` },
      body: upload
    });
    const result = await response.json();
    if (!response.ok) return jsonError(result.message || "Upload ImageKit gagal.", 502);
    return jsonResponse({ ok: true, url: result.url, fileId: result.fileId });
  } catch (error) {
    return handleApiError(error, "upload.post");
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
