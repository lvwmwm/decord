// Module ID: 7826
// Function ID: 7827
// Name: conjureViewsStatus
// Dependencies: [7827, 12, 2]
// Exports: parseConjureViewsStatus, sameConjureViewsStatus

// Module 7826 (conjureViewsStatus)
import ConjureViewsTypes from "ConjureViewsTypes" /* 7827 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, set;

function isViewSurface(str) {
  let hasItem = typeof str === "string";
  if (typeof str === "string") {
    const CONJURE_VIEW_SURFACES = ConjureViewsTypes.CONJURE_VIEW_SURFACES;
    hasItem = CONJURE_VIEW_SURFACES.includes(str);
  }
  return hasItem;
}
const result = size.fileFinishedImporting("modules/conjure/views/conjureViewsStatus.tsx");

export function parseConjureViewsStatus(views) {
  let flatMapResult2;
  let obj2;
  let tmp6;
  const f94025 = (item) => typeof item === "string";
  if (Array.isArray(views.views)) {
    let found;
    let flatMapResult1;
    let found1;
    let obj4;
    let obj6;
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set();
    views = views.views;
    const flatMapResult = views.flatMap((item) => {
      let found;
      let id;
      let name;
      let suggested_surfaces;
      let tmp = null;
      if (null != item) {
        tmp = null;
        if (typeof item === "object") {
          ({ id, name, suggested_surfaces } = item);
          let tmp2 = null;
          if (typeof id === "string") {
            tmp2 = null;
            if ("" !== id) {
              tmp2 = null;
              if (typeof name === "string") {
                const obj2 = { id, name, suggestedSurfaces: found };
                if ("" === name.trim()) {
                  name = id;
                }
                const _Array = Array;
                if (Array.isArray(suggested_surfaces)) {
                  found = suggested_surfaces.filter(isViewSurface);
                } else {
                  found = [];
                }
                tmp2 = obj2;
              }
            }
          }
          tmp = tmp2;
        }
      }
      if (null != tmp) {
        let items;
        const obj = set;
        if (!set.has(tmp.id)) {
          obj.add(tmp.id);
          items = [tmp];
        }
        return items;
      }
      items = [];
    });
    const missing_views = views.missing_views;
    let _Array = Array;
    if (Array.isArray(missing_views)) {
      found = missing_views.filter(f94025);
    } else {
      found = [];
    }
    if (0 === flatMapResult.length) {
      if (0 === found.length) {
        return null;
      }
    }
    const _Array2 = Array;
    if (Array.isArray(views.new_view_app_channels)) {
      const new_view_app_channels = views.new_view_app_channels;
      flatMapResult1 = new_view_app_channels.flatMap((item) => {
        let name;
        let view;
        let items = null;
        if (null != item) {
          items = null;
          if (typeof item === "object") {
            ({ name, view } = item);
            let tmp = null;
            if (typeof name === "string") {
              tmp = null;
              if ("" !== name) {
                tmp = null;
                if (typeof view === "string") {
                  tmp = null;
                  if ("" !== view) {
                    tmp = { name, view };
                    const obj = { name, view };
                  }
                }
              }
            }
            items = tmp;
          }
        }
        if (items == null) {
          items = [];
        }
        return items;
      });
    } else {
      flatMapResult1 = [];
    }
    const prop = views.views_without_app_channel;
    const _Array3 = Array;
    if (Array.isArray(prop)) {
      found1 = prop.filter(f94025);
    } else {
      found1 = [];
    }
    let obj = { views: flatMapResult, mounts: obj2, placed: true === views.view_mounts_placed, missingViews: found };
    let view_mounts = views.view_mounts;
    if (null == view_mounts) {
      view_mounts = {};
    }
    const activity = view_mounts.activity;
    let tmp5 = null;
    if (typeof activity === "string") {
      tmp5 = null;
      if ("" !== activity) {
        tmp5 = activity;
      }
    }
    obj2 = { activity: tmp5, voiceChannel: tmp6, appChannels: flatMapResult2 };
    const voice_channel = view_mounts.voice_channel;
    tmp6 = null;
    if (typeof voice_channel === "string") {
      tmp6 = null;
      if ("" !== voice_channel) {
        tmp6 = voice_channel;
      }
    }
    const _Array4 = Array;
    if (Array.isArray(view_mounts.app_channels)) {
      const app_channels = view_mounts.app_channels;
      flatMapResult2 = app_channels.flatMap((item) => {
        let id;
        let name;
        let view;
        let items = null;
        if (null != item) {
          items = null;
          if (typeof item === "object") {
            ({ id, name, view } = item);
            let tmp = null;
            if (typeof id === "string") {
              tmp = null;
              if (typeof name === "string") {
                tmp = null;
                if (typeof view === "string") {
                  tmp = { id, name, view };
                  const obj = { id, name, view };
                }
              }
            }
            items = tmp;
          }
        }
        if (items == null) {
          items = [];
        }
        return items;
      });
    } else {
      flatMapResult2 = [];
    }
    if (flatMapResult1.length > 0) {
      obj4 = { newViewChannels: flatMapResult1 };
      const obj3 = { newViewChannels: flatMapResult1 };
    } else {
      obj4 = {};
    }
    const merged = Object.assign(obj4);
    if (found1.length > 0) {
      obj6 = { viewsWithoutAppChannel: found1 };
      const obj5 = { viewsWithoutAppChannel: found1 };
    } else {
      obj6 = {};
    }
    const merged1 = Object.assign(obj6);
    return obj;
  } else {
    let tmp = null;
    return null;
  }
}
export function sameConjureViewsStatus(views1, views) {
  _require = views;
  if (null != views1) {
    let isEqualResult;
    if (null != views) {
      isEqualResult = views1.placed === views.placed;
      if (isEqualResult) {
        const missingViews = views1.missingViews;
        const missingViews1 = views.missingViews;
        const tmp = missingViews.length === missingViews1.length && missingViews.every((item, index) => item === suggestedSurfaces1[index]);
        isEqualResult = tmp;
      }
      if (isEqualResult) {
        let prop = views1.viewsWithoutAppChannel;
        if (prop == null) {
          prop = [];
        }
        let prop1 = views.viewsWithoutAppChannel;
        if (prop1 == null) {
          prop1 = [];
        }
        const tmp3 = prop.length === prop1.length && prop.every((item, index) => item === suggestedSurfaces1[index]);
        isEqualResult = tmp3;
      }
      if (isEqualResult) {
        let newViewChannels = views1.newViewChannels;
        const isEqual = require("module_12").isEqual;
        require("module_12");
        if (newViewChannels == null) {
          newViewChannels = [];
        }
        let newViewChannels1 = views.newViewChannels;
        if (newViewChannels1 == null) {
          newViewChannels1 = [];
        }
        isEqualResult = isEqual(newViewChannels, newViewChannels1);
      }
      if (isEqualResult) {
        isEqualResult = views1.views.length === views.views.length;
      }
      if (isEqualResult) {
        views = views1.views;
        isEqualResult = views.every((id, index) => {
          let tmp2 = id.id === views.views[index].id && id.name === tmp.views[index].name;
          if (tmp2) {
            const suggestedSurfaces = id.suggestedSurfaces;
            const suggestedSurfaces1 = tmp.views[index].suggestedSurfaces;
            tmp2 = suggestedSurfaces.length === suggestedSurfaces1.length && suggestedSurfaces.every((item, index) => item === suggestedSurfaces1[index]);
            suggestedSurfaces.length === suggestedSurfaces1.length && suggestedSurfaces.every((item, index) => item === suggestedSurfaces1[index]);
          }
          return tmp2;
        });
      }
      if (isEqualResult) {
        isEqualResult = views1.mounts.activity === views.mounts.activity;
      }
      if (isEqualResult) {
        isEqualResult = views1.mounts.voiceChannel === views.mounts.voiceChannel;
      }
      if (isEqualResult) {
        isEqualResult = views1.mounts.appChannels.length === views.mounts.appChannels.length;
      }
      if (isEqualResult) {
        const appChannels = views1.mounts.appChannels;
        isEqualResult = appChannels.every((id, index) => id.id === views.mounts.appChannels[index].id && id.name === views.mounts.appChannels[index].name && id.view === views.mounts.appChannels[index].view);
      }
    }
    return isEqualResult;
  }
  isEqualResult = views1 === views;
}
