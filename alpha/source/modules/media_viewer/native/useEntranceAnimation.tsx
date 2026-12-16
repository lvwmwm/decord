// Module ID: 14905
// Function ID: 14906
// Name: useEntranceAnimation
// Dependencies: [32, 19, 1189, 5857, 1713, 2]
// Exports: useEntranceAnimation

// Module 14905 (useEntranceAnimation)
import native from "native" /* 1189 */;
import _mod1713 from "module_1713" /* 1713 */;
import timing_timing from "timing/timing" /* 5857 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let set;

let obj = { duration: 300, easing: native.STANDARD_EASING };
let closure_5 = { code: "(function useEntranceAnimationTsx1(){let[scheduleOnRN,incrementLoads]=this.__closure;scheduleOnRN(incrementLoads);})" };
let result = size.fileFinishedImporting("modules/media_viewer/native/useEntranceAnimation.tsx");

export function useEntranceAnimation(entranceAnimationDriver) {
  let callback;
  let tmp2;
  let tmp = callback(react.useState(0), 2);
  [tmp2, dependencyMap] = tmp;
  callback = react.useCallback(() => {
    dependencyMap((arg0) => arg0 + 1);
  }, []);
  let items = [entranceAnimationDriver];
  let items1 = [callback, entranceAnimationDriver];
  const handleLoadStart = react.useCallback(() => {
    set = entranceAnimationDriver.set;
    obj = timing_timing;
    const result = set(obj.withTiming(1, obj));
  }, items);
  const handleError = react.useCallback(() => {
    let tmp11;
    let tmp12;
    let tmp13;
    const tmp = entranceAnimationDriver;
    if (1 !== entranceAnimationDriver.get()) {
      set = tmp.set;
      const items = [closure_5, , ];
      const withTiming = timing_timing.withTiming;
      items[1] = _mod1713.scheduleOnRN;
      items[2] = callback;
      let c0;
      let c1;
      [tmp11, tmp12, tmp13] = items;
      function useEntranceAnimationTsx1() {
        _undefined(c1);
      }
      const items1 = [tmp12, tmp13];
      useEntranceAnimationTsx1.__closure = items1;
      useEntranceAnimationTsx1.__workletHash = 7358816578862;
      useEntranceAnimationTsx1.__initData = tmp11;
      const result = set(withTiming(1, tmp7, "respect-motion-settings", useEntranceAnimationTsx1));
    } else {
      callback();
    }
  }, items1);
  return { loads, handleLoadStart, handleError, handleLoad: handleError };
}
