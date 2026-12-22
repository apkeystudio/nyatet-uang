import { b as jsonError, j as jsonResponse } from '../../../chunks/api_qA4Ufplh.mjs';
export { renderers } from '../../../renderers.mjs';

const GET = async ({ locals }) => {
  if (!locals.user) return jsonError("Unauthorized", 401);
  return jsonResponse({ key: process.env.PUSHER_APP_KEY, cluster: process.env.PUSHER_APP_CLUSTER, channel: "nyatet-uang-public" });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
