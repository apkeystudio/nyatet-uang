import { i as isSameOriginRequest, S as SESSION_COOKIE, d as destroySessionByToken } from '../../../chunks/auth_IPnGz9JB.mjs';
export { renderers } from '../../../renderers.mjs';

const POST = async ({ request, cookies, redirect }) => {
  if (!isSameOriginRequest(request)) {
    return new Response("Forbidden", { status: 403 });
  }
  const token = cookies.get(SESSION_COOKIE)?.value;
  await destroySessionByToken(token);
  cookies.delete(SESSION_COOKIE, { path: "/" });
  return redirect("/login", 303);
};
const GET = () => new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
