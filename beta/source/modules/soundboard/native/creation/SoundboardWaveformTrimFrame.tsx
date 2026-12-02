// Module ID: 20111
// Function ID: 20112
// Name: SoundboardWaveformTrimFrame
// Dependencies: [19, 17, 21, 575, 20103, 5101, 1655, 5361, 20112, 1112, 2]
// Exports: default

// Module 20111 (SoundboardWaveformTrimFrame)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import LegacyBaseButton from "LegacyBaseButton" /* 5361 */;
import SoundboardAudioNative from "SoundboardAudioNative" /* 20103 */;
import SoundboardTrimWindow from "SoundboardTrimWindow" /* 20112 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5101 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let rect;
let rect1;
let size;
let size1;
let tmp;
const _mod1655 = tmp(1655);
function InnerCorner(corner) {
  let items1;
  let obj4;
  corner = corner.corner;
  const tmp = closure_10();
  let tmp2 = "topLeft" === corner;
  if (!tmp2) {
    tmp2 = "bottomLeft" === corner;
  }
  let str3 = "bottom";
  let str4 = "bottom";
  if (tmp2 || "topRight" === corner) {
    str4 = "top";
  }
  const obj = { [str4]: 2 };
  let str5 = "right";
  let str6 = "right";
  if (tmp2) {
    str6 = "left";
  }
  obj[str6] = PX_12;
  if (tmp2 || "topRight" === corner) {
    str3 = "top";
  }
  const obj2 = { [str3]: -4 };
  if (tmp2) {
    str5 = "left";
  }
  obj2[str5] = -4;
  const obj3 = { style: items, pointerEvents: "none", children: hasOwnProperty(View, obj4) };
  items = [tmp.innerCorner, obj];
  obj4 = { style: items1 };
  items1 = [tmp.innerCornerRing, obj2];
  return hasOwnProperty(View, obj3);
}
let View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const PX_12 = nativeDefault.space.PX_12;
const lg = nativeDefault.radii.lg;
let closure_8 = 1 / SoundboardAudioNative.WAVEFORM_BAR_COUNT;
let items = [{ name: "increment" }, { name: "decrement" }];
let createStyles = createStyles_mod;
let obj = { container: { position: "absolute", top: 0, left: 0 }, frame: { position: "absolute", top: -2, borderRadius: lg, overflow: "hidden" }, frameSide: rect, frameStartSide: { left: 0 }, frameEndSide: { right: 0 }, frameEdge: rect1, frameTopEdge: { top: 0 }, frameBottomEdge: { bottom: 0 }, innerCorner: { position: "absolute", width: 4, height: 4, overflow: "hidden" }, innerCornerRing: size, sideTouchTarget: { position: "absolute", top: 0, bottom: 0, width: 44, alignItems: "center", justifyContent: "center" }, grip: size1, disabled: { opacity: 0.5 } };
rect = { position: "absolute", top: 0, bottom: 0, width: PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
createStyles = createStyles.createStyles;
rect1 = { position: "absolute", left: PX_12, right: PX_12, height: 2, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
size = { position: "absolute", width: 16, height: 16, borderWidth: 4, borderRadius: 8, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
size1 = { width: 3, height: "45%", borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.ICON_OVERLAY_LIGHT, opacity: 0.8 };
let closure_10 = createStyles(obj);
let closure_11 = ["topLeft", "topRight", "bottomLeft", "bottomRight"];
let closure_13 = { code: "(function SoundboardWaveformTrimFrameTsx1(next){let[startRatio,endRatio,lastNotifiedStart,NOTIFY_STEP_RATIO,lastNotifiedEnd,runOnJS,onChange]=this.__closure;startRatio.set(next.start);endRatio.set(next.end);if(Math.abs(next.start-lastNotifiedStart.get())>=NOTIFY_STEP_RATIO||Math.abs(next.end-lastNotifiedEnd.get())>=NOTIFY_STEP_RATIO){lastNotifiedStart.set(next.start);lastNotifiedEnd.set(next.end);runOnJS(onChange)(next);}})" };
let closure_14 = { code: "(function SoundboardWaveformTrimFrameTsx2(){let[gestureBeginStart,startRatio,gestureBeginEnd,endRatio,lastNotifiedStart,lastNotifiedEnd]=this.__closure;gestureBeginStart.set(startRatio.get());gestureBeginEnd.set(endRatio.get());lastNotifiedStart.set(startRatio.get());lastNotifiedEnd.set(endRatio.get());})" };
let closure_15 = { code: "(function SoundboardWaveformTrimFrameTsx3(event){let[gestureBeginStart,gestureBeginEnd,applyWindow,getNextWindow,width]=this.__closure;const begin={start:gestureBeginStart.get(),end:gestureBeginEnd.get()};applyWindow(getNextWindow(begin,event.translationX/width));})" };
let closure_16 = { code: "(function SoundboardWaveformTrimFrameTsx4(){let[runOnJS,onChange,startRatio,endRatio]=this.__closure;runOnJS(onChange)({start:startRatio.get(),end:endRatio.get()});})" };
let closure_17 = { code: "(function SoundboardWaveformTrimFrameTsx5(begin,delta){let[resizeTrimWindowStart,limits]=this.__closure;return resizeTrimWindowStart(begin,begin.start+delta,limits);})" };
let closure_18 = { code: "(function SoundboardWaveformTrimFrameTsx6(begin,delta){let[resizeTrimWindowEnd,limits]=this.__closure;return resizeTrimWindowEnd(begin,begin.end+delta,limits);})" };
let closure_19 = { code: "(function SoundboardWaveformTrimFrameTsx7(){let[startRatio,width,SIDE_BORDER_WIDTH,endRatio]=this.__closure;return{left:startRatio.get()*width-SIDE_BORDER_WIDTH,width:(endRatio.get()-startRatio.get())*width+SIDE_BORDER_WIDTH*2};})" };
let closure_20 = { code: "(function SoundboardWaveformTrimFrameTsx8(){let[startRatio,width,SIDE_BORDER_WIDTH,HANDLE_TOUCH_WIDTH]=this.__closure;return{left:startRatio.get()*width-SIDE_BORDER_WIDTH/2-HANDLE_TOUCH_WIDTH/2};})" };
let closure_21 = { code: "(function SoundboardWaveformTrimFrameTsx9(){let[endRatio,width,SIDE_BORDER_WIDTH,HANDLE_TOUCH_WIDTH]=this.__closure;return{left:endRatio.get()*width+SIDE_BORDER_WIDTH/2-HANDLE_TOUCH_WIDTH/2};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardWaveformTrimFrame.tsx");

export default function SoundboardWaveformTrimFrame(width) {
  let View2;
  let View3;
  let _window;
  let height;
  let intl;
  let intl2;
  let intl3;
  let items14;
  let items15;
  let items16;
  let items17;
  let items18;
  let items19;
  let items20;
  let items21;
  let items22;
  let limits;
  let obj15;
  let obj16;
  let obj18;
  let obj19;
  let obj8;
  let range;
  let range1;
  let range2;
  let startRatio;
  let str;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp8;
  let tmp9;
  width = width.width;
  ({ height, startRatio } = width);
  const endRatio = width.endRatio;
  ({ window: _window, limits } = width);
  const onChange = width.onChange;
  let flag = width.disabled;
  if (flag === undefined) {
    flag = false;
  }
  let callback;
  let callback1;
  let tmp = callback();
  let tmp2 = width;
  const tmp3 = endRatio;
  let obj = width(endRatio[6]);
  const sharedValue = obj.useSharedValue(0);
  let obj2 = width(endRatio[6]);
  const sharedValue1 = obj2.useSharedValue(1);
  const obj3 = width(endRatio[6]);
  const sharedValue2 = obj3.useSharedValue(0);
  const obj4 = width(endRatio[6]);
  const sharedValue3 = obj4.useSharedValue(1);
  items = [closure_13, startRatio, endRatio, sharedValue2, sharedValue2, sharedValue3, , ];
  const useCallback = limits.useCallback;
  items[6] = width(endRatio[6]).runOnJS;
  items[7] = onChange;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items;
  class SoundboardWaveformTrimFrameTsx1 {
    constructor(start) {
      const result = _undefined.set(start.start);
      const result1 = _undefined2.set(start.end);
      let tmp4 = Math.abs(start.start - _undefined3.get()) >= c3;
      const obj = _undefined3;
      if (!tmp4) {
        const _Math = Math;
        tmp4 = Math.abs(start.end - _undefined4.get()) >= tmp3;
      }
      if (tmp4) {
        const result2 = obj.set(start.start);
        const result3 = _undefined4.set(start.end);
        _undefined5(c6)(start);
      }
    }
  }
  let items1 = [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
  SoundboardWaveformTrimFrameTsx1.__closure = items1;
  SoundboardWaveformTrimFrameTsx1.__workletHash = 6954627080735;
  SoundboardWaveformTrimFrameTsx1.__initData = tmp8;
  let items2 = [startRatio, endRatio, sharedValue2, sharedValue3, onChange];
  callback = useCallback(SoundboardWaveformTrimFrameTsx1, items2);
  let items3 = [width, flag, startRatio, endRatio, sharedValue, sharedValue1, sharedValue2, sharedValue3, callback, onChange];
  callback1 = obj5.useCallback((arg0) => {
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp15;
    let tmp16;
    let tmp17;
    let tmp18;
    let tmp19;
    let tmp21;
    let tmp22;
    let tmp23;
    let tmp24;
    let tmp25;
    let tmp7;
    let tmp8;
    let tmp9;
    let tmp = require;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const activeOffsetXResult = PanResult.activeOffsetX([-8, 8]);
    items = [closure_14, sharedValue, startRatio, sharedValue1, endRatio, sharedValue2, sharedValue3];
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13] = items;
    const failOffsetYResult = activeOffsetXResult.failOffsetY([-6, 6]);
    const enabledResult = failOffsetYResult.enabled(!flag);
    class SoundboardWaveformTrimFrameTsx2 {
      constructor() {
        result = closure_0.set(closure_1.get());
        result1 = closure_2.set(closure_3.get());
        result2 = closure_4.set(closure_1.get());
        result3 = closure_5.set(closure_3.get());
        return;
      }
    }
    const items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13];
    SoundboardWaveformTrimFrameTsx2.__closure = items1;
    SoundboardWaveformTrimFrameTsx2.__workletHash = 3023134334460;
    SoundboardWaveformTrimFrameTsx2.__initData = tmp7;
    const items2 = [closure_15, sharedValue, sharedValue1, callback, arg0, width];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19] = items2;
    const onBeginResult = enabledResult.onBegin(SoundboardWaveformTrimFrameTsx2);
    const tmp4 = startRatio;
    const tmp6 = endRatio;
    class SoundboardWaveformTrimFrameTsx3 {
      constructor(arg0) {
        obj = { start: closure_0.get(), end: closure_1.get() };
        tmp = closure_2(closure_3(obj, arg0.translationX / closure_4));
        return;
      }
    }
    const items3 = [tmp15, tmp16, tmp17, tmp18, tmp19];
    SoundboardWaveformTrimFrameTsx3.__closure = items3;
    SoundboardWaveformTrimFrameTsx3.__workletHash = 5389417898781;
    SoundboardWaveformTrimFrameTsx3.__initData = tmp14;
    const items4 = [closure_16, , , , ];
    const onFinalize = onBeginResult.onUpdate(SoundboardWaveformTrimFrameTsx3).onFinalize;
    onBeginResult.onUpdate(SoundboardWaveformTrimFrameTsx3);
    items4[1] = _mod1655.runOnJS;
    items4[2] = onChange;
    items4[3] = tmp4;
    items4[4] = tmp6;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp21, tmp22, tmp23, tmp24, tmp25] = items4;
    class SoundboardWaveformTrimFrameTsx4 {
      constructor() {
        obj = { start: null, end: null };
        tmp = closure_0(closure_1);
        obj.start = closure_2.get();
        obj.end = closure_3.get();
        tmpResult = tmp(obj);
        return;
      }
    }
    const items5 = [tmp22, tmp23, tmp24, tmp25];
    SoundboardWaveformTrimFrameTsx4.__closure = items5;
    SoundboardWaveformTrimFrameTsx4.__workletHash = 3946163884715;
    SoundboardWaveformTrimFrameTsx4.__initData = tmp21;
    return onFinalize(SoundboardWaveformTrimFrameTsx4);
  }, items3);
  let items4 = [callback1];
  let items5 = [callback1, limits];
  const memo = obj5.useMemo(() => callback1(SoundboardTrimWindow.moveTrimWindow), items4);
  const items6 = [callback1, limits];
  const memo1 = obj5.useMemo(() => {
    let tmp2;
    let tmp3;
    let tmp4;
    items = [closure_17, SoundboardTrimWindow.resizeTrimWindowStart, limits];
    let c0;
    let c1;
    [tmp2, tmp3, tmp4] = items;
    const tmp = callback1;
    class SoundboardWaveformTrimFrameTsx5 {
      constructor(arg0, arg1) {
        return closure_0(arg0, arg0.start + arg1, closure_1);
      }
    }
    const items1 = [tmp3, tmp4];
    SoundboardWaveformTrimFrameTsx5.__closure = items1;
    SoundboardWaveformTrimFrameTsx5.__workletHash = 11941245798762;
    SoundboardWaveformTrimFrameTsx5.__initData = tmp2;
    return tmp(SoundboardWaveformTrimFrameTsx5);
  }, items5);
  const memo2 = obj5.useMemo(() => {
    let tmp2;
    let tmp3;
    let tmp4;
    items = [closure_18, SoundboardTrimWindow.resizeTrimWindowEnd, limits];
    let c0;
    let c1;
    [tmp2, tmp3, tmp4] = items;
    const tmp = callback1;
    class SoundboardWaveformTrimFrameTsx6 {
      constructor(arg0, arg1) {
        return closure_0(arg0, arg0.end + arg1, closure_1);
      }
    }
    const items1 = [tmp3, tmp4];
    SoundboardWaveformTrimFrameTsx6.__closure = items1;
    SoundboardWaveformTrimFrameTsx6.__workletHash = 15767517444998;
    SoundboardWaveformTrimFrameTsx6.__initData = tmp2;
    return tmp(SoundboardWaveformTrimFrameTsx6);
  }, items6);
  const items7 = [closure_19, startRatio, width, , ];
  const tmp21 = sharedValue1;
  items7[3] = sharedValue1;
  items7[4] = endRatio;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp22, tmp23, tmp24, tmp25, tmp26] = items7;
  const tmp2Result = tmp2(tmp3[6]);
  class SoundboardWaveformTrimFrameTsx7 {
    constructor() {
      let value;
      const obj = { left: _undefined.get() * c1 - c2, width: (value - _undefined.get()) * c1 + 2 * c2 };
      value = _undefined2.get();
      return obj;
    }
  }
  const items8 = [tmp23, tmp24, tmp25, tmp26];
  SoundboardWaveformTrimFrameTsx7.__closure = items8;
  SoundboardWaveformTrimFrameTsx7.__workletHash = 5179280504621;
  SoundboardWaveformTrimFrameTsx7.__initData = tmp22;
  const animatedStyle = tmp2Result.useAnimatedStyle(SoundboardWaveformTrimFrameTsx7);
  const items9 = [closure_20, startRatio, width, tmp21, 44];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp28, tmp29, tmp30, tmp31, tmp32] = items9;
  const tmp2Result3 = tmp2(tmp3[6]);
  class SoundboardWaveformTrimFrameTsx8 {
    constructor() {
      const obj = { left: _undefined.get() * c1 - c2 / 2 - c3 / 2 };
      return obj;
    }
  }
  const items10 = [tmp29, tmp30, tmp31, tmp32];
  SoundboardWaveformTrimFrameTsx8.__closure = items10;
  SoundboardWaveformTrimFrameTsx8.__workletHash = 13876922651228;
  SoundboardWaveformTrimFrameTsx8.__initData = tmp28;
  const animatedStyle1 = tmp2Result3.useAnimatedStyle(SoundboardWaveformTrimFrameTsx8);
  const items11 = [closure_21, endRatio, width, tmp21, 44];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp34, tmp35, tmp36, tmp37, tmp38] = items11;
  const tmp2Result4 = tmp2(tmp3[6]);
  class SoundboardWaveformTrimFrameTsx9 {
    constructor() {
      const obj = { left: _undefined.get() * c1 + c2 / 2 - c3 / 2 };
      return obj;
    }
  }
  const items12 = [tmp35, tmp36, tmp37, tmp38];
  SoundboardWaveformTrimFrameTsx9.__closure = items12;
  SoundboardWaveformTrimFrameTsx9.__workletHash = 13441164809115;
  SoundboardWaveformTrimFrameTsx9.__initData = tmp34;
  const items13 = [tmp.container, { width, height }, ];
  let disabled = null;
  const animatedStyle2 = tmp2Result4.useAnimatedStyle(SoundboardWaveformTrimFrameTsx9);
  if (flag) {
    disabled = tmp.disabled;
  }
  const obj6 = { style: items13, pointerEvents: str, children: items20 };
  items13[2] = disabled;
  str = "box-none";
  if (flag) {
    str = "none";
  }
  const obj7 = { gesture: memo, children: sharedValue(View, obj8) };
  const GestureDetector = tmp2(tmp3[7]).GestureDetector;
  obj8 = {
    style: items14,
    accessible: true,
    accessibilityRole: "adjustable",
    accessibilityLabel: intl.string(tmp2(tmp3[9]).t.t1uaic),
    accessibilityState: { disabled: flag },
    accessibilityValue: range,
    accessibilityActions: sharedValue3,
    onAccessibilityAction(nativeEvent) {
      const tmp2 = flag;
      if (!tmp2) {
        let tmp5;
        if ("increment" === nativeEvent.nativeEvent.actionName) {
          tmp5 = closure_8;
        } else {
          tmp5 = -closure_8;
        }
        const obj = { start: startRatio.get(), end: endRatio.get() };
        const tmpResult = tmp(obj, tmp5);
        const result = startRatio.set(tmpResult.start);
        const result1 = endRatio.set(tmpResult.end);
        onChange(tmpResult);
      }
    },
    children: items16
  };
  items14 = [tmp.frame, , ];
  const obj9 = { height: height + 4 };
  items14[1] = obj9;
  items14[2] = animatedStyle;
  View = startRatio(tmp3[6]).View;
  intl = tmp2(tmp3[9]).intl;
  range = { min: 0, max: 100, now: Math.round(100 * _window.start) };
  const obj10 = { style: items15 };
  items15 = [, ];
  ({ frameSide: arr16[0], frameStartSide: arr16[1] } = tmp);
  items16 = [flag(onChange, obj10), , , , ];
  const obj11 = { style: items17 };
  items17 = [, ];
  ({ frameSide: arr18[0], frameEndSide: arr18[1] } = tmp);
  items16[1] = flag(onChange, obj11);
  const obj12 = { style: items18 };
  items18 = [, ];
  ({ frameEdge: arr19[0], frameTopEdge: arr19[1] } = tmp);
  items16[2] = flag(onChange, obj12);
  const obj13 = { style: items19 };
  items19 = [, ];
  ({ frameEdge: arr20[0], frameBottomEdge: arr20[1] } = tmp);
  items16[3] = flag(onChange, obj13);
  items16[4] = callback1.map((corner) => {
    const obj = { corner };
    return flag(InnerCorner, obj, corner);
  });
  items20 = [flag(GestureDetector, obj7), , ];
  const obj14 = { gesture: memo1, children: flag(View2, obj15) };
  const GestureDetector2 = tmp2(tmp3[7]).GestureDetector;
  obj15 = {
    style: items21,
    accessible: true,
    accessibilityRole: "adjustable",
    accessibilityLabel: intl2.string(tmp2(tmp3[9]).t["+BTvw8"]),
    accessibilityState: { disabled: flag },
    accessibilityValue: range1,
    accessibilityActions: sharedValue3,
    onAccessibilityAction(nativeEvent) {
      const tmp = flag;
      if (!tmp) {
        let tmp4;
        if ("increment" === nativeEvent.nativeEvent.actionName) {
          tmp4 = closure_8;
        } else {
          tmp4 = -closure_8;
        }
        const obj = { start: startRatio.get(), end: endRatio.get() };
        const obj2 = SoundboardTrimWindow;
        const result = obj2.resizeTrimWindowStart(obj, obj.start + tmp4, limits);
        const result1 = startRatio.set(result.start);
        const result2 = endRatio.set(result.end);
        onChange(result);
      }
    },
    children: flag(onChange, obj16)
  };
  items21 = [tmp.sideTouchTarget, animatedStyle1];
  View2 = startRatio(tmp3[6]).View;
  intl2 = tmp2(tmp3[9]).intl;
  range1 = { min: 0, max: 100, now: Math.round(100 * _window.start) };
  obj16 = { style: tmp.grip };
  items20[1] = flag(GestureDetector2, obj14);
  const obj17 = { gesture: memo2, children: flag(View3, obj18) };
  const GestureDetector3 = tmp2(tmp3[7]).GestureDetector;
  obj18 = {
    style: items22,
    accessible: true,
    accessibilityRole: "adjustable",
    accessibilityLabel: intl3.string(tmp2(tmp3[9]).t.bBgBYo),
    accessibilityState: { disabled: flag },
    accessibilityValue: range2,
    accessibilityActions: sharedValue3,
    onAccessibilityAction(nativeEvent) {
      const tmp = flag;
      if (!tmp) {
        let tmp4;
        if ("increment" === nativeEvent.nativeEvent.actionName) {
          tmp4 = closure_8;
        } else {
          tmp4 = -closure_8;
        }
        const obj = { start: startRatio.get(), end: endRatio.get() };
        const obj2 = SoundboardTrimWindow;
        const resizeTrimWindowEndResult = obj2.resizeTrimWindowEnd(obj, obj.end + tmp4, limits);
        const result = startRatio.set(resizeTrimWindowEndResult.start);
        const result1 = endRatio.set(resizeTrimWindowEndResult.end);
        onChange(resizeTrimWindowEndResult);
      }
    },
    children: flag(onChange, obj19)
  };
  items22 = [tmp.sideTouchTarget, animatedStyle2];
  View3 = startRatio(tmp3[6]).View;
  intl3 = tmp2(tmp3[9]).intl;
  range2 = { min: 0, max: 100, now: Math.round(100 * _window.end) };
  obj19 = { style: tmp.grip };
  items20[2] = flag(GestureDetector3, obj17);
  return sharedValue(onChange, obj6);
};
export const SIDE_BORDER_WIDTH = PX_12;
export const TOP_BORDER_WIDTH = 2;
export const OUTER_RADIUS = lg;
