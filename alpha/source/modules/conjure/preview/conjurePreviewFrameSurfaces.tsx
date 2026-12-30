// Module ID: 8010
// Function ID: 8011
// Name: conjurePreviewFrameSurfaces
// Dependencies: [5581, 5553, 2]
// Exports: builderPreviewFrameSurfaceOptions, declaresPreviewFrame, previewFrameLaunchType, previewFrameSurfaceOptions, resolvePreviewAppChannel, resolvePreviewFrameSurface, resolvePreviewFrameTarget

// Module 8010 (conjurePreviewFrameSurfaces)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import size from "module_2" /* 2 */;

let id;

const f96257 = (type) => type.type;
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
  let mapped = found.map(f96257);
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
    mapped = found.map(f96257);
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
export function resolvePreviewFrameTarget(previewSelection, memo, previewAppChannels, items, memo3) {
  let found;
  let tmp12;
  let closure_0 = previewSelection;
  let closure_1 = memo3;
  let frameSurface;
  if (memo3 != null) {
    frameSurface = memo3.frameSurface;
  }
  let frameSurface1 = null;
  if (null != frameSurface) {
    frameSurface1 = null;
    if (memo.includes(memo3.frameSurface)) {
      frameSurface1 = memo3.frameSurface;
    }
  }
  let frameSurface2;
  if (previewSelection != null) {
    frameSurface2 = previewSelection.frameSurface;
  }
  if (frameSurface2 == null) {
    frameSurface2 = frameSurface1;
  }
  if (null == frameSurface2) {
    let APP_CHANNEL = memo[0];
    if (APP_CHANNEL == null) {
      APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
    }
    frameSurface2 = APP_CHANNEL;
  }
  if (items.length > 0) {
    const obj2 = { frameSurface: frameSurface2, view: found, appChannel: null };
    found = items.find((id) => {
      view = undefined;
      id = id.id;
      if (view != null) {
        view = view.view;
      }
      return id === view;
    });
    if (found == null) {
      let view;
      if (memo3 != null) {
        view = memo3.view;
      }
      let found1;
      if (null != view) {
        found1 = items.find((id) => {
          view = view2.view;
          let id1;
          id = id.id;
          if (view != null) {
            id1 = view.id;
          }
          return id === id1;
        });
      }
      found = found1;
    }
    if (found == null) {
      found = items[0];
    }
    return obj2;
  } else {
    let appChannel;
    if (memo3 != null) {
      appChannel = memo3.appChannel;
    }
    let appChannel1 = null;
    if (null != appChannel) {
      appChannel1 = null;
      if (previewAppChannels.includes(memo3.appChannel)) {
        appChannel1 = memo3.appChannel;
      }
    }
    let appChannel2;
    const obj = { frameSurface: frameSurface2, view: null, appChannel: tmp12 };
    if (previewSelection != null) {
      appChannel2 = previewSelection.appChannel;
    }
    if (appChannel2 == null) {
      appChannel2 = appChannel1;
    }
    tmp12 = null;
    if (frameSurface2 === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
      tmp12 = null;
      if (previewAppChannels.length >= 2) {
        if (null == appChannel2) {
          appChannel2 = previewAppChannels[0];
        }
        tmp12 = appChannel2;
      }
    }
    return obj;
  }
}
