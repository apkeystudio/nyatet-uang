import bcrypt from 'bcryptjs';
import { b as jsonError, j as jsonResponse, h as handleApiError, a as guardSameOrigin, r as readJsonBody, f as fail } from '../../chunks/api_qA4Ufplh.mjs';
import { p as prisma, v as verifyPassword } from '../../chunks/auth_IPnGz9JB.mjs';
import { f as getUserSettings, s as saveUserSettings } from '../../chunks/finance_DiwW2KYU.mjs';
import { t as triggerRealtime } from '../../chunks/realtime_CDvmxAPg.mjs';
export { renderers } from '../../renderers.mjs';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GET = async ({ locals }) => {
  if (!locals.user) return jsonError("Unauthorized", 401);
  try {
    const [settings, account] = await Promise.all([
      getUserSettings(locals.user.id),
      prisma.user.findUnique({ where: { id: locals.user.id }, select: { full_name: true, email: true, level: true } })
    ]);
    return jsonResponse({ ok: true, settings, account });
  } catch (error) {
    return handleApiError(error, "settings.get");
  }
};
const PUT = async ({ request, locals }) => {
  const current = locals.user;
  if (!current) return jsonError("Unauthorized", 401);
  const guard = guardSameOrigin(request);
  if (guard) return guard;
  try {
    const body = await readJsonBody(request);
    const fullName = String(body.full_name ?? "").trim().slice(0, 120);
    const email = String(body.email ?? "").trim().toLowerCase().slice(0, 191);
    if (!fullName) fail("Nama lengkap wajib diisi.");
    if (!EMAIL_PATTERN.test(email)) fail("Format email tidak valid.");
    const duplicate = await prisma.user.findFirst({
      where: { email: { equals: email, mode: "insensitive" }, NOT: { id: current.id } },
      select: { id: true }
    });
    if (duplicate) fail("Email sudah digunakan akun lain.");
    const data = { full_name: fullName, email };
    let passwordChanged = false;
    const newPassword = String(body.new_password ?? "");
    if (newPassword) {
      const currentPassword = String(body.current_password ?? "");
      if (!currentPassword) fail("Masukkan kata sandi saat ini untuk mengganti kata sandi.");
      if (newPassword.length < 8) fail("Kata sandi baru minimal 8 karakter.");
      if (newPassword !== String(body.confirm_password ?? "")) fail("Konfirmasi kata sandi baru tidak cocok.");
      const dbUser = await prisma.user.findUnique({ where: { id: current.id }, select: { password: true } });
      if (!dbUser) fail("Akun tidak ditemukan.", 404);
      const valid = await verifyPassword(currentPassword, dbUser.password);
      if (!valid) fail("Kata sandi saat ini salah.");
      data.password = await bcrypt.hash(newPassword, 10);
      passwordChanged = true;
    }
    const updated = await prisma.user.update({
      where: { id: current.id },
      data,
      select: { id: true, full_name: true, email: true, level: true }
    });
    const settings = await saveUserSettings(current.id, {
      app_name: body.app_name,
      currency: body.currency,
      language: body.language,
      timezone: body.timezone,
      date_format: body.date_format,
      week_start: body.week_start,
      phone: body.phone,
      notif_weekly_report: body.notif_weekly_report,
      notif_suspicious_tx: body.notif_suspicious_tx,
      notif_backup_reminder: body.notif_backup_reminder,
      notif_product_updates: body.notif_product_updates
    });
    await triggerRealtime("data-updated", { ownerId: current.id, action: "settings.updated" });
    return jsonResponse({
      ok: true,
      password_changed: passwordChanged,
      user: { id: updated.id, full_name: updated.full_name, email: updated.email, level: updated.level },
      settings
    });
  } catch (error) {
    return handleApiError(error, "settings.put");
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  PUT
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
