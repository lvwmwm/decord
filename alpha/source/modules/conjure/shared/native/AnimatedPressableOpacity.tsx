// Module ID: 15149
// Function ID: 15150
// Name: AnimatedPressableOpacity
// Dependencies: [19, 17, 21, 1662, 5949, 6859, 2]
// Exports: default

// Module 15149 (AnimatedPressableOpacity)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import timing_timing from "timing/timing" /* 5949 */;
import timingPresets from "timingPresets" /* 6859 */;
import react from "react" /* 19 */;
import module_1662 from "module_1662" /* 1662 */;
import size from "module_2" /* 2 */;

let set;

const Pressable = react_native.Pressable;
const jsx = Fragment.jsx;
let closure_4 = module_1662.createAnimatedComponent(Pressable);
let closure_5 = { code: "(function AnimatedPressableOpacityTsx1(){let[pressed,PRESSED_OPACITY]=this.__closure;return{opacity:1-pressed.get()*(1-PRESSED_OPACITY)};})" };
let result = size.fileFinishedImporting("modules/conjure/shared/native/AnimatedPressableOpacity.tsx");

export default function AnimatedPressableOpacity(onPressIn) {
  let tmp5;
  let tmp6;
  let tmp7;
  onPressIn = onPressIn.onPressIn;
  const onPressOut = onPressIn.onPressOut;
  const style = onPressIn.style;
  const merged = Object.assign(onPressIn, Object.assign({ style: 0, onPressIn: 0, onPressOut: 0 }));
  let obj = onPressIn(onPressOut[3]);
  const sharedValue = obj.useSharedValue(0);
  const items = [onPressIn, sharedValue];
  const items1 = [onPressOut, sharedValue];
  const callback = sharedValue.useCallback((arg0) => {
    set = sharedValue.set;
    const obj = timing_timing;
    const result = set(obj.withTiming(1, timingPresets.timingFast));
    if (onPressIn != null) {
      tmp2(arg0);
    }
  }, items);
  const callback1 = sharedValue.useCallback((arg0) => {
    set = sharedValue.set;
    const obj = timing_timing;
    const result = set(obj.withTiming(0, timingPresets.timingFast));
    if (onPressOut != null) {
      tmp2(arg0);
    }
  }, items1);
  const items2 = [closure_5, sharedValue, 0.5];
  let c0;
  let c1;
  [tmp5, tmp6, tmp7] = items2;
  const obj2 = onPressIn(onPressOut[3]);
  class AnimatedPressableOpacityTsx1 {
    constructor() {
      const obj = { opacity: 1 - _undefined.get() * (1 - c1) };
      return obj;
    }
  }
  const items3 = [tmp6, tmp7];
  AnimatedPressableOpacityTsx1.__closure = items3;
  AnimatedPressableOpacityTsx1.__workletHash = 9343449537480;
  AnimatedPressableOpacityTsx1.__initData = tmp5;
  const animatedStyle = obj2.useAnimatedStyle(AnimatedPressableOpacityTsx1);
  const merged1 = Object.assign(merged);
  const items4 = [style, animatedStyle];
  return <closure_4 style={items4} onPressIn={callback} onPressOut={callback1} />;
};
