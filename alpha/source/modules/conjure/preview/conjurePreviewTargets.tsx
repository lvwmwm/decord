// Module ID: 8011
// Function ID: 8012
// Name: conjurePreviewTargets
// Dependencies: [32, 5581, 8012, 1114, 4499, 8013, 2]
// Exports: activePreviewTarget, firstFramePreviewTarget, getPreviewTabLabel, mergePreviewTargetOrder, movePreviewTarget, orderPreviewTargets, previewTargetKey, previewTargets, selectPreviewTarget

// Module 8011 (conjurePreviewTargets)
import intl5 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import ConjurePreviewMode from "ConjurePreviewMode" /* 8012 */;
import slugConjureChannelNameDefault from "slugConjureChannelName" /* 8013 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let map, set;

function getPreviewTargetLabel(memo2) {
  let obj2;
  const mode = memo2.mode;
  if ("frame" === mode) {
    let name;
    if (null != memo2.view) {
      name = memo2.view.name;
    } else if (null == memo2.appChannel) {
      const obj3 = ConjurePreviewMode;
      name = obj3.getPreviewFrameSurfaceLabel(memo2.surface);
    } else {
      const intl4 = intl5.intl;
      const formatToPlainString = intl4.formatToPlainString;
      const obj = { surface: obj2.getPreviewFrameSurfaceLabel(memo2.surface), channel: memo2.appChannel };
      const prop = _modDef4499["6xVl+N"];
      obj2 = ConjurePreviewMode;
      name = formatToPlainString(prop, obj);
    }
    return name;
  } else if ("widget" === mode) {
    const intl3 = intl5.intl;
    return intl3.string(_modDef4499.y5GiL1);
  } else if ("overlay" === mode) {
    const intl2 = intl5.intl;
    return intl2.string(_modDef4499["2940LX"]);
  } else if ("bot" === mode) {
    const intl = intl5.intl;
    return intl.string(_modDef4499.tjpaGN);
  }
}
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewTargets.tsx");

export function previewTargets(modes, frameSurfaceOptions, previewAppChannels, items) {
  items = previewAppChannels;
  if (previewAppChannels === undefined) {
    items = [];
  }
  let items1 = items;
  if (items === undefined) {
    items1 = [];
  }
  return modes.flatMap((mode) => {
    let length;
    let mapped;
    frameSurfaceOptions = mode;
    if ("frame" === mode) {
      let arr = items1;
      if (items1.length > 0) {
        mapped = arr.map((id) => {
          const obj = { mode, surface: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, view: { id: id.id, name: id.name } };
          return obj;
        });
      }
      return mapped;
    }
    if ("frame" === mode) {
      mapped = frameSurfaceOptions.flatMap((surface) => {
        mode = surface;
        if (surface === mode(items1[1]).EmbeddedSurfaceType.APP_CHANNEL) {
          let mapped;
          const arr = length;
          if (length.length > 1) {
            mapped = arr.map((appChannel) => ({ mode: surface, surface, appChannel }));
          }
          return mapped;
        }
        mapped = [{ mode, surface }];
        const obj = { mode, surface };
      });
    } else {
      let obj = { mode };
      mapped = [obj];
    }
  });
}
export function previewTargetKey(activeFrameTarget) {
  let mode;
  if ("frame" !== activeFrameTarget.mode) {
    mode = activeFrameTarget.mode;
  } else if (null != activeFrameTarget.view) {
    const _HermesInternal3 = HermesInternal;
    mode = "frame-view-" + activeFrameTarget.view.id;
  } else if (null == activeFrameTarget.appChannel) {
    const _HermesInternal2 = HermesInternal;
    mode = "frame-" + activeFrameTarget.surface;
  } else {
    const _HermesInternal = HermesInternal;
    mode = "frame-" + activeFrameTarget.surface + "-" + activeFrameTarget.appChannel;
  }
  return mode;
}
export function orderPreviewTargets(found, order) {
  if (null != order) {
    if (0 !== order.length) {
      if (found.length > 1) {
        let num;
        const _Map = Map;
        const self2 = this;
        const self = this;
        map = new Map();
        for (let num = 0; num < order.length; num = num + 1) {
          let tmp = num;
          if (!map.has(order[num])) {
            let result = map.set(order[num], num);
          }
        }
        const items = [];
        let num2 = 0;
        HermesBuiltin.arraySpread(items, found, 0);
        return items.sort((mode, mode2) => {
          let num;
          const get = map.get;
          const tmp = map;
          if ("frame" !== mode.mode) {
            mode = mode.mode;
          } else if (null != mode.view) {
            const _HermesInternal3 = HermesInternal;
            mode = "frame-view-" + mode.view.id;
          } else if (null == mode.appChannel) {
            const _HermesInternal2 = HermesInternal;
            mode = "frame-" + mode.surface;
          } else {
            const _HermesInternal = HermesInternal;
            mode = "frame-" + mode.surface + "-" + mode.appChannel;
          }
          const value = get(mode);
          const get2 = tmp.get;
          if ("frame" !== mode2.mode) {
            mode2 = mode2.mode;
          } else if (null != mode2.view) {
            const _HermesInternal6 = HermesInternal;
            mode2 = "frame-view-" + mode2.view.id;
          } else if (null == mode2.appChannel) {
            const _HermesInternal5 = HermesInternal;
            mode2 = "frame-" + mode2.surface;
          } else {
            const _HermesInternal4 = HermesInternal;
            mode2 = "frame-" + mode2.surface + "-" + mode2.appChannel;
          }
          const get2Result = get2(mode2);
          if (null != value) {
            if (null != get2Result) {
              num = value - get2Result;
            }
            return num;
          }
          num = -1;
          if (null == value) {
            let num2 = 0;
            if (null != get2Result) {
              num2 = 1;
            }
            num = num2;
          }
        });
      }
    }
  }
  const items1 = [...found];
  return items1;
}
export function movePreviewTarget(memo2, arg1, arg2) {
  if (arg1 !== arg2) {
    if (arg1 >= 0) {
      if (arg2 >= 0) {
        if (arg1 < memo2.length) {
          if (arg2 < memo2.length) {
            const items = [];
            HermesBuiltin.arraySpread(items, memo2, 0);
            items.splice(arg2, 0, _slicedToArray(items.splice(arg1, 1), 1)[0]);
            return items;
          }
        }
      }
    }
  }
  const items1 = [...memo2];
  return items1;
}
export function mergePreviewTargetOrder(stateFromStores2, arr) {
  let num = arg2;
  if (arg2 === undefined) {
    num = 32;
  }
  if (null != stateFromStores2) {
    if (0 !== stateFromStores2.length) {
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set(arr);
      const items = [];
      const _Set2 = Set;
      const self3 = this;
      const self4 = this;
      const set1 = new Set();
      let num2 = 0;
      const iter = stateFromStores2[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp4 = nextResult;
        if (set.has(nextResult)) {
          if (num2 < arr.length) {
            let tmp11 = +num2;
            num2 = tmp11 + 1;
            let tmp12 = arr[tmp11];
            let tmp13 = tmp12;
            if (!set1.has(tmp12)) {
              let addResult = set1.add(tmp13);
              arr = items.push(tmp13);
            }
          }
        } else if (!set1.has(tmp4)) {
          let addResult1 = set1.add(tmp4);
          let arr2 = items.push(tmp4);
        }
        continue;
      }
      if (num2 < arr.length) {
        do {
          let tmp19 = +num2;
          num2 = tmp19 + 1;
          let tmp20 = arr[tmp19];
          if (!set1.has(tmp20)) {
            let addResult2 = set1.add(tmp20);
            let arr6 = items.push(tmp20);
          }
        } while (num2 < arr.length);
      }
      if (items.length <= num) {
        return items;
      } else {
        let diff = items.length - num;
        const items1 = [];
        let diff1 = items.length - 1;
        if (0 <= diff1) {
          while (true) {
            if (diff > 0) {
              let diff2;
              if (!set.has(items[diff1])) {
                diff2 = diff - 1;
              }
              diff1 = diff1 - 1;
              diff = diff2;
              if (0 > diff1) {
                break;
              }
            }
            let arr7 = items1.push(items[diff1]);
            diff2 = diff;
          }
        }
        const reversed = items1.reverse();
        return items1.slice(0, num);
      }
    }
  }
  return arr.slice(0, num);
}
export function firstFramePreviewTarget(memo1) {
  let appChannel;
  let view;
  const found = memo1.find((mode) => "frame" === mode.mode);
  let tmp2 = null;
  if (null != found) {
    const obj = { frameSurface: null, view, appChannel };
    ({ surface: obj.frameSurface, view } = found);
    if (view == null) {
      view = null;
    }
    appChannel = found.appChannel;
    if (appChannel == null) {
      appChannel = null;
    }
    tmp2 = obj;
  }
  return tmp2;
}
export function activePreviewTarget(activeMode, frameSurface, appChannel, view) {
  let tmp = appChannel;
  if (appChannel === undefined) {
    tmp = null;
  }
  let tmp2 = view;
  if (view === undefined) {
    tmp2 = null;
  }
  let tmp3 = null;
  if (null != activeMode) {
    let obj;
    if ("frame" !== activeMode) {
      obj = { mode: activeMode };
      const obj2 = { mode: activeMode };
    } else if (null != tmp2) {
      obj = { mode: activeMode, surface: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, view: tmp2 };
      const obj3 = { mode: activeMode, surface: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, view: tmp2 };
    } else if (null == tmp) {
      obj = { mode: activeMode, surface: frameSurface };
      const obj4 = { mode: activeMode, surface: frameSurface };
    } else {
      obj = { mode: activeMode, surface: frameSurface, appChannel: tmp };
    }
    tmp3 = obj;
  }
  return tmp3;
}
export { getPreviewTargetLabel };
export function getPreviewTabLabel(mode, previewTargetKeyResult) {
  if ("bot" === mode.mode) {
    const intl = intl5.intl;
    return intl.string(_modDef4499.gThNz6);
  } else {
    if ("frame" === mode.mode) {
      if (null != mode.view) {
        return mode.view.name;
      }
    }
    if ("frame" === mode.mode) {
      if (mode.surface === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
        let appChannel = mode.appChannel;
        if (appChannel == null) {
          appChannel = slugConjureChannelNameDefault(previewTargetKeyResult);
        }
        if ("" !== appChannel) {
          const _HermesInternal = HermesInternal;
          return "#" + appChannel;
        }
      }
    }
    return getPreviewTargetLabel(mode);
  }
}
export function selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView) {
  if ("frame" === mode.mode) {
    setFrameSurface(mode.surface);
    if (null != mode.appChannel) {
      if (setAppChannel != null) {
        setAppChannel(mode.appChannel);
      }
    }
    if (null != mode.view) {
      if (setView != null) {
        setView(mode.view.id);
      }
    }
  }
  setMode(mode.mode);
}
