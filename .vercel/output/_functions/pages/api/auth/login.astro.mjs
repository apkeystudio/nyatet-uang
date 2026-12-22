import { i as isSameOriginRequest, s as safeNextPath, p as prisma, v as verifyPassword, c as createSession, S as SESSION_COOKIE, a as sessionCookieOptions, h as homeFor, b as isAdminPath } from '../../../chunks/auth_IPnGz9JB.mjs';
export { renderers } from '../../../renderers.mjs';

const POST = async ({ request, cookies, redirect }) => {
  if (!isSameOriginRequest(request)) {
    return new Response("Forbidden", { status: 403 });
  }
  const form = await request.formData().catch(() => null);
  if (!form) return redirect("/login?error=empty", 303);
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const next = safeNextPath(String(form.get("next") ?? ""));
  const backToLogin = (error) => {
    const params = new URLSearchParams({ error });
    if (next) params.set("next", next);
    return redirect(`/login?${params.toString()}`, 303);
  };
  if (!email || !password) return backToLogin("empty");
  const user = await prisma.user.findFirst({
    where: { email: { equals: email, mode: "insensitive" } }
  });
  if (!user) return backToLogin("invalid");
  const passwordValid = await verifyPassword(password, user.password);
  if (!passwordValid) return backToLogin("invalid");
  if (!user.is_active) return backToLogin("inactive");
  const token = await createSession(user.id);
  cookies.set(SESSION_COOKIE, token, sessionCookieOptions(request));
  const roleHome = homeFor(user.level);
  let destination = roleHome;
  if (next) {
    const nextPathname = new URL(next, "http://localhost").pathname;
    const allowed = user.level === "Admin" || !isAdminPath(nextPathname);
    if (allowed) destination = next;
  }
  return redirect(destination, 303);
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
