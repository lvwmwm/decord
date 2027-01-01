// Module ID: 19690
// Function ID: 19691
// Name: ConjureEditorChatSheet
// Dependencies: [32, 19, 17, 21, 1662, 5398, 575, 7160, 5992, 1637, 1503, 5917, 5937, 7190, 1715, 5943, 5926, 1114, 4499, 19073, 19691, 8274, 11376, 7824, 2]
// Exports: default

// Module 19690 (ConjureEditorChatSheet)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7160 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7190 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let flag, result1, set, set2, set2Result;

let StyleSheet;
let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let rect;
let tmp;
const _mod1715 = tmp(1715);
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
({ Pressable: hasOwnProperty, StyleSheet } = react_native);
let View = react_native.View;
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
let c11 = 0.35;
let closure_12 = { mass: 0.1, damping: 13, stiffness: 270, overshootClamping: true };
const CLAMP = _mod1662.Extrapolation.CLAMP;
let createStyles = createStyles_mod;
let obj = { backdrop: obj2, sheet: { position: "absolute", left: 0, right: 0, bottom: 0, overflow: "hidden" }, chrome: obj3, overlay: { position: "absolute", top: 0, left: 0, right: 0 }, headerZone: { overflow: "hidden" }, headerLayer: { position: "absolute", top: 0, left: 0, right: 0 }, header: obj4, divider: rect, title: { flex: 1 }, body: { flex: 1, overflow: "hidden" } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderWidth: 1, borderBottomWidth: 0, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderTopLeftRadius: nativeDefault.radii.xl, borderTopRightRadius: nativeDefault.radii.xl };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, minHeight: nativeDefault.space.PX_48 + nativeDefault.space.PX_8, paddingStart: nativeDefault.space.PX_20, paddingEnd: nativeDefault.space.PX_8 };
rect = { position: "absolute", left: 0, right: 0, bottom: 0, height: 1, backgroundColor: nativeDefault.colors.BORDER_MUTED };
let closure_14 = createStyles(obj);
let closure_16 = { code: "(function ConjureEditorChatSheetTsx1(){let[docked,clamp,progress,HEADER_TRANSITION_END]=this.__closure;return docked?1:clamp(progress.get()/HEADER_TRANSITION_END,0,1);})" };
let closure_17 = { code: "(function ConjureEditorChatSheetTsx2(){let[keyboardHeight,safeAreaBottom]=this.__closure;return Math.max(0,keyboardHeight.get()-safeAreaBottom);})" };
let closure_18 = { code: "(function ConjureEditorChatSheetTsx3(){let[docked,progress,travel]=this.__closure;return docked?0:(1-progress.get())*travel;})" };
let closure_19 = { code: "(function ConjureEditorChatSheetTsx4(){let[sheetY]=this.__closure;return{transform:[{translateY:sheetY.get()}]};})" };
let closure_20 = { code: "(function ConjureEditorChatSheetTsx5(){let[interpolate,progress,CHROME_FADE_END,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],CLAMP)};})" };
let closure_21 = { code: "(function ConjureEditorChatSheetTsx6(){let[interpolate,progress,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[0,1],[0,1],CLAMP)};})" };
let closure_22 = { code: "(function ConjureEditorChatSheetTsx7(){let[interpolate,progress,HEADER_TRANSITION_END,barHeight,headerHeight,CLAMP]=this.__closure;return{height:interpolate(progress.get(),[0,HEADER_TRANSITION_END],[barHeight,headerHeight],CLAMP)};})" };
let closure_23 = { code: "(function ConjureEditorChatSheetTsx8(){let[progress,HEADER_SWAP_THRESHOLD]=this.__closure;return progress.get()>HEADER_SWAP_THRESHOLD;})" };
let closure_24 = { code: "(function ConjureEditorChatSheetTsx9(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?0:1,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?-HEADER_SWAP_OFFSET:0,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?HEADER_SWAP_SCALE:1,HEADER_SWAP_SPRING)}]};})" };
let closure_25 = { code: "(function ConjureEditorChatSheetTsx10(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?1:0,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?0:HEADER_SWAP_OFFSET,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?1:HEADER_SWAP_SCALE,HEADER_SWAP_SPRING)}]};})" };
let closure_26 = { code: "(function ConjureEditorChatSheetTsx11(){let[withSpring,headerSwapped,knobHeight,HEADER_SWAP_SPRING]=this.__closure;return withSpring(headerSwapped.get()?0:knobHeight,HEADER_SWAP_SPRING);})" };
let closure_27 = { code: "(function ConjureEditorChatSheetTsx12(){let[knobSpace]=this.__closure;return{height:knobSpace.get()};})" };
let closure_28 = { code: "(function ConjureEditorChatSheetTsx13(){let[docked,knobSpace,interpolate,progress,HEADER_TRANSITION_END,barHeight,headerHeight,CLAMP]=this.__closure;return docked?0:knobSpace.get()+interpolate(progress.get(),[0,HEADER_TRANSITION_END],[barHeight,headerHeight],CLAMP)-headerHeight;})" };
let closure_29 = { code: "(function ConjureEditorChatSheetTsx14(){let[interpolate,progress,CLAMP,bodyClip]=this.__closure;return{opacity:interpolate(progress.get(),[0,0.25],[0,1],CLAMP),transform:[{translateY:bodyClip.get()}]};})" };
let closure_30 = { code: "(function ConjureEditorChatSheetTsx15(){let[bodyClip,sheetY,keyboardShift,openFactor]=this.__closure;return{transform:[{translateY:-bodyClip.get()-sheetY.get()-keyboardShift.get()*openFactor.get()}]};})" };
let closure_31 = { code: "(function ConjureEditorChatSheetTsx16(){let[dragStart,progress,keyboardDismissed]=this.__closure;dragStart.set(progress.get());keyboardDismissed.set(false);})" };
let closure_32 = { code: "(function ConjureEditorChatSheetTsx17(event){let[travel,progress,clamp,dragStart,KEYBOARD_DISMISS_PROGRESS,keyboardDismissed,scheduleOnRN,onDragDismissKeyboard,dismissKeyboardIfOpen]=this.__closure;if(travel>0)progress.set(clamp(dragStart.get()-event.translationY/travel,0,1));if(dragStart.get()>0&&progress.get()<=KEYBOARD_DISMISS_PROGRESS&&!keyboardDismissed.get()){keyboardDismissed.set(true);scheduleOnRN(onDragDismissKeyboard);scheduleOnRN(dismissKeyboardIfOpen);}})" };
let closure_33 = { code: "(function ConjureEditorChatSheetTsx18(event,success){let[dragStart,progress,withSpring,springStandard,scheduleOnRN,onOpenChange,SETTLE_VELOCITY,SETTLE_FRACTION]=this.__closure;const fromOpen=dragStart.get()>=0.5;if(!success){progress.set(withSpring(fromOpen?1:0,springStandard));scheduleOnRN(onOpenChange,fromOpen);return;}const p=progress.get();let nextOpen=fromOpen;if(event.velocityY<-SETTLE_VELOCITY){nextOpen=true;}else if(event.velocityY>SETTLE_VELOCITY){nextOpen=false;}else{const threshold=fromOpen?1-SETTLE_FRACTION:SETTLE_FRACTION;nextOpen=p>=threshold;}progress.set(withSpring(nextOpen?1:0,springStandard));scheduleOnRN(onOpenChange,nextOpen);})" };
let closure_34 = { code: "(function ConjureEditorChatSheetTsx19(event){let[onSwipeSurface,HORIZONTAL_SWIPE_MIN_X,HORIZONTAL_SWIPE_MIN_VX,scheduleOnRN]=this.__closure;if(onSwipeSurface==null)return;if(event.translationX<-HORIZONTAL_SWIPE_MIN_X||event.velocityX<-HORIZONTAL_SWIPE_MIN_VX){scheduleOnRN(onSwipeSurface,1);}else if(event.translationX>HORIZONTAL_SWIPE_MIN_X||event.velocityX>HORIZONTAL_SWIPE_MIN_VX){scheduleOnRN(onSwipeSurface,-1);}})" };
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorChatSheet.tsx");

export default function ConjureEditorChatSheet(open) {
  let _undefined;
  let _undefined2;
  let _undefined3;
  let bar;
  let bound;
  let c10;
  let c8;
  let c9;
  let children;
  let guildId;
  let intl;
  let intl2;
  let items35;
  let items36;
  let items38;
  let items39;
  let items40;
  let items42;
  let items43;
  let items44;
  let items45;
  let items46;
  let items47;
  let items49;
  let keyboardHeight;
  let obj15;
  let obj24;
  let onOpenChange;
  let progress;
  let projectId;
  let str;
  let str3;
  let str5;
  let str6;
  let str7;
  let str8;
  let str9;
  let themeGradient;
  let tmp100;
  let tmp101;
  let tmp102;
  let tmp103;
  let tmp106;
  let tmp107;
  let tmp108;
  let tmp109;
  let tmp110;
  let tmp112;
  let tmp113;
  let tmp114;
  let tmp115;
  let tmp116;
  let tmp131;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp37;
  let tmp38;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp49;
  let tmp5;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp55;
  let tmp56;
  let tmp57;
  let tmp58;
  let tmp59;
  let tmp60;
  let tmp61;
  let tmp63;
  let tmp64;
  let tmp65;
  let tmp69;
  let tmp7;
  let tmp70;
  let tmp71;
  let tmp72;
  let tmp73;
  let tmp74;
  let tmp77;
  let tmp78;
  let tmp79;
  let tmp80;
  let tmp81;
  let tmp82;
  let tmp85;
  let tmp86;
  let tmp87;
  let tmp88;
  let tmp89;
  let tmp9;
  let tmp91;
  let tmp92;
  let tmp95;
  let tmp96;
  let tmp97;
  let tmp98;
  let tmp99;
  let top;
  ({ projectId, progress } = open);
  open = open.open;
  const docked = open.docked;
  ({ top, onOpenChange } = open);
  const onDragDismissKeyboard = open.onDragDismissKeyboard;
  const onClose = open.onClose;
  const onRestingHeightChange = open.onRestingHeightChange;
  const onSwipeSurface = open.onSwipeSurface;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  let bound1;
  let sharedValue;
  let sharedValue1;
  let memo;
  let memo1;
  ({ guildId, keyboardHeight, themeGradient, bar, children } = open);
  let tmp = sharedValue1();
  const tmp2 = open;
  let tmp3 = docked;
  const bottom = open(docked[9])().bottom;
  let obj = onDragDismissKeyboard;
  const height = open(docked[10])().height;
  let tmp4 = onOpenChange(onDragDismissKeyboard.useState(0), 2);
  [tmp5, c8] = tmp4;
  const tmp6 = onOpenChange(onDragDismissKeyboard.useState(0), 2);
  [tmp7, c9] = tmp6;
  const tmp8 = onOpenChange(onDragDismissKeyboard.useState(0), 2);
  [tmp9, c10] = tmp8;
  const callback = onDragDismissKeyboard.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback1 = onDragDismissKeyboard.useCallback((nativeEvent) => {
    _undefined2(nativeEvent.nativeEvent.layout.height);
  }, []);
  const tmp13 = progress;
  const callback2 = onDragDismissKeyboard.useCallback((nativeEvent) => {
    _undefined3(nativeEvent.nativeEvent.layout.height);
  }, []);
  let obj2 = progress(docked[11]);
  const token = obj2.useToken(open(docked[6]).modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  const obj3 = progress(docked[11]);
  const sum = token + obj3.useToken(open(docked[6]).modules.mobile.SHEET_HANDLE_HEIGHT) + token;
  let num = 0;
  if (!docked) {
    num = sum + tmp7 + bottom;
  }
  let items = [onRestingHeightChange, num];
  const effect = obj.useEffect(() => onRestingHeightChange(num), items);
  if (bound <= 0) {
    const tmp17 = globalThis;
    const _Math = Math;
    bound = Math.max(0, height - top);
  }
  bound1 = Math.max(0, bound - num);
  const tmp19 = docked || open;
  let items1 = [memo1, docked, , , ];
  const useDerivedValue = tmp13(tmp3[4]).useDerivedValue;
  tmp13(tmp3[4]);
  items1[2] = tmp13(tmp3[4]).clamp;
  items1[3] = progress;
  items1[4] = num;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp22, tmp23, tmp24, tmp25, tmp26] = items1;
  class ConjureEditorChatSheetTsx1 {
    constructor() {
      num = 1;
      if (!c0) {
        num = _undefined(_undefined2.get() / c3, 0, 1);
      }
      return num;
    }
  }
  let items2 = [tmp23, tmp24, tmp25, tmp26];
  ConjureEditorChatSheetTsx1.__closure = items2;
  ConjureEditorChatSheetTsx1.__workletHash = 6155004793708;
  ConjureEditorChatSheetTsx1.__initData = tmp22;
  const derivedValue = useDerivedValue(ConjureEditorChatSheetTsx1);
  let items3 = [closure_17, keyboardHeight, bottom];
  c0 = undefined;
  c1 = undefined;
  [tmp28, tmp29, tmp30] = items3;
  const tmp13Result17 = tmp13(tmp3[4]);
  class ConjureEditorChatSheetTsx2 {
    constructor() {
      return Math.max(0, _undefined.get() - c1);
    }
  }
  let items4 = [tmp29, tmp30];
  ConjureEditorChatSheetTsx2.__closure = items4;
  ConjureEditorChatSheetTsx2.__workletHash = 5136482326574;
  ConjureEditorChatSheetTsx2.__initData = tmp28;
  const derivedValue1 = tmp13Result17.useDerivedValue(ConjureEditorChatSheetTsx2);
  let items5 = [closure_18, docked, progress, bound1];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp32, tmp33, tmp34, tmp35] = items5;
  const tmp13Result18 = tmp13(tmp3[4]);
  class ConjureEditorChatSheetTsx3 {
    constructor() {
      num = 0;
      if (!c0) {
        num = (1 - _undefined.get()) * c2;
      }
      return num;
    }
  }
  const items6 = [tmp33, tmp34, tmp35];
  ConjureEditorChatSheetTsx3.__closure = items6;
  ConjureEditorChatSheetTsx3.__workletHash = 16087160452827;
  ConjureEditorChatSheetTsx3.__initData = tmp32;
  const derivedValue2 = tmp13Result18.useDerivedValue(ConjureEditorChatSheetTsx3);
  const items7 = [closure_19, derivedValue2];
  c0 = undefined;
  [tmp37, tmp38] = items7;
  const tmp13Result19 = tmp13(tmp3[4]);
  class ConjureEditorChatSheetTsx4 {
    constructor() {
      let items;
      const obj = { transform: items };
      items = [{ translateY: _undefined.get() }];
      ({ translateY: _undefined.get() });
      return obj;
    }
  }
  const items8 = [tmp38];
  ConjureEditorChatSheetTsx4.__closure = items8;
  ConjureEditorChatSheetTsx4.__workletHash = 3340077413419;
  ConjureEditorChatSheetTsx4.__initData = tmp37;
  const animatedStyle = tmp13Result19.useAnimatedStyle(ConjureEditorChatSheetTsx4);
  const items9 = [closure_20, , , , ];
  const useAnimatedStyle = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items9[1] = tmp13(tmp3[4]).interpolate;
  items9[2] = progress;
  items9[3] = 0.06;
  items9[4] = sharedValue;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp42, tmp43, tmp44, tmp45, tmp46] = items9;
  class ConjureEditorChatSheetTsx5 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), items, [0, 1], c3) };
      items = [0, c2];
      return obj;
    }
  }
  const items10 = [tmp43, tmp44, tmp45, tmp46];
  ConjureEditorChatSheetTsx5.__closure = items10;
  ConjureEditorChatSheetTsx5.__workletHash = 13717691687914;
  ConjureEditorChatSheetTsx5.__initData = tmp42;
  const animatedStyle1 = useAnimatedStyle(ConjureEditorChatSheetTsx5);
  const items11 = [closure_21, , , ];
  const useAnimatedStyle2 = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items11[1] = tmp13(tmp3[4]).interpolate;
  items11[2] = progress;
  items11[3] = sharedValue;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp49, tmp50, tmp51, tmp52] = items11;
  class ConjureEditorChatSheetTsx6 {
    constructor() {
      const obj = { opacity: _undefined(_undefined2.get(), [0, 1], [0, 1], c2) };
      return obj;
    }
  }
  const items12 = [tmp50, tmp51, tmp52];
  ConjureEditorChatSheetTsx6.__closure = items12;
  ConjureEditorChatSheetTsx6.__workletHash = 5347484841940;
  ConjureEditorChatSheetTsx6.__initData = tmp49;
  const animatedStyle2 = useAnimatedStyle2(ConjureEditorChatSheetTsx6);
  const items13 = [closure_22, , , , , , ];
  const useAnimatedStyle3 = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items13[1] = tmp13(tmp3[4]).interpolate;
  items13[2] = progress;
  items13[3] = num;
  items13[4] = tmp7;
  items13[5] = tmp9;
  items13[6] = sharedValue;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  let c4;
  let c5;
  [tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61] = items13;
  class ConjureEditorChatSheetTsx7 {
    constructor() {
      let items;
      let items1;
      const obj = { height: _undefined(_undefined2.get(), items, items1, c5) };
      items = [0, c2];
      items1 = [c3, c4];
      return obj;
    }
  }
  const items14 = [tmp56, tmp57, tmp58, tmp59, tmp60, tmp61];
  ConjureEditorChatSheetTsx7.__closure = items14;
  ConjureEditorChatSheetTsx7.__workletHash = 1569850975023;
  ConjureEditorChatSheetTsx7.__initData = tmp55;
  const animatedStyle3 = useAnimatedStyle3(ConjureEditorChatSheetTsx7);
  const items15 = [closure_23, progress, 0.2];
  c0 = undefined;
  c1 = undefined;
  [tmp63, tmp64, tmp65] = items15;
  const tmp13Result23 = tmp13(tmp3[4]);
  class ConjureEditorChatSheetTsx8 {
    constructor() {
      return _undefined.get() > c1;
    }
  }
  const items16 = [tmp64, tmp65];
  ConjureEditorChatSheetTsx8.__closure = items16;
  ConjureEditorChatSheetTsx8.__workletHash = 17329649543776;
  ConjureEditorChatSheetTsx8.__initData = tmp63;
  const derivedValue3 = tmp13Result23.useDerivedValue(ConjureEditorChatSheetTsx8);
  const items17 = [closure_24, derivedValue3, , , , ];
  const useAnimatedStyle4 = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items17[2] = tmp13(tmp3[12]).withSpring;
  items17[3] = bound1;
  items17[4] = 30;
  items17[5] = 0.9;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp69, tmp70, tmp71, tmp72, tmp73, tmp74] = items17;
  class ConjureEditorChatSheetTsx9 {
    constructor() {
      let items;
      const value = _undefined.get();
      num = 1;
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
  const items18 = [tmp70, tmp71, tmp72, tmp73, tmp74];
  ConjureEditorChatSheetTsx9.__closure = items18;
  ConjureEditorChatSheetTsx9.__workletHash = 4891908135303;
  ConjureEditorChatSheetTsx9.__initData = tmp69;
  const animatedStyle4 = useAnimatedStyle4(ConjureEditorChatSheetTsx9);
  const items19 = [closure_25, derivedValue3, , , , ];
  const useAnimatedStyle5 = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items19[2] = tmp13(tmp3[12]).withSpring;
  items19[3] = bound1;
  items19[4] = 30;
  items19[5] = 0.9;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp77, tmp78, tmp79, tmp80, tmp81, tmp82] = items19;
  class ConjureEditorChatSheetTsx10 {
    constructor() {
      let items;
      const value = _undefined.get();
      num = 0;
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
  const items20 = [tmp78, tmp79, tmp80, tmp81, tmp82];
  ConjureEditorChatSheetTsx10.__closure = items20;
  ConjureEditorChatSheetTsx10.__workletHash = 6526052835442;
  ConjureEditorChatSheetTsx10.__initData = tmp77;
  const animatedStyle5 = useAnimatedStyle5(ConjureEditorChatSheetTsx10);
  const items21 = [closure_26, , , , ];
  const useDerivedValue2 = tmp13(tmp3[4]).useDerivedValue;
  tmp13(tmp3[4]);
  items21[1] = tmp13(tmp3[12]).withSpring;
  items21[2] = derivedValue3;
  items21[3] = sum;
  items21[4] = bound1;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp85, tmp86, tmp87, tmp88, tmp89] = items21;
  class ConjureEditorChatSheetTsx11 {
    constructor() {
      num = 0;
      const tmp = c0;
      if (!_undefined.get()) {
        num = c2;
      }
      return tmp(num, c3);
    }
  }
  const items22 = [tmp86, tmp87, tmp88, tmp89];
  ConjureEditorChatSheetTsx11.__closure = items22;
  ConjureEditorChatSheetTsx11.__workletHash = 12319635296830;
  ConjureEditorChatSheetTsx11.__initData = tmp85;
  const derivedValue21 = useDerivedValue2(ConjureEditorChatSheetTsx11);
  const items23 = [closure_27, derivedValue21];
  c0 = undefined;
  [tmp91, tmp92] = items23;
  const tmp13Result27 = tmp13(tmp3[4]);
  class ConjureEditorChatSheetTsx12 {
    constructor() {
      const obj = { height: _undefined.get() };
      return obj;
    }
  }
  const items24 = [tmp92];
  ConjureEditorChatSheetTsx12.__closure = items24;
  ConjureEditorChatSheetTsx12.__workletHash = 16380182451114;
  ConjureEditorChatSheetTsx12.__initData = tmp91;
  const animatedStyle6 = tmp13Result27.useAnimatedStyle(ConjureEditorChatSheetTsx12);
  const items25 = [closure_28, docked, derivedValue21, , , , , , ];
  const useDerivedValue3 = tmp13(tmp3[4]).useDerivedValue;
  tmp13(tmp3[4]);
  items25[3] = tmp13(tmp3[4]).interpolate;
  items25[4] = progress;
  items25[5] = num;
  items25[6] = tmp7;
  items25[7] = tmp9;
  items25[8] = sharedValue;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  let c6;
  let c7;
  [tmp95, tmp96, tmp97, tmp98, tmp99, tmp100, tmp101, tmp102, tmp103] = items25;
  class ConjureEditorChatSheetTsx13 {
    constructor() {
      num = 0;
      if (!c0) {
        const value = _undefined.get();
        const items = [0, c4];
        const items1 = [c5, c6];
        num = value + _undefined2(_undefined3.get(), items, items1, c7) - c6;
      }
      return num;
    }
  }
  const items26 = [tmp96, tmp97, tmp98, tmp99, tmp100, tmp101, tmp102, tmp103];
  ConjureEditorChatSheetTsx13.__closure = items26;
  ConjureEditorChatSheetTsx13.__workletHash = 12971617754067;
  ConjureEditorChatSheetTsx13.__initData = tmp95;
  const derivedValue31 = useDerivedValue3(ConjureEditorChatSheetTsx13);
  const items27 = [closure_29, , , , ];
  const useAnimatedStyle6 = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items27[1] = tmp13(tmp3[4]).interpolate;
  items27[2] = progress;
  items27[3] = sharedValue;
  items27[4] = derivedValue31;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp106, tmp107, tmp108, tmp109, tmp110] = items27;
  class ConjureEditorChatSheetTsx14 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), [0, 0.25], [0, 1], c2), transform: items };
      items = [{ translateY: _undefined3.get() }];
      ({ translateY: _undefined3.get() });
      return obj;
    }
  }
  const items28 = [tmp107, tmp108, tmp109, tmp110];
  ConjureEditorChatSheetTsx14.__closure = items28;
  ConjureEditorChatSheetTsx14.__workletHash = 12296457487365;
  ConjureEditorChatSheetTsx14.__initData = tmp106;
  const animatedStyle61 = useAnimatedStyle6(ConjureEditorChatSheetTsx14);
  const items29 = [closure_30, derivedValue31, derivedValue2, derivedValue1, derivedValue];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp112, tmp113, tmp114, tmp115, tmp116] = items29;
  const tmp13Result30 = tmp13(tmp3[4]);
  class ConjureEditorChatSheetTsx15 {
    constructor() {
      let diff;
      let items;
      let value;
      const obj = { transform: items };
      const obj2 = { translateY: diff - value * _undefined4.get() };
      const tmp = -_undefined.get();
      diff = tmp - _undefined2.get();
      value = _undefined3.get();
      items = [obj2];
      return obj;
    }
  }
  const items30 = [tmp113, tmp114, tmp115, tmp116];
  ConjureEditorChatSheetTsx15.__closure = items30;
  ConjureEditorChatSheetTsx15.__workletHash = 16928910163465;
  ConjureEditorChatSheetTsx15.__initData = tmp112;
  const animatedStyle7 = tmp13Result30.useAnimatedStyle(ConjureEditorChatSheetTsx15);
  const tmp13Result31 = tmp13(tmp3[4]);
  sharedValue = tmp13Result31.useSharedValue(0);
  const tmp13Result32 = tmp13(tmp3[4]);
  sharedValue1 = tmp13Result32.useSharedValue(false);
  const items31 = [docked, sharedValue, sharedValue1, onDragDismissKeyboard, onOpenChange, progress, bound1];
  memo = obj.useMemo(() => {
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp15;
    let tmp16;
    let tmp17;
    let tmp18;
    let tmp19;
    let tmp20;
    let tmp22;
    let tmp23;
    let tmp24;
    let tmp25;
    let tmp26;
    let tmp27;
    let tmp28;
    let tmp29;
    let tmp30;
    let tmp6;
    let tmp7;
    let tmp8;
    let tmp9;
    let tmp = require;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const enabledResult = PanResult.enabled(!docked);
    const items = [closure_31, , , ];
    let tmp3 = sharedValue;
    items[1] = sharedValue;
    let tmp4 = progress;
    items[2] = progress;
    items[3] = sharedValue1;
    let c0;
    let c1;
    let c2;
    [tmp6, tmp7, tmp8, tmp9] = items;
    const activeOffsetYResult = enabledResult.activeOffsetY([-10, 10]);
    const failOffsetXResult = activeOffsetYResult.failOffsetX([-20, 20]);
    class ConjureEditorChatSheetTsx16 {
      constructor() {
        result = closure_0.set(closure_1.get());
        result1 = closure_2.set(false);
        return;
      }
    }
    const items1 = [tmp7, tmp8, tmp9];
    ConjureEditorChatSheetTsx16.__closure = items1;
    ConjureEditorChatSheetTsx16.__workletHash = 10711260691169;
    ConjureEditorChatSheetTsx16.__initData = tmp6;
    const items2 = [closure_32, bound1, tmp4, , , , , , , ];
    const onUpdate = failOffsetXResult.onStart(ConjureEditorChatSheetTsx16).onUpdate;
    failOffsetXResult.onStart(ConjureEditorChatSheetTsx16);
    items2[3] = _mod1662.clamp;
    items2[4] = tmp3;
    items2[5] = 0.75;
    items2[6] = sharedValue1;
    items2[7] = _mod1715.scheduleOnRN;
    items2[8] = onDragDismissKeyboard;
    items2[9] = dismissKeyboardIfOpen;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    let c3;
    let c4;
    let c5;
    let c6;
    let c7;
    let c8;
    [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items2;
    class ConjureEditorChatSheetTsx17 {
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
          tmp16 = closure_8;
          tmp17 = closure_6(closure_8);
        }
        return;
      }
    }
    const items3 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20];
    ConjureEditorChatSheetTsx17.__closure = items3;
    ConjureEditorChatSheetTsx17.__workletHash = 1168506709809;
    ConjureEditorChatSheetTsx17.__initData = tmp11;
    const items4 = [closure_33, tmp3, tmp4, , , , , , ];
    const onEnd = onUpdate(ConjureEditorChatSheetTsx17).onEnd;
    onUpdate(ConjureEditorChatSheetTsx17);
    items4[3] = spring_spring.withSpring;
    items4[4] = springPresets.springStandard;
    items4[5] = _mod1715.scheduleOnRN;
    items4[6] = onOpenChange;
    items4[7] = 750;
    items4[8] = 0.22;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30] = items4;
    class ConjureEditorChatSheetTsx18 {
      constructor(arg0, arg1) {
        tmp = closure_0.get() >= 0.5;
        tmp2 = closure_1;
        tmp3 = arg1;
        if (tmp3) {
          tmp10 = arg0;
          flag = true;
          if (arg0.velocityY >= -closure_6) {
            flag = false;
            if (arg0.velocityY <= tmp12) {
              tmp13 = closure_7;
              if (tmp) {
                num2 = 1;
                diff = 1 - tmp13;
              } else {
                diff = tmp13;
              }
              flag = tmp11 >= diff;
            }
          }
          num3 = 0;
          set2 = tmp2.set;
          tmp15 = closure_2;
          if (flag) {
            num3 = 1;
          }
          tmp16 = closure_3;
          set2Result = set2(tmp15(num3, closure_3));
          tmp18 = closure_4;
          tmp19 = closure_5;
          tmp20 = closure_4(closure_5, flag);
          return;
        } else {
          num = 0;
          set = tmp2.set;
          tmp4 = closure_2;
          if (tmp) {
            num = 1;
          }
          tmp5 = closure_3;
          result = set(tmp4(num, closure_3));
          tmp7 = closure_4;
          tmp8 = closure_5;
          tmp9 = closure_4(closure_5, tmp);
          return;
        }
      }
    }
    const items5 = [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30];
    ConjureEditorChatSheetTsx18.__closure = items5;
    ConjureEditorChatSheetTsx18.__workletHash = 15893504331772;
    ConjureEditorChatSheetTsx18.__initData = tmp22;
    return onEnd(ConjureEditorChatSheetTsx18);
  }, items31);
  const items32 = [docked, open, onSwipeSurface];
  memo1 = obj.useMemo(() => {
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp9;
    const Gesture = LegacyBaseButton.Gesture;
    let tmp4 = !docked;
    const enabled = Gesture.Pan().enabled;
    Gesture.Pan();
    if (!docked) {
      let tmp5 = open;
      tmp4 = !open;
    }
    if (tmp4) {
      tmp4 = null != onSwipeSurface;
    }
    const enabledResult = enabled(tmp4);
    const activeOffsetXResult = enabledResult.activeOffsetX([-20, 20]);
    const items = [closure_34, onSwipeSurface, 36, 320, ];
    const onEnd = activeOffsetXResult.failOffsetY([-10, 10]).onEnd;
    activeOffsetXResult.failOffsetY([-10, 10]);
    items[4] = _mod1715.scheduleOnRN;
    let c0;
    let c1;
    let c2;
    let c3;
    [tmp9, tmp10, tmp11, tmp12, tmp13] = items;
    class ConjureEditorChatSheetTsx19 {
      constructor(arg0) {
        tmp = closure_0;
        if (null != closure_0) {
          tmp2 = arg0;
          if (arg0.translationX >= -closure_1) {
            if (arg0.velocityX >= -closure_2) {
              tmp5 = arg0.translationX > tmp3 || arg0.velocityX > tmp4;
              if (tmp5) {
                tmp6 = closure_3;
                num = -1;
                tmp7 = closure_3(tmp, -1);
              }
            }
          }
          tmp8 = closure_3;
          num2 = 1;
          tmp9 = closure_3(tmp, 1);
        }
        return;
      }
    }
    const items1 = [tmp10, tmp11, tmp12, tmp13];
    ConjureEditorChatSheetTsx19.__closure = items1;
    ConjureEditorChatSheetTsx19.__workletHash = 16145771809714;
    ConjureEditorChatSheetTsx19.__initData = tmp9;
    return onEnd(ConjureEditorChatSheetTsx19);
  }, items32);
  const items33 = [memo, memo1];
  const items34 = [docked, onClose];
  const memo2 = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    return Gesture.Race(memo, memo1);
  }, items33);
  let tmp124Result = null;
  const callback3 = obj.useCallback(() => {
    const tmp = docked;
    if (!tmp) {
      onClose();
    }
  }, items34);
  const tmp125 = c10;
  if (!docked) {
    const obj4 = { style: onRestingHeightChange.absoluteFill, pointerEvents: str, children: items36 };
    str = "none";
    const tmp127 = onSwipeSurface;
    const tmp128 = onRestingHeightChange;
    if (open) {
      str = "auto";
    }
    const obj5 = { style: items35, pointerEvents: "none" };
    items35 = [tmp.backdrop, animatedStyle2];
    items36 = [c8(tmp2(tmp3[4]).View, obj5), ];
    const obj6 = { style: tmp128.absoluteFill, onPress: onClose, accessible: false, importantForAccessibility: "no-hide-descendants" };
    items36[1] = c8(onClose, obj6);
    tmp124Result = tmp124(tmp127, obj4);
  }
  const items37 = [tmp124Result, ];
  const obj7 = { style: items38, onLayout: callback, pointerEvents: "box-none", accessibilityViewIsModal: tmp131, onAccessibilityEscape: callback3, children: items40 };
  items38 = [tmp.sheet, { top }, animatedStyle];
  tmp131 = !docked;
  View = tmp2(tmp3[4]).View;
  if (!docked) {
    tmp131 = open;
  }
  let tmp132 = null;
  if (!docked) {
    const obj8 = { style: items39, pointerEvents: "none", children: themeGradient };
    items39 = [tmp.chrome, animatedStyle1];
    tmp132 = c8(tmp2(tmp3[4]).View, obj8);
  }
  items40 = [tmp132, , ];
  let tmp135Result = null;
  if (!docked) {
    const obj9 = { gesture: memo2, children: null };
    const GestureDetector = tmp13(tmp3[13]).GestureDetector;
    const obj11 = { style: animatedStyle6 };
    const items41 = [c8(tmp2(tmp3[4]).View, obj11), , ];
    const obj12 = { style: items42, children: items44 };
    items42 = [tmp.headerZone, animatedStyle3];
    const View2 = tmp2(tmp3[4]).View;
    const obj13 = { style: items43, onLayout: callback1, pointerEvents: str3, accessibilityElementsHidden: open, importantForAccessibility: str5, children: bar };
    items43 = [tmp.headerLayer, animatedStyle4];
    str3 = "box-none";
    const View3 = tmp2(tmp3[4]).View;
    if (open) {
      str3 = "none";
    }
    str5 = "auto";
    if (open) {
      str5 = "no-hide-descendants";
    }
    items44 = [c8(View3, obj13), , ];
    const obj14 = { style: items45, onLayout: callback2, pointerEvents: str6, accessibilityElementsHidden: !open, importantForAccessibility: str7, children: c9(onSwipeSurface, obj15) };
    items45 = [tmp.headerLayer, animatedStyle5];
    str6 = "none";
    const View4 = tmp2(tmp3[4]).View;
    if (open) {
      str6 = "box-none";
    }
    str7 = "no-hide-descendants";
    if (open) {
      str7 = "auto";
    }
    obj15 = { style: tmp.header, children: items46 };
    const obj16 = { variant: "body-md/semibold", color: "text-default", accessibilityRole: "header", style: tmp.title, children: intl.string(tmp2(tmp3[18]).ottGOH) };
    const Text = tmp13(tmp3[16]).Text;
    intl = tmp13(tmp3[17]).intl;
    items46 = [c8(Text, obj16), , , ];
    const obj17 = { projectId, guildId, animate: open };
    items46[1] = c8(tmp2(tmp3[19]), obj17);
    const obj18 = { projectId };
    items46[2] = c8(tmp2(tmp3[20]), obj18);
    const obj19 = { variant: "icon-only", icon: c8(tmp13(tmp3[22]).ChevronSmallDownIcon, {}), onPress: onClose, accessibilityLabel: intl2.string(tmp13(tmp3[17]).t.cpT0Cq) };
    const IconButton = tmp13(tmp3[21]).IconButton;
    intl2 = tmp13(tmp3[17]).intl;
    items46[3] = c8(IconButton, obj19);
    items44[1] = c8(View4, obj14);
    const obj20 = { style: items47, pointerEvents: "none" };
    items47 = [tmp.divider, animatedStyle1];
    items44[2] = c8(tmp2(tmp3[4]).View, obj20);
    items41[1] = c9(View2, obj12);
    const obj21 = { style: tmp.overlay, pointerEvents: "none", accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: c8(tmp13(tmp3[23]).ActionSheetHeaderBar, {}) };
    items41[2] = c8(onSwipeSurface, obj21);
    class ConjureEditorChatSheetTsx1 {
      constructor() {
        num = 1;
        if (!c0) {
          num = _undefined(_undefined2.get() / c3, 0, 1);
        }
        return num;
      }
    }
    tmp135Result = tmp135(GestureDetector, obj9);
  }
  items40[1] = tmp135Result;
  const items48 = [tmp.body, , ];
  let num2 = 0;
  const View5 = tmp2(tmp3[4]).View;
  if (!docked) {
    num2 = tmp9;
  }
  items48[1] = { marginTop: num2 };
  items48[2] = animatedStyle61;
  const obj22 = { style: items48, pointerEvents: str8, accessibilityElementsHidden: !tmp19, importantForAccessibility: str9, children: c8(tmp2(tmp3[4]).View, obj24) };
  str8 = "none";
  if (tmp19) {
    str8 = "box-none";
  }
  str9 = "no-hide-descendants";
  if (tmp19) {
    str9 = "auto";
  }
  obj24 = { style: items49, pointerEvents: "box-none", children };
  items49 = [onRestingHeightChange.absoluteFill, animatedStyle7];
  const obj23 = { children: items37 };
  items40[2] = c8(View5, obj22);
  items37[1] = c9(View, obj7);
  return c9(tmp125, obj23);
};
