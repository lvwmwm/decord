// Module ID: 13152
// Function ID: 13153
// Name: useChatInputMaxHeight
// Dependencies: [32, 19, 1503, 13119, 1633, 1660, 2028, 6774, 5898, 1501, 13153, 13154, 13155, 5857, 6766, 2]
// Exports: default, getChatInputHeightAnimationTiming, getChatInputHeightAnimationTimingWorklet, getChatInputMaxHeightWorklet, getChatInputMinHeight

// Module 13152 (useChatInputMaxHeight)
import KeyboardTypes from "KeyboardTypes" /* 1633 */;
import _mod1660 from "module_1660" /* 1660 */;
import useSystemKeyboardHeight from "useSystemKeyboardHeight" /* 2028 */;
import timing_timing from "timing/timing" /* 5857 */;
import useKeyboardType from "useKeyboardType" /* 5898 */;
import timingPresets from "timingPresets" /* 6766 */;
import useCustomKeyboardHeight from "useCustomKeyboardHeight" /* 6774 */;
import ChatInputConstants from "ChatInputConstants" /* 13119 */;
import useKeyboardStateSharedValue from "useKeyboardStateSharedValue" /* 13153 */;
import useWindowDimensionsSharedValue from "useWindowDimensionsSharedValue" /* 13154 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import subscribeToKeyboardUIStore from "subscribeToKeyboardUIStore" /* 1503 */;
import size from "module_2" /* 2 */;

let tmp;
let tmp10;
let tmp11;
let tmp12;
let tmp2;
let tmp3;
let tmp4;
let tmp5;
let tmp6;
let tmp7;
let tmp8;
let tmp9;
const useWindowDimensions = tmp(1501);
function getChatInputMaxHeight() {
  const obj = useSystemKeyboardHeight;
  let systemKeyboardHeight = obj.getSystemKeyboardHeight();
  const obj2 = useCustomKeyboardHeight;
  const customKeyboardHeight = obj2.getCustomKeyboardHeight();
  const obj3 = useKeyboardType;
  const keyboardType = obj3.getKeyboardType();
  if (keyboardType !== KeyboardTypes.KeyboardTypes.SYSTEM) {
    systemKeyboardHeight = customKeyboardHeight;
  }
  const tmpResult = useWindowDimensions;
  return Math.min(200, Math.max(2 * CHAT_INPUT_PILL_CONTENT_SIZE, tmpResult.getWindowDimensions({ ignoreKeyboard: true }).height - systemKeyboardHeight - 200));
}
const CHAT_INPUT_PILL_CONTENT_SIZE = ChatInputConstants.CHAT_INPUT_PILL_CONTENT_SIZE;
const SYSTEM = KeyboardTypes.KeyboardTypes.SYSTEM;
const linear = _mod1660.Easing.linear;
let items = [{ code: "(function getChatInputMaxHeightWorklet_useChatInputMaxHeightTsx1(){let[getKeyboardStateWorklet,KEYBOARD_TYPE_SYSTEM,getWindowDimensionsWorklet,MAX_HEIGHT,MIN_HEIGHT]=this.__closure;const{keyboardHeight:keyboardHeightSystem,customKeyboardHeight:customKeyboardHeight,keyboardType:keyboardType}=getKeyboardStateWorklet();const keyboardHeight=keyboardType!==KEYBOARD_TYPE_SYSTEM?customKeyboardHeight:keyboardHeightSystem;const window=getWindowDimensionsWorklet({ignoreKeyboard:true});const windowHeightNoKeyboard=window.height-keyboardHeight;return Math.min(MAX_HEIGHT,Math.max(MIN_HEIGHT*2,windowHeightNoKeyboard-MAX_HEIGHT));})" }, useKeyboardStateSharedValue.getKeyboardStateWorklet, SYSTEM, useWindowDimensionsSharedValue.getWindowDimensionsWorklet, 200, CHAT_INPUT_PILL_CONTENT_SIZE];
let c4;
[tmp2, tmp3, tmp4, tmp5, tmp6, tmp7] = items;
function getChatInputMaxHeightWorklet() {
  const tmp = _undefined();
  let customKeyboardHeight = tmp.keyboardHeight;
  if (tmp.keyboardType !== c1) {
    customKeyboardHeight = tmp.customKeyboardHeight;
  }
  return Math.min(c3, Math.max(2 * c4, _undefined2({ ignoreKeyboard: true }).height - customKeyboardHeight - c3));
}
const items1 = [tmp3, tmp4, tmp5, tmp6, tmp7];
getChatInputMaxHeightWorklet.__closure = items1;
getChatInputMaxHeightWorklet.__workletHash = 4759461578764;
getChatInputMaxHeightWorklet.__initData = tmp2;
const items2 = [{ code: "(function getChatInputHeightAnimationTimingWorklet_useChatInputMaxHeightTsx2(contentSize,minHeight){let[getChatInputMaxHeightWorklet,withTiming,timingFastDuration,EASING_LINEAR]=this.__closure;const value=Math.min(Math.max(contentSize,minHeight),getChatInputMaxHeightWorklet());return withTiming(value,{duration:timingFastDuration,easing:EASING_LINEAR});})" }, getChatInputMaxHeightWorklet, timing_timing.withTiming, timingPresets.timingFastDuration, linear];
let c0;
let c1;
let c2;
let c3;
[tmp8, tmp9, tmp10, tmp11, tmp12] = items2;
function getChatInputHeightAnimationTimingWorklet(arg0, arg1) {
  const bound = Math.max(arg0, arg1);
  const obj = { duration, easing };
  return _undefined2(min(bound, _undefined()), obj);
}
const items3 = [tmp9, tmp10, tmp11, tmp12];
getChatInputHeightAnimationTimingWorklet.__closure = items3;
getChatInputHeightAnimationTimingWorklet.__workletHash = 430017435917;
getChatInputHeightAnimationTimingWorklet.__initData = tmp8;
const result = size.fileFinishedImporting("modules/chat_input/native/useChatInputMaxHeight.tsx");

export default function useChatInputMaxHeight(arg0) {
  let closure_1;
  let first;
  let closure_0 = arg0;
  [first, closure_1] = react.useState(getChatInputMaxHeight);
  const items = [arg0];
  const effect = react.useEffect(() => {
    function maybeUpdateMaxHeight() {
      let tmp = closure_1((arg0) => {
        const obj = closure_0(closure_2_2[6]);
        let systemKeyboardHeight = obj.getSystemKeyboardHeight();
        const obj2 = closure_0(closure_2_2[7]);
        const customKeyboardHeight = obj2.getCustomKeyboardHeight();
        const obj3 = closure_0(closure_2_2[8]);
        const keyboardType = obj3.getKeyboardType();
        const tmp = closure_0;
        const tmp2 = closure_2_2;
        if (keyboardType !== closure_0(closure_2_2[4]).KeyboardTypes.SYSTEM) {
          systemKeyboardHeight = customKeyboardHeight;
        }
        let tmp6 = arg0;
        const tmpResult = tmp(tmp2[9]);
        const bound = Math.min(200, Math.max(2 * closure_2_6, tmpResult.getWindowDimensions({ ignoreKeyboard: true }).height - systemKeyboardHeight - 200));
        if (arg0 !== bound) {
          tmp6 = bound;
          if (closure_1_0 != null) {
            closure_1_0();
            tmp6 = bound;
          }
        }
        return tmp6;
      });
    }
    closure_0 = closure_1(dependencyMap[12])(maybeUpdateMaxHeight);
    closure_1 = subscribeToKeyboardUIStore(maybeUpdateMaxHeight);
    return () => {
      closure_0();
      closure_1();
    };
  }, items);
  return first;
};
export function getChatInputMinHeight() {
  return CHAT_INPUT_PILL_CONTENT_SIZE;
}
export { getChatInputMaxHeight };
export { getChatInputMaxHeightWorklet };
export function getChatInputHeightAnimationTiming(height, arg1) {
  const _Math = Math;
  const bound = Math.max(height, arg1);
  const obj = useSystemKeyboardHeight;
  let systemKeyboardHeight = obj.getSystemKeyboardHeight();
  const obj2 = useCustomKeyboardHeight;
  const customKeyboardHeight = obj2.getCustomKeyboardHeight();
  const obj3 = useKeyboardType;
  const keyboardType = obj3.getKeyboardType();
  if (keyboardType !== KeyboardTypes.KeyboardTypes.SYSTEM) {
    systemKeyboardHeight = customKeyboardHeight;
  }
  const tmp2Result = useWindowDimensions;
  const minResult = min(bound, Math.min(200, Math.max(2 * CHAT_INPUT_PILL_CONTENT_SIZE, tmp2Result.getWindowDimensions({ ignoreKeyboard: true }).height - systemKeyboardHeight - 200)));
  const tmp2Result2 = timing_timing;
  const obj4 = { duration: timingPresets.timingFastDuration, easing: linear };
  return tmp2Result2.withTiming(minResult, obj4);
}
export { getChatInputHeightAnimationTimingWorklet };
