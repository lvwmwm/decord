// Module ID: 7732
// Function ID: 7733
// Name: conjurePreviewFrameSurfaces
// Dependencies: [5351, 5339, 2]
// Exports: builderPreviewFrameSurfaceOptions, declaresPreviewFrame, previewFrameLaunchType, previewFrameSurfaceOptions, resolvePreviewAppChannel, resolvePreviewFrameSurface, resolvePreviewFrameTarget

// Module 7732 (conjurePreviewFrameSurfaces)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5339 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5351 */;
import size from "module_2" /* 2 */;

let id, view;

const f93811 = (type) => type.type;
let obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, declaredBy: ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL };
const items = [obj, , ];
let obj2 = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL, declaredBy: ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL };
items[1] = obj2;
items[2] = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN, declaredBy: ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY };
const items1 = [];
({ type: EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN, declaredBy: ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY });
items1[0] = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
const items2 = [EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL];
const result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewFrameSurfaces.tsx");

export function previewFrameLaunchType(APP_CHANNEL) {
  if (APP_CHANNEL === EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN) {
    APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
  }
  return APP_CHANNEL;
}
export function declaresPreviewFrame(previewSupportedSurfaces) {
  let closure_0 = previewSupportedSurfaces;
  return items.some((declaredBy) => closure_0.includes(declaredBy.declaredBy));
}
export function previewFrameSurfaceOptions(arg0) {
  let closure_0 = arg0;
  const found = items.filter((item) => {
    let hasItem;
    const obj = closure_0;
    if (closure_0 != null) {
      hasItem = obj.includes(tmp);
    }
    return true === hasItem;
  });
  let mapped = found.map(f93811);
  if (mapped.length <= 0) {
    mapped = items1;
  }
  return mapped;
}
export function resolvePreviewFrameSurface(arg0, arr) {
  let tmp = arg0;
  if (null == arg0) {
    let APP_CHANNEL = arr[0];
    if (APP_CHANNEL == null) {
      APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
    }
    tmp = APP_CHANNEL;
  }
  return tmp;
}
export function builderPreviewFrameSurfaceOptions(previewSupportedSurfaces, items) {
  let mapped;
  if (items.length > 0) {
    mapped = items2;
  } else {
    const tmp = previewSupportedSurfaces;
    let closure_0 = previewSupportedSurfaces;
    const found = items.filter((item) => {
      let hasItem;
      const obj = closure_0;
      if (closure_0 != null) {
        hasItem = obj.includes(tmp);
      }
      return true === hasItem;
    });
    mapped = found.map(f93811);
    if (mapped.length <= 0) {
      mapped = items1;
    }
  }
  return mapped;
}
export function resolvePreviewAppChannel(arg0, arg1, arr) {
  let tmp = null;
  if (arg1 === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
    tmp = null;
    if (arr.length >= 2) {
      let first = arg0;
      if (null == arg0) {
        first = arr[0];
      }
      tmp = first;
    }
  }
  return tmp;
}
export function resolvePreviewFrameTarget(previewSelection, memo, previewAppChannels, items) {
  let found;
  let obj;
  let tmp7;
  let closure_0 = previewSelection;
  let frameSurface;
  if (previewSelection != null) {
    frameSurface = previewSelection.frameSurface;
  }
  if (frameSurface == null) {
    frameSurface = null;
  }
  if (null == frameSurface) {
    let APP_CHANNEL = memo[0];
    if (APP_CHANNEL == null) {
      APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
    }
    frameSurface = APP_CHANNEL;
  }
  if (items.length > 0) {
    const obj2 = { frameSurface, view: found, appChannel: null };
    found = items.find((id) => {
      view = undefined;
      id = id.id;
      if (view != null) {
        view = view.view;
      }
      return id === view;
    });
    if (found == null) {
      found = items[0];
    }
    obj = obj2;
  } else {
    obj = { frameSurface, view: null, appChannel: tmp7 };
    let appChannel;
    if (previewSelection != null) {
      appChannel = previewSelection.appChannel;
    }
    if (appChannel == null) {
      appChannel = null;
    }
    tmp7 = null;
    if (frameSurface === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
      tmp7 = null;
      if (previewAppChannels.length >= 2) {
        if (null == appChannel) {
          appChannel = previewAppChannels[0];
        }
        tmp7 = appChannel;
      }
    }
  }
  return obj;
}
