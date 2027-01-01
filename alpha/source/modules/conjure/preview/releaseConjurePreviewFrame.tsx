// Module ID: 8037
// Function ID: 8038
// Name: releaseConjurePreviewFrame
// Dependencies: [8038, 8010, 8040, 2]
// Exports: acquireConjurePreviewFrameHold, releaseConjurePreviewFrameHold, scheduleConjurePreviewFrameRelease

// Module 8037 (releaseConjurePreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 8010 */;
import conjureAgentNeedsPreview from "conjureAgentNeedsPreview" /* 8038 */;
import leaveFrame from "leaveFrame" /* 8040 */;
import size from "module_2" /* 2 */;

const f96389 = () => {
  map.delete(closure_0);
  const value = map1.get(closure_0);
  num = undefined;
  if (value != null) {
    num = value.size;
  }
  if (num == null) {
    num = 0;
  }
  if (num <= 0) {
    const obj4 = set;
    if (!set.has(closure_0)) {
      const _Date = Date;
      if (Date.now() - closure_3 > 100) {
        obj4.add(closure_0);
        let num3;
        closure_0 = tmp;
        if (num === undefined) {
          num3 = 30000;
        }
        closure_3 = undefined;
        const value5 = obj.get(tmp);
        if (null != value5) {
          const _clearTimeout = clearTimeout;
          clearTimeout(value5);
          map.delete(closure_0);
        }
        const value6 = obj2.get(tmp);
        let num4;
        if (value6 != null) {
          num4 = value6.size;
        }
        if (num4 == null) {
          num4 = 0;
        }
        if (num4 <= 0) {
          const _Date3 = Date;
          closure_3 = Date.now() + num3;
          const _setTimeout2 = setTimeout;
          const result = obj.set(tmp, setTimeout(f96389, num3));
        }
      }
    }
    const obj3 = conjureAgentNeedsPreview;
    const tmp12 = closure_1;
    if (obj3.conjureAgentNeedsPreview(closure_1)) {
      let num5 = num;
      closure_0 = tmp;
      closure_1 = tmp12;
      if (num === undefined) {
        num5 = 30000;
      }
      closure_3 = undefined;
      const value7 = obj.get(tmp);
      if (null != value7) {
        const _clearTimeout2 = clearTimeout;
        clearTimeout(value7);
        map.delete(closure_0);
      }
      const value8 = obj2.get(tmp);
      let num6;
      if (value8 != null) {
        num6 = value8.size;
      }
      if (num6 == null) {
        num6 = 0;
      }
      if (num6 <= 0) {
        const _Date2 = Date;
        closure_3 = Date.now() + num5;
        const _setTimeout = setTimeout;
        const result1 = obj.set(tmp, setTimeout(f96389, num5));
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
  set.delete(prop);
  const obj = conjurePreviewSurface;
  const conjureBuilderPreviewFrames = obj.getConjureBuilderPreviewFrames(prop);
  for (const item10016 of conjureBuilderPreviewFrames) {
    let obj2 = leaveFrame;
    let leaveFrameResult = obj2.leaveFrame(item10016.id);
    continue;
  }
}
const map = new Map();
let map1 = new Map();
let set = new Set();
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
  set.delete(previewAppId);
  const value2 = map.get(previewAppId);
  const obj3 = map;
  if (null != value2) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value2);
    obj3.delete(previewAppId);
  }
}
export function releaseConjurePreviewFrameHold(previewAppId, projectId1, current) {
  let num = arg3;
  if (arg3 === undefined) {
    num = 30000;
  }
  const obj = map1;
  let value = map1.get(previewAppId);
  if (null != value) {
    const tmp = current;
    value.delete(current);
    if (0 === value.size) {
      obj.delete(previewAppId);
    }
  }
  const value4 = obj.get(previewAppId);
  let num3;
  if (value4 != null) {
    num3 = value4.size;
  }
  if (num3 == null) {
    num3 = 0;
  }
  if (0 === num3) {
    let tmp12 = projectId1;
    let closure_0 = previewAppId;
    let closure_1 = projectId1;
    if (num === undefined) {
      num = 30000;
    }
    map1 = undefined;
    let obj3 = num;
    let value5 = num.get(previewAppId);
    if (null != value5) {
      let _clearTimeout = clearTimeout;
      clearTimeout(value5);
      obj3.delete(previewAppId);
    }
    let value6 = obj.get(previewAppId);
    let num4;
    if (value6 != null) {
      num4 = value6.size;
    }
    if (num4 == null) {
      num4 = 0;
    }
    if (num4 <= 0) {
      let _Date = Date;
      map1 = Date.now() + num;
      let _setTimeout = setTimeout;
      let result = obj3.set(previewAppId, setTimeout(f96389, num));
    }
  }
}
export function scheduleConjurePreviewFrameRelease(arg0, arg1) {
  let closure_3;
  let closure_0 = arg0;
  let closure_1 = arg1;
  let num = arg2;
  if (arg2 === undefined) {
    num = 30000;
  }
  map1 = undefined;
  const value = num.get(arg0);
  if (null != value) {
    const _clearTimeout = clearTimeout;
    clearTimeout(value);
    num.delete(arg0);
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
    const _Date = Date;
    map1 = Date.now() + num;
    const _setTimeout = setTimeout;
    const result = obj.set(arg0, setTimeout(f96389, num));
  }
}
