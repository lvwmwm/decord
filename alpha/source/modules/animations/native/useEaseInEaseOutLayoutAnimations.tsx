// Module ID: 14036
// Function ID: 14037
// Name: useEaseInEaseOutLayoutAnimations
// Dependencies: [32, 19, 5300, 1661, 504, 1382, 2]
// Exports: default, useTriggeredLayoutTransition

// Module 14036 (useEaseInEaseOutLayoutAnimations)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import _mod1661 from "module_1661" /* 1661 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import size from "module_2" /* 2 */;

const f108258 = () => useReducedMotion.useReducedMotion;
const Easing = _mod1661.Easing;
let closure_5 = Easing.inOut(_mod1661.Easing.ease);
const result = size.fileFinishedImporting("modules/animations/native/useEaseInEaseOutLayoutAnimations.tsx");

export default function useEaseInEaseOutLayoutAnimations() {
  let stateFromStores;
  const items = [AccessibilityStore];
  const obj = stateFromStores(504);
  stateFromStores = obj.useStateFromStores(items, f108258);
  const items1 = [stateFromStores];
  return react.useMemo(() => {
    let easingResult;
    let easingResult1;
    let easingResult2;
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      return { entering: "fileBytes", exiting: "AnalyticEvents", layout: "AnalyticEvents" };
    } else {
      const ReduceMotion = tmp(1661).ReduceMotion;
      const tmp4 = stateFromStores ? ReduceMotion.Always : ReduceMotion.Never;
      const obj2 = { entering: easingResult.reduceMotion(tmp4), exiting: easingResult1.reduceMotion(tmp4), layout: easingResult2.reduceMotion(tmp4) };
      const FadeIn = tmp(1661).FadeIn;
      const durationResult = FadeIn.duration(300);
      easingResult = durationResult.easing(closure_5);
      const FadeOut = tmp(1661).FadeOut;
      const durationResult1 = FadeOut.duration(300);
      easingResult1 = durationResult1.easing(closure_5);
      const LinearTransition = tmp(1661).LinearTransition;
      const durationResult2 = LinearTransition.duration(300);
      easingResult2 = durationResult2.easing(closure_5);
      return obj2;
    }
  }, items1);
};
export function useTriggeredLayoutTransition() {
  let closure_129_0;
  let stateFromStores;
  let tmp3;
  let useReducedMotion;
  let obj = stateFromStores(504);
  const items = [AccessibilityStore];
  stateFromStores = obj.useStateFromStores(items, f108258);
  let obj2 = react;
  const items1 = [stateFromStores];
  const layout = react.useMemo(() => {
    let easingResult;
    let easingResult1;
    let easingResult2;
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      return { entering: "fileBytes", exiting: "AnalyticEvents", layout: "AnalyticEvents" };
    } else {
      const ReduceMotion = tmp(1661).ReduceMotion;
      const tmp4 = stateFromStores ? ReduceMotion.Always : ReduceMotion.Never;
      const obj2 = { entering: easingResult.reduceMotion(tmp4), exiting: easingResult1.reduceMotion(tmp4), layout: easingResult2.reduceMotion(tmp4) };
      const FadeIn = tmp(1661).FadeIn;
      const durationResult = FadeIn.duration(300);
      easingResult = durationResult.easing(closure_5);
      const FadeOut = tmp(1661).FadeOut;
      const durationResult1 = FadeOut.duration(300);
      easingResult1 = durationResult1.easing(closure_5);
      const LinearTransition = tmp(1661).LinearTransition;
      const durationResult2 = LinearTransition.duration(300);
      easingResult2 = durationResult2.easing(closure_5);
      return obj2;
    }
  }, items1).layout;
  [tmp3, closure_129_0] = _slicedToArray(react.useState(false), 2);
  const tmp2 = _slicedToArray(react.useState(false), 2);
  let closure_1 = react.useRef(undefined);
  const effect = react.useEffect(() => () => clearTimeout(ref.current), []);
  let tmp5;
  if (tmp3) {
    tmp5 = layout;
  }
  const obj3 = {
    layout: tmp5,
    trigger: obj2.useCallback(() => {
      stateFromStores(true);
      clearTimeout(ref.current);
      ref.current = setTimeout(() => closure_1_0(false), 400);
    }, [])
  };
  return obj3;
}
