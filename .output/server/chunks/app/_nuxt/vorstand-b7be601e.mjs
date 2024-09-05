import { _ as __nuxt_component_0$1 } from './nuxt-img-6de9df83.mjs';
import __nuxt_component_1 from './Icon-66256364.mjs';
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
import './index-f5fa6d02.mjs';
import '@iconify/vue/dist/offline';
import '@iconify/vue';

const _sfc_main$1 = {
  __name: "OKMember",
  __ssrInlineRender: true,
  props: {
    name: {
      type: String,
      required: true
    },
    role: {
      type: String,
      required: true
    },
    mail: {
      type: String,
      required: true
    },
    img: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtImg = __nuxt_component_0$1;
      const _component_Icon = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(_attrs)}><div class=""><div class="w-52">`);
      _push(ssrRenderComponent(_component_NuxtImg, {
        class: "shadow-2xl",
        src: "/img/ok/" + props.img + ".JPG",
        alt: props.name
      }, null, _parent));
      _push(`</div><div class="ml-1 mt-2 mr-2"><h3 class="text-2xl font-semibold">${ssrInterpolate(props.name)}</h3><span class=""><span class="text-lg">${ssrInterpolate(props.role)}</span><br><span class="text-md">`);
      _push(ssrRenderComponent(_component_Icon, {
        class: "icon-align",
        name: "octicon:mail-16",
        color: "",
        width: "18",
        height: "18"
      }, null, _parent));
      _push(`<span class="ml-2 text-sm">${ssrInterpolate(props.mail)}</span></span></span></div></div></div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/OKMember.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_0 = _sfc_main$1;
const _sfc_main = {
  __name: "vorstand",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Vorstand - Dorfet Neftenbach 2024",
      meta: [
        {
          name: "description",
          content: "Das Organisationskomitee der Dorfet Neftenbach 2024 stellt sich vor."
        }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_OKMember = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-secondary px-16" }, _attrs))}><h1 class="sm:text-lg md:text-3xl font-bold pt-8 ml-6"> Das Organisationskomitee der Dorfet Neftenbach </h1><div class="mx-8 flex place-items-center justify-center mt-16 flex-wrap gap-8">`);
      _push(ssrRenderComponent(_component_OKMember, {
        name: "Toni De Cesaris",
        role: "Pr\xE4sident",
        mail: "presi(\xE4t)dorfetneftenbach.ch",
        img: "Toni"
      }, null, _parent));
      _push(ssrRenderComponent(_component_OKMember, {
        name: "Pascal Schafer",
        role: "Finanzen",
        mail: "finanzen(\xE4t)dorfetneftenbach.ch",
        img: "Pascal"
      }, null, _parent));
      _push(ssrRenderComponent(_component_OKMember, {
        name: "Mich\xE8le G\xFCttinger",
        role: "Administration",
        mail: "admin(\xE4t)dorfetneftenbach.ch",
        img: "Michele"
      }, null, _parent));
      _push(ssrRenderComponent(_component_OKMember, {
        name: "Res V\xF6gele",
        role: "Logistik",
        mail: "logistik(\xE4t)dorfetneftenbach.ch",
        img: "Res"
      }, null, _parent));
      _push(ssrRenderComponent(_component_OKMember, {
        name: "Stefan Schaub",
        role: "Logistik Stv.",
        mail: "logistik.stv(\xE4t)dorfetneftenbach.ch",
        img: "Stefan"
      }, null, _parent));
      _push(ssrRenderComponent(_component_OKMember, {
        name: "Philipp Roger",
        role: "Sicherheit & Verkehr",
        mail: "verkehr(\xE4t)dorfetneftenbach.ch",
        img: "Philipp"
      }, null, _parent));
      _push(ssrRenderComponent(_component_OKMember, {
        name: "Suse Frei",
        role: "Werbung",
        mail: "werbung(\xE4t)dorfetneftenbach.ch",
        img: "Suse"
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/vorstand.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=vorstand-b7be601e.mjs.map
