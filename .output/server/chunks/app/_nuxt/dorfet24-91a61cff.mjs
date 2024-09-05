import { p as publicAssetsURL } from '../../handlers/renderer.mjs';
import { useSSRContext, mergeProps, withCtx, createTextVNode, createVNode, defineComponent, unref, openBlock, createBlock, Fragment, renderList, createCommentVNode } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';
import { _ as _export_sfc } from '../server.mjs';
import __nuxt_component_1$2 from './Icon-66256364.mjs';
import { _ as __nuxt_component_0$1 } from './nuxt-img-6de9df83.mjs';
import { _ as __nuxt_component_0$2 } from './nuxt-link-691e5b50.mjs';
import { u as useHead } from './index-6a088328.mjs';
import { _ as _imports_0 } from './nefti_rockt-7331d2eb.mjs';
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
import 'vue-router';
import './index-f5fa6d02.mjs';
import '@iconify/vue/dist/offline';
import '@iconify/vue';

const _sfc_main$6 = {
  __name: "FPBox",
  __ssrInlineRender: true,
  props: {
    col: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: false
    },
    row: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "pt-8 pb-8 font-medium px-8 bg-secondary rounded-md drop-shadow-lg ofp:col-span-2 col-span-" + props.col + " row-span-" + props.row
      }, _attrs))}>`);
      if (props.title) {
        _push(`<h1 class="lg:text-4xl text-2xl pb-4">${ssrInterpolate(props.title)}</h1>`);
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
};
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/FPBox.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const __nuxt_component_0 = _sfc_main$6;
const _sfc_main$5 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
  _push(`<p${ssrRenderAttrs(mergeProps({ class: "text-lg lg:text-2xl mb-4" }, _attrs))}>`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</p>`);
}
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/FPSubtitle.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const __nuxt_component_1$1 = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["ssrRender", _sfc_ssrRender$1]]);
const _sfc_main$4 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<span${ssrRenderAttrs(mergeProps({ class: "text-md lg:text-lg mb-4" }, _attrs))}>`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</span>`);
}
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/FPText.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const __nuxt_component_2$1 = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["ssrRender", _sfc_ssrRender]]);
const _sfc_main$3 = {
  __name: "TDay",
  __ssrInlineRender: true,
  props: {
    day: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative flex py-5 items-center" }, _attrs))}><div class="flex-grow border-t border-gray-700"></div><span class="flex-shrink mx-4 text-gray-700">${ssrInterpolate(props.day)}</span><div class="flex-grow border-t border-gray-700"></div></div>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TDay.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_1 = _sfc_main$3;
const _sfc_main$2 = {
  __name: "TItem",
  __ssrInlineRender: true,
  props: {
    title: {
      type: String,
      required: true
    },
    loc: {
      type: String,
      required: true
    },
    date: {
      type: String,
      required: true
    },
    map: {
      type: String,
      required: true
    },
    today: {
      type: Boolean,
      required: true
    },
    current: {
      type: Boolean,
      required: true
    },
    finished: {
      type: Boolean,
      required: true
    }
  },
  setup(__props) {
    (/* @__PURE__ */ new Date()).getDate();
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      const _component_Icon = __nuxt_component_1$2;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: props.current & __props.today ? "font-bold" : "text-black"
      }, _attrs))} data-v-c2db50c3>`);
      if (!props.finished) {
        _push(`<div class="pb-4" data-v-c2db50c3><div class="md:flex justify-between items-end" data-v-c2db50c3><span class="text-3xl" data-v-c2db50c3>${ssrInterpolate(props.title)}</span><span class="text-2xl cursor-pointer" data-v-c2db50c3><br class="sm:block md:hidden" data-v-c2db50c3>`);
        _push(ssrRenderComponent(_component_Icon, {
          name: "ic:location-on",
          color: "black",
          class: "icon"
        }, null, _parent));
        _push(`${ssrInterpolate(props.loc)}</span></div><div class="text-gray-900" data-v-c2db50c3>${ssrInterpolate(props.date)}</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TItem.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-c2db50c3"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "EventTicker",
  __ssrInlineRender: true,
  setup(__props) {
    const day = (/* @__PURE__ */ new Date()).getDate();
    const hours = (/* @__PURE__ */ new Date()).getHours();
    const minutes = (/* @__PURE__ */ new Date()).getMinutes();
    const clock = hours + ":" + minutes;
    const events = {
      friday: [
        {
          title: "Neuzuz\xFCger Apero",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Freitag, 18:00 - 19:00",
          start: "18:00",
          end: "19:00"
        },
        {
          title: "Alien Bubblegum",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Freitag, 19:00 - 20:30",
          start: "19:00",
          end: "20:30"
        },
        {
          title: "Ginny Loon",
          loc: "Endstation M\xE4nnerriege",
          map: "Endstation M\xE4nnerriege",
          date: "Freitag, 20:00 - 22:00",
          start: "20:00",
          end: "22:00"
        },
        {
          title: "DJ Hubi",
          loc: "Wein-Lounge",
          map: "Wein-Lounge",
          date: "Freitag, 20:00 - 22:00",
          start: "20:00",
          end: "22:00"
        },
        {
          title: "DJ MiB",
          loc: "Wagenschenke",
          map: "Wagenschenke",
          date: "Freitag, 20:00 - 00:00",
          start: "20:00",
          end: "00:00"
        },
        {
          title: "Turnfestparty",
          loc: "Turnerinnen-Bar",
          map: "Turnerinnen-Bar",
          date: "Freitag, 20:00 - 00:00",
          start: "20:00",
          end: "00:00"
        },
        {
          title: "The Crocks",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Freitag, 20:30 - 22:30",
          start: "20:30",
          end: "22:30"
        },
        {
          title: "JDOB",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Freitag, 22:30 - 23:30",
          start: "22:30",
          end: "23:30"
        },
        {
          title: "Ramsal",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Freitag, 23:30 - 01:00",
          start: "23:30",
          end: "00:00"
        }
      ],
      saturday: [
        {
          title: "DJ MiB",
          loc: "Wagenschenke",
          map: "Wagenschenke",
          date: "Freitag, 00:00 - 02:00",
          start: "00:00",
          end: "02:00"
        },
        {
          title: "Ramsal",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 00:00 - 01:00",
          start: "00:00",
          end: "01:00"
        },
        {
          title: "Turnfestparty",
          loc: "Turnerinnen-Bar",
          map: "Turnerinnen-Bar",
          date: "Samstag, 00:00 - 02:00",
          start: "00:00",
          end: "02:00"
        },
        {
          title: "Luca Steam",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 01:00 - 02:00",
          start: "01:00",
          end: "02:00"
        },
        {
          title: "The Blue Sound Rockets",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 12:30 - 13:00",
          start: "12:30",
          end: "13:00"
        },
        {
          title: "Big 6",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 13:00 - 13:30",
          start: "13:00",
          end: "13:30"
        },
        {
          title: "Ruederer",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 14:00 - 15:00",
          start: "14:00",
          end: "15:00"
        },
        {
          title: "Kinderschminken",
          loc: "Die total verr\xFCckte HCN-H\xFCtte",
          map: "Die total verr\xFCckte HCN-H\xFCtte",
          date: "Samstag, 14:00 - 15:00",
          start: "14:00",
          end: "15:00"
        },
        {
          title: "Kirchturmbesteigung & K\xFCgelibahn",
          loc: "Ref. Kirchgemeinde Neft.",
          map: "Ref. Kirchgemeinde Neft.",
          date: "Samstag, 15:15 - 18:18",
          start: "15:15",
          end: "18:18"
        },
        {
          title: "Musik Verein Neftenbach",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 15:45 - 16:45",
          start: "15:45",
          end: "16:45"
        },
        {
          title: "Kleinformation Musik Verein Neftenbach",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 16:45 - 17:15",
          start: "16:45",
          end: "17:15"
        },
        {
          title: "Musica Aurora",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 17:30 - 18:15",
          start: "17:30",
          end: "18:15"
        },
        {
          title: "Iron Enclave",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 19:00 - 20:00",
          start: "19:00",
          end: "20:00"
        },
        {
          title: "Globus und Slash",
          loc: "Wagenschenke",
          map: "Wagenschenke",
          date: "Samstag, 19:00 - 20:00",
          start: "19:00",
          end: "20:00"
        },
        {
          title: "Alex Pezzei",
          loc: "Endstation M\xE4nnerriege",
          map: "Endstation M\xE4nnerriege",
          date: "Samstag, 20:00 - 23:00",
          start: "20:00",
          end: "23:00"
        },
        {
          title: "Jahrzente-Party, 60er - heute",
          loc: "Turnerinnen-Bar",
          map: "Turnerinnen-Bar",
          date: "Samstag, 20:00 - 00:00",
          start: "20:00",
          end: "00:00"
        },
        {
          title: "DJ Hubi",
          loc: "Wein-Lounge",
          map: "Wein-Lounge",
          date: "Samstag, 20:00 - 22:00",
          start: "20:00",
          end: "22:00"
        },
        {
          title: "Gorlami",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 20:45 - 21:45",
          start: "20:45",
          end: "21:45"
        },
        {
          title: "Joad & the sleepy Drummer",
          loc: "Wagenschenke",
          map: "Wagenschenke",
          date: "Samstag, 20:00 - 21:00",
          start: "20:00",
          end: "21:00"
        },
        {
          title: "DJ Pattmeister",
          loc: "Wagenschenke",
          map: "Wagenschenke",
          date: "Samstag, 21:00 - 00:00",
          start: "21:00",
          end: "00:00"
        },
        {
          title: "JDOB",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 22:15 - 23:00",
          start: "22:15",
          end: "23:00"
        },
        {
          title: "LAV x MKEY",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 23:00 - 00:00",
          start: "23:00",
          end: "00:00"
        }
      ],
      sunday: [
        {
          title: "Mike Candys",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 00:00 - 01:00",
          start: "00:00",
          end: "01:00"
        },
        {
          title: "LAV x MKEY",
          loc: "Wagenschenke",
          map: "Wagenschenke",
          date: "Samstag, 00:00 - 04:00",
          start: "00:00",
          end: "04:00"
        },
        {
          title: "Jahrzente-Party, 60er - heute",
          loc: "Turnerinnen-Bar",
          map: "Turnerinnen-Bar",
          date: "Sonntag, 00:00 - 04:00",
          start: "00:00",
          end: "04:00"
        },
        {
          title: "Luca Steam",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 01:00 - 02:00",
          start: "01:00",
          end: "02:00"
        },
        {
          title: "JDOB b2b Luca Steam",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Samstag, 02:30 - 04:00",
          start: "02:30",
          end: "04:00"
        },
        {
          title: "Kirchturmbesteigung & K\xFCgelibahn",
          loc: "Ref. Kirchgemeinde Neft.",
          map: "Ref. Kirchgemeinde Neft.",
          date: "Sonntag, 12:12 - 15:15",
          start: "12:12",
          end: "15:15"
        },
        {
          title: "Her Name Was Claire",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Sonntag, 14:00 - 15:00",
          start: "14:00",
          end: "15:00"
        },
        {
          title: "Kinderschminken",
          loc: "Die total verr\xFCckte HCN-H\xFCtte",
          map: "Die total verr\xFCckte HCN-H\xFCtte",
          date: "Sonntag, 15:00 - 16:00",
          start: "15:00",
          end: "16:00"
        },
        {
          title: "Two and a Half Twins",
          loc: "Mainstage",
          map: "Mainstage",
          date: "Sonntag, 16:00 - 17:00",
          start: "16:00",
          end: "17:00"
        }
      ]
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_FPBox = __nuxt_component_0;
      const _component_TDay = __nuxt_component_1;
      const _component_TItem = __nuxt_component_2;
      _push(ssrRenderComponent(_component_FPBox, mergeProps({
        col: "2",
        row: "1",
        title: "Was geschieht wann?",
        class: "overflow-scroll overflow-x-hidden h-128"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (unref(day) <= 24) {
              _push2(`<div${_scopeId}>`);
              _push2(ssrRenderComponent(_component_TDay, { day: "Freitag" }, null, _parent2, _scopeId));
              _push2(`<!--[-->`);
              ssrRenderList(events.friday, (event) => {
                _push2(ssrRenderComponent(_component_TItem, {
                  title: event.title,
                  loc: event.loc,
                  date: event.date,
                  map: event.map,
                  today: unref(day) == 24 ? true : false,
                  current: event.start <= clock ? true : false,
                  finished: event.end <= clock && unref(day) == 24 ? true : false
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(day) <= 25) {
              _push2(`<div${_scopeId}>`);
              _push2(ssrRenderComponent(_component_TDay, { day: "Samstag" }, null, _parent2, _scopeId));
              _push2(`<!--[-->`);
              ssrRenderList(events.saturday, (event) => {
                _push2(ssrRenderComponent(_component_TItem, {
                  title: event.title,
                  loc: event.loc,
                  date: event.date,
                  map: event.map,
                  today: unref(day) == 25 ? true : false,
                  current: event.start <= clock ? true : false,
                  finished: event.end <= clock && unref(day) == 25 ? true : false
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(day) <= 26) {
              _push2(`<div${_scopeId}>`);
              _push2(ssrRenderComponent(_component_TDay, { day: "Sonntag" }, null, _parent2, _scopeId));
              _push2(`<!--[-->`);
              ssrRenderList(events.sunday, (event) => {
                _push2(ssrRenderComponent(_component_TItem, {
                  title: event.title,
                  loc: event.loc,
                  date: event.date,
                  map: event.map,
                  today: unref(day) == 26 ? true : false,
                  current: event.start <= clock ? true : false,
                  finished: event.end <= clock && unref(day) == 26 ? true : false
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              unref(day) <= 24 ? (openBlock(), createBlock("div", { key: 0 }, [
                createVNode(_component_TDay, { day: "Freitag" }),
                (openBlock(true), createBlock(Fragment, null, renderList(events.friday, (event) => {
                  return openBlock(), createBlock(_component_TItem, {
                    title: event.title,
                    loc: event.loc,
                    date: event.date,
                    map: event.map,
                    today: unref(day) == 24 ? true : false,
                    current: event.start <= clock ? true : false,
                    finished: event.end <= clock && unref(day) == 24 ? true : false
                  }, null, 8, ["title", "loc", "date", "map", "today", "current", "finished"]);
                }), 256))
              ])) : createCommentVNode("", true),
              unref(day) <= 25 ? (openBlock(), createBlock("div", { key: 1 }, [
                createVNode(_component_TDay, { day: "Samstag" }),
                (openBlock(true), createBlock(Fragment, null, renderList(events.saturday, (event) => {
                  return openBlock(), createBlock(_component_TItem, {
                    title: event.title,
                    loc: event.loc,
                    date: event.date,
                    map: event.map,
                    today: unref(day) == 25 ? true : false,
                    current: event.start <= clock ? true : false,
                    finished: event.end <= clock && unref(day) == 25 ? true : false
                  }, null, 8, ["title", "loc", "date", "map", "today", "current", "finished"]);
                }), 256))
              ])) : createCommentVNode("", true),
              unref(day) <= 26 ? (openBlock(), createBlock("div", { key: 2 }, [
                createVNode(_component_TDay, { day: "Sonntag" }),
                (openBlock(true), createBlock(Fragment, null, renderList(events.sunday, (event) => {
                  return openBlock(), createBlock(_component_TItem, {
                    title: event.title,
                    loc: event.loc,
                    date: event.date,
                    map: event.map,
                    today: unref(day) == 26 ? true : false,
                    current: event.start <= clock ? true : false,
                    finished: event.end <= clock && unref(day) == 26 ? true : false
                  }, null, 8, ["title", "loc", "date", "map", "today", "current", "finished"]);
                }), 256))
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/EventTicker.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _imports_1 = "" + publicAssetsURL("img/sponsors/normal/cupandmore.png");
const _imports_2 = "" + publicAssetsURL("img/fp/Zanolla.png");
const _imports_3 = "" + publicAssetsURL("img/fp/Blume.jpg");
const _imports_4 = "" + publicAssetsURL("img/fp/Teufel.jpg");
const _imports_5 = "" + publicAssetsURL("img/fp/Neftiquilter-Logo.png");
const _sfc_main = {
  __name: "dorfet24",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Dorfet Neftenbach 2024",
      meta: [
        {
          name: "description",
          content: "Alle wichtigen Informationen zur Dorfet Neftenbach 2024 auf einen Blick."
        }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_FPBox = __nuxt_component_0;
      const _component_FPSubtitle = __nuxt_component_1$1;
      const _component_FPText = __nuxt_component_2$1;
      const _component_EventTicker = _sfc_main$1;
      const _component_Icon = __nuxt_component_1$2;
      const _component_NuxtImg = __nuxt_component_0$1;
      const _component_NuxtLink = __nuxt_component_0$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bg-primary pt-8" }, _attrs))}><div class="mx-8 flex place-items-center justify-center flex-wrap gap-8"><div class="flex gap-8 pb-8"><span class="w-32 hidden lg:block"><img${ssrRenderAttr("src", _imports_0)}></span><span class="text-accent text-5xl font-bold truncate p-4 self-center">Festprogramm</span></div><br><div class="grid md:grid-cols-2 xl:grid-cols-4 gap-8">`);
      _push(ssrRenderComponent(_component_FPBox, {
        col: "1",
        row: "1",
        title: "Festzeiten"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_FPSubtitle, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Fr 24. Mai 18:00 - 02:00 `);
                } else {
                  return [
                    createTextVNode("Fr 24. Mai 18:00 - 02:00 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_FPSubtitle, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Sa 25. Mai 11:00 - 04:00 `);
                } else {
                  return [
                    createTextVNode("Sa 25. Mai 11:00 - 04:00 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_FPSubtitle, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`So 26. Mai 10:30 - 20:00 `);
                } else {
                  return [
                    createTextVNode("So 26. Mai 10:30 - 20:00 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_FPSubtitle, null, {
                default: withCtx(() => [
                  createTextVNode("Fr 24. Mai 18:00 - 02:00 ")
                ]),
                _: 1
              }),
              createVNode(_component_FPSubtitle, null, {
                default: withCtx(() => [
                  createTextVNode("Sa 25. Mai 11:00 - 04:00 ")
                ]),
                _: 1
              }),
              createVNode(_component_FPSubtitle, null, {
                default: withCtx(() => [
                  createTextVNode("So 26. Mai 10:30 - 20:00 ")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "1",
        row: "1",
        title: "Festb\xFCro",
        class: "xl:hidden"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Die Sanit\xE4t, das Fest- und Fundb\xFCro kann zu den Festzeiten in der MZH Auenrain gefunden werden oder per 079 287 91 34 kontaktiert werden. `);
                } else {
                  return [
                    createTextVNode("Die Sanit\xE4t, das Fest- und Fundb\xFCro kann zu den Festzeiten in der MZH Auenrain gefunden werden oder per 079 287 91 34 kontaktiert werden. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Die Sanit\xE4t, das Fest- und Fundb\xFCro kann zu den Festzeiten in der MZH Auenrain gefunden werden oder per 079 287 91 34 kontaktiert werden. ")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "2",
        row: "1",
        title: "Wiederverwenden statt verschwenden"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="grid md:grid-cols-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, { class: "col-span-2" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Gemeinsam mit cup&amp;more wird an dieser Dorfet ausschliesslich Mehrweggeschirr verwendet. Geniesse wie gewohnt das kulinarische Angebot und bring am Schluss dein Geschirr wieder, um dein Depot zur\xFCck zu erhalten. Lass uns gemeinsam etwas Gutes f\xFCr die Umwelt tun `);
                } else {
                  return [
                    createTextVNode("Gemeinsam mit cup&more wird an dieser Dorfet ausschliesslich Mehrweggeschirr verwendet. Geniesse wie gewohnt das kulinarische Angebot und bring am Schluss dein Geschirr wieder, um dein Depot zur\xFCck zu erhalten. Lass uns gemeinsam etwas Gutes f\xFCr die Umwelt tun ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<img class="w-48 mx-auto self-center"${ssrRenderAttr("src", _imports_1)} alt=""${_scopeId}></div>`);
          } else {
            return [
              createVNode("div", { class: "grid md:grid-cols-3" }, [
                createVNode(_component_FPText, { class: "col-span-2" }, {
                  default: withCtx(() => [
                    createTextVNode("Gemeinsam mit cup&more wird an dieser Dorfet ausschliesslich Mehrweggeschirr verwendet. Geniesse wie gewohnt das kulinarische Angebot und bring am Schluss dein Geschirr wieder, um dein Depot zur\xFCck zu erhalten. Lass uns gemeinsam etwas Gutes f\xFCr die Umwelt tun ")
                  ]),
                  _: 1
                }),
                createVNode("img", {
                  class: "w-48 mx-auto self-center",
                  src: _imports_1,
                  alt: ""
                })
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "1",
        row: "1",
        title: "Festb\xFCro",
        class: "hidden xl:block"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Die Sanit\xE4t, das Fest- und Fundb\xFCro kann zu den Festzeiten in der MZH Auenrain gefunden werden oder per 079 287 91 34 kontaktiert werden. `);
                } else {
                  return [
                    createTextVNode("Die Sanit\xE4t, das Fest- und Fundb\xFCro kann zu den Festzeiten in der MZH Auenrain gefunden werden oder per 079 287 91 34 kontaktiert werden. ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Die Sanit\xE4t, das Fest- und Fundb\xFCro kann zu den Festzeiten in der MZH Auenrain gefunden werden oder per 079 287 91 34 kontaktiert werden. ")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "2",
        row: "1",
        title: "Festkarte"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Neu gibt es zus\xE4tzlich zum physischen Festplan noch eine digitale Version. Mit Livestandort und Suchfunktion l\xE4sst sich nun alles ganz einfach finden! `);
                } else {
                  return [
                    createTextVNode("Neu gibt es zus\xE4tzlich zum physischen Festplan noch eine digitale Version. Mit Livestandort und Suchfunktion l\xE4sst sich nun alles ganz einfach finden! ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<a href="https://map.dorfetneftenbach.ch/" target="_blank" class=""${_scopeId}><iframe src="https://map.dorfetneftenbach.ch/" frameborder="0" class="w-full h-96 pt-4 pointer-events-none"${_scopeId}></iframe></a>`);
          } else {
            return [
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Neu gibt es zus\xE4tzlich zum physischen Festplan noch eine digitale Version. Mit Livestandort und Suchfunktion l\xE4sst sich nun alles ganz einfach finden! ")
                ]),
                _: 1
              }),
              createVNode("a", {
                href: "https://map.dorfetneftenbach.ch/",
                target: "_blank",
                class: ""
              }, [
                createVNode("iframe", {
                  src: "https://map.dorfetneftenbach.ch/",
                  frameborder: "0",
                  class: "w-full h-96 pt-4 pointer-events-none"
                })
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_EventTicker, null, null, _parent));
      _push(`</div><span class="self-center text-accent text-5xl pb-8 font-bold">Nice to Know</span></div><div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mx-8 pb-16">`);
      _push(ssrRenderComponent(_component_FPBox, {
        col: "1",
        row: "1",
        title: "",
        class: "md:order-1 xl:order-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", _imports_2)} alt=""${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPSubtitle, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Gratis Chilbi f\xFCr Kinder`);
                } else {
                  return [
                    createTextVNode("Gratis Chilbi f\xFCr Kinder")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Speziell f\xFCr unsere kleinen G\xE4ste fahren s\xE4mtliche Bahnen* auf dem Festareal am <br${_scopeId2}><span class="font-bold"${_scopeId2}>So, 26. Mai von 10.30 - 11.00 gratis! </span><br${_scopeId2}> Herzlichen Dank f\xFCr diese grossz\xFCgige Geste! <br${_scopeId2}> <br${_scopeId2}> *ausgenommen Riesenrad `);
                } else {
                  return [
                    createTextVNode(" Speziell f\xFCr unsere kleinen G\xE4ste fahren s\xE4mtliche Bahnen* auf dem Festareal am "),
                    createVNode("br"),
                    createVNode("span", { class: "font-bold" }, "So, 26. Mai von 10.30 - 11.00 gratis! "),
                    createVNode("br"),
                    createTextVNode(" Herzlichen Dank f\xFCr diese grossz\xFCgige Geste! "),
                    createVNode("br"),
                    createTextVNode(),
                    createVNode("br"),
                    createTextVNode(" *ausgenommen Riesenrad ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode("img", {
                src: _imports_2,
                alt: ""
              }),
              createVNode(_component_FPSubtitle, null, {
                default: withCtx(() => [
                  createTextVNode("Gratis Chilbi f\xFCr Kinder")
                ]),
                _: 1
              }),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode(" Speziell f\xFCr unsere kleinen G\xE4ste fahren s\xE4mtliche Bahnen* auf dem Festareal am "),
                  createVNode("br"),
                  createVNode("span", { class: "font-bold" }, "So, 26. Mai von 10.30 - 11.00 gratis! "),
                  createVNode("br"),
                  createTextVNode(" Herzlichen Dank f\xFCr diese grossz\xFCgige Geste! "),
                  createVNode("br"),
                  createTextVNode(),
                  createVNode("br"),
                  createTextVNode(" *ausgenommen Riesenrad ")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "2",
        row: "1",
        title: "Extra Busfahrten",
        class: "relative md:order-3 xl:order-2"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Icon, {
              name: "mdi:bus",
              color: "black",
              size: "48",
              class: "absolute top-8 right-8"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_FPSubtitle, { class: "mt-6" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Extrakurs: Neftenbach - Riet - Aesch - Hettlingen`);
                } else {
                  return [
                    createTextVNode("Extrakurs: Neftenbach - Riet - Aesch - Hettlingen")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Fr 24. Mai: ab Neftenbach, alte Post: \u2003 <span class="font-bold"${_scopeId2}>23:35 \u2003 00:35 \u2003 01:35</span>`);
                } else {
                  return [
                    createTextVNode(" Fr 24. Mai: ab Neftenbach, alte Post: \u2003 "),
                    createVNode("span", { class: "font-bold" }, "23:35 \u2003 00:35 \u2003 01:35")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Sa 25. Mai: ab Neftenbach, alte Post: \u2003 <span class="font-bold"${_scopeId2}>23:35 \u2003 00:35 \u2003 01:35 \u2003 02:35</span>`);
                } else {
                  return [
                    createTextVNode(" Sa 25. Mai: ab Neftenbach, alte Post: \u2003 "),
                    createVNode("span", { class: "font-bold" }, "23:35 \u2003 00:35 \u2003 01:35 \u2003 02:35")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_FPSubtitle, { class: "mt-8" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Extrakurs: Neftenbach - W\xFClflingen - Winterthur HB`);
                } else {
                  return [
                    createTextVNode("Extrakurs: Neftenbach - W\xFClflingen - Winterthur HB")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Fr 24. Mai: ab Neftenbach, alte Post: \u2003 <span class="font-bold"${_scopeId2}>01:00 \u2003 02:00</span>`);
                } else {
                  return [
                    createTextVNode(" Fr 24. Mai: ab Neftenbach, alte Post: \u2003 "),
                    createVNode("span", { class: "font-bold" }, "01:00 \u2003 02:00")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Sa 25. Mai: ab Neftenbach, alte Post: \u2003 <span class="font-bold"${_scopeId2}>01:00 \u2003 02:00 \u2003 03:00</span>`);
                } else {
                  return [
                    createTextVNode(" Sa 25. Mai: ab Neftenbach, alte Post: \u2003 "),
                    createVNode("span", { class: "font-bold" }, "01:00 \u2003 02:00 \u2003 03:00")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Icon, {
                name: "mdi:bus",
                color: "black",
                size: "48",
                class: "absolute top-8 right-8"
              }),
              createVNode(_component_FPSubtitle, { class: "mt-6" }, {
                default: withCtx(() => [
                  createTextVNode("Extrakurs: Neftenbach - Riet - Aesch - Hettlingen")
                ]),
                _: 1
              }),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode(" Fr 24. Mai: ab Neftenbach, alte Post: \u2003 "),
                  createVNode("span", { class: "font-bold" }, "23:35 \u2003 00:35 \u2003 01:35")
                ]),
                _: 1
              }),
              createVNode("br"),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode(" Sa 25. Mai: ab Neftenbach, alte Post: \u2003 "),
                  createVNode("span", { class: "font-bold" }, "23:35 \u2003 00:35 \u2003 01:35 \u2003 02:35")
                ]),
                _: 1
              }),
              createVNode(_component_FPSubtitle, { class: "mt-8" }, {
                default: withCtx(() => [
                  createTextVNode("Extrakurs: Neftenbach - W\xFClflingen - Winterthur HB")
                ]),
                _: 1
              }),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode(" Fr 24. Mai: ab Neftenbach, alte Post: \u2003 "),
                  createVNode("span", { class: "font-bold" }, "01:00 \u2003 02:00")
                ]),
                _: 1
              }),
              createVNode("br"),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode(" Sa 25. Mai: ab Neftenbach, alte Post: \u2003 "),
                  createVNode("span", { class: "font-bold" }, "01:00 \u2003 02:00 \u2003 03:00")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "1",
        row: "2",
        title: "Chasperlitheater",
        class: "relative md:row-span-3 xl:row-span-2 md:order-4 xl:order-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Chasperellas spielen an unserer Dorfet in Neftenbach f\xFCr unese kleinen Festbesucher und Festbesucherinnen zwei Chasperlitheater`);
                } else {
                  return [
                    createTextVNode("Chasperellas spielen an unserer Dorfet in Neftenbach f\xFCr unese kleinen Festbesucher und Festbesucherinnen zwei Chasperlitheater")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<hr class="my-4"${_scopeId}><img${ssrRenderAttr("src", _imports_3)} class="w-48 mx-auto" alt=""${_scopeId}><div class="mx-auto text-center"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, { class: "font-bold" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`D\xE4 Chasperli und Zauberblueme`);
                } else {
                  return [
                    createTextVNode("D\xE4 Chasperli und Zauberblueme")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Samstag 14.00 Uhr und 16.00 Uhr`);
                } else {
                  return [
                    createTextVNode("Samstag 14.00 Uhr und 16.00 Uhr")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><hr class="my-4"${_scopeId}><img${ssrRenderAttr("src", _imports_4)} class="w-48 mx-auto" alt=""${_scopeId}><div class="mx-auto text-center"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, { class: "font-bold" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`D\xE4 T\xFC\xFCfel Luuspelz und s&#39;Pilzfrauel`);
                } else {
                  return [
                    createTextVNode("D\xE4 T\xFC\xFCfel Luuspelz und s'Pilzfrauel")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Sonntag 14.00 Uhr und 16.00 Uhr`);
                } else {
                  return [
                    createTextVNode("Sonntag 14.00 Uhr und 16.00 Uhr")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><hr class="my-4"${_scopeId}><div class="mx-auto text-center"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, { class: "font-bold" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "ic:location-on",
                    color: "black",
                    class: "icon"
                  }, null, _parent3, _scopeId2));
                  _push3(` Turnhalle Drei Linden`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "ic:location-on",
                      color: "black",
                      class: "icon"
                    }),
                    createTextVNode(" Turnhalle Drei Linden")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, { class: "font-bold" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "humbleicons:money",
                    color: "black",
                    class: "icon"
                  }, null, _parent3, _scopeId2));
                  _push3(` CHF 5.00 pro Person`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "humbleicons:money",
                      color: "black",
                      class: "icon"
                    }),
                    createTextVNode(" CHF 5.00 pro Person")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Kein Vorverkauf, freie Platzwahl Das Kasperlist\xFCck dauert ca. 25 min`);
                } else {
                  return [
                    createTextVNode("Kein Vorverkauf, freie Platzwahl Das Kasperlist\xFCck dauert ca. 25 min")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Chasperellas spielen an unserer Dorfet in Neftenbach f\xFCr unese kleinen Festbesucher und Festbesucherinnen zwei Chasperlitheater")
                ]),
                _: 1
              }),
              createVNode("hr", { class: "my-4" }),
              createVNode("img", {
                src: _imports_3,
                class: "w-48 mx-auto",
                alt: ""
              }),
              createVNode("div", { class: "mx-auto text-center" }, [
                createVNode(_component_FPText, { class: "font-bold" }, {
                  default: withCtx(() => [
                    createTextVNode("D\xE4 Chasperli und Zauberblueme")
                  ]),
                  _: 1
                }),
                createVNode("br"),
                createVNode(_component_FPText, null, {
                  default: withCtx(() => [
                    createTextVNode("Samstag 14.00 Uhr und 16.00 Uhr")
                  ]),
                  _: 1
                })
              ]),
              createVNode("hr", { class: "my-4" }),
              createVNode("img", {
                src: _imports_4,
                class: "w-48 mx-auto",
                alt: ""
              }),
              createVNode("div", { class: "mx-auto text-center" }, [
                createVNode(_component_FPText, { class: "font-bold" }, {
                  default: withCtx(() => [
                    createTextVNode("D\xE4 T\xFC\xFCfel Luuspelz und s'Pilzfrauel")
                  ]),
                  _: 1
                }),
                createVNode("br"),
                createVNode(_component_FPText, null, {
                  default: withCtx(() => [
                    createTextVNode("Sonntag 14.00 Uhr und 16.00 Uhr")
                  ]),
                  _: 1
                })
              ]),
              createVNode("hr", { class: "my-4" }),
              createVNode("div", { class: "mx-auto text-center" }, [
                createVNode(_component_FPText, { class: "font-bold" }, {
                  default: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: "ic:location-on",
                      color: "black",
                      class: "icon"
                    }),
                    createTextVNode(" Turnhalle Drei Linden")
                  ]),
                  _: 1
                }),
                createVNode("br"),
                createVNode(_component_FPText, { class: "font-bold" }, {
                  default: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: "humbleicons:money",
                      color: "black",
                      class: "icon"
                    }),
                    createTextVNode(" CHF 5.00 pro Person")
                  ]),
                  _: 1
                }),
                createVNode("br"),
                createVNode(_component_FPText, null, {
                  default: withCtx(() => [
                    createTextVNode("Kein Vorverkauf, freie Platzwahl Das Kasperlist\xFCck dauert ca. 25 min")
                  ]),
                  _: 1
                })
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "2",
        row: "1",
        title: "Ausstellung Neftiquilter",
        class: "relative md:order-8 xl:order-4 xl:row-span-1"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img${ssrRenderAttr("src", _imports_5)} class="absolute w-32 right-5 bottom-5" alt=""${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Lassen Sie sich von den \xFCppigen Farben und den phantasievollen Formen unserer textilen Kunstwerke begeistern. Wir zeigen neben der Hauptausstellung zwei Sonderschauen zu bestimmten Themen.`);
                } else {
                  return [
                    createTextVNode("Lassen Sie sich von den \xFCppigen Farben und den phantasievollen Formen unserer textilen Kunstwerke begeistern. Wir zeigen neben der Hauptausstellung zwei Sonderschauen zu bestimmten Themen.")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}><br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Auch dieses Mal k\xF6nnen Sie wieder eine Quiltdecke gewinnen. Besuchen Sie unsere Ausstellung und mit etwas Gl\xFCck geh\xF6rt dieses sch\xF6ne Werk Ihnen.`);
                } else {
                  return [
                    createTextVNode("Auch dieses Mal k\xF6nnen Sie wieder eine Quiltdecke gewinnen. Besuchen Sie unsere Ausstellung und mit etwas Gl\xFCck geh\xF6rt dieses sch\xF6ne Werk Ihnen.")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}><br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Die Ausstellung mit einer Kaffee-Ecke findet wieder in der Mehrzweckhalle Auenrain im Primarschulhaus statt.`);
                } else {
                  return [
                    createTextVNode("Die Ausstellung mit einer Kaffee-Ecke findet wieder in der Mehrzweckhalle Auenrain im Primarschulhaus statt.")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}><br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Unsere \xD6ffnungszeiten sind: <br${_scopeId2}> Freitag 18:00 - 22:00 Uhr <br${_scopeId2}> Samstag 11:00 - 22:00 Uhr <br${_scopeId2}> Sonntag 10:30 - 18:00 Uhr`);
                } else {
                  return [
                    createTextVNode("Unsere \xD6ffnungszeiten sind: "),
                    createVNode("br"),
                    createTextVNode(" Freitag 18:00 - 22:00 Uhr "),
                    createVNode("br"),
                    createTextVNode(" Samstag 11:00 - 22:00 Uhr "),
                    createVNode("br"),
                    createTextVNode(" Sonntag 10:30 - 18:00 Uhr")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode("img", {
                src: _imports_5,
                class: "absolute w-32 right-5 bottom-5",
                alt: ""
              }),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Lassen Sie sich von den \xFCppigen Farben und den phantasievollen Formen unserer textilen Kunstwerke begeistern. Wir zeigen neben der Hauptausstellung zwei Sonderschauen zu bestimmten Themen.")
                ]),
                _: 1
              }),
              createVNode("br"),
              createVNode("br"),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Auch dieses Mal k\xF6nnen Sie wieder eine Quiltdecke gewinnen. Besuchen Sie unsere Ausstellung und mit etwas Gl\xFCck geh\xF6rt dieses sch\xF6ne Werk Ihnen.")
                ]),
                _: 1
              }),
              createVNode("br"),
              createVNode("br"),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Die Ausstellung mit einer Kaffee-Ecke findet wieder in der Mehrzweckhalle Auenrain im Primarschulhaus statt.")
                ]),
                _: 1
              }),
              createVNode("br"),
              createVNode("br"),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Unsere \xD6ffnungszeiten sind: "),
                  createVNode("br"),
                  createTextVNode(" Freitag 18:00 - 22:00 Uhr "),
                  createVNode("br"),
                  createTextVNode(" Samstag 11:00 - 22:00 Uhr "),
                  createVNode("br"),
                  createTextVNode(" Sonntag 10:30 - 18:00 Uhr")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "1",
        row: "2",
        title: '"Die Kugel rollt..."',
        class: "relative md:order-5 xl:row-span-2 xl:order-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Sonntag 26. Mai <br${_scopeId2}> \xD6kumenischer Dorfet-Gottesdienst <br${_scopeId2}> Beginn: 10.00 Uhr Kirchenplatz, bei Regen in der Kirche`);
                } else {
                  return [
                    createTextVNode("Sonntag 26. Mai "),
                    createVNode("br"),
                    createTextVNode(" \xD6kumenischer Dorfet-Gottesdienst "),
                    createVNode("br"),
                    createTextVNode(" Beginn: 10.00 Uhr Kirchenplatz, bei Regen in der Kirche")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}><br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Im Normalfall rollt die Kugel des Lebens. Manchmal rollt die Kugel aber nicht oder f\xE4llt aus der Bahn. Wie gestalten wir unser buntes Leben?`);
                } else {
                  return [
                    createTextVNode("Im Normalfall rollt die Kugel des Lebens. Manchmal rollt die Kugel aber nicht oder f\xE4llt aus der Bahn. Wie gestalten wir unser buntes Leben?")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}><br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Der \xF6kumenische Gottesdienst wird geleitet von Pfarrerin Barbara von Arburg und Pfarrer Andreas Goerlich, reformierte Kirche Neftenbach, Carolin Suhling, katholische Kirche und Pastor Wilf Gasser, Mosaikkirche. Musikalische Unterst\xFCtzung durch die Band der Mosaikkirche.`);
                } else {
                  return [
                    createTextVNode("Der \xF6kumenische Gottesdienst wird geleitet von Pfarrerin Barbara von Arburg und Pfarrer Andreas Goerlich, reformierte Kirche Neftenbach, Carolin Suhling, katholische Kirche und Pastor Wilf Gasser, Mosaikkirche. Musikalische Unterst\xFCtzung durch die Band der Mosaikkirche.")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}><br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Wir freuen uns auf viele Besucher.`);
                } else {
                  return [
                    createTextVNode("Wir freuen uns auf viele Besucher.")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtImg, {
              src: "/img/fp/kirche.png",
              class: "w-32 mx-auto",
              alt: "Kirchenlogo"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Sonntag 26. Mai "),
                  createVNode("br"),
                  createTextVNode(" \xD6kumenischer Dorfet-Gottesdienst "),
                  createVNode("br"),
                  createTextVNode(" Beginn: 10.00 Uhr Kirchenplatz, bei Regen in der Kirche")
                ]),
                _: 1
              }),
              createVNode("br"),
              createVNode("br"),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Im Normalfall rollt die Kugel des Lebens. Manchmal rollt die Kugel aber nicht oder f\xE4llt aus der Bahn. Wie gestalten wir unser buntes Leben?")
                ]),
                _: 1
              }),
              createVNode("br"),
              createVNode("br"),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Der \xF6kumenische Gottesdienst wird geleitet von Pfarrerin Barbara von Arburg und Pfarrer Andreas Goerlich, reformierte Kirche Neftenbach, Carolin Suhling, katholische Kirche und Pastor Wilf Gasser, Mosaikkirche. Musikalische Unterst\xFCtzung durch die Band der Mosaikkirche.")
                ]),
                _: 1
              }),
              createVNode("br"),
              createVNode("br"),
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Wir freuen uns auf viele Besucher.")
                ]),
                _: 1
              }),
              createVNode("br"),
              createVNode(_component_NuxtImg, {
                src: "/img/fp/kirche.png",
                class: "w-32 mx-auto",
                alt: "Kirchenlogo"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "1",
        row: "1",
        title: "Jugendschutz",
        class: "md:order-9 md:col-span-1 xl:row-span-1 xl:col-span-1 xl:order-9"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<p class="text-sm"${_scopeId}> Die Organisatoren haben sich verpflichtet, Kinder und Jugendliche vor Alkoholmissbrauch zu sch\xFCtzen. Anstelle einer aufw\xE4ndigen Ausweis- kontrolle k\xF6nnen sich die Jugendlichen bei allen Festwirtschaften einmal ausweisen und erhalten einen farbigen Festb\xE4ndel. F\xFCr die Festwirtschaftsbetreiber ist es somit einfacher, die Jugendlichen stufengerecht zu bewirten, d.h. Bier und Wein ab Geburtsdatum 24. Mai 2008 und Alkoholkonsum auf eigene Ver- antwortung ab Geburtsdatum 24. Mai 2006. </p>`);
          } else {
            return [
              createVNode("p", { class: "text-sm" }, " Die Organisatoren haben sich verpflichtet, Kinder und Jugendliche vor Alkoholmissbrauch zu sch\xFCtzen. Anstelle einer aufw\xE4ndigen Ausweis- kontrolle k\xF6nnen sich die Jugendlichen bei allen Festwirtschaften einmal ausweisen und erhalten einen farbigen Festb\xE4ndel. F\xFCr die Festwirtschaftsbetreiber ist es somit einfacher, die Jugendlichen stufengerecht zu bewirten, d.h. Bier und Wein ab Geburtsdatum 24. Mai 2008 und Alkoholkonsum auf eigene Ver- antwortung ab Geburtsdatum 24. Mai 2006. ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "1",
        row: "1",
        title: "Riesenrad",
        class: "md:order-2 md:col-span-1 xl:row-span-1 xl:col-span-1 xl:order-5"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Schon gewusst? An der Dorfet Neftenbach steht das gr\xF6sste Riesenrad der Schweiz!`);
                } else {
                  return [
                    createTextVNode("Schon gewusst? An der Dorfet Neftenbach steht das gr\xF6sste Riesenrad der Schweiz!")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_NuxtImg, {
              src: "/img/fp/riesenrad.JPG",
              alt: "",
              class: "mt-4"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Schon gewusst? An der Dorfet Neftenbach steht das gr\xF6sste Riesenrad der Schweiz!")
                ]),
                _: 1
              }),
              createVNode(_component_NuxtImg, {
                src: "/img/fp/riesenrad.JPG",
                alt: "",
                class: "mt-4"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_FPBox, {
        col: "1",
        row: "2",
        title: "Soziale Medien",
        class: "relative md:order-6 xl:order-8"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_FPText, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Folge uns neu auch auf Instagram und Facebook, um nichts mehr zu verpassen!`);
                } else {
                  return [
                    createTextVNode("Folge uns neu auch auf Instagram und Facebook, um nichts mehr zu verpassen!")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<br${_scopeId}><br${_scopeId}><div${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, { class: "flex items-center justify-center" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "cib:instagram",
                    class: "icon",
                    size: "24"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span${_scopeId2}>\u2003 `);
                  _push3(ssrRenderComponent(_component_NuxtLink, { to: "https://www.instagram.com/dorfetneftenbach/" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`@dorfetneftenbach`);
                      } else {
                        return [
                          createTextVNode("@dorfetneftenbach")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</span>`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "cib:instagram",
                      class: "icon",
                      size: "24"
                    }),
                    createVNode("span", null, [
                      createTextVNode("\u2003 "),
                      createVNode(_component_NuxtLink, { to: "https://www.instagram.com/dorfetneftenbach/" }, {
                        default: withCtx(() => [
                          createTextVNode("@dorfetneftenbach")
                        ]),
                        _: 1
                      })
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><br${_scopeId}><div${_scopeId}>`);
            _push2(ssrRenderComponent(_component_FPText, { class: "flex items-center justify-center" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_Icon, {
                    name: "cib:facebook",
                    class: "icon",
                    size: "24"
                  }, null, _parent3, _scopeId2));
                  _push3(`<span${_scopeId2}>\u2003 `);
                  _push3(ssrRenderComponent(_component_NuxtLink, { to: "https://www.facebook.com/profile.php?id=61557693222085" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`Dorfet Neftenbach`);
                      } else {
                        return [
                          createTextVNode("Dorfet Neftenbach")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</span>`);
                } else {
                  return [
                    createVNode(_component_Icon, {
                      name: "cib:facebook",
                      class: "icon",
                      size: "24"
                    }),
                    createVNode("span", null, [
                      createTextVNode("\u2003 "),
                      createVNode(_component_NuxtLink, { to: "https://www.facebook.com/profile.php?id=61557693222085" }, {
                        default: withCtx(() => [
                          createTextVNode("Dorfet Neftenbach")
                        ]),
                        _: 1
                      })
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode(_component_FPText, null, {
                default: withCtx(() => [
                  createTextVNode("Folge uns neu auch auf Instagram und Facebook, um nichts mehr zu verpassen!")
                ]),
                _: 1
              }),
              createVNode("br"),
              createVNode("br"),
              createVNode("div", null, [
                createVNode(_component_FPText, { class: "flex items-center justify-center" }, {
                  default: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: "cib:instagram",
                      class: "icon",
                      size: "24"
                    }),
                    createVNode("span", null, [
                      createTextVNode("\u2003 "),
                      createVNode(_component_NuxtLink, { to: "https://www.instagram.com/dorfetneftenbach/" }, {
                        default: withCtx(() => [
                          createTextVNode("@dorfetneftenbach")
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  _: 1
                })
              ]),
              createVNode("br"),
              createVNode("div", null, [
                createVNode(_component_FPText, { class: "flex items-center justify-center" }, {
                  default: withCtx(() => [
                    createVNode(_component_Icon, {
                      name: "cib:facebook",
                      class: "icon",
                      size: "24"
                    }),
                    createVNode("span", null, [
                      createTextVNode("\u2003 "),
                      createVNode(_component_NuxtLink, { to: "https://www.facebook.com/profile.php?id=61557693222085" }, {
                        default: withCtx(() => [
                          createTextVNode("Dorfet Neftenbach")
                        ]),
                        _: 1
                      })
                    ])
                  ]),
                  _: 1
                })
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/dorfet24.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=dorfet24-91a61cff.mjs.map
