// Module ID: 20002
// Function ID: 20003
// Name: ConjureAppChannelChatSheet
// Dependencies: [32, 19, 17, 21, 1662, 5398, 575, 7160, 5992, 5917, 1503, 5919, 5937, 7190, 1715, 5943, 5926, 1114, 8274, 11376, 7824, 2]
// Exports: default

// Module 20002 (ConjureAppChannelChatSheet)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import _mod1715 from "module_1715" /* 1715 */;
import react_native from "react-native" /* 5919 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7160 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7190 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let closure_0, closure_1, closure_2, diff, flag, num4, num5, tmp13, tmp23, tmp26Result, tmp7Result;

let StyleSheet;
let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let rect;
let rect1;
let tmp;
const spring_spring = tmp(5937);
const springPresets = tmp(5943);
const ChatInputUtils = tmp(5992);
function dismissKeyboardIfOpen() {
  const obj = useKeyboardIsOpen;
  if (obj.getKeyboardIsOpen()) {
    const tmpResult = ChatInputUtils;
    tmpResult.dismissKeyboard();
  }
}
({ Pressable: hasOwnProperty, StyleSheet } = react_native2);
let View = react_native2.View;
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
let c11 = 0.35;
let closure_12 = { mass: 0.1, damping: 13, stiffness: 270, overshootClamping: true };
const CLAMP = _mod1662.Extrapolation.CLAMP;
let createStyles = createStyles_mod;
let obj = { backdropContainer: obj2, backdrop: obj3, sheet: rect, chrome: obj4, borderOverlay: obj5, overlay: { position: "absolute", top: 0, left: 0, right: 0 }, headerZone: { overflow: "hidden" }, headerLayer: { position: "absolute", top: 0, left: 0, right: 0 }, header: obj6, divider: rect1, title: { flex: 1 }, body: { flex: 1, overflow: "hidden" } };
obj2 = { zIndex: 2 };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
rect = { position: "absolute", zIndex: 2, left: 0, right: 0, bottom: 0, borderTopLeftRadius: nativeDefault.radii.xl, borderTopRightRadius: nativeDefault.radii.xl, overflow: "hidden" };
obj4 = { overflow: "hidden", borderTopLeftRadius: nativeDefault.radii.xl, borderTopRightRadius: nativeDefault.radii.xl };
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj5 = { borderWidth: 1, borderBottomWidth: 0, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderTopLeftRadius: nativeDefault.radii.xl, borderTopRightRadius: nativeDefault.radii.xl };
const merged3 = Object.assign(StyleSheet.absoluteFillObject);
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, minHeight: nativeDefault.space.PX_48 + nativeDefault.space.PX_8, paddingStart: nativeDefault.space.PX_20, paddingEnd: nativeDefault.space.PX_8 };
rect1 = { position: "absolute", left: 0, right: 0, bottom: 0, height: 1, backgroundColor: nativeDefault.colors.BORDER_MUTED };
let closure_14 = createStyles(obj);
let closure_16 = { code: "(function ConjureAppChannelChatSheetTsx1(){let[progress,travel]=this.__closure;return(1-progress.get())*travel;})" };
let closure_17 = { code: "(function ConjureAppChannelChatSheetTsx2(){let[sheetY]=this.__closure;return{transform:[{translateY:sheetY.get()}]};})" };
let closure_18 = { code: "(function ConjureAppChannelChatSheetTsx3(){let[interpolate,progress,CHROME_FADE_END,CLAMP,interpolateColor,BACKGROUND_TRANSITION_END,restingBgColor,openBgColor]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],CLAMP),backgroundColor:interpolateColor(progress.get(),[0,BACKGROUND_TRANSITION_END],[restingBgColor,openBgColor])};})" };
let closure_19 = { code: "(function ConjureAppChannelChatSheetTsx4(){let[interpolate,progress,CHROME_FADE_END,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],CLAMP)};})" };
let closure_20 = { code: "(function ConjureAppChannelChatSheetTsx5(){let[interpolate,progress,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[0,1],[0,1],CLAMP)};})" };
let closure_21 = { code: "(function ConjureAppChannelChatSheetTsx6(){let[interpolate,progress,BACKGROUND_TRANSITION_END,barHeight,headerHeight,CLAMP]=this.__closure;return{height:interpolate(progress.get(),[0,BACKGROUND_TRANSITION_END],[barHeight,headerHeight],CLAMP)};})" };
let closure_22 = { code: "(function ConjureAppChannelChatSheetTsx7(){let[progress,HEADER_SWAP_THRESHOLD]=this.__closure;return progress.get()>HEADER_SWAP_THRESHOLD;})" };
let closure_23 = { code: "(function ConjureAppChannelChatSheetTsx8(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?0:1,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?-HEADER_SWAP_OFFSET:0,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?HEADER_SWAP_SCALE:1,HEADER_SWAP_SPRING)}]};})" };
let closure_24 = { code: "(function ConjureAppChannelChatSheetTsx9(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?1:0,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?0:HEADER_SWAP_OFFSET,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?1:HEADER_SWAP_SCALE,HEADER_SWAP_SPRING)}]};})" };
let closure_25 = { code: "(function ConjureAppChannelChatSheetTsx10(){let[withSpring,headerSwapped,knobHeight,HEADER_SWAP_SPRING]=this.__closure;return withSpring(headerSwapped.get()?0:knobHeight,HEADER_SWAP_SPRING);})" };
let closure_26 = { code: "(function ConjureAppChannelChatSheetTsx11(){let[knobSpace]=this.__closure;return{height:knobSpace.get()};})" };
let closure_27 = { code: "(function ConjureAppChannelChatSheetTsx12(){let[knobSpace,interpolate,progress,BACKGROUND_TRANSITION_END,barHeight,headerHeight,CLAMP]=this.__closure;return knobSpace.get()+interpolate(progress.get(),[0,BACKGROUND_TRANSITION_END],[barHeight,headerHeight],CLAMP)-headerHeight;})" };
let closure_28 = { code: "(function ConjureAppChannelChatSheetTsx13(){let[interpolate,progress,CLAMP,bodyClip]=this.__closure;return{opacity:interpolate(progress.get(),[0,0.25],[0,1],CLAMP),transform:[{translateY:bodyClip.get()}]};})" };
let closure_29 = { code: "(function ConjureAppChannelChatSheetTsx14(){let[bodyClip]=this.__closure;return{transform:[{translateY:-bodyClip.get()}]};})" };
let closure_30 = { code: "(function ConjureAppChannelChatSheetTsx15(){let[dragStart,progress,keyboardDismissed,onDragStart,scheduleOnRN]=this.__closure;dragStart.set(progress.get());keyboardDismissed.set(false);if(onDragStart!=null)scheduleOnRN(onDragStart);})" };
let closure_31 = { code: "(function ConjureAppChannelChatSheetTsx16(event){let[travel,progress,clamp,dragStart,KEYBOARD_DISMISS_PROGRESS,keyboardDismissed,scheduleOnRN,dismissKeyboardIfOpen]=this.__closure;if(travel>0)progress.set(clamp(dragStart.get()-event.translationY/travel,0,1));if(dragStart.get()>0&&progress.get()<=KEYBOARD_DISMISS_PROGRESS&&!keyboardDismissed.get()){keyboardDismissed.set(true);scheduleOnRN(dismissKeyboardIfOpen);}})" };
let closure_32 = { code: "(function ConjureAppChannelChatSheetTsx17(finished){let[targetProgress,onCloseSettled,scheduleOnRN]=this.__closure;if(finished===true&&targetProgress===0&&onCloseSettled!=null){scheduleOnRN(onCloseSettled);}})" };
let closure_33 = { code: "(function ConjureAppChannelChatSheetTsx18(finished){let[targetProgress,onCloseSettled,scheduleOnRN]=this.__closure;if(finished===true&&targetProgress===0&&onCloseSettled!=null){scheduleOnRN(onCloseSettled);}})" };
let closure_34 = { code: "(function ConjureAppChannelChatSheetTsx19(event,success){let[dragStart,progress,withSpring,springStandard,_worklet_12861557554136_init_data,onCloseSettled,scheduleOnRN,onOpenChange,SETTLE_VELOCITY,SETTLE_FRACTION,_worklet_8522719607831_init_data]=this.__closure;const fromOpen=dragStart.get()>=0.5;if(!success){const targetProgress=fromOpen?1:0;progress.set(withSpring(targetProgress,springStandard,'respect-motion-settings',function ConjureAppChannelChatSheetTsx17Factory([_worklet_12861557554136_init_data,targetProgress,onCloseSettled,scheduleOnRN]){const ConjureAppChannelChatSheetTsx17=function(finished){if(finished===true&&targetProgress===0&&onCloseSettled!=null){scheduleOnRN(onCloseSettled);}};ConjureAppChannelChatSheetTsx17.__closure=[targetProgress,onCloseSettled,scheduleOnRN];ConjureAppChannelChatSheetTsx17.__workletHash=12861557554136;ConjureAppChannelChatSheetTsx17.__initData=_worklet_12861557554136_init_data;return ConjureAppChannelChatSheetTsx17;}([_worklet_12861557554136_init_data,targetProgress,onCloseSettled,scheduleOnRN])));scheduleOnRN(onOpenChange,fromOpen);return;}const p=progress.get();let nextOpen=fromOpen;if(event.velocityY<-SETTLE_VELOCITY){nextOpen=true;}else if(event.velocityY>SETTLE_VELOCITY){nextOpen=false;}else{const threshold=fromOpen?1-SETTLE_FRACTION:SETTLE_FRACTION;nextOpen=p>=threshold;}const targetProgress=nextOpen?1:0;progress.set(withSpring(targetProgress,springStandard,'respect-motion-settings',function ConjureAppChannelChatSheetTsx18Factory([_worklet_8522719607831_init_data,targetProgress,onCloseSettled,scheduleOnRN]){const ConjureAppChannelChatSheetTsx18=function(finished){if(finished===true&&targetProgress===0&&onCloseSettled!=null){scheduleOnRN(onCloseSettled);}};ConjureAppChannelChatSheetTsx18.__closure=[targetProgress,onCloseSettled,scheduleOnRN];ConjureAppChannelChatSheetTsx18.__workletHash=8522719607831;ConjureAppChannelChatSheetTsx18.__initData=_worklet_8522719607831_init_data;return ConjureAppChannelChatSheetTsx18;}([_worklet_8522719607831_init_data,targetProgress,onCloseSettled,scheduleOnRN])));scheduleOnRN(onOpenChange,nextOpen);})" };
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureAppChannelChatSheet.tsx");

export default function ConjureAppChannelChatSheet(progress) {
  let Text;
  let bar;
  let bound;
  let c7;
  let c8;
  let c9;
  let children;
  let intl;
  let intl2;
  let items33;
  let items34;
  let items36;
  let items37;
  let items38;
  let items39;
  let items40;
  let items41;
  let items42;
  let items43;
  let items44;
  let items45;
  let items46;
  let items47;
  let items48;
  let obj12;
  let obj16;
  let obj18;
  let obj24;
  let restingBottomOffset;
  let str2;
  let str3;
  let str4;
  let str5;
  let str7;
  let themeGradient;
  let tmp10;
  let tmp100;
  let tmp101;
  let tmp102;
  let tmp103;
  let tmp104;
  let tmp105;
  let tmp108;
  let tmp109;
  let tmp110;
  let tmp111;
  let tmp112;
  let tmp114;
  let tmp115;
  let tmp12;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp28;
  let tmp29;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp58;
  let tmp59;
  let tmp60;
  let tmp61;
  let tmp62;
  let tmp63;
  let tmp64;
  let tmp66;
  let tmp67;
  let tmp68;
  let tmp72;
  let tmp73;
  let tmp74;
  let tmp75;
  let tmp76;
  let tmp77;
  let tmp8;
  let tmp80;
  let tmp81;
  let tmp82;
  let tmp83;
  let tmp84;
  let tmp85;
  let tmp88;
  let tmp89;
  let tmp90;
  let tmp91;
  let tmp92;
  let tmp94;
  let tmp95;
  let tmp98;
  let tmp99;
  let top;
  progress = progress.progress;
  const open = progress.open;
  ({ top, restingBottomOffset } = progress);
  const initialBarHeight = progress.initialBarHeight;
  if (restingBottomOffset === undefined) {
    restingBottomOffset = 0;
  }
  const returnFocusRef = progress.returnFocusRef;
  const onOpenChange = progress.onOpenChange;
  const onDragStart = progress.onDragStart;
  const onCloseSettled = progress.onCloseSettled;
  const onRestingHeightChange = progress.onRestingHeightChange;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  let bound1;
  let sharedValue;
  let sharedValue1;
  ({ themeGradient, bar, children } = progress);
  let tmp = sharedValue();
  let tmp2 = progress;
  const tmp3 = returnFocusRef;
  let obj = progress(returnFocusRef[9]);
  let tmp4 = open;
  const token = obj.useToken(open(returnFocusRef[6]).colors.BACKGROUND_BASE_LOWEST);
  let obj2 = progress(returnFocusRef[9]);
  const token1 = obj2.useToken(open(returnFocusRef[6]).colors.BACKGROUND_BASE_LOWER);
  let obj3 = onDragStart;
  const height = open(returnFocusRef[10])().height;
  let tmp7 = onOpenChange(onDragStart.useState(0), 2);
  [tmp8, c7] = tmp7;
  const tmp9 = onOpenChange(onDragStart.useState(initialBarHeight), 2);
  [tmp10, c8] = tmp9;
  const tmp11 = onOpenChange(onDragStart.useState(0), 2);
  [tmp12, c9] = tmp11;
  onDragStart.useRef(null);
  const ref = onDragStart.useRef(open);
  const callback = onDragStart.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback1 = onDragStart.useCallback((nativeEvent) => {
    _undefined2(nativeEvent.nativeEvent.layout.height);
  }, []);
  let items = [open, returnFocusRef];
  const callback2 = onDragStart.useCallback((nativeEvent) => {
    _undefined3(nativeEvent.nativeEvent.layout.height);
  }, []);
  const effect = onDragStart.useEffect(() => {
    if (ref.current !== open) {
      ref.current = open;
      if (open) {
        const obj2 = { ref, delay: 150 };
        const obj3 = react_native;
        const result = obj3.setAccessibilityFocus(obj2);
      } else if (null != returnFocusRef) {
        const obj4 = { ref: tmp2, delay: 150 };
        const obj = react_native;
        const result1 = obj.setAccessibilityFocus(obj4);
      }
    }
  }, items);
  let obj4 = progress(returnFocusRef[9]);
  const token2 = obj4.useToken(open(returnFocusRef[6]).modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  const obj5 = progress(returnFocusRef[9]);
  const sum = token2 + obj5.useToken(open(returnFocusRef[6]).modules.mobile.SHEET_HANDLE_HEIGHT) + token2;
  const sum1 = sum + tmp10 + restingBottomOffset;
  let items1 = [onRestingHeightChange, sum1];
  const effect1 = onDragStart.useEffect(() => onRestingHeightChange(sum1), items1);
  if (bound <= 0) {
    const tmp22 = globalThis;
    const _Math = Math;
    bound = Math.max(0, height - top);
  }
  bound1 = Math.max(0, bound - sum1);
  let items2 = [closure_16, progress, bound1];
  let c0;
  let c1;
  [tmp24, tmp25, tmp26] = items2;
  const tmp2Result = tmp2(tmp3[4]);
  class ConjureAppChannelChatSheetTsx1 {
    constructor() {
      return (1 - _undefined.get()) * c1;
    }
  }
  let items3 = [tmp25, tmp26];
  ConjureAppChannelChatSheetTsx1.__closure = items3;
  ConjureAppChannelChatSheetTsx1.__workletHash = 7242990210371;
  ConjureAppChannelChatSheetTsx1.__initData = tmp24;
  const derivedValue = tmp2Result.useDerivedValue(ConjureAppChannelChatSheetTsx1);
  let items4 = [closure_17, derivedValue];
  c0 = undefined;
  [tmp28, tmp29] = items4;
  const tmp2Result16 = tmp2(tmp3[4]);
  class ConjureAppChannelChatSheetTsx2 {
    constructor() {
      let items;
      const obj = { transform: items };
      items = [{ translateY: _undefined.get() }];
      ({ translateY: _undefined.get() });
      return obj;
    }
  }
  let items5 = [tmp29];
  ConjureAppChannelChatSheetTsx2.__closure = items5;
  ConjureAppChannelChatSheetTsx2.__workletHash = 14164213487406;
  ConjureAppChannelChatSheetTsx2.__initData = tmp28;
  const animatedStyle = tmp2Result16.useAnimatedStyle(ConjureAppChannelChatSheetTsx2);
  const items6 = [closure_18, , , , , , , , ];
  const useAnimatedStyle = tmp2(tmp3[4]).useAnimatedStyle;
  tmp2(tmp3[4]);
  items6[1] = tmp2(tmp3[4]).interpolate;
  items6[2] = progress;
  items6[3] = 0.06;
  const tmp32 = bound1;
  items6[4] = bound1;
  items6[5] = tmp2(tmp3[4]).interpolateColor;
  const tmp33 = ref;
  items6[6] = ref;
  items6[7] = token;
  items6[8] = token1;
  c0 = undefined;
  c1 = undefined;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  c7 = undefined;
  [tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42] = items6;
  class ConjureAppChannelChatSheetTsx3 {
    constructor() {
      let items;
      let items1;
      let items2;
      const obj = { opacity: _undefined(_undefined2.get(), items, [0, 1], c3), backgroundColor: _undefined3(_undefined2.get(), items1, items2) };
      items = [0, c2];
      items1 = [0, c5];
      items2 = [c6, c7];
      return obj;
    }
  }
  const items7 = [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42];
  ConjureAppChannelChatSheetTsx3.__closure = items7;
  ConjureAppChannelChatSheetTsx3.__workletHash = 10601421003391;
  ConjureAppChannelChatSheetTsx3.__initData = tmp34;
  const animatedStyle1 = useAnimatedStyle(ConjureAppChannelChatSheetTsx3);
  const items8 = [closure_19, , , , ];
  const useAnimatedStyle2 = tmp2(tmp3[4]).useAnimatedStyle;
  tmp2(tmp3[4]);
  items8[1] = tmp2(tmp3[4]).interpolate;
  items8[2] = progress;
  items8[3] = 0.06;
  items8[4] = tmp32;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp45, tmp46, tmp47, tmp48, tmp49] = items8;
  class ConjureAppChannelChatSheetTsx4 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), items, [0, 1], c3) };
      items = [0, c2];
      return obj;
    }
  }
  const items9 = [tmp46, tmp47, tmp48, tmp49];
  ConjureAppChannelChatSheetTsx4.__closure = items9;
  ConjureAppChannelChatSheetTsx4.__workletHash = 4037077221768;
  ConjureAppChannelChatSheetTsx4.__initData = tmp45;
  const animatedStyle2 = useAnimatedStyle2(ConjureAppChannelChatSheetTsx4);
  const items10 = [closure_20, , , ];
  const useAnimatedStyle3 = tmp2(tmp3[4]).useAnimatedStyle;
  tmp2(tmp3[4]);
  items10[1] = tmp2(tmp3[4]).interpolate;
  items10[2] = progress;
  items10[3] = tmp32;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp52, tmp53, tmp54, tmp55] = items10;
  class ConjureAppChannelChatSheetTsx5 {
    constructor() {
      const obj = { opacity: _undefined(_undefined2.get(), [0, 1], [0, 1], c2) };
      return obj;
    }
  }
  const items11 = [tmp53, tmp54, tmp55];
  ConjureAppChannelChatSheetTsx5.__closure = items11;
  ConjureAppChannelChatSheetTsx5.__workletHash = 1059798236020;
  ConjureAppChannelChatSheetTsx5.__initData = tmp52;
  const animatedStyle3 = useAnimatedStyle3(ConjureAppChannelChatSheetTsx5);
  const items12 = [closure_21, , , , , , ];
  const useAnimatedStyle4 = tmp2(tmp3[4]).useAnimatedStyle;
  tmp2(tmp3[4]);
  items12[1] = tmp2(tmp3[4]).interpolate;
  items12[2] = progress;
  items12[3] = tmp33;
  items12[4] = tmp10;
  items12[5] = tmp12;
  items12[6] = tmp32;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64] = items12;
  class ConjureAppChannelChatSheetTsx6 {
    constructor() {
      let items;
      let items1;
      const obj = { height: _undefined(_undefined2.get(), items, items1, c5) };
      items = [0, c2];
      items1 = [c3, c4];
      return obj;
    }
  }
  const items13 = [tmp59, tmp60, tmp61, tmp62, tmp63, tmp64];
  ConjureAppChannelChatSheetTsx6.__closure = items13;
  ConjureAppChannelChatSheetTsx6.__workletHash = 9906311626413;
  ConjureAppChannelChatSheetTsx6.__initData = tmp58;
  const animatedStyle4 = useAnimatedStyle4(ConjureAppChannelChatSheetTsx6);
  const items14 = [closure_22, progress, 0.2];
  c0 = undefined;
  c1 = undefined;
  [tmp66, tmp67, tmp68] = items14;
  const tmp2Result21 = tmp2(tmp3[4]);
  class ConjureAppChannelChatSheetTsx7 {
    constructor() {
      return _undefined.get() > c1;
    }
  }
  const items15 = [tmp67, tmp68];
  ConjureAppChannelChatSheetTsx7.__closure = items15;
  ConjureAppChannelChatSheetTsx7.__workletHash = 6183903996236;
  ConjureAppChannelChatSheetTsx7.__initData = tmp66;
  const derivedValue1 = tmp2Result21.useDerivedValue(ConjureAppChannelChatSheetTsx7);
  const items16 = [closure_23, derivedValue1, , , , ];
  const useAnimatedStyle5 = tmp2(tmp3[4]).useAnimatedStyle;
  tmp2(tmp3[4]);
  items16[2] = tmp2(tmp3[12]).withSpring;
  items16[3] = sum1;
  items16[4] = 30;
  items16[5] = 0.9;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp72, tmp73, tmp74, tmp75, tmp76, tmp77] = items16;
  class ConjureAppChannelChatSheetTsx8 {
    constructor() {
      let items;
      const value = _undefined.get();
      let num = 1;
      let num2 = 1;
      if (value) {
        num2 = 0;
      }
      let num3 = 0;
      const obj = { opacity: _undefined(num2, c2), transform: items };
      if (value) {
        num3 = -c3;
      }
      items = [{ translateY: _undefined(num3, c2) }, ];
      ({ translateY: _undefined(num3, c2) });
      if (value) {
        num = c4;
      }
      items[1] = { scale: _undefined(num, c2) };
      ({ scale: _undefined(num, c2) });
      return obj;
    }
  }
  const items17 = [tmp73, tmp74, tmp75, tmp76, tmp77];
  ConjureAppChannelChatSheetTsx8.__closure = items17;
  ConjureAppChannelChatSheetTsx8.__workletHash = 8745031263717;
  ConjureAppChannelChatSheetTsx8.__initData = tmp72;
  const animatedStyle5 = useAnimatedStyle5(ConjureAppChannelChatSheetTsx8);
  const items18 = [closure_24, derivedValue1, , , , ];
  const useAnimatedStyle6 = tmp2(tmp3[4]).useAnimatedStyle;
  tmp2(tmp3[4]);
  items18[2] = tmp2(tmp3[12]).withSpring;
  items18[3] = sum1;
  items18[4] = 30;
  items18[5] = 0.9;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp80, tmp81, tmp82, tmp83, tmp84, tmp85] = items18;
  class ConjureAppChannelChatSheetTsx9 {
    constructor() {
      let items;
      const value = _undefined.get();
      let num = 0;
      if (value) {
        num = 1;
      }
      let num2 = 0;
      const obj = { opacity: _undefined(num, c2), transform: items };
      if (!value) {
        num2 = c3;
      }
      items = [{ translateY: _undefined(num2, c2) }, ];
      let num3 = 1;
      ({ translateY: _undefined(num2, c2) });
      if (!value) {
        num3 = c4;
      }
      items[1] = { scale: _undefined(num3, c2) };
      ({ scale: _undefined(num3, c2) });
      return obj;
    }
  }
  const items19 = [tmp81, tmp82, tmp83, tmp84, tmp85];
  ConjureAppChannelChatSheetTsx9.__closure = items19;
  ConjureAppChannelChatSheetTsx9.__workletHash = 387897777097;
  ConjureAppChannelChatSheetTsx9.__initData = tmp80;
  const animatedStyle6 = useAnimatedStyle6(ConjureAppChannelChatSheetTsx9);
  const items20 = [closure_25, , , , ];
  const useDerivedValue = tmp2(tmp3[4]).useDerivedValue;
  tmp2(tmp3[4]);
  items20[1] = tmp2(tmp3[12]).withSpring;
  items20[2] = derivedValue1;
  items20[3] = sum;
  items20[4] = sum1;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp88, tmp89, tmp90, tmp91, tmp92] = items20;
  class ConjureAppChannelChatSheetTsx10 {
    constructor() {
      let num = 0;
      const tmp = c0;
      if (!_undefined.get()) {
        num = c2;
      }
      return tmp(num, c3);
    }
  }
  const items21 = [tmp89, tmp90, tmp91, tmp92];
  ConjureAppChannelChatSheetTsx10.__closure = items21;
  ConjureAppChannelChatSheetTsx10.__workletHash = 7805637280508;
  ConjureAppChannelChatSheetTsx10.__initData = tmp88;
  const derivedValue2 = useDerivedValue(ConjureAppChannelChatSheetTsx10);
  const items22 = [closure_26, derivedValue2];
  c0 = undefined;
  [tmp94, tmp95] = items22;
  const tmp2Result25 = tmp2(tmp3[4]);
  class ConjureAppChannelChatSheetTsx11 {
    constructor() {
      const obj = { height: _undefined.get() };
      return obj;
    }
  }
  const items23 = [tmp95];
  ConjureAppChannelChatSheetTsx11.__closure = items23;
  ConjureAppChannelChatSheetTsx11.__workletHash = 11680735196266;
  ConjureAppChannelChatSheetTsx11.__initData = tmp94;
  const animatedStyle7 = tmp2Result25.useAnimatedStyle(ConjureAppChannelChatSheetTsx11);
  const items24 = [closure_27, derivedValue2, , , , , , ];
  const useDerivedValue2 = tmp2(tmp3[4]).useDerivedValue;
  tmp2(tmp3[4]);
  items24[2] = tmp2(tmp3[4]).interpolate;
  items24[3] = progress;
  items24[4] = tmp33;
  items24[5] = tmp10;
  items24[6] = tmp12;
  items24[7] = tmp32;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp98, tmp99, tmp100, tmp101, tmp102, tmp103, tmp104, tmp105] = items24;
  class ConjureAppChannelChatSheetTsx12 {
    constructor() {
      const value = _undefined.get();
      const items = [0, c3];
      const items1 = [c4, c5];
      return value + _undefined2(_undefined3.get(), items, items1, c6) - c5;
    }
  }
  const items25 = [tmp99, tmp100, tmp101, tmp102, tmp103, tmp104, tmp105];
  ConjureAppChannelChatSheetTsx12.__closure = items25;
  ConjureAppChannelChatSheetTsx12.__workletHash = 116575887752;
  ConjureAppChannelChatSheetTsx12.__initData = tmp98;
  const derivedValue21 = useDerivedValue2(ConjureAppChannelChatSheetTsx12);
  const items26 = [closure_28, , , , ];
  const useAnimatedStyle7 = tmp2(tmp3[4]).useAnimatedStyle;
  tmp2(tmp3[4]);
  items26[1] = tmp2(tmp3[4]).interpolate;
  items26[2] = progress;
  items26[3] = tmp32;
  items26[4] = derivedValue21;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp108, tmp109, tmp110, tmp111, tmp112] = items26;
  class ConjureAppChannelChatSheetTsx13 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), [0, 0.25], [0, 1], c2), transform: items };
      items = [{ translateY: _undefined3.get() }];
      ({ translateY: _undefined3.get() });
      return obj;
    }
  }
  const items27 = [tmp109, tmp110, tmp111, tmp112];
  ConjureAppChannelChatSheetTsx13.__closure = items27;
  ConjureAppChannelChatSheetTsx13.__workletHash = 14366708869825;
  ConjureAppChannelChatSheetTsx13.__initData = tmp108;
  const animatedStyle71 = useAnimatedStyle7(ConjureAppChannelChatSheetTsx13);
  const items28 = [closure_29, derivedValue21];
  c0 = undefined;
  [tmp114, tmp115] = items28;
  const tmp2Result28 = tmp2(tmp3[4]);
  class ConjureAppChannelChatSheetTsx14 {
    constructor() {
      let items;
      const obj = { transform: items };
      items = [{ translateY: -_undefined.get() }];
      ({ translateY: -_undefined.get() });
      return obj;
    }
  }
  const items29 = [tmp115];
  ConjureAppChannelChatSheetTsx14.__closure = items29;
  ConjureAppChannelChatSheetTsx14.__workletHash = 12875597155636;
  ConjureAppChannelChatSheetTsx14.__initData = tmp114;
  const animatedStyle8 = tmp2Result28.useAnimatedStyle(ConjureAppChannelChatSheetTsx14);
  const tmp2Result29 = tmp2(tmp3[4]);
  sharedValue = tmp2Result29.useSharedValue(0);
  const tmp2Result30 = tmp2(tmp3[4]);
  sharedValue1 = tmp2Result30.useSharedValue(false);
  const items30 = [sharedValue, sharedValue1, onCloseSettled, onDragStart, onOpenChange, progress, bound1];
  const items31 = [onOpenChange];
  const memo = obj3.useMemo(() => {
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp14;
    let tmp15;
    let tmp16;
    let tmp17;
    let tmp18;
    let tmp19;
    let tmp20;
    let tmp21;
    let tmp22;
    let tmp24;
    let tmp25;
    let tmp26;
    let tmp27;
    let tmp28;
    let tmp29;
    let tmp30;
    let tmp31;
    let tmp32;
    let tmp33;
    let tmp34;
    let tmp35;
    let tmp7;
    let tmp8;
    let tmp9;
    let tmp = require;
    let tmp2 = dependencyMap;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const activeOffsetYResult = PanResult.activeOffsetY([-10, 10]);
    let items = [closure_30, , , , , ];
    let tmp4 = sharedValue;
    items[1] = sharedValue;
    const tmp5 = progress;
    items[2] = progress;
    items[3] = sharedValue1;
    items[4] = onDragStart;
    const onStart = activeOffsetYResult.failOffsetX([-20, 20]).onStart;
    const tmp6 = sharedValue1;
    activeOffsetYResult.failOffsetX([-20, 20]);
    items[5] = _mod1715.scheduleOnRN;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12] = items;
    class ConjureAppChannelChatSheetTsx15 {
      constructor() {
        result = closure_0.set(closure_1.get());
        result1 = closure_2.set(false);
        if (null != closure_3) {
          tmp4 = closure_4;
          tmp5 = closure_4(tmp3);
        }
        return;
      }
    }
    let items1 = [tmp8, tmp9, tmp10, tmp11, tmp12];
    ConjureAppChannelChatSheetTsx15.__closure = items1;
    ConjureAppChannelChatSheetTsx15.__workletHash = 14459205540259;
    ConjureAppChannelChatSheetTsx15.__initData = tmp7;
    let items2 = [closure_31, bound1, tmp5, , , , , , ];
    const onUpdate = onStart(ConjureAppChannelChatSheetTsx15).onUpdate;
    onStart(ConjureAppChannelChatSheetTsx15);
    items2[3] = _mod1662.clamp;
    items2[4] = tmp4;
    items2[5] = 0.75;
    items2[6] = tmp6;
    items2[7] = _mod1715.scheduleOnRN;
    items2[8] = dismissKeyboardIfOpen;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    let c5;
    let c6;
    let c7;
    [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22] = items2;
    class ConjureAppChannelChatSheetTsx16 {
      constructor(arg0) {
        if (closure_0 > 0) {
          tmp2 = arg0;
          tmp3 = closure_1;
          tmp4 = closure_2;
          tmp5 = closure_3;
          num = 1;
          result = closure_1.set(closure_2(closure_3.get() - arg0.translationY / tmp, 0, 1));
        }
        tmp7 = closure_3.get() > 0;
        if (tmp7) {
          tmp8 = closure_1;
          tmp9 = closure_4;
          tmp7 = closure_1.get() <= closure_4;
        }
        if (tmp7) {
          tmp10 = closure_5;
          tmp7 = !closure_5.get();
        }
        if (tmp7) {
          tmp11 = closure_5;
          flag = true;
          result1 = closure_5.set(true);
          tmp13 = closure_6;
          tmp14 = closure_7;
          tmp15 = closure_6(closure_7);
        }
        return;
      }
    }
    let items3 = [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22];
    ConjureAppChannelChatSheetTsx16.__closure = items3;
    ConjureAppChannelChatSheetTsx16.__workletHash = 14859332667965;
    ConjureAppChannelChatSheetTsx16.__initData = tmp14;
    const items4 = [closure_34, tmp4, tmp5, , , , , , , , , ];
    const onEnd = onUpdate(ConjureAppChannelChatSheetTsx16).onEnd;
    onUpdate(ConjureAppChannelChatSheetTsx16);
    items4[3] = spring_spring.withSpring;
    items4[4] = springPresets.springStandard;
    items4[5] = closure_32;
    items4[6] = onCloseSettled;
    items4[7] = _mod1715.scheduleOnRN;
    items4[8] = onOpenChange;
    items4[9] = 750;
    items4[10] = 0.22;
    items4[11] = closure_33;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    let c8;
    let c9;
    let c10;
    [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35] = items4;
    class ConjureAppChannelChatSheetTsx19 {
      constructor(arg0, arg1) {
        tmp = closure_0.get() >= 0.5;
        tmp2 = arg1;
        if (tmp2) {
          tmp18 = arg0;
          obj = closure_1;
          flag = true;
          if (arg0.velocityY >= -closure_8) {
            flag = false;
            if (arg0.velocityY <= tmp20) {
              tmp21 = closure_9;
              if (tmp) {
                num3 = 1;
                diff = 1 - tmp21;
              } else {
                diff = tmp21;
              }
              flag = tmp19 >= diff;
            }
          }
          num4 = 0;
          if (flag) {
            num4 = 1;
          }
          tmp23 = closure_3;
          tmp24 = closure_10;
          items = [, , , ];
          items[0] = closure_10;
          items[1] = num4;
          tmp25 = closure_5;
          items[2] = closure_5;
          items[3] = closure_6;
          closure_0 = undefined;
          closure_1 = undefined;
          closure_2 = undefined;
          tmp27 = items;
          [tmp28, tmp29, tmp30, tmp31] = items;
          class ConjureAppChannelChatSheetTsx18 {
            constructor(arg0) {
              tmp = true === arg0;
              if (tmp) {
                tmp2 = closure_0;
                num = 0;
                tmp = 0 === closure_0;
              }
              if (tmp) {
                tmp3 = closure_1;
                tmp4 = null;
                tmp = null != closure_1;
              }
              if (tmp) {
                tmp5 = closure_2;
                tmp6 = closure_1;
                tmp7 = closure_2(closure_1);
              }
              return;
            }
          }
          items1 = [, , ];
          items1[0] = tmp29;
          items1[1] = tmp30;
          items1[2] = tmp31;
          ConjureAppChannelChatSheetTsx18.__closure = items1;
          num5 = 8522719607831;
          ConjureAppChannelChatSheetTsx18.__workletHash = 8522719607831;
          ConjureAppChannelChatSheetTsx18.__initData = tmp28;
          str2 = "respect-motion-settings";
          tmp32 = num4;
          tmp33 = tmp23;
          tmp34 = ConjureAppChannelChatSheetTsx18;
          tmp26 = closure_6;
          result = obj.set(closure_2(num4, tmp23, "respect-motion-settings", ConjureAppChannelChatSheetTsx18));
          tmp36 = closure_7;
          tmp26Result = tmp26(closure_7, flag);
          return;
        } else {
          num = 0;
          if (tmp) {
            num = 1;
          }
          tmp4 = closure_3;
          tmp5 = closure_4;
          items2 = [, , , ];
          items2[0] = closure_4;
          items2[1] = num;
          tmp6 = closure_5;
          items2[2] = closure_5;
          items2[3] = closure_6;
          closure_0 = undefined;
          closure_1 = undefined;
          closure_2 = undefined;
          tmp8 = items2;
          [tmp9, tmp10, tmp11, r10033] = items2;
          class ConjureAppChannelChatSheetTsx17 {
            constructor(arg0) {
              tmp = true === arg0;
              if (tmp) {
                tmp2 = closure_0;
                num = 0;
                tmp = 0 === closure_0;
              }
              if (tmp) {
                tmp3 = closure_1;
                tmp4 = null;
                tmp = null != closure_1;
              }
              if (tmp) {
                tmp5 = closure_2;
                tmp6 = closure_1;
                tmp7 = closure_2(closure_1);
              }
              return;
            }
          }
          items3 = [, , ];
          items3[0] = tmp10;
          items3[1] = tmp11;
          class ConjureAppChannelChatSheetTsx18 {
            constructor(arg0) {
              tmp = true === arg0;
              if (tmp) {
                tmp2 = closure_0;
                num = 0;
                tmp = 0 === closure_0;
              }
              if (tmp) {
                tmp3 = closure_1;
                tmp4 = null;
                tmp = null != closure_1;
              }
              if (tmp) {
                tmp5 = closure_2;
                tmp6 = closure_1;
                tmp7 = closure_2(closure_1);
              }
              return;
            }
          }
          ConjureAppChannelChatSheetTsx17.__closure = items3;
          num2 = 12861557554136;
          ConjureAppChannelChatSheetTsx17.__workletHash = 12861557554136;
          ConjureAppChannelChatSheetTsx17.__initData = tmp9;
          str = "respect-motion-settings";
          tmp12 = num;
          tmp13 = tmp4;
          tmp14 = ConjureAppChannelChatSheetTsx17;
          tmp3 = closure_1;
          tmp7 = closure_6;
          result1 = closure_1.set(closure_2(num, tmp4, "respect-motion-settings", ConjureAppChannelChatSheetTsx17));
          tmp16 = closure_7;
          tmp7Result = tmp7(closure_7, tmp);
          return;
        }
      }
    }
    const items5 = [tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35];
    ConjureAppChannelChatSheetTsx19.__closure = items5;
    ConjureAppChannelChatSheetTsx19.__workletHash = 5961195242860;
    ConjureAppChannelChatSheetTsx19.__initData = tmp24;
    return onEnd(ConjureAppChannelChatSheetTsx19);
  }, items30);
  const callback3 = obj3.useCallback(() => {
    onOpenChange(false);
  }, items31);
  const items32 = [open, onOpenChange];
  let str = "none";
  const obj6 = { style: tmp.backdropContainer, pointerEvents: str2, children: items34 };
  str2 = "none";
  const callback4 = obj3.useCallback(() => {
    const tmp = open;
    if (tmp) {
      onOpenChange(false);
    }
  }, items32);
  const tmp123 = ref;
  if (open) {
    str2 = "auto";
  }
  const obj7 = { style: items33, pointerEvents: "none" };
  items33 = [tmp.backdrop, animatedStyle3];
  items34 = [c8(tmp4(tmp3[4]).View, obj7), ];
  const obj8 = { style: onRestingHeightChange.absoluteFill, onPress: callback3, accessible: false, importantForAccessibility: "no-hide-descendants" };
  items34[1] = c8(onCloseSettled, obj8);
  const items35 = [c9(c7, obj6), ];
  const obj9 = { style: items36, onLayout: callback, pointerEvents: "box-none", accessibilityViewIsModal: open, onAccessibilityEscape: callback4, children: items38 };
  items36 = [tmp.sheet, { top }, animatedStyle];
  View = tmp4(tmp3[4]).View;
  const obj10 = { style: items37, pointerEvents: "none", children: themeGradient };
  items37 = [tmp.chrome, animatedStyle1];
  items38 = [c8(tmp4(tmp3[4]).View, obj10), , , ];
  const obj11 = { gesture: memo, children: c9(c7, obj12) };
  obj12 = { style: tmp.overlay, children: items39 };
  const GestureDetector = tmp2(tmp3[13]).GestureDetector;
  items39 = [c8(tmp4(tmp3[4]).View, { style: animatedStyle7 }), , ];
  const obj13 = { style: items40, children: items42 };
  items40 = [tmp.headerZone, animatedStyle4];
  const View2 = tmp4(tmp3[4]).View;
  const obj14 = { style: items41, onLayout: callback1, pointerEvents: str3, accessibilityElementsHidden: open, importantForAccessibility: str4, children: bar };
  items41 = [tmp.headerLayer, animatedStyle5];
  str3 = "box-none";
  const View3 = tmp4(tmp3[4]).View;
  const tmp126 = onRestingHeightChange;
  if (open) {
    str3 = str;
  }
  str4 = "auto";
  if (open) {
    str4 = "no-hide-descendants";
  }
  items42 = [c8(View3, obj14), , ];
  const obj15 = { style: items43, onLayout: callback2, pointerEvents: str5, accessibilityElementsHidden: !open, importantForAccessibility: str7, children: c9(c7, obj16) };
  items43 = [tmp.headerLayer, animatedStyle6];
  str5 = str;
  const View4 = tmp4(tmp3[4]).View;
  if (open) {
    str5 = "box-none";
  }
  let str6 = "no-hide-descendants";
  str7 = "no-hide-descendants";
  if (open) {
    str7 = "auto";
  }
  obj16 = { style: tmp.header, children: items44 };
  const obj17 = { ref, accessible: true, accessibilityRole: "header", style: tmp.title, children: c8(Text, obj18) };
  obj18 = { variant: "body-md/semibold", color: "text-default", children: intl.string(tmp2(tmp3[17]).t["/VQax8"]) };
  Text = tmp2(tmp3[16]).Text;
  intl = tmp2(tmp3[17]).intl;
  items44 = [c8(c7, obj17), ];
  const obj19 = { variant: "icon-only", icon: c8(tmp2(tmp3[19]).ChevronSmallDownIcon, {}), onPress: callback3, accessibilityLabel: intl2.string(tmp2(tmp3[17]).t.cpT0Cq) };
  const IconButton = tmp2(tmp3[18]).IconButton;
  intl2 = tmp2(tmp3[17]).intl;
  items44[1] = c8(IconButton, obj19);
  items42[1] = c8(View4, obj15);
  const obj20 = { style: items45, pointerEvents: "none" };
  items45 = [tmp.divider, animatedStyle2];
  items42[2] = c8(tmp4(tmp3[4]).View, obj20);
  items39[1] = c9(View2, obj13);
  const obj21 = { style: tmp.overlay, pointerEvents: "none", accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: c8(tmp2(tmp3[20]).ActionSheetHeaderBar, {}) };
  items39[2] = c8(c7, obj21);
  items38[1] = c8(GestureDetector, obj11);
  const obj22 = { style: items46, pointerEvents: str, accessibilityElementsHidden: !open, importantForAccessibility: str6, children: c8(tmp4(tmp3[4]).View, obj24) };
  items46 = [tmp.body, { marginTop: tmp12 }, animatedStyle71];
  const View5 = tmp4(tmp3[4]).View;
  if (open) {
    str = "box-none";
  }
  if (open) {
    str6 = "auto";
  }
  obj24 = { style: items47, pointerEvents: "box-none", children };
  items47 = [tmp126.absoluteFill, animatedStyle8];
  const obj23 = { children: items35 };
  items38[2] = c8(View5, obj22);
  const obj25 = { style: items48, pointerEvents: "none" };
  items48 = [tmp.borderOverlay, animatedStyle2];
  items38[3] = c8(tmp4(tmp3[4]).View, obj25);
  items35[1] = c9(View, obj9);
  return c9(tmp123, obj23);
};
