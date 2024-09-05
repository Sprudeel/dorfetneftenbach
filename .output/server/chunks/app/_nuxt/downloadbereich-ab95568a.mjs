import { mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { u as useHead } from './index-6a088328.mjs';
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

const _sfc_main$1 = {
  __name: "DownloadItem",
  __ssrInlineRender: true,
  props: {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    link: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<a${ssrRenderAttrs(mergeProps({
        class: "osm:w-full ms:px-12 text-2xl font-sans cursor-pointer text-center rounded-md text-white bg-primary m-2 p-2",
        href: "/files/" + __props.link,
        target: "_blank",
        title: __props.description
      }, _attrs))}>${ssrInterpolate(__props.title)}</a>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/DownloadItem.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_0 = _sfc_main$1;
const _sfc_main = {
  __name: "downloadbereich",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Downloadbereich - Dorfet Neftenbach 2024",
      meta: [
        {
          name: "description",
          content: "Alle wichtigen Sachen an einem Ort zum herunterladen."
        }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_DownloadItem = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "p-4 bg-secondary" }, _attrs))}><p class="text-4xl font-semibold my-4">Downloadbereich</p><p class="text-3xl mx-4 my-2">Anmeldeformulare</p><div class="mx-8 lg:mx-16 flex items-center osm:flex-col flex-wrap gap-2">`);
      _push(ssrRenderComponent(_component_DownloadItem, {
        title: "Anmeldung Dorfet 2024",
        description: "Anmeldeformular f\xFCr die Dorfet Neftenbach 2024",
        link: "Anmeldeformular Dorfet Neftenbach_2024.pdf"
      }, null, _parent));
      _push(ssrRenderComponent(_component_DownloadItem, {
        title: "Angaben Festprogramm",
        description: "Formular f\xFCr die Angaben die ins Festprogramm sollen",
        link: "Angaben Festprogramm.pdf"
      }, null, _parent));
      _push(`</div><p class="text-3xl mx-4 my-2">Formulare cup&amp;more</p><div class="mx-8 lg:mx-16 flex items-center osm:flex-col flex-wrap gap-2">`);
      _push(ssrRenderComponent(_component_DownloadItem, {
        title: "Sortiment cup&more",
        description: "Das ganze Sortiment von cup&more",
        link: "Sortiment Cup and More.pdf"
      }, null, _parent));
      _push(ssrRenderComponent(_component_DownloadItem, {
        title: "Bestellformular cup&more",
        description: "Das definitive Bestellformular von cup&more",
        link: "Bestellformular.pdf"
      }, null, _parent));
      _push(ssrRenderComponent(_component_DownloadItem, {
        title: "Merkblatt cup&more",
        description: "Merkblatt zu cup&more",
        link: "Merkblatt.pdf"
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/downloadbereich.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=downloadbereich-ab95568a.mjs.map
