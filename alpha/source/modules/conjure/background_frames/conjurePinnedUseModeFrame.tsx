// Module ID: 12290
// Function ID: 12291
// Name: conjurePinnedUseModeFrame
// Dependencies: [19, 12289, 8009, 5583, 8037, 2]
// Exports: clearConjurePinnedUseModeFrame, getConjurePinnedUseModeProjectId, isLeftPinnedUseModeFrame, setConjurePinnedUseModeFrame, useConjurePinnedUseModeVersion

// Module 12290 (conjurePinnedUseModeFrame)
import isConjureApplicationDefault from "isConjureApplication" /* 5583 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8009 */;
import react from "react" /* 19 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 12289 */;
import size from "module_2" /* 2 */;

let tmp;
const conjureAgentNeedsPreview = tmp(8037);
function emit() {
  closure_7 = closure_7 + 1;
  for (const item10008 of set) {
    let item10008Result = item10008();
    continue;
  }
}
function subscribe(arg0) {
  let closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
const map = new Map();
const set = new Set();
let closure_7 = 0;
let result = size.fileFinishedImporting("modules/conjure/background_frames/conjurePinnedUseModeFrame.tsx");

export function useConjurePinnedUseModeVersion() {
  return react.useSyncExternalStore(subscribe, () => closure_1_7);
}
export function setConjurePinnedUseModeFrame(arg0, frameId) {
  const value = map.get(arg0);
  frameId = undefined;
  const obj = map;
  if (value != null) {
    frameId = value.frameId;
  }
  const tmp3 = frameId === frameId.frameId && value.projectId === frameId.projectId;
  if (!tmp3) {
    const result = obj.set(arg0, frameId);
    emit();
  }
}
export function clearConjurePinnedUseModeFrame(arg0) {
  if (map.delete(arg0)) {
    emit();
  }
}
export function getConjurePinnedUseModeProjectId(surface) {
  const obj = conjurePreviewSurface;
  if (obj.isConjurePreviewSurface(surface.surface)) {
    const value = map.get(surface.applicationId);
    let frameId;
    if (value != null) {
      frameId = value.frameId;
    }
    let projectId = null;
    if (frameId === surface.id) {
      projectId = value.projectId;
    }
    return projectId;
  } else {
    return null;
  }
}
export function isLeftPinnedUseModeFrame(surface) {
  const obj = conjurePreviewSurface;
  if (obj.isConjurePreviewSurface(surface.surface)) {
    if (isConjureApplicationDefault(surface.applicationId)) {
      if (ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() !== surface.applicationId) {
        const value = map.get(surface.applicationId);
        let tmp8 = null != value && value.frameId === surface.id;
        if (tmp8) {
          const tmpResult = conjureAgentNeedsPreview;
          tmp8 = !tmpResult.conjureAgentNeedsPreview(value.projectId);
        }
        return tmp8;
      }
    }
  }
  return false;
}
