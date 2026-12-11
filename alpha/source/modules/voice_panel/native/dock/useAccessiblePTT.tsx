// Module ID: 18830
// Function ID: 18831
// Name: useAccessiblePTT
// Dependencies: [32, 19, 5745, 18831, 7344, 2]
// Exports: default

// Module 18830 (useAccessiblePTT)
import useIsScreenReaderEnabled from "useIsScreenReaderEnabled" /* 5745 */;
import useStableCallbackDefault from "useStableCallback" /* 7344 */;
import useIsConnectedToVoiceChannelDefault from "useIsConnectedToVoiceChannel" /* 18831 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/voice_panel/native/dock/useAccessiblePTT.tsx");

export default function useAccessiblePTT(arg0, arg1, arg2) {
  let closure_129_5;
  let obj3;
  let str;
  let tmp12;
  let tmp4;
  let closure_0 = arg1;
  let closure_1 = arg2;
  const obj = useIsScreenReaderEnabled;
  const isScreenReaderEnabled = obj.useIsScreenReaderEnabled();
  const tmp2 = useIsConnectedToVoiceChannelDefault(arg0);
  let closure_3 = tmp2;
  let closure_4 = react.useRef(false);
  [tmp4, closure_129_5] = _slicedToArray(react.useState(false), 2);
  const items = [arg1, arg2];
  const tmp3 = _slicedToArray(react.useState(false), 2);
  const callback = react.useCallback((current) => {
    if (ref.current !== current) {
      ref.current = current;
      closure_1_5(current);
      if (current) {
        closure_0();
      } else {
        closure_1();
      }
    }
  }, items);
  const items1 = [tmp2, isScreenReaderEnabled, callback];
  const items2 = [isScreenReaderEnabled, callback];
  const callback1 = react.useCallback(() => {
    const tmp = closure_3 && !isScreenReaderEnabled;
    if (tmp) {
      callback(true);
    }
  }, items1);
  const items3 = [tmp2, callback];
  const callback2 = react.useCallback(() => {
    const tmp = isScreenReaderEnabled;
    if (!tmp) {
      callback(false);
    }
  }, items2);
  const items4 = [tmp2, isScreenReaderEnabled, callback];
  const callback3 = react.useCallback((arg0) => {
    const tmp = arg0 && !closure_3;
    if (!tmp) {
      callback(arg0);
    }
  }, items3);
  const callback4 = react.useCallback(() => {
    const tmp = closure_3 && isScreenReaderEnabled;
    if (tmp) {
      callback(!ref.current);
    }
  }, items4);
  const tmp10 = useStableCallbackDefault(() => callback(false));
  let closure_7 = tmp10;
  const items5 = [arg0, tmp2, isScreenReaderEnabled, tmp10];
  const layoutEffect = react.useLayoutEffect(() => {
    const tmp = closure_3;
    if (!tmp) {
      closure_7();
    }
    return closure_7;
  }, items5);
  const obj2 = { isScreenReaderEnabled, isActive: tmp4, setActiveFromScreenReader: callback3, startGesture: callback1, endGesture: callback2, accessibilityProps: obj3 };
  obj3 = { onPress: callback4, accessibilityRole: str, accessibilityState: tmp12 };
  str = "button";
  if (isScreenReaderEnabled) {
    str = "togglebutton";
  }
  tmp12 = undefined;
  if (isScreenReaderEnabled) {
    tmp12 = { checked: tmp4 };
    const obj4 = { checked: tmp4 };
  }
  return obj2;
};
