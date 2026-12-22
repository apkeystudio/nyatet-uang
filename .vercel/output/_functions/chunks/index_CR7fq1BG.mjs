import { e as createComponent, k as renderComponent, l as renderScript, r as renderTemplate, h as createAstro } from './astro/server_CUplVPgS.mjs';
import 'piccolore';

const $$Astro = createAstro();
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const propsStr = JSON.stringify(Astro2.props);
  const paramsStr = JSON.stringify(Astro2.params);
  return renderTemplate`${renderComponent($$result, "vercel-speed-insights", "vercel-speed-insights", { "data-props": propsStr, "data-params": paramsStr, "data-pathname": Astro2.url.pathname })} ${renderScript($$result, "/Volumes/Project/astro/nyatet-uang/node_modules/@vercel/speed-insights/dist/astro/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Volumes/Project/astro/nyatet-uang/node_modules/@vercel/speed-insights/dist/astro/index.astro", void 0);

export { $$Index as $ };
