// Module ID: 19267
// Function ID: 19268
// Name: ConjureTipSwap
// Dependencies: [19, 21, 1659, 5788, 2]
// Exports: default

// Module 19267 (ConjureTipSwap)
import Fragment from "Fragment" /* 21 */;
import _mod1659 from "module_1659" /* 1659 */;
import timing_timing from "timing/timing" /* 5788 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const _modDef1659 = _mod1659;
let set;

function TipFade(children) {
  let tmp4;
  let tmp5;
  let sharedValue;
  children = children.children;
  let obj = sharedValue(1659);
  sharedValue = obj.useSharedValue(0);
  const items = [sharedValue];
  const effect = react.useEffect(() => {
    let Easing;
    set = sharedValue.set;
    let obj = { duration: 260, easing: Easing.out(_mod1659.Easing.ease) };
    const withTiming = timing_timing.withTiming;
    timing_timing;
    Easing = _mod1659.Easing;
    const result = set(withTiming(1, obj));
    return () => {
      const obj = sharedValue(dependencyMap[2]);
      return obj.cancelAnimation(closure_1_0);
    };
  }, items);
  const items1 = [closure_6, sharedValue];
  let c0;
  [tmp4, tmp5] = items1;
  const obj2 = sharedValue(1659);
  class ConjureTipSwapTsx2 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items2 = [tmp5];
  ConjureTipSwapTsx2.__closure = items2;
  ConjureTipSwapTsx2.__workletHash = 3658078359029;
  ConjureTipSwapTsx2.__initData = tmp4;
  const style = obj2.useAnimatedStyle(ConjureTipSwapTsx2);
  return jsx(_modDef1659.View, { style, children });
}
const jsx = Fragment.jsx;
let closure_5 = { code: "(function ConjureTipSwapTsx1(){let[offset]=this.__closure;return{transform:[{translateY:offset.get()}]};})" };
let closure_6 = { code: "(function ConjureTipSwapTsx2(){let[opacity]=this.__closure;return{opacity:opacity.get()};})" };
let result = size.fileFinishedImporting("modules/conjure/tips/native/ConjureTipSwap.tsx");

export default function ConjureTipSwap(presentation) {
  let tmp4;
  let tmp5;
  presentation = presentation.presentation;
  let sharedValue;
  const render = presentation.render;
  let obj = sharedValue(1659);
  sharedValue = obj.useSharedValue(10);
  let items = [sharedValue];
  const effect = react.useEffect(() => {
    let Easing;
    set = sharedValue.set;
    let obj = { duration: 240, easing: Easing.out(_mod1659.Easing.ease) };
    const withTiming = timing_timing.withTiming;
    timing_timing;
    Easing = _mod1659.Easing;
    const result = set(withTiming(0, obj));
    return () => {
      const obj = sharedValue(dependencyMap[2]);
      return obj.cancelAnimation(closure_1_0);
    };
  }, items);
  const obj2 = sharedValue(1659);
  const items1 = [closure_5, sharedValue];
  let c0;
  [tmp4, tmp5] = items1;
  class ConjureTipSwapTsx1 {
    constructor() {
      let items;
      const obj = { transform: items };
      items = [{ translateY: _undefined.get() }];
      ({ translateY: _undefined.get() });
      return obj;
    }
  }
  const items2 = [tmp5];
  ConjureTipSwapTsx1.__closure = items2;
  ConjureTipSwapTsx1.__workletHash = 9975598309254;
  ConjureTipSwapTsx1.__initData = tmp4;
  const animatedStyle = obj2.useAnimatedStyle(ConjureTipSwapTsx1);
  ({ children: render(presentation) });
  const View = _modDef1659.View;
  return <View style={animatedStyle}>{null}</View>;
};
