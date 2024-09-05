import { p as publicAssetsURL } from '../../handlers/renderer.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-691e5b50.mjs';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { ref, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { u as useHead } from './index-6a088328.mjs';
import 'vue-bundle-renderer/runtime';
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
import 'devalue';
import '@unhead/ssr';
import 'unhead';
import '@unhead/shared';
import '../server.mjs';
import 'vue-router';

const _sfc_main$1 = {
  __name: "CountDownNumberMobile",
  __ssrInlineRender: true,
  props: {
    number: {
      required: true
    },
    description: {
      required: true
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(_attrs)}><p class="ms:text-5xl osm:text-3xl font-bold text-accent text-center">${ssrInterpolate(__props.number)}</p><p class="text-white ms:text-xl osm:text-sm text-center">${ssrInterpolate(__props.description)}</p></span>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CountDownNumberMobile.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = _sfc_main$1;
const _imports_0 = "" + publicAssetsURL("img/dorfet24.png");
const _sfc_main = {
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Dorfet Neftenbach 2024",
      meta: [
        {
          name: "description",
          content: "Die Dorfet Neftenbach geht in die n\xE4chste Runde. Vom 24. bis 26. Mai 2024 lassen wir die Feststimmung steigen!"
        }
      ]
    });
    var countdown_done = ref(false);
    var days = ref("...");
    var hours = ref("...");
    var minutes = ref("...");
    var seconds = ref("...");
    let countDownDate = (/* @__PURE__ */ new Date("May 24, 2024 18:00:00")).getTime();
    setInterval(() => {
      let now = (/* @__PURE__ */ new Date()).getTime();
      let distance = countDownDate - now;
      days.value = Math.floor(distance / (1e3 * 60 * 60 * 24));
      hours.value = Math.floor(
        distance % (1e3 * 60 * 60 * 24) / (1e3 * 60 * 60)
      );
      minutes.value = Math.floor(distance % (1e3 * 60 * 60) / (1e3 * 60));
      seconds.value = Math.floor(distance % (1e3 * 60) / 1e3);
      if (distance < 0) {
        countdown_done = true;
      }
    }, 1e3);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_CountDownNumberMobile = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex justify-center bg-[#1C4654] py-8" }, _attrs))}>`);
      if (unref(countdown_done)) {
        _push(`<div class="flex flex-col items-center"><img${ssrRenderAttr("src", _imports_0)} class="w-2/5 mx-auto"><span class="text-accent text-4xl font-bold text-center">Die Dorfet hat begonnen! </span><span class="text-accent text-2xl font-bold mt-2">auf zum </span>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "dorfet24",
          class: "text-white font-bold text-4xl py-3 px-4 m-4 bg-accent rounded-lg"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Festprogramm `);
            } else {
              return [
                createTextVNode(" Festprogramm ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (!unref(countdown_done)) {
        _push(`<span class="hidden md:block"><div class="flex flex-wrap gap-8"><span class="self-center w-2/4 shrink-0"><img${ssrRenderAttr("src", _imports_0)} class="shrink-0"></span><span class="self-center w-1/3 relative"><p class="text-white text-2xl mb-2">Noch</p><p class="my-8"><span class="countdown-number">${ssrInterpolate(unref(days))}</span><span class="countdown-text"> Tage </span></p><p class="my-8"><span class="countdown-number">${ssrInterpolate(unref(hours))}</span><span class="countdown-text"> Stunden </span></p><p class="my-8"><span class="countdown-number">${ssrInterpolate(unref(minutes))}</span><span class="countdown-text"> Minuten </span></p><p class="my-8"><span class="countdown-number">${ssrInterpolate(unref(seconds))}</span><span class="countdown-text"> Sekunden </span></p></span></div></span>`);
      } else {
        _push(`<!---->`);
      }
      if (!unref(countdown_done)) {
        _push(`<span class="md:hidden block"><div class="flex flex-col gap-8"><span class="self-center w-4/5 sm:w-3/4 shrink-0"><img${ssrRenderAttr("src", _imports_0)} class="shrink-0"></span><span class=""><span class="flex gap-4 justify-center">`);
        _push(ssrRenderComponent(_component_CountDownNumberMobile, {
          number: unref(days),
          description: "Tage"
        }, null, _parent));
        _push(`<span class="text-white text-3xl ms:text-5xl">:</span>`);
        _push(ssrRenderComponent(_component_CountDownNumberMobile, {
          number: unref(hours),
          description: "Stunden"
        }, null, _parent));
        _push(`<span class="text-white ms:text-5xl text-3xl">:</span>`);
        _push(ssrRenderComponent(_component_CountDownNumberMobile, {
          number: unref(minutes),
          description: "Minuten"
        }, null, _parent));
        _push(`<span class="text-white ms:text-5xl text-3xl">:</span>`);
        _push(ssrRenderComponent(_component_CountDownNumberMobile, {
          number: unref(seconds),
          description: "Sekunden"
        }, null, _parent));
        _push(`</span></span></div></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-0eeccbfa.mjs.map
