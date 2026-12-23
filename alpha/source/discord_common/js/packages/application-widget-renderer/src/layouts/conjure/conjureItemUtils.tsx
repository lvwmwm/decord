// Module ID: 11088
// Function ID: 11089
// Name: conjureItemUtils
// Dependencies: [32, 11089, 11090, 11092, 11085, 11091, 2]
// Exports: hasConjureLayout, hasConjureResolvedData, isConjureBottomLayout, isConjureLayout, isConjureTopLayout, isSafeConjureItemUrl, orderedConjureItems, shouldShowConjureSkeletons, visibleConjureItemSlots, visibleConjureItems

// Module 11088 (conjureItemUtils)
import ApplicationWidgetConfigSurface from "ApplicationWidgetConfigSurface" /* 11085 */;
import ApplicationWidgetFieldPresentationType from "ApplicationWidgetFieldPresentationType" /* 11089 */;
import resolvedValues from "resolvedValues" /* 11090 */;
import ApplicationWidgetFieldValueType from "ApplicationWidgetFieldValueType" /* 11091 */;
import ApplicationWidgetLayoutName from "ApplicationWidgetLayoutName" /* 11092 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const f101959 = (arr, arr2) => {
  let MAX_SAFE_INTEGER = Number(arr.slice(5));
  if (!Number.isFinite(MAX_SAFE_INTEGER)) {
    const _Number = Number;
    MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
  }
  let MAX_SAFE_INTEGER2 = Number(arr2.slice(5));
  if (!Number.isFinite(MAX_SAFE_INTEGER2)) {
    const _Number2 = Number;
    MAX_SAFE_INTEGER2 = Number.MAX_SAFE_INTEGER;
  }
  return MAX_SAFE_INTEGER - MAX_SAFE_INTEGER2;
};
const f101964 = (fields) => isConjureItemVisible(fields.fields, fn, c1);
function conjureItemSlots(arr) {
  set = new Set(arr.flatMap((fields) => Object.keys(fields.fields)));
  return set;
}
function resolveConjureTextField(fields, resolveFieldValue) {
  if (null == fields) {
    return null;
  } else {
    const items = [resolvedValues.ResolvedValueType.STRING, resolvedValues.ResolvedValueType.NUMBER];
    const iter = resolveFieldValue(fields, items);
    if (null == iter) {
      return null;
    } else {
      if (iter.type === resolvedValues.ResolvedValueType.STRING) {
        const str = iter.value;
        if ("" === str.trim()) {
          if (null == fields.fallback) {
            return null;
          } else {
            const fallback = fields.fallback;
            const items1 = [resolvedValues.ResolvedValueType.STRING, resolvedValues.ResolvedValueType.NUMBER];
            const iter2 = resolveFieldValue(fallback, items1);
            let tmp = null;
            if (null != iter2) {
              if (iter2.type !== resolvedValues.ResolvedValueType.STRING) {
                tmp = iter2;
              } else {
                tmp = null;
              }
            }
            return tmp;
          }
        }
      }
      return iter;
    }
  }
}
function hasConjureSurfaceResolvedData(components, arg1) {
  let tmp8;
  let tmp9;
  if (null == components) {
    return false;
  } else {
    const _Object = Object;
    const values = Object.values(components.components);
    const iter3 = values[Symbol.iterator]();
    const nextResult = iter3.next();
    while (iter3 !== undefined) {
      if (null != nextResult) {
        let _Object2 = Object;
        let entries = Object.entries(tmp4.fields);
        for (const item10014 of entries) {
          let tmp7 = _slicedToArray(item10014, 2);
          [tmp8, tmp9] = tmp7;
          let iter = tmp9;
          if (null != tmp9) {
            let tmp27 = require;
            if (iter.value_type === ApplicationWidgetFieldValueType.ApplicationWidgetFieldValueType.DATA) {
              if (set.has(tmp8)) {
                let tmp11 = arg1.data[iter.value];
                let iter2 = tmp11;
                let tmp13 = obj[iter.presentation_type];
                if (null != tmp11) {
                  if (iter2.type === tmp13) {
                    obj.return();
                    iter3.return();
                    let flag = true;
                    return true;
                  }
                }
              }
            }
          }
          continue;
        }
      }
      continue;
    }
    return false;
  }
}
function isConjureItemVisible(fields, fn, c1) {
  _require = fields;
  dependencyMap = fn;
  let tmp = c1;
  if (tmp) {
    return true;
  } else {
    function hasText(item) {
      return null != resolveConjureTextField(fields[item], fn);
    }
    const tmp3 = dependencyMap;
    const thumbnail = fields.thumbnail;
    const items = [require("resolvedValues").ResolvedValueType.MEDIA];
    const current = fields.current;
    const tmp5 = null != fn(thumbnail, items);
    const items1 = [require("resolvedValues").ResolvedValueType.NUMBER];
    const iter = fn(current, items1);
    let isFiniteResult = null != iter;
    if (isFiniteResult) {
      const _Number = Number;
      isFiniteResult = Number.isFinite(iter.value);
    }
    obj = closure_4;
    if (!closure_4.some(hasText)) {
      if (!tmp5) {
        if (!isFiniteResult) {
          return false;
        }
      }
    }
    const label = fields.label;
    if (null != label) {
      if (label.value_type === require("ApplicationWidgetFieldValueType").ApplicationWidgetFieldValueType.DATA) {
        if (null == resolveConjureTextField(fields.label, fn)) {
          if (!obj.some((item) => {
            let tmp = "label" !== item;
            if (tmp) {
              let value_type;
              if (fields[item] != null) {
                value_type = tmp3.value_type;
              }
              tmp = value_type === ApplicationWidgetFieldValueType.ApplicationWidgetFieldValueType.DATA;
            }
            if (tmp) {
              if (typeof hasText === "function") {
                tmp = null != resolveConjureTextField(fields[item], fn);
              } else {
                throw new TypeError("Trying to call a non-function");
              }
            }
            return tmp;
          })) {
            const thumbnail2 = fields.thumbnail;
            let value_type;
            if (thumbnail2 != null) {
              value_type = thumbnail2.value_type;
            }
            if (value_type !== require("ApplicationWidgetFieldValueType").ApplicationWidgetFieldValueType.DATA) {
              const current2 = fields.current;
              let value_type2;
              if (current2 != null) {
                value_type2 = current2.value_type;
              }
              return false;
            }
          }
        }
      }
    }
    return true;
  }
}
function hasVisibleConjureSurface(surfaceConfigs, fn, result1) {
  let c1;
  if (null == surfaceConfigs) {
    return false;
  } else {
    const tmp11 = result1;
    if (tmp11) {
      return true;
    } else if (surfaceConfigs.layout === require("ApplicationWidgetLayoutName").ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO) {
      const hero = surfaceConfigs.components.hero;
      let fields;
      if (hero != null) {
        fields = hero.fields;
      }
      let tmp8 = null != fields;
      if (tmp8) {
        let tmp10 = null != resolveConjureTextField(fields.title, fn) || null != resolveConjureTextField(fields.caption, fn);
        if (!tmp10) {
          const thumbnail = fields.thumbnail;
          const items = [tmp2(11090).ResolvedValueType.MEDIA];
          tmp10 = null != fn(thumbnail, items);
        }
        tmp8 = tmp10;
      }
      return tmp8;
    } else {
      const layout = surfaceConfigs.layout;
      const tmp4 = layout === require("ApplicationWidgetLayoutName").ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID || layout === require("ApplicationWidgetLayoutName").ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST || layout === require("ApplicationWidgetLayoutName").ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
      let tmp5 = !tmp4;
      if (tmp4) {
        const components = surfaceConfigs.components;
        _require = fn;
        dependencyMap = false;
        const _Object = Object;
        const keys = Object.keys(components);
        const found = keys.filter((item) => {
          const startsWithResult = item.startsWith("item_") && null != components[item];
          return startsWithResult;
        });
        const sorted = found.sort(f101959);
        const mapped = sorted.map((key) => ({ key, fields: components[key].fields }));
        tmp5 = mapped.filter(f101964).length > 0;
      }
      return tmp5;
    }
  }
}
let obj = {};
obj[ApplicationWidgetFieldPresentationType.ApplicationWidgetFieldPresentationType.TEXT] = resolvedValues.ResolvedValueType.STRING;
obj[ApplicationWidgetFieldPresentationType.ApplicationWidgetFieldPresentationType.NUMBER] = resolvedValues.ResolvedValueType.NUMBER;
obj[ApplicationWidgetFieldPresentationType.ApplicationWidgetFieldPresentationType.DURATION] = resolvedValues.ResolvedValueType.NUMBER;
obj[ApplicationWidgetFieldPresentationType.ApplicationWidgetFieldPresentationType.IMAGE] = resolvedValues.ResolvedValueType.MEDIA;
let closure_4 = ["label", "sublabel", "left_label", "right_label"];
let set = new Set(["title", "caption", "thumbnail", "label", "sublabel", "left_label", "right_label", "current"]);
const result = size.fileFinishedImporting("../discord_common/js/packages/application-widget-renderer/src/layouts/conjure/conjureItemUtils.tsx");

export function isConjureTopLayout(arg0) {
  return arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO;
}
export function isConjureBottomLayout(arg0) {
  const tmp3 = arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID || arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST || arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
  return tmp3;
}
export function isConjureLayout(arg0) {
  let tmp3 = arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO;
  if (!tmp3) {
    tmp3 = arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID || arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST || arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
    arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID || arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST || arg0 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
  }
  return tmp3;
}
export function hasConjureLayout(surfaceConfigs) {
  const tmp3 = surfaceConfigs[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP];
  let layout;
  if (tmp3 != null) {
    layout = tmp3.layout;
  }
  let tmp5 = layout === tmp(11092).ApplicationWidgetLayoutName.WIDGET_TOP_CONJURE_HERO;
  if (!tmp5) {
    const tmp6 = surfaceConfigs[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM];
    let layout1;
    if (tmp6 != null) {
      layout1 = tmp6.layout;
    }
    tmp5 = layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID || layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST || layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
    layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_GRID || layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_DOUBLE_LINE_LIST || layout1 === ApplicationWidgetLayoutName.ApplicationWidgetLayoutName.WIDGET_BOTTOM_CONJURE_SINGLE_LINE_LIST;
  }
  return tmp5;
}
export function isSafeConjureItemUrl(value) {
  let isMatch = null != value;
  if (isMatch) {
    obj = /^https:\/\//i;
    isMatch = obj.test(value);
  }
  if (isMatch) {
    const obj2 = /(?:[\0- \x7F-\xA0\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u1680\u180E\u2000-\u200F\u2028-\u202F\u205F-\u2064\u2066-\u206F\u3000\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])/;
    isMatch = !obj2.test(value);
  }
  return isMatch;
}
export function orderedConjureItems(arg0) {
  let closure_0 = arg0;
  const keys = Object.keys(arg0);
  const found = keys.filter((item) => {
    const startsWithResult = item.startsWith("item_") && null != components[item];
    return startsWithResult;
  });
  const sorted = found.sort(f101959);
  return sorted.map((key) => ({ key, fields: components[key].fields }));
}
export { conjureItemSlots };
export { resolveConjureTextField };
export { hasConjureSurfaceResolvedData };
export function hasConjureResolvedData(arg0, arg1) {
  const tmp4 = hasConjureSurfaceResolvedData(arg0[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP], arg1) || hasConjureSurfaceResolvedData(arg0[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM], arg1);
  return tmp4;
}
export { isConjureItemVisible };
export function visibleConjureItems(components, resolveFieldValue, flag) {
  let closure_1 = flag;
  let closure_0 = components;
  const keys = Object.keys(components);
  const found = keys.filter((item) => {
    const startsWithResult = item.startsWith("item_") && null != components[item];
    return startsWithResult;
  });
  const sorted = found.sort(f101959);
  const mapped = sorted.map((key) => ({ key, fields: components[key].fields }));
  return mapped.filter(f101964);
}
export function visibleConjureItemSlots(visibleConjureItemsResult, resolveFieldValue, flag) {
  const tmp = flag;
  if (tmp) {
    return conjureItemSlots(visibleConjureItemsResult);
  } else {
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set();
    const iter = visibleConjureItemsResult[Symbol.iterator]();
    while (iter !== undefined) {
      let fields = iter.next().fields;
      for (const item10026 of closure_4) {
        let tmp10 = item10026;
        if (null != resolveConjureTextField(fields[item10026], resolveFieldValue)) {
          let addResult = set.add(tmp10);
        }
        continue;
      }
      let thumbnail = fields.thumbnail;
      let tmp16 = require;
      let items = [resolvedValues.ResolvedValueType.MEDIA];
      if (null != resolveFieldValue(thumbnail, items)) {
        let addResult1 = set.add("thumbnail");
      }
      let current = fields.current;
      let items1 = [tmp16(11090).ResolvedValueType.NUMBER];
      let tmp20 = resolveFieldValue(current, items1);
      let isFiniteResult = null != tmp20;
      if (isFiniteResult) {
        let _Number = Number;
        isFiniteResult = Number.isFinite(iter2.value);
      }
      if (isFiniteResult) {
        let addResult2 = set.add("current");
      }
      continue;
    }
    return set;
  }
}
export { hasVisibleConjureSurface };
export function shouldShowConjureSkeletons(surfaceConfigs, result, hasIdentity) {
  let tmp = !hasIdentity;
  if (hasIdentity) {
    const tmp7 = hasVisibleConjureSurface(surfaceConfigs[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_TOP], result, false);
    tmp = !tmp7 && !hasVisibleConjureSurface(surfaceConfigs[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM], result, false);
    !tmp7 && !hasVisibleConjureSurface(surfaceConfigs[ApplicationWidgetConfigSurface.ApplicationWidgetConfigSurface.WIDGET_BOTTOM], result, false);
  }
  return tmp;
}
