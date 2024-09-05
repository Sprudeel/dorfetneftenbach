import { _ as __nuxt_component_0 } from './nuxt-img-6de9df83.mjs';
import { u as useHead } from './index-6a088328.mjs';
import { mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import '../server.mjs';
import '../../nitro/node-server.mjs';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:buffer';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import 'fs';
import 'path';
import 'ipx';
import 'unhead';
import '@unhead/shared';
import 'vue-router';

const _sfc_main = {
  __name: "galerie",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Galerie - Dorfet Neftenbach 2024",
      meta: [
        {
          name: "description",
          content: "Fotos von der Dorfet Neftenbach 2024"
        }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtImg = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-secondary p-12" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_NuxtImg, { src: "/img/gallery/riesenrad.JPG" }, null, _parent));
      _push(`<p class="text-xl p-4 text-center"> Weitere Fotos werden fortlaufend hier ver\xF6ffentlicht! </p></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/galerie.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=galerie-250a1044.mjs.map
