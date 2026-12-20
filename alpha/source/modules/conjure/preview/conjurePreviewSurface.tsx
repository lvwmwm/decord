// Module ID: 7900
// Function ID: 7901
// Name: conjurePreviewSurface
// Dependencies: [5480, 5481, 5482, 7901, 2]
// Exports: getConjureBuilderPreviewFrame, getConjureBuilderPreviewFrames, getConjureBuilderPreviewOverlayFrame, getConjureBuilderPreviewShownFrameId, getConjurePreviewFrameCustomId, getConjurePreviewGuildId, getConjurePreviewSurface, isConjurePreviewOverlayFrame, isConjurePreviewSurface, setConjureBuilderPreviewShownFrame

// Module 7900 (conjurePreviewSurface)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces" /* 7901 */;
import FramesStore from "FramesStore" /* 5480 */;
import FramesConstants from "FramesConstants" /* 5481 */;
import size from "module_2" /* 2 */;

let set;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
const f95171 = (applicationId) => {
  let tmp = applicationId.applicationId === prop;
  if (tmp) {
    const surface = applicationId.surface;
    let tmp4 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
    const tmp2 = require;
    if (!tmp4) {
      tmp4 = surface.type === tmp2(5482).EmbeddedSurfaceType.VOICE_CHANNEL;
    }
    if (tmp4) {
      tmp4 = surface.channelId === c7;
    }
    tmp = tmp4;
  }
  return tmp;
};
({ getFrameHostWindowKey: c3, isLaunched: closure_4, makeFrameId: hasOwnProperty, OVERLAY_SURFACE: metroRequire } = FramesConstants);
let c7 = "0";
const CONJURE_PREVIEW_SURFACE = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: "0" };
let obj2 = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY, ticketChannelId: "0" };
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewSurface.tsx");

export const CONJURE_UNKNOWN_CHANNEL = "0";
export { CONJURE_PREVIEW_SURFACE };
export const CONJURE_PREVIEW_OVERLAY_SURFACE = obj2;
export function isConjurePreviewSurface(surface) {
  let tmp3 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
  if (!tmp3) {
    tmp3 = surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL;
  }
  if (tmp3) {
    tmp3 = surface.channelId === c7;
  }
  return tmp3;
}
export function getConjurePreviewGuildId(project) {
  let install_scope;
  if (project != null) {
    install_scope = project.install_scope;
  }
  let guild_id;
  if ("guild" === install_scope) {
    guild_id = project.guild_id;
  }
  return guild_id;
}
export function getConjurePreviewSurface(conjurePreviewGuildId, frameSurface, customId) {
  let APP_CHANNEL = frameSurface;
  if (frameSurface === undefined) {
    APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
  }
  const obj = conjurePreviewFrameSurfaces;
  const result = obj.previewFrameLaunchType(APP_CHANNEL);
  if (result === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
    if (null == conjurePreviewGuildId) {
      let obj2;
      if (null == customId) {
        obj2 = obj;
      }
      return obj2;
    }
  }
  obj2 = { type: result, channelId };
  let tmp5 = null != conjurePreviewGuildId;
  if (tmp5) {
    tmp5 = { guildId: conjurePreviewGuildId };
    const obj3 = { guildId: conjurePreviewGuildId };
  }
  const merged = Object.assign(tmp5);
  let tmp7 = null != customId;
  if (tmp7) {
    tmp7 = { instanceKey: customId };
    const obj4 = { instanceKey: customId };
  }
  const merged1 = Object.assign(tmp7);
}
export function getConjurePreviewFrameCustomId(surface) {
  let instanceKey = null;
  if ("instanceKey" in surface.surface) {
    instanceKey = surface.surface.instanceKey;
  }
  if (instanceKey == null) {
    instanceKey = null;
  }
  return instanceKey;
}
export function getConjureBuilderPreviewFrames(prop) {
  let closure_0 = prop;
  let allFrames = arg1;
  if (arg1 === undefined) {
    allFrames = FramesStore.getAllFrames();
  }
  return allFrames.filter(f95171);
}
export function setConjureBuilderPreviewShownFrame(arg0, frameSurface, id1) {
  let APP_CHANNEL = frameSurface;
  set = map.set;
  const tmp2 = hasOwnProperty;
  if (frameSurface === undefined) {
    APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
  }
  const obj = conjurePreviewFrameSurfaces;
  const result = obj.previewFrameLaunchType(APP_CHANNEL);
  if (result === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
    let obj2;
    if (null == id1) {
      obj2 = obj;
    }
    const result1 = set(arg0, tmp2(arg0, obj2));
  }
  obj2 = { type: result, channelId };
  const merged = Object.assign(false);
  let tmp8 = null != id1;
  if (tmp8) {
    tmp8 = { instanceKey: id1 };
    const obj3 = { instanceKey: id1 };
  }
  const merged1 = Object.assign(tmp8);
}
export function getConjureBuilderPreviewShownFrameId(applicationId) {
  return map.get(applicationId);
}
export function getConjureBuilderPreviewFrame(prop) {
  const allFrames = FramesStore.getAllFrames();
  const found = allFrames.filter(f95171);
  let closure_0 = map.get(prop);
  let found1 = found.find((id) => id.id === publishedRevision);
  if (found1 == null) {
    let tmp2 = closure_4;
    found1 = found.find(closure_4);
  }
  if (found1 == null) {
    found1 = found[0];
  }
  return found1;
}
export function isConjurePreviewOverlayFrame(surface) {
  const tmp = surface.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY && null == _false(surface);
  return tmp;
}
export function getConjureBuilderPreviewOverlayFrame(arg0) {
  const frame = FramesStore.getFrame(hasOwnProperty(arg0, metroRequire));
  let tmp2;
  if (null != frame) {
    if (null == _false(frame)) {
      tmp2 = frame;
    }
  }
  return tmp2;
}
