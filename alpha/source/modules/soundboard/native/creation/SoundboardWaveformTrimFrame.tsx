// Module ID: 20683
// Function ID: 20684
// Name: SoundboardWaveformTrimFrame
// Dependencies: [19, 17, 21, 575, 20675, 5218, 1658, 6993, 1113, 2]
// Exports: default, getTrimInMs, getTrimWindowLimits

// Module 20683 (SoundboardWaveformTrimFrame)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import LegacyBaseButton from "LegacyBaseButton" /* 6993 */;
import SoundboardAudioNative from "SoundboardAudioNative" /* 20675 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5218 */;
import size_mod from "module_2" /* 2 */;

let tmpResult;

let hasOwnProperty;
let metroRequire;
let rect;
let rect1;
let size;
let size1;
let tmp;
let tmp3;
let tmp4;
let tmp5;
let tmp6;
let tmp7;
const _mod1658 = tmp(1658);
function InnerCorner(corner) {
  let items1;
  let obj4;
  corner = corner.corner;
  const tmp = closure_13();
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
let items1 = [{ code: "(function getTrimWindowLimits_SoundboardWaveformTrimFrameTsx1(durationMs,maxLengthMs){let[MIN_TRIM_WINDOW_MS]=this.__closure;const maxLength=durationMs>0?Math.min(1,maxLengthMs/durationMs):1;return{minLength:Math.min(MIN_TRIM_WINDOW_MS/durationMs,maxLength),maxLength:maxLength};})" }, 500];
let c0;
[tmp3, tmp4] = items1;
function getTrimWindowLimits(arg0, arg1) {
  let num = 1;
  if (arg0 > 0) {
    const _Math = Math;
    num = Math.min(1, arg1 / arg0);
  }
  const obj = { minLength: Math.min(c0 / arg0, num), maxLength: num };
  return obj;
}
let items2 = [tmp4];
getTrimWindowLimits.__closure = items2;
getTrimWindowLimits.__workletHash = 7668414870964;
getTrimWindowLimits.__initData = tmp3;
let items3 = [{ code: "(function moveTrimWindow_SoundboardWaveformTrimFrameTsx2(window,delta){const length=window.end-window.start;const start=Math.min(Math.max(window.start+delta,0),1-length);return{start:start,end:start+length};})" }];
[tmp5] = items3;
function moveTrimWindow(end, arg1) {
  const diff = end.end - end.start;
  const bound = Math.min(Math.max(end.start + arg1, 0), 1 - diff);
  return { start: bound, end: bound + diff };
}
moveTrimWindow.__workletHash = 11647210261889;
moveTrimWindow.__initData = tmp5;
let items4 = [{ code: "(function resizeTrimWindowStart_SoundboardWaveformTrimFrameTsx3(window,nextStart,limits){const lowest=Math.max(0,window.end-limits.maxLength);const highest=window.end-limits.minLength;return{start:Math.min(Math.max(nextStart,lowest),highest),end:window.end};})" }];
[tmp6] = items4;
function resizeTrimWindowStart(end, arg1, minLength) {
  let diff;
  const obj = { start: Math.min(Math.max(arg1, Math.max(0, end.end - minLength.maxLength)), diff), end: end.end };
  diff = end.end - minLength.minLength;
  return obj;
}
resizeTrimWindowStart.__workletHash = 6357528471453;
resizeTrimWindowStart.__initData = tmp6;
let items5 = [{ code: "(function resizeTrimWindowEnd_SoundboardWaveformTrimFrameTsx4(window,nextEnd,limits){const lowest=window.start+limits.minLength;const highest=Math.min(1,window.start+limits.maxLength);return{start:window.start,end:Math.max(Math.min(nextEnd,highest),lowest)};})" }];
[tmp7] = items5;
function resizeTrimWindowEnd(start, arg1, minLength) {
  const sum = start.start + minLength.minLength;
  const obj = { start: start.start, end: Math.max(Math.min(arg1, Math.min(1, start.start + minLength.maxLength)), sum) };
  return obj;
}
resizeTrimWindowEnd.__workletHash = 16561760729733;
resizeTrimWindowEnd.__initData = tmp7;
let createStyles = createStyles_mod;
let obj = { container: { position: "absolute", top: 0, left: 0 }, frame: { position: "absolute", top: -2, borderRadius: lg, overflow: "hidden" }, frameSide: rect, frameStartSide: { left: 0 }, frameEndSide: { right: 0 }, frameEdge: rect1, frameTopEdge: { top: 0 }, frameBottomEdge: { bottom: 0 }, innerCorner: { position: "absolute", width: 4, height: 4, overflow: "hidden" }, innerCornerRing: size, sideTouchTarget: { position: "absolute", top: 0, bottom: 0, width: 44, alignItems: "center", justifyContent: "center" }, grip: size1, disabled: { opacity: 0.5 } };
rect = { position: "absolute", top: 0, bottom: 0, width: PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
createStyles = createStyles.createStyles;
rect1 = { position: "absolute", left: PX_12, right: PX_12, height: 2, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
size = { position: "absolute", width: 16, height: 16, borderWidth: 4, borderRadius: 8, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
size1 = { width: 3, height: "45%", borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.ICON_OVERLAY_LIGHT, opacity: 0.8 };
let closure_13 = createStyles(obj);
let closure_14 = ["topLeft", "topRight", "bottomLeft", "bottomRight"];
let closure_16 = { code: "(function SoundboardWaveformTrimFrameTsx5(next){let[startRatio,endRatio,lastNotifiedStart,NOTIFY_STEP_RATIO,lastNotifiedEnd,runOnJS,onChange]=this.__closure;startRatio.set(next.start);endRatio.set(next.end);if(Math.abs(next.start-lastNotifiedStart.get())>=NOTIFY_STEP_RATIO||Math.abs(next.end-lastNotifiedEnd.get())>=NOTIFY_STEP_RATIO){lastNotifiedStart.set(next.start);lastNotifiedEnd.set(next.end);runOnJS(onChange)(next);}})" };
let closure_17 = { code: "(function SoundboardWaveformTrimFrameTsx6(){let[gestureBeginStart,startRatio,gestureBeginEnd,endRatio,lastNotifiedStart,lastNotifiedEnd]=this.__closure;gestureBeginStart.set(startRatio.get());gestureBeginEnd.set(endRatio.get());lastNotifiedStart.set(startRatio.get());lastNotifiedEnd.set(endRatio.get());})" };
let closure_18 = { code: "(function SoundboardWaveformTrimFrameTsx7(event){let[gestureBeginStart,gestureBeginEnd,applyWindow,getNextWindow,width]=this.__closure;const begin={start:gestureBeginStart.get(),end:gestureBeginEnd.get()};applyWindow(getNextWindow(begin,event.translationX/width));})" };
let closure_19 = { code: "(function SoundboardWaveformTrimFrameTsx8(){let[runOnJS,onChange,startRatio,endRatio]=this.__closure;runOnJS(onChange)({start:startRatio.get(),end:endRatio.get()});})" };
let closure_20 = { code: "(function SoundboardWaveformTrimFrameTsx9(begin,delta){let[resizeTrimWindowStart,limits]=this.__closure;return resizeTrimWindowStart(begin,begin.start+delta,limits);})" };
let closure_21 = { code: "(function SoundboardWaveformTrimFrameTsx10(begin,delta){let[resizeTrimWindowEnd,limits]=this.__closure;return resizeTrimWindowEnd(begin,begin.end+delta,limits);})" };
let closure_22 = { code: "(function SoundboardWaveformTrimFrameTsx11(){let[startRatio,width,SIDE_BORDER_WIDTH,endRatio]=this.__closure;return{left:startRatio.get()*width-SIDE_BORDER_WIDTH,width:(endRatio.get()-startRatio.get())*width+SIDE_BORDER_WIDTH*2};})" };
let closure_23 = { code: "(function SoundboardWaveformTrimFrameTsx12(){let[startRatio,width,SIDE_BORDER_WIDTH,HANDLE_TOUCH_WIDTH]=this.__closure;return{left:startRatio.get()*width-SIDE_BORDER_WIDTH/2-HANDLE_TOUCH_WIDTH/2};})" };
let closure_24 = { code: "(function SoundboardWaveformTrimFrameTsx13(){let[endRatio,width,SIDE_BORDER_WIDTH,HANDLE_TOUCH_WIDTH]=this.__closure;return{left:endRatio.get()*width+SIDE_BORDER_WIDTH/2-HANDLE_TOUCH_WIDTH/2};})" };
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
  let tmp = closure_13();
  let tmp2 = width;
  const tmp3 = endRatio;
  let obj = width(endRatio[6]);
  const sharedValue = obj.useSharedValue(0);
  let obj2 = width(endRatio[6]);
  const sharedValue1 = obj2.useSharedValue(1);
  let obj3 = width(endRatio[6]);
  const sharedValue2 = obj3.useSharedValue(0);
  const obj4 = width(endRatio[6]);
  const sharedValue3 = obj4.useSharedValue(1);
  items = [closure_16, startRatio, endRatio, sharedValue2, sharedValue2, sharedValue3, , ];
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
  class SoundboardWaveformTrimFrameTsx5 {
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
  SoundboardWaveformTrimFrameTsx5.__closure = items1;
  SoundboardWaveformTrimFrameTsx5.__workletHash = 5503816565531;
  SoundboardWaveformTrimFrameTsx5.__initData = tmp8;
  let items2 = [startRatio, endRatio, sharedValue2, sharedValue3, onChange];
  callback = useCallback(SoundboardWaveformTrimFrameTsx5, items2);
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
    items = [closure_17, sharedValue, startRatio, sharedValue1, endRatio, sharedValue2, sharedValue3];
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13] = items;
    const failOffsetYResult = activeOffsetXResult.failOffsetY([-6, 6]);
    const enabledResult = failOffsetYResult.enabled(!flag);
    class SoundboardWaveformTrimFrameTsx6 {
      constructor() {
        result = closure_0.set(closure_1.get());
        result1 = closure_2.set(closure_3.get());
        result2 = closure_4.set(closure_1.get());
        result3 = closure_5.set(closure_3.get());
        return;
      }
    }
    const items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13];
    SoundboardWaveformTrimFrameTsx6.__closure = items1;
    SoundboardWaveformTrimFrameTsx6.__workletHash = 1572323819256;
    SoundboardWaveformTrimFrameTsx6.__initData = tmp7;
    const items2 = [closure_18, sharedValue, sharedValue1, callback, arg0, width];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19] = items2;
    const onBeginResult = enabledResult.onBegin(SoundboardWaveformTrimFrameTsx6);
    const tmp4 = startRatio;
    const tmp6 = endRatio;
    class SoundboardWaveformTrimFrameTsx7 {
      constructor(arg0) {
        obj = { start: closure_0.get(), end: closure_1.get() };
        tmp = closure_2(closure_3(obj, arg0.translationX / closure_4));
        return;
      }
    }
    const items3 = [tmp15, tmp16, tmp17, tmp18, tmp19];
    SoundboardWaveformTrimFrameTsx7.__closure = items3;
    SoundboardWaveformTrimFrameTsx7.__workletHash = 3938607383577;
    SoundboardWaveformTrimFrameTsx7.__initData = tmp14;
    const items4 = [closure_19, , , , ];
    const onFinalize = onBeginResult.onUpdate(SoundboardWaveformTrimFrameTsx7).onFinalize;
    onBeginResult.onUpdate(SoundboardWaveformTrimFrameTsx7);
    items4[1] = _mod1658.runOnJS;
    items4[2] = onChange;
    items4[3] = tmp4;
    items4[4] = tmp6;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp21, tmp22, tmp23, tmp24, tmp25] = items4;
    class SoundboardWaveformTrimFrameTsx8 {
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
    SoundboardWaveformTrimFrameTsx8.__closure = items5;
    SoundboardWaveformTrimFrameTsx8.__workletHash = 6579110816679;
    SoundboardWaveformTrimFrameTsx8.__initData = tmp21;
    return onFinalize(SoundboardWaveformTrimFrameTsx8);
  }, items3);
  let items4 = [callback1];
  let items5 = [callback1, limits];
  const memo = obj5.useMemo(() => callback1(moveTrimWindow), items4);
  const items6 = [callback1, limits];
  const memo1 = obj5.useMemo(() => {
    let tmp;
    let tmp2;
    let tmp3;
    items = [closure_20, resizeTrimWindowStart, limits];
    [tmp, tmp2, tmp3] = items;
    class SoundboardWaveformTrimFrameTsx9 {
      constructor(arg0, arg1) {
        return closure_0(arg0, arg0.start + arg1, closure_1);
      }
    }
    const items1 = [tmp2, tmp3];
    SoundboardWaveformTrimFrameTsx9.__closure = items1;
    SoundboardWaveformTrimFrameTsx9.__workletHash = 14574192730726;
    SoundboardWaveformTrimFrameTsx9.__initData = tmp;
    return callback1(SoundboardWaveformTrimFrameTsx9);
  }, items5);
  const memo2 = obj5.useMemo(() => {
    let tmp;
    let tmp2;
    let tmp3;
    items = [closure_21, resizeTrimWindowEnd, limits];
    [tmp, tmp2, tmp3] = items;
    class SoundboardWaveformTrimFrameTsx10 {
      constructor(arg0, arg1) {
        return closure_0(arg0, arg0.end + arg1, closure_1);
      }
    }
    const items1 = [tmp2, tmp3];
    SoundboardWaveformTrimFrameTsx10.__closure = items1;
    SoundboardWaveformTrimFrameTsx10.__workletHash = 13456706071793;
    SoundboardWaveformTrimFrameTsx10.__initData = tmp;
    return callback1(SoundboardWaveformTrimFrameTsx10);
  }, items6);
  const items7 = [closure_22, startRatio, width, , ];
  const tmp21 = sharedValue1;
  items7[3] = sharedValue1;
  items7[4] = endRatio;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp22, tmp23, tmp24, tmp25, tmp26] = items7;
  const tmp2Result = tmp2(tmp3[6]);
  class SoundboardWaveformTrimFrameTsx11 {
    constructor() {
      let value;
      const obj = { left: _undefined.get() * c1 - c2, width: (value - _undefined.get()) * c1 + 2 * c2 };
      value = _undefined2.get();
      return obj;
    }
  }
  const items8 = [tmp23, tmp24, tmp25, tmp26];
  SoundboardWaveformTrimFrameTsx11.__closure = items8;
  SoundboardWaveformTrimFrameTsx11.__workletHash = 12407533988794;
  SoundboardWaveformTrimFrameTsx11.__initData = tmp22;
  const animatedStyle = tmp2Result.useAnimatedStyle(SoundboardWaveformTrimFrameTsx11);
  const items9 = [closure_23, startRatio, width, tmp21, 44];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp28, tmp29, tmp30, tmp31, tmp32] = items9;
  const tmp2Result3 = tmp2(tmp3[6]);
  class SoundboardWaveformTrimFrameTsx12 {
    constructor() {
      const obj = { left: _undefined.get() * c1 - c2 / 2 - c3 / 2 };
      return obj;
    }
  }
  const items10 = [tmp29, tmp30, tmp31, tmp32];
  SoundboardWaveformTrimFrameTsx12.__closure = items10;
  SoundboardWaveformTrimFrameTsx12.__workletHash = 11113988213351;
  SoundboardWaveformTrimFrameTsx12.__initData = tmp28;
  const animatedStyle1 = tmp2Result3.useAnimatedStyle(SoundboardWaveformTrimFrameTsx12);
  const items11 = [closure_24, endRatio, width, tmp21, 44];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp34, tmp35, tmp36, tmp37, tmp38] = items11;
  const tmp2Result4 = tmp2(tmp3[6]);
  class SoundboardWaveformTrimFrameTsx13 {
    constructor() {
      const obj = { left: _undefined.get() * c1 + c2 / 2 - c3 / 2 };
      return obj;
    }
  }
  const items12 = [tmp35, tmp36, tmp37, tmp38];
  SoundboardWaveformTrimFrameTsx13.__closure = items12;
  SoundboardWaveformTrimFrameTsx13.__workletHash = 3357970144128;
  SoundboardWaveformTrimFrameTsx13.__initData = tmp34;
  const items13 = [tmp.container, { width, height }, ];
  let disabled = null;
  const animatedStyle2 = tmp2Result4.useAnimatedStyle(SoundboardWaveformTrimFrameTsx13);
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
    accessibilityLabel: intl.string(tmp2(tmp3[8]).t.t1uaic),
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
        const value = startRatio.get();
        const obj = startRatio;
        const obj2 = endRatio;
        if (typeof tmp === "function") {
          const diff = endRatio.get() - value;
          const _Math = Math;
          const _Math2 = Math;
          const bound = Math.min(Math.max(value + tmp5, 0), 1 - diff);
          const obj3 = { start: bound, end: bound + diff };
          const result = obj.set(obj3.start);
          const result1 = obj2.set(obj3.end);
          onChange(obj3);
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }
    },
    children: items16
  };
  items14 = [tmp.frame, , ];
  const obj9 = { height: height + 4 };
  items14[1] = obj9;
  items14[2] = animatedStyle;
  View = startRatio(tmp3[6]).View;
  intl = tmp2(tmp3[8]).intl;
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
  items16[4] = closure_14.map((corner) => {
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
    accessibilityLabel: intl2.string(tmp2(tmp3[8]).t["+BTvw8"]),
    accessibilityState: { disabled: flag },
    accessibilityValue: range1,
    accessibilityActions: sharedValue3,
    onAccessibilityAction(nativeEvent) {
      let diff;
      const tmp = flag;
      if (!tmp) {
        const value = startRatio.get();
        const value2 = endRatio.get();
        const obj = startRatio;
        const obj2 = endRatio;
        if (typeof resizeTrimWindowStart === "function") {
          const _Math = Math;
          const obj3 = { start: Math.min(Math.max(tmp8, Math.max(0, value2 - limits.maxLength)), diff), end: value2 };
          const _Math2 = Math;
          const _Math3 = Math;
          diff = value2 - tmp9.minLength;
          const result = obj.set(obj3.start);
          const result1 = obj2.set(obj3.end);
          onChange(obj3);
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }
    },
    children: flag(onChange, obj16)
  };
  items21 = [tmp.sideTouchTarget, animatedStyle1];
  View2 = startRatio(tmp3[6]).View;
  intl2 = tmp2(tmp3[8]).intl;
  range1 = { min: 0, max: 100, now: Math.round(100 * _window.start) };
  obj16 = { style: tmp.grip };
  items20[1] = flag(GestureDetector2, obj14);
  const obj17 = { gesture: memo2, children: flag(View3, obj18) };
  const GestureDetector3 = tmp2(tmp3[7]).GestureDetector;
  obj18 = {
    style: items22,
    accessible: true,
    accessibilityRole: "adjustable",
    accessibilityLabel: intl3.string(tmp2(tmp3[8]).t.bBgBYo),
    accessibilityState: { disabled: flag },
    accessibilityValue: range2,
    accessibilityActions: sharedValue3,
    onAccessibilityAction(nativeEvent) {
      const tmp = flag;
      if (!tmp) {
        const value = startRatio.get();
        const obj = startRatio;
        const obj2 = endRatio;
        if (typeof resizeTrimWindowEnd === "function") {
          const _Math = Math;
          const sum = value + tmp8.minLength;
          const obj3 = { start: value, end: Math.max(Math.min(tmp7, Math.min(1, value + limits.maxLength)), sum) };
          const _Math2 = Math;
          const _Math3 = Math;
          const result = obj.set(obj3.start);
          const result1 = obj2.set(obj3.end);
          onChange(obj3);
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }
    },
    children: flag(onChange, obj19)
  };
  items22 = [tmp.sideTouchTarget, animatedStyle2];
  View3 = startRatio(tmp3[6]).View;
  intl3 = tmp2(tmp3[8]).intl;
  range2 = { min: 0, max: 100, now: Math.round(100 * _window.end) };
  obj19 = { style: tmp.grip };
  items20[2] = flag(GestureDetector3, obj17);
  return sharedValue(onChange, obj6);
};
export const SIDE_BORDER_WIDTH = PX_12;
export const TOP_BORDER_WIDTH = 2;
export const OUTER_RADIUS = lg;
export { getTrimWindowLimits };
export function getTrimInMs(memo1, result1, result12) {
  let bound1;
  let min;
  if (result1 >= 1) {
    const _Math = Math;
    const rounded = Math.floor(result1);
    const _Math2 = Math;
    const _Math3 = Math;
    const _Math4 = Math;
    const bound = Math.min(Math.max(Math.round(memo1.start * result1), 0), rounded - 1);
    const _Math5 = Math;
    const _Math6 = Math;
    const _Math7 = Math;
    const obj = { startMs: bound, endMs: min(bound1, rounded, bound + Math.floor(result1)) };
    min = Math.min;
    const _Math8 = Math;
    bound1 = Math.max(Math.round(memo1.end * result1), bound + 1);
    return obj;
  }
  return null;
}
