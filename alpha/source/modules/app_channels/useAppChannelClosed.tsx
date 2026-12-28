// Module ID: 14285
// Function ID: 14286
// Name: useAppChannelClosed
// Dependencies: [32, 19, 5580, 14286, 2]
// Exports: default, markAppChannelExiting

// Module 14285 (useAppChannelClosed)
import useFrameBySurfaceDefault from "useFrameBySurface" /* 14286 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

let dependencyMap, importDefault;

let closure_4;
let hasOwnProperty;
({ isLaunched: closure_4, makeFrameId: hasOwnProperty } = FramesConstants);
const set = new Set();
const result = size.fileFinishedImporting("modules/app_channels/useAppChannelClosed.tsx");

export default function useAppChannelClosed(shouldStartClosed) {
  let _undefined;
  let applicationId;
  let closure_0;
  let isActive;
  let surface;
  let tmp4;
  let tmp5;
  ({ applicationId, surface, isActive } = shouldStartClosed);
  shouldStartClosed = shouldStartClosed.shouldStartClosed;
  if (isActive === undefined) {
    isActive = true;
  }
  let tmp = closure_5(applicationId, surface);
  importDefault = tmp;
  const tmp2 = useFrameBySurfaceDefault(applicationId, surface);
  let obj = react;
  [tmp4, tmp5] = _slicedToArray(react.useState(null), 2);
  dependencyMap = tmp5;
  let frameId;
  const tmp3 = _slicedToArray(react.useState(null), 2);
  if (tmp4 != null) {
    frameId = tmp4.frameId;
  }
  if (frameId !== tmp) {
    set.delete(tmp);
    const obj3 = { frameId: tmp, hasLaunched: false, isClosed: null == tmp2 && shouldStartClosed(), wasActive: isActive };
    null == tmp2 && shouldStartClosed();
    tmp5(obj3);
  } else {
    if (isActive) {
      if (!tmp4.wasActive) {
        const obj2 = set;
        if (set.has(tmp)) {
          obj2.delete(tmp);
          const obj4 = { frameId: tmp, hasLaunched: closure_4(tmp2), isClosed: false, wasActive: true };
          tmp5(obj4);
        }
      }
    }
    if (!closure_4(tmp2)) {
      if (null == tmp2) {
        if (tmp4.hasLaunched) {
          if (!tmp4.isClosed) {
            const obj5 = { isClosed: true, wasActive: isActive };
            let merged = Object.assign(tmp4);
            tmp5(obj5);
          }
        }
      }
      if (tmp4.wasActive !== isActive) {
        const obj6 = { wasActive: isActive };
        const merged1 = Object.assign(tmp4);
        tmp5(obj6);
      }
    } else {
      set.delete(tmp);
      const obj7 = { hasLaunched: true, isClosed: false, wasActive: isActive };
      const merged2 = Object.assign(tmp4);
      tmp5(obj7);
    }
  }
  const items = [tmp];
  const effect = obj.useEffect(() => () => {
    set.delete(closure_1_0);
  }, items);
  let frameId1;
  if (tmp4 != null) {
    frameId1 = tmp4.frameId;
  }
  return {
    isClosed: frameId1 === tmp && tmp4.isClosed,
    launch() {
      set.delete(closure_0);
      _undefined((arg0) => {
        let tmp = arg0;
        if (null != arg0) {
          const obj = { hasLaunched: false, isClosed: false };
          const merged = Object.assign(arg0);
          tmp = obj;
        }
        return tmp;
      });
    }
  };
};
export function markAppChannelExiting(frameId) {
  set.add(frameId);
}
