// Module ID: 14466
// Function ID: 14467
// Name: useAppChannelClosed
// Dependencies: [32, 19, 5580, 14467, 2]
// Exports: default, markAppChannelExiting, requestAppChannelLaunch, useIsAppChannelClosed

// Module 14466 (useAppChannelClosed)
import useFrameBySurfaceDefault from "useFrameBySurface" /* 14467 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

let dependencyMap, importDefault;

let closure_4;
let hasOwnProperty;
function subscribeClosedState(arg0) {
  let closure_0 = arg0;
  set1.add(arg0);
  return () => {
    set1.delete(closure_0);
  };
}
let _slicedToArray = _slicedToArray_mod;
({ isLaunched: closure_4, makeFrameId: hasOwnProperty } = FramesConstants);
let set = new Set();
const map = new Map();
const map1 = new Map();
const set1 = new Set();
let result = size.fileFinishedImporting("modules/app_channels/useAppChannelClosed.tsx");

export default function useAppChannelClosed(shouldStartClosed) {
  let _undefined;
  let applicationId;
  let closure_0;
  let closure_2;
  let isActive;
  let surface;
  let tmp4;
  let tmp5;
  ({ applicationId, surface, isActive } = shouldStartClosed);
  shouldStartClosed = shouldStartClosed.shouldStartClosed;
  if (isActive === undefined) {
    isActive = true;
  }
  _slicedToArray = undefined;
  let tmp = closure_5(applicationId, surface);
  importDefault = tmp;
  let tmp2 = useFrameBySurfaceDefault(applicationId, surface);
  let obj = react;
  const tmp3 = _slicedToArray(react.useState(null), 2);
  [tmp4, tmp5] = tmp3;
  dependencyMap = tmp5;
  let frameId;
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
        let obj2 = set;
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
  const effect = obj.useEffect(function() {
    function handleLaunch() {
      set.delete(handleLaunch);
      set((arg0) => {
        let tmp = arg0;
        if (null != arg0) {
          const obj = { hasLaunched: false, isClosed: false };
          const merged = Object.assign(arg0);
          tmp = obj;
        }
        return tmp;
      });
    }
    let obj = map;
    let tmp = handleLaunch;
    const value = map.get(handleLaunch);
    set = value;
    let obj2 = value;
    if (null == value) {
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set();
      const result = obj.set(tmp, set);
      obj2 = set;
    }
    obj2.add(handleLaunch);
    return () => {
      set.delete(closure_0);
      set.delete(handleLaunch);
      const tmp = closure_0;
      if (0 === set.size) {
        map.delete(tmp);
      }
    };
  }, items);
  let frameId1;
  if (tmp4 != null) {
    frameId1 = tmp4.frameId;
  }
  _slicedToArray = tmp28;
  const items1 = [tmp, frameId1 === tmp && tmp4.isClosed];
  const effect1 = obj.useEffect(() => {
    const f110685 = (fn) => fn();
    const tmp = closure_2;
    if (tmp) {
      const obj = map1;
      let num = map1.get(closure_0);
      const tmp2 = closure_0;
      if (num == null) {
        num = 0;
      }
      const sum = num + 1;
      let result = obj.set(tmp2, sum);
      if (1 === sum) {
        let item = set1.forEach(f110685);
      }
      return () => {
        let num = map1.get(closure_1_0);
        if (num == null) {
          num = 0;
        }
        const diff = num - 1;
        if (diff <= 0) {
          map1.delete(closure_1_0);
          const item = set1.forEach(f110685);
        } else {
          const result = obj.set(tmp, diff);
        }
      };
    }
  }, items1);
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
export function useIsAppChannelClosed(arg0) {
  let closure_0 = arg0;
  return react.useSyncExternalStore(subscribeClosedState, () => {
    const hasItem = null != closure_0 && map1.has(tmp);
    return hasItem;
  });
}
export function markAppChannelExiting(frameId) {
  set.add(frameId);
}
export function requestAppChannelLaunch(arg0) {
  set.delete(arg0);
  const value = map.get(arg0);
  if (value != null) {
    const item = value.forEach((fn) => fn());
  }
}
