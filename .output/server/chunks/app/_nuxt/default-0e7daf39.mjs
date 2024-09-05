import { p as publicAssetsURL } from '../../handlers/renderer.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-691e5b50.mjs';
import __nuxt_component_1 from './Icon-66256364.mjs';
import { _ as __nuxt_component_0$1 } from './nuxt-img-6de9df83.mjs';
import { useSSRContext, defineComponent, ref, computed, withCtx, createVNode, unref, createTextVNode, mergeProps } from 'vue';
import { ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrRenderSlot, ssrRenderAttrs } from 'vue/server-renderer';
import { _ as _imports_0 } from './nefti_rockt-7331d2eb.mjs';
import { _ as _export_sfc } from '../server.mjs';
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
import './index-f5fa6d02.mjs';
import '@iconify/vue/dist/offline';
import '@iconify/vue';
import './index-6a088328.mjs';
import 'vue-router';

const _sfc_main$2 = {
  __name: "MainSponsor",
  __ssrInlineRender: true,
  props: {
    name: {
      type: String,
      required: true
    },
    img: {
      type: String,
      required: true
    },
    link: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtImg = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-64 cursor-pointer" }, _attrs))}><a${ssrRenderAttr("href", props.link)} target="_blank">`);
      _push(ssrRenderComponent(_component_NuxtImg, {
        src: "/img/sponsors/main/" + props.img,
        alt: props.name
      }, null, _parent));
      _push(`</a></div>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/MainSponsor.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_2 = _sfc_main$2;
const _sfc_main$1 = {
  __name: "Sponsor",
  __ssrInlineRender: true,
  props: {
    name: {
      type: String,
      required: true
    },
    img: {
      type: String,
      required: true
    },
    link: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtImg = __nuxt_component_0$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-44 cursor-pointer" }, _attrs))}><a${ssrRenderAttr("href", props.link)} target="_blank">`);
      _push(ssrRenderComponent(_component_NuxtImg, {
        src: "/img/sponsors/normal/" + props.img,
        alt: props.name
      }, null, _parent));
      _push(`</a></div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Sponsor.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_3 = _sfc_main$1;
const _imports_1 = "" + publicAssetsURL("img/okdorfet.svg");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const showMenu = ref(false);
    const transition = computed(() => {
      return showMenu.value ? "animate" : "animate-reverse";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_Icon = __nuxt_component_1;
      const _component_MainSponsor = __nuxt_component_2;
      const _component_Sponsor = __nuxt_component_3;
      _push(`<!--[--><nav class="flex align-middle justify-between bg-primary p-4 md:px-8 items-center drop-shadow-xl" data-v-949af052>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "no-pseudo"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", _imports_0)} class="h-12" data-v-949af052${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                src: _imports_0,
                class: "h-12"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="md:hidden block" data-v-949af052>`);
      if (!unref(showMenu)) {
        _push(ssrRenderComponent(_component_Icon, {
          name: "material-symbols:density-medium-rounded",
          color: "#C0B298",
          size: "32px",
          onClick: ($event) => showMenu.value = !unref(showMenu)
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</span><ul class="md:flex hidden gap-12" data-v-949af052><li class="nav__link" data-v-949af052>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/dorfet24" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Dorfet 2024`);
          } else {
            return [
              createTextVNode("Dorfet 2024")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="nav__link" data-v-949af052>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/vorstand" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`OK`);
          } else {
            return [
              createTextVNode("OK")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="nav__link" data-v-949af052>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/galerie" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Galerie`);
          } else {
            return [
              createTextVNode("Galerie")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li><li class="nav__link" data-v-949af052>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/downloadbereich" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Downloadbereich`);
          } else {
            return [
              createTextVNode("Downloadbereich")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li></ul></nav>`);
      if (unref(showMenu)) {
        _push(`<span class="top-0 fixed grid place-items-center min-h-full z-50 min-w-full" data-v-949af052>`);
        if (unref(showMenu)) {
          _push(ssrRenderComponent(_component_Icon, {
            name: "material-symbols:close-rounded",
            color: "#1C4654",
            size: "32px",
            class: "absolute top-6 right-6 z-20",
            onClick: ($event) => showMenu.value = !unref(showMenu)
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="${ssrRenderClass([unref(transition), "absolute bg-secondary top-4 w-12 h-12 right-4 rounded-full z-0"])}" data-v-949af052></span><ul class="flex flex-col gap-12 items-center z-10" data-v-949af052><li class="nav__link__mobile" data-v-949af052>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/dorfet24",
          onClick: ($event) => showMenu.value = !unref(showMenu)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Dorfet 2024`);
            } else {
              return [
                createTextVNode("Dorfet 2024")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><li class="nav__link__mobile" data-v-949af052>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/vorstand",
          onClick: ($event) => showMenu.value = !unref(showMenu)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`OK`);
            } else {
              return [
                createTextVNode("OK")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><li class="nav__link__mobile" data-v-949af052>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/galerie",
          onClick: ($event) => showMenu.value = !unref(showMenu)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Galerie`);
            } else {
              return [
                createTextVNode("Galerie")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li><li class="nav__link__mobile" data-v-949af052>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/downloadbereich",
          onClick: ($event) => showMenu.value = !unref(showMenu)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Downloadbereich`);
            } else {
              return [
                createTextVNode("Downloadbereich")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</li></ul></span>`);
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`<div class="bg-secondary pb-16 px-16" data-v-949af052><span class="flex flex-wrap justify-center p-4 gap-8 items-center" data-v-949af052><img${ssrRenderAttr("src", _imports_1)} class="h-44" alt="" data-v-949af052><span class="text-3xl osm:text-2xl font-semibold" data-v-949af052>Verein OK Dorfet Neftenbach</span></span><span class="flex justify-center text-2xl osm:text-lg mb-4" data-v-949af052>mit der Unterst\xFCtzung von</span><span class="" data-v-949af052><span class="flex justify-center font-bold text-5xl osm:text-lg mb-8" data-v-949af052>Hauptsponsoren</span></span><span class="m-8" data-v-949af052><span class="flex justify-center flex-wrap gap-8 items-center mb-8" data-v-949af052>`);
      _push(ssrRenderComponent(_component_MainSponsor, {
        name: "Appenzeller Bier",
        img: "AppenzellerBier.png",
        link: "https://appenzellerbier.ch/de/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_MainSponsor, {
        name: "Der Landbote",
        img: "DerLandbote.png",
        link: "https://www.landbote.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_MainSponsor, {
        name: "Friho",
        img: "Friho.png",
        link: "https://www.friho.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_MainSponsor, {
        name: "Gemeinde",
        img: "Gemeinde.png",
        link: "https://www.neftenbach.ch/de/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_MainSponsor, {
        name: "ZLB",
        img: "ZLB.png",
        link: "https://www.zlb.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_MainSponsor, {
        name: "Zwiwo",
        img: "Zwiwo.png",
        link: "https://www.zwiwo.ch/"
      }, null, _parent));
      _push(`</span></span><span class="flex justify-center font-bold text-2xl osm:text-lg mt-8 mb-4" data-v-949af052>Hosting gesponsert von</span><span class="flex justify-center flex-wrap gap-8 items-center" data-v-949af052>`);
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "PBC World",
        img: "PBC.png",
        link: "https://shop.pbcworldag.ch/"
      }, null, _parent));
      _push(`</span><span class="flex justify-center font-bold text-2xl osm:text-lg mt-8" data-v-949af052>weitere Sponsoren</span><span class="mx-8" data-v-949af052><span class="flex justify-center flex-wrap gap-8 items-center" data-v-949af052>`);
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "AlbinM\xFChle",
        img: "AlbinMuehle.png",
        link: "https://www.muehle-transporte.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "AXA Neftenbach",
        img: "AXANeftenbach.png",
        link: "https://www.axa.ch/de/ueber-axa/standorte/agenturen/neftenbach_50002339.html"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "cup&more",
        img: "cupandmore.png",
        link: "https://www.cupandmore.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "Gelhaar",
        img: "gelhaar.png",
        link: "https://www.gehlhaar.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "Heiniger AG",
        img: "heiniger.png",
        link: "https://www.e-heiniger.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "Pneu-Shop Helfenstein",
        img: "Helfenstein.png",
        link: "https://www.pneu-helfenstein.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "IrchelDrogerie",
        img: "IrchelDrogerie.png",
        link: "https://www.e-heiniger.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "dieMobiliar",
        img: "mobiliar.png",
        link: "https://www.mobiliar.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "Moser Gartengestaltung",
        img: "moser.png",
        link: "http://www.moser-gartengestaltung.ch/D/index.php"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "M\xF6kah",
        img: "moekah.png",
        link: "https://moekah.moekah-gruppe.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "NadineSaxer",
        img: "NadineSaxer.png",
        link: "https://www.nadinesaxer.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "NikH\xE4ne",
        img: "NikHaene.png",
        link: "https://nikhaene.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "roth ger\xFCste",
        img: "rothgerueste.png",
        link: "https://www.rothgerueste.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "Schreinerei Gaull",
        img: "Schreinerei_Gaull.png",
        link: "https://www.schreinereigaull.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "Sprenger S\xF6hne AG",
        img: "sprenger.png",
        link: "https://www.sprenger-soehne.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "St\xE4hli Haustechnik AG",
        img: "Staehli.png",
        link: "https://www.staehli-haustechnik.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "Toni Food",
        img: "ToniFood.png",
        link: "https://tonifood.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "Weingut zum Frohof",
        img: "WeingutFrohof.jpg",
        link: "https://www.frohhof.ch/"
      }, null, _parent));
      _push(ssrRenderComponent(_component_Sponsor, {
        name: "Zanolla AG",
        img: "Zanolla.png",
        link: "https://zanollaag.ch/"
      }, null, _parent));
      _push(`</span></span></div><!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-949af052"]]);

export { _default as default };
//# sourceMappingURL=default-0e7daf39.mjs.map
