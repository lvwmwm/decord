// Module ID: 8023
// Function ID: 8024
// Name: releaseConjurePreviewFrame
// Dependencies: [1196, 8024, 8002, 8026, 8027, 2]
// Exports: acquireConjurePreviewFrameHold, releaseConjurePreviewFrameHold, scheduleConjurePreviewFrameRelease

// Module 8023 (releaseConjurePreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 8002 */;
import conjureAgentNeedsPreview from "conjureAgentNeedsPreview" /* 8024 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 8026 */;
import leaveFrame from "leaveFrame" /* 8027 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import size from "module_2" /* 2 */;

let set;

const f95941 = () => {
  map.delete(closure_0);
  const value = map1.get(closure_0);
  num = undefined;
  const obj2 = map1;
  if (value != null) {
    num = value.size;
  }
  if (num == null) {
    num = 0;
  }
  if (num <= 0) {
    const obj3 = conjureAgentNeedsPreview;
    const tmp15 = closure_1;
    if (obj3.conjureAgentNeedsPreview(closure_1)) {
      let num2 = num;
      closure_0 = tmp;
      closure_1 = tmp15;
      if (num === undefined) {
        num2 = 30000;
      }
      const value3 = obj.get(tmp);
      if (null != value3) {
        const _clearTimeout = clearTimeout;
        clearTimeout(value3);
        map.delete(closure_0);
      }
      const value4 = obj2.get(tmp);
      let num3;
      if (value4 != null) {
        num3 = value4.size;
      }
      if (num3 == null) {
        num3 = 0;
      }
      if (num3 <= 0) {
        const _setTimeout = setTimeout;
        const result = obj.set(tmp, setTimeout(f95941, num2));
      }
    } else {
      releaseConjurePreviewFrame(closure_0);
    }
  }
};
function cancelConjurePreviewFrameRelease(prop) {
  const value = map.get(prop);
  const obj = map;
  if (null != value) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value);
    obj.delete(prop);
  }
}
function releaseConjurePreviewFrame(prop) {
  cancelConjurePreviewFrameRelease(prop);
  const obj = conjurePreviewSurface;
  const conjureBuilderPreviewFrames = obj.getConjureBuilderPreviewFrames(prop);
  for (const item10015 of conjureBuilderPreviewFrames) {
    let tmp3 = item10015;
    if (!frameRunsInBackgroundDefault(item10015, UnsyncedUserSettingsStore)) {
      let obj2 = leaveFrame;
      let leaveFrameResult = obj2.leaveFrame(tmp3.id);
    }
    continue;
  }
}
const map = new Map();
const map1 = new Map();
let result = size.fileFinishedImporting("modules/conjure/preview/releaseConjurePreviewFrame.tsx");

export default releaseConjurePreviewFrame;
export const CONJURE_PREVIEW_IDLE_RELEASE_MS = 30000;
export { cancelConjurePreviewFrameRelease };
export function acquireConjurePreviewFrameHold(previewAppId, current) {
  let value = map1.get(previewAppId);
  const obj = map1;
  if (null == value) {
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set();
    const result = obj.set(previewAppId, set);
    value = set;
  }
  value.add(current);
  const value2 = map.get(previewAppId);
  const obj3 = map;
  if (null != value2) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value2);
    obj3.delete(previewAppId);
  }
}
export function releaseConjurePreviewFrameHold(previewAppId, projectId, current) {
  let num = arg3;
  if (arg3 === undefined) {
    num = 30000;
  }
  const obj = map1;
  let value = map1.get(previewAppId);
  if (null != value) {
    const tmp = current;
    value.delete(current);
    let num2 = 0;
    if (0 === value.size) {
      obj.delete(previewAppId);
    }
  }
  let value4 = obj.get(previewAppId);
  let num3;
  if (value4 != null) {
    num3 = value4.size;
  }
  if (num3 == null) {
    num3 = 0;
  }
  if (0 === num3) {
    let closure_0 = previewAppId;
    let closure_1 = projectId;
    if (num === undefined) {
      num = 30000;
    }
    let obj3 = map;
    const value5 = map.get(previewAppId);
    if (null != value5) {
      let _clearTimeout = clearTimeout;
      clearTimeout(value5);
      obj3.delete(previewAppId);
    }
    const value6 = obj.get(previewAppId);
    let num4;
    if (value6 != null) {
      num4 = value6.size;
    }
    if (num4 == null) {
      num4 = 0;
    }
    if (num4 <= 0) {
      let _setTimeout = setTimeout;
      let result = obj3.set(previewAppId, setTimeout(f95941, num));
    }
  }
}
export function scheduleConjurePreviewFrameRelease(arg0, arg1) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  let num = arg2;
  if (arg2 === undefined) {
    num = 30000;
  }
  const value = map.get(arg0);
  if (null != value) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value);
    map.delete(arg0);
  }
  const value2 = map1.get(arg0);
  let num2;
  if (value2 != null) {
    num2 = value2.size;
  }
  if (num2 == null) {
    num2 = 0;
  }
  if (num2 <= 0) {
    const _setTimeout = setTimeout;
    const result = obj.set(arg0, setTimeout(f95941, num));
  }
}
