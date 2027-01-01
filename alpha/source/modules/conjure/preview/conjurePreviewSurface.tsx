// Module ID: 8010
// Function ID: 8011
// Name: conjurePreviewSurface
// Dependencies: [5579, 5580, 5581, 8011, 2]
// Exports: getConjureBuilderPreviewFrame, getConjureBuilderPreviewFrames, getConjureBuilderPreviewOverlayFrame, getConjurePreviewActivityFrame, getConjurePreviewFrameCustomId, getConjurePreviewGuildId, getConjurePreviewSurface, isConjurePreviewOverlayFrame, isConjurePreviewSurface, setConjureBuilderPreviewShownFrame

// Module 8010 (conjurePreviewSurface)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces" /* 8011 */;
import FramesStore from "FramesStore" /* 5579 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

let set;

let c3;
let closure_4;
({ isLaunched: c3, makeFrameId: closure_4 } = FramesConstants);
let c5 = "0";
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
    tmp3 = surface.channelId === c5;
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
  return allFrames.filter((applicationId) => {
    let tmp = applicationId.applicationId === closure_0;
    if (tmp) {
      const surface = applicationId.surface;
      let tmp4 = surface.type === closure_0(dependencyMap[2]).EmbeddedSurfaceType.APP_CHANNEL;
      const tmp2 = closure_0;
      const tmp3 = dependencyMap;
      if (!tmp4) {
        tmp4 = surface.type === tmp2(tmp3[2]).EmbeddedSurfaceType.VOICE_CHANNEL;
      }
      if (tmp4) {
        tmp4 = surface.channelId === channelId;
      }
      tmp = tmp4;
    }
    return tmp;
  });
}
export function setConjureBuilderPreviewShownFrame(arg0, frameSurface, id1) {
  let APP_CHANNEL = frameSurface;
  set = map.set;
  const tmp2 = React3;
  if (frameSurface === undefined) {
    APP_CHANNEL = EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
  }
  const obj = conjurePreviewFrameSurfaces;
  const result = obj.previewFrameLaunchType(APP_CHANNEL);
  if (result === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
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
export function getConjureBuilderPreviewFrame(prop) {
  const allFrames = FramesStore.getAllFrames();
  const found = allFrames.filter((applicationId) => {
    let tmp = applicationId.applicationId === closure_0;
    if (tmp) {
      const surface = applicationId.surface;
      let tmp4 = surface.type === closure_0(dependencyMap[2]).EmbeddedSurfaceType.APP_CHANNEL;
      const tmp2 = closure_0;
      const tmp3 = dependencyMap;
      if (!tmp4) {
        tmp4 = surface.type === tmp2(tmp3[2]).EmbeddedSurfaceType.VOICE_CHANNEL;
      }
      if (tmp4) {
        tmp4 = surface.channelId === channelId;
      }
      tmp = tmp4;
    }
    return tmp;
  });
  let closure_0 = map.get(prop);
  let found1 = found.find((id) => id.id === closure_0);
  if (found1 == null) {
    found1 = found.find(closure_3);
  }
  if (found1 == null) {
    found1 = found[0];
  }
  return found1;
}
export function isConjurePreviewOverlayFrame(frameByIframeId) {
  const tmp = frameByIframeId.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY && frameByIframeId.surface.ticketChannelId === c5;
  return tmp;
}
export function getConjureBuilderPreviewOverlayFrame(prop) {
  return FramesStore.getFrame(React3(prop, obj2));
}
export function getConjurePreviewActivityFrame(previewApplicationId) {
  const allFrames = FramesStore.getAllFrames();
  const found = allFrames.filter((applicationId) => {
    let tmp = applicationId.applicationId === closure_0;
    if (tmp) {
      const surface = applicationId.surface;
      let tmp4 = surface.type === closure_0(dependencyMap[2]).EmbeddedSurfaceType.APP_CHANNEL;
      const tmp2 = closure_0;
      const tmp3 = dependencyMap;
      if (!tmp4) {
        tmp4 = surface.type === tmp2(tmp3[2]).EmbeddedSurfaceType.VOICE_CHANNEL;
      }
      if (tmp4) {
        tmp4 = surface.channelId === channelId;
      }
      tmp = tmp4;
    }
    return tmp;
  });
  let closure_0 = map.get(previewApplicationId);
  let found1 = found.find((id) => id.id === closure_0);
  if (found1 == null) {
    let tmp2 = closure_3;
    found1 = found.find(closure_3);
  }
  if (found1 == null) {
    found1 = found[0];
  }
  let tmp3 = closure_3;
  if (closure_3(found1)) {
    return found1;
  } else {
    let tmp4 = closure_4;
    let frame = obj.getFrame(closure_4(previewApplicationId, obj2));
    if (!tmp3(frame)) {
      const allFrames1 = obj.getAllFrames();
      frame = allFrames1.find((applicationId) => {
        const tmp = _false(applicationId) && applicationId.applicationId === previewApplicationId && applicationId.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN;
        return tmp;
      });
    }
    return frame;
  }
}
