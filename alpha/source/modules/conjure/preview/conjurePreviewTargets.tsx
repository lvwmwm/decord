// Module ID: 19523
// Function ID: 19524
// Name: conjurePreviewTargets
// Dependencies: [5581, 11087, 1114, 4499, 19524, 2]
// Exports: activePreviewTarget, getPreviewTabLabel, previewTargetKey, previewTargets, selectPreviewTarget

// Module 19523 (conjurePreviewTargets)
import intl5 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import ConjurePreviewMode from "ConjurePreviewMode" /* 11087 */;
import slugConjureChannelNameDefault from "slugConjureChannelName" /* 19524 */;
import size from "module_2" /* 2 */;

function getPreviewTargetLabel(mode) {
  let obj2;
  mode = mode.mode;
  if ("frame" === mode) {
    let name;
    if (null != mode.view) {
      name = mode.view.name;
    } else if (null == mode.appChannel) {
      const obj3 = ConjurePreviewMode;
      name = obj3.getPreviewFrameSurfaceLabel(mode.surface);
    } else {
      const intl4 = intl5.intl;
      const formatToPlainString = intl4.formatToPlainString;
      const obj = { surface: obj2.getPreviewFrameSurfaceLabel(mode.surface), channel: mode.appChannel };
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
const result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewTargets.tsx");

export function previewTargets(modes, frameSurfaceOptions, previewAppChannels, views) {
  let items = previewAppChannels;
  if (previewAppChannels === undefined) {
    items = [];
  }
  let items1 = views;
  if (views === undefined) {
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
        if (surface === mode(items1[0]).EmbeddedSurfaceType.APP_CHANNEL) {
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
export function previewTargetKey(activeTarget) {
  let mode;
  if ("frame" !== activeTarget.mode) {
    mode = activeTarget.mode;
  } else if (null != activeTarget.view) {
    const _HermesInternal3 = HermesInternal;
    mode = "frame-view-" + activeTarget.view.id;
  } else if (null == activeTarget.appChannel) {
    const _HermesInternal2 = HermesInternal;
    mode = "frame-" + activeTarget.surface;
  } else {
    const _HermesInternal = HermesInternal;
    mode = "frame-" + activeTarget.surface + "-" + activeTarget.appChannel;
  }
  return mode;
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
