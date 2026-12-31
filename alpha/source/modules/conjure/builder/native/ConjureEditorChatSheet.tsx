// Module ID: 19622
// Function ID: 19623
// Name: ConjureEditorChatSheet
// Dependencies: [32, 19, 17, 21, 1662, 5398, 575, 7160, 5992, 1637, 1503, 5917, 5937, 7190, 1715, 5943, 5926, 1114, 4499, 19059, 19623, 8273, 11372, 7824, 2]
// Exports: default, sheetProgressForSnap

// Module 19622 (ConjureEditorChatSheet)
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

let flag, num10, num4, num5, num6, num7, num8, num9, result1, result2, str10, str11, str12, str13, str14, str4, tmp21, value1;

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
let c11 = 0.6;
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
let closure_16 = { code: "(function ConjureEditorChatSheetTsx1(){let[docked,clamp,progress,CONJURE_CHAT_SHEET_PEEK_PROGRESS]=this.__closure;return docked?1:clamp(progress.get()/CONJURE_CHAT_SHEET_PEEK_PROGRESS,0,1);})" };
let closure_17 = { code: "(function ConjureEditorChatSheetTsx2(){let[keyboardHeight,safeAreaBottom]=this.__closure;return Math.max(0,keyboardHeight.get()-safeAreaBottom);})" };
let closure_18 = { code: "(function ConjureEditorChatSheetTsx3(){let[docked,progress,travel,keyboardShift,PEEK_KEYBOARD_LIFT_RATIO,openFactor]=this.__closure;if(docked)return 0;const rawD=(1-progress.get())*travel;const lift=Math.min(rawD,keyboardShift.get()*PEEK_KEYBOARD_LIFT_RATIO)*openFactor.get();return rawD-lift;})" };
let closure_19 = { code: "(function ConjureEditorChatSheetTsx4(){let[sheetY]=this.__closure;return{transform:[{translateY:sheetY.get()}]};})" };
let closure_20 = { code: "(function ConjureEditorChatSheetTsx5(){let[interpolate,progress,CHROME_FADE_END,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],CLAMP)};})" };
let closure_21 = { code: "(function ConjureEditorChatSheetTsx6(){let[interpolate,progress,CONJURE_CHAT_SHEET_PEEK_PROGRESS,CLAMP]=this.__closure;return{opacity:interpolate(progress.get(),[CONJURE_CHAT_SHEET_PEEK_PROGRESS,1],[0,1],CLAMP)};})" };
let closure_22 = { code: "(function ConjureEditorChatSheetTsx7(){let[interpolate,progress,CONJURE_CHAT_SHEET_PEEK_PROGRESS,barHeight,headerHeight,CLAMP]=this.__closure;return{height:interpolate(progress.get(),[0,CONJURE_CHAT_SHEET_PEEK_PROGRESS],[barHeight,headerHeight],CLAMP)};})" };
let closure_23 = { code: "(function ConjureEditorChatSheetTsx8(){let[progress,HEADER_SWAP_THRESHOLD]=this.__closure;return progress.get()>HEADER_SWAP_THRESHOLD;})" };
let closure_24 = { code: "(function ConjureEditorChatSheetTsx9(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?0:1,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?-HEADER_SWAP_OFFSET:0,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?HEADER_SWAP_SCALE:1,HEADER_SWAP_SPRING)}]};})" };
let closure_25 = { code: "(function ConjureEditorChatSheetTsx10(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?1:0,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?0:HEADER_SWAP_OFFSET,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?1:HEADER_SWAP_SCALE,HEADER_SWAP_SPRING)}]};})" };
let closure_26 = { code: "(function ConjureEditorChatSheetTsx11(){let[withSpring,headerSwapped,knobHeight,HEADER_SWAP_SPRING]=this.__closure;return withSpring(headerSwapped.get()?0:knobHeight,HEADER_SWAP_SPRING);})" };
let closure_27 = { code: "(function ConjureEditorChatSheetTsx12(){let[knobSpace]=this.__closure;return{height:knobSpace.get()};})" };
let closure_28 = { code: "(function ConjureEditorChatSheetTsx13(){let[docked,knobSpace,interpolate,progress,CONJURE_CHAT_SHEET_PEEK_PROGRESS,barHeight,headerHeight,CLAMP]=this.__closure;return docked?0:knobSpace.get()+interpolate(progress.get(),[0,CONJURE_CHAT_SHEET_PEEK_PROGRESS],[barHeight,headerHeight],CLAMP)-headerHeight;})" };
let closure_29 = { code: "(function ConjureEditorChatSheetTsx14(){let[interpolate,progress,CLAMP,bodyClip]=this.__closure;return{opacity:interpolate(progress.get(),[0,0.25],[0,1],CLAMP),transform:[{translateY:bodyClip.get()}]};})" };
let closure_30 = { code: "(function ConjureEditorChatSheetTsx15(){let[bodyClip,sheetY,keyboardShift,openFactor]=this.__closure;return{transform:[{translateY:-bodyClip.get()-sheetY.get()-keyboardShift.get()*openFactor.get()}]};})" };
let closure_31 = { code: "(function ConjureEditorChatSheetTsx16(){let[dragStart,progress,keyboardDismissed]=this.__closure;dragStart.set(progress.get());keyboardDismissed.set(false);})" };
let closure_32 = { code: "(function ConjureEditorChatSheetTsx17(event){let[travel,progress,clamp,dragStart,KEYBOARD_DISMISS_PROGRESS,keyboardDismissed,scheduleOnRN,onDragDismissKeyboard,dismissKeyboardIfOpen]=this.__closure;if(travel>0)progress.set(clamp(dragStart.get()-event.translationY/travel,0,1));if(dragStart.get()>0&&progress.get()<=KEYBOARD_DISMISS_PROGRESS&&!keyboardDismissed.get()){keyboardDismissed.set(true);scheduleOnRN(onDragDismissKeyboard);scheduleOnRN(dismissKeyboardIfOpen);}})" };
let closure_33 = { code: "(function ConjureEditorChatSheetTsx18(event,success){let[dragStart,CONJURE_CHAT_SHEET_PEEK_PROGRESS,progress,withSpring,springStandard,scheduleOnRN,onSnapChange,SETTLE_VELOCITY,SETTLE_FRACTION]=this.__closure;const start=dragStart.get();const fromSnap=start<CONJURE_CHAT_SHEET_PEEK_PROGRESS*0.5?'closed':start<(CONJURE_CHAT_SHEET_PEEK_PROGRESS+1)*0.5?'peek':'full';if(!success){const targetProgress=fromSnap==='full'?1:fromSnap==='peek'?CONJURE_CHAT_SHEET_PEEK_PROGRESS:0;progress.set(withSpring(targetProgress,springStandard));scheduleOnRN(onSnapChange,fromSnap);return;}const p=progress.get();let nextSnap=fromSnap;const peekToFullMid=(CONJURE_CHAT_SHEET_PEEK_PROGRESS+1)*0.5;if(event.velocityY<-SETTLE_VELOCITY){if(fromSnap==='closed')nextSnap=p>peekToFullMid?'full':'peek';else nextSnap='full';}else if(event.velocityY>SETTLE_VELOCITY){if(fromSnap==='full')nextSnap=p<CONJURE_CHAT_SHEET_PEEK_PROGRESS*0.7?'closed':'peek';else nextSnap='closed';}else{const closedPeekThreshold=fromSnap==='closed'?CONJURE_CHAT_SHEET_PEEK_PROGRESS*SETTLE_FRACTION:CONJURE_CHAT_SHEET_PEEK_PROGRESS*(1-SETTLE_FRACTION);const peekFullThreshold=fromSnap==='full'?CONJURE_CHAT_SHEET_PEEK_PROGRESS+(1-CONJURE_CHAT_SHEET_PEEK_PROGRESS)*(1-SETTLE_FRACTION):CONJURE_CHAT_SHEET_PEEK_PROGRESS+(1-CONJURE_CHAT_SHEET_PEEK_PROGRESS)*SETTLE_FRACTION;if(p<closedPeekThreshold)nextSnap='closed';else if(p<peekFullThreshold)nextSnap='peek';else nextSnap='full';}const targetProgress=nextSnap==='full'?1:nextSnap==='peek'?CONJURE_CHAT_SHEET_PEEK_PROGRESS:0;progress.set(withSpring(targetProgress,springStandard));scheduleOnRN(onSnapChange,nextSnap);})" };
let closure_34 = { code: "(function ConjureEditorChatSheetTsx19(event){let[onSwipeSurface,HORIZONTAL_SWIPE_MIN_X,HORIZONTAL_SWIPE_MIN_VX,scheduleOnRN]=this.__closure;if(onSwipeSurface==null)return;if(event.translationX<-HORIZONTAL_SWIPE_MIN_X||event.velocityX<-HORIZONTAL_SWIPE_MIN_VX){scheduleOnRN(onSwipeSurface,1);}else if(event.translationX>HORIZONTAL_SWIPE_MIN_X||event.velocityX>HORIZONTAL_SWIPE_MIN_VX){scheduleOnRN(onSwipeSurface,-1);}})" };
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorChatSheet.tsx");

export default function ConjureEditorChatSheet(docked) {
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
  let items36;
  let items37;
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
  let items50;
  let keyboardHeight;
  let obj10;
  let obj15;
  let obj24;
  let onSnapChange;
  let progress;
  let projectId;
  let snap;
  let str;
  let str3;
  let str5;
  let str6;
  let str7;
  let str8;
  let str9;
  let themeGradient;
  let tmp101;
  let tmp102;
  let tmp103;
  let tmp104;
  let tmp105;
  let tmp106;
  let tmp107;
  let tmp108;
  let tmp109;
  let tmp112;
  let tmp113;
  let tmp114;
  let tmp115;
  let tmp116;
  let tmp118;
  let tmp119;
  let tmp120;
  let tmp121;
  let tmp122;
  let tmp137;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp42;
  let tmp43;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp5;
  let tmp50;
  let tmp51;
  let tmp54;
  let tmp55;
  let tmp56;
  let tmp57;
  let tmp58;
  let tmp61;
  let tmp62;
  let tmp63;
  let tmp64;
  let tmp65;
  let tmp66;
  let tmp67;
  let tmp69;
  let tmp7;
  let tmp70;
  let tmp71;
  let tmp75;
  let tmp76;
  let tmp77;
  let tmp78;
  let tmp79;
  let tmp80;
  let tmp83;
  let tmp84;
  let tmp85;
  let tmp86;
  let tmp87;
  let tmp88;
  let tmp9;
  let tmp91;
  let tmp92;
  let tmp93;
  let tmp94;
  let tmp95;
  let tmp97;
  let tmp98;
  let top;
  ({ projectId, progress } = docked);
  docked = docked.docked;
  ({ top, onSnapChange } = docked);
  const onDragDismissKeyboard = docked.onDragDismissKeyboard;
  const onClose = docked.onClose;
  const onRestingHeightChange = docked.onRestingHeightChange;
  const onTravelChange = docked.onTravelChange;
  const onSwipeSurface = docked.onSwipeSurface;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  let bound1;
  let closure_13;
  let sharedValue;
  let sharedValue1;
  let memo;
  let memo1;
  ({ guildId, snap, keyboardHeight, themeGradient, bar, children } = docked);
  let tmp = sharedValue();
  let tmp2 = docked;
  let tmp3 = onSnapChange;
  const bottom = docked(onSnapChange[9])().bottom;
  let obj = onClose;
  const height = docked(onSnapChange[10])().height;
  let tmp4 = onDragDismissKeyboard(onClose.useState(0), 2);
  [tmp5, c8] = tmp4;
  const tmp6 = onDragDismissKeyboard(onClose.useState(0), 2);
  [tmp7, c9] = tmp6;
  const tmp8 = onDragDismissKeyboard(onClose.useState(0), 2);
  [tmp9, c10] = tmp8;
  const callback = onClose.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback1 = onClose.useCallback((nativeEvent) => {
    _undefined2(nativeEvent.nativeEvent.layout.height);
  }, []);
  const tmp13 = progress;
  const callback2 = onClose.useCallback((nativeEvent) => {
    _undefined3(nativeEvent.nativeEvent.layout.height);
  }, []);
  let obj2 = progress(onSnapChange[11]);
  const token = obj2.useToken(docked(onSnapChange[6]).modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  const obj3 = progress(onSnapChange[11]);
  let sum = token + obj3.useToken(docked(onSnapChange[6]).modules.mobile.SHEET_HANDLE_HEIGHT) + token;
  let num = 0;
  if (!docked) {
    num = sum + tmp7 + bottom;
  }
  let items = [onRestingHeightChange, num];
  const effect = obj.useEffect(() => onRestingHeightChange(num), items);
  if (bound <= 0) {
    const tmp17 = globalThis;
    let _Math = Math;
    bound = Math.max(0, height - top);
  }
  bound1 = Math.max(0, bound - num);
  let items1 = [onTravelChange, bound1];
  const effect1 = obj.useEffect(() => {
    let tmpResult;
    if (onTravelChange != null) {
      tmpResult = tmp(bound1);
    }
    return tmpResult;
  }, items1);
  const tmp20 = "closed" !== snap;
  closure_13 = tmp20;
  let items2 = [memo, docked, , , ];
  const useDerivedValue = tmp13(tmp3[4]).useDerivedValue;
  tmp13(tmp3[4]);
  items2[2] = tmp13(tmp3[4]).clamp;
  items2[3] = progress;
  const tmp23 = num;
  items2[4] = num;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp24, tmp25, tmp26, tmp27, tmp28] = items2;
  class ConjureEditorChatSheetTsx1 {
    constructor() {
      num = 1;
      if (!c0) {
        num = _undefined(_undefined2.get() / c3, 0, 1);
      }
      return num;
    }
  }
  let items3 = [tmp25, tmp26, tmp27, tmp28];
  ConjureEditorChatSheetTsx1.__closure = items3;
  ConjureEditorChatSheetTsx1.__workletHash = 16903490271628;
  ConjureEditorChatSheetTsx1.__initData = tmp24;
  const derivedValue = useDerivedValue(ConjureEditorChatSheetTsx1);
  let items4 = [memo1, keyboardHeight, bottom];
  c0 = undefined;
  c1 = undefined;
  [tmp30, tmp31, tmp32] = items4;
  const tmp13Result17 = tmp13(tmp3[4]);
  class ConjureEditorChatSheetTsx2 {
    constructor() {
      return Math.max(0, _undefined.get() - c1);
    }
  }
  let items5 = [tmp31, tmp32];
  ConjureEditorChatSheetTsx2.__closure = items5;
  ConjureEditorChatSheetTsx2.__workletHash = 5136482326574;
  ConjureEditorChatSheetTsx2.__initData = tmp30;
  const derivedValue1 = tmp13Result17.useDerivedValue(ConjureEditorChatSheetTsx2);
  const items6 = [closure_18, docked, progress, bound1, derivedValue1, 0.72, derivedValue];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  let c4;
  let c5;
  [tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40] = items6;
  const tmp13Result18 = tmp13(tmp3[4]);
  class ConjureEditorChatSheetTsx3 {
    constructor() {
      const tmp = c0;
      if (tmp) {
        return 0;
      } else {
        const result = (1 - _undefined.get()) * c2;
        const _Math = Math;
        const bound = Math.min(result, _undefined2.get() * c4);
        return result - bound * _undefined3.get();
      }
    }
  }
  const items7 = [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40];
  ConjureEditorChatSheetTsx3.__closure = items7;
  ConjureEditorChatSheetTsx3.__workletHash = 9831104539641;
  ConjureEditorChatSheetTsx3.__initData = tmp34;
  const derivedValue2 = tmp13Result18.useDerivedValue(ConjureEditorChatSheetTsx3);
  const items8 = [closure_19, derivedValue2];
  c0 = undefined;
  [tmp42, tmp43] = items8;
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
  const items9 = [tmp43];
  ConjureEditorChatSheetTsx4.__closure = items9;
  ConjureEditorChatSheetTsx4.__workletHash = 3340077413419;
  ConjureEditorChatSheetTsx4.__initData = tmp42;
  const animatedStyle = tmp13Result19.useAnimatedStyle(ConjureEditorChatSheetTsx4);
  const items10 = [closure_20, , , , ];
  const useAnimatedStyle = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items10[1] = tmp13(tmp3[4]).interpolate;
  items10[2] = progress;
  items10[3] = 0.06;
  items10[4] = closure_13;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp47, tmp48, tmp49, tmp50, tmp51] = items10;
  class ConjureEditorChatSheetTsx5 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), items, [0, 1], c3) };
      items = [0, c2];
      return obj;
    }
  }
  const items11 = [tmp48, tmp49, tmp50, tmp51];
  ConjureEditorChatSheetTsx5.__closure = items11;
  ConjureEditorChatSheetTsx5.__workletHash = 13717691687914;
  ConjureEditorChatSheetTsx5.__initData = tmp47;
  const animatedStyle1 = useAnimatedStyle(ConjureEditorChatSheetTsx5);
  const items12 = [closure_21, , , , ];
  const useAnimatedStyle2 = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items12[1] = tmp13(tmp3[4]).interpolate;
  items12[2] = progress;
  items12[3] = tmp23;
  items12[4] = closure_13;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp54, tmp55, tmp56, tmp57, tmp58] = items12;
  class ConjureEditorChatSheetTsx6 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), items, [0, 1], c3) };
      items = [c2, 1];
      return obj;
    }
  }
  const items13 = [tmp55, tmp56, tmp57, tmp58];
  ConjureEditorChatSheetTsx6.__closure = items13;
  ConjureEditorChatSheetTsx6.__workletHash = 866695627624;
  ConjureEditorChatSheetTsx6.__initData = tmp54;
  const animatedStyle2 = useAnimatedStyle2(ConjureEditorChatSheetTsx6);
  const items14 = [closure_22, , , , , , ];
  const useAnimatedStyle3 = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items14[1] = tmp13(tmp3[4]).interpolate;
  items14[2] = progress;
  items14[3] = tmp23;
  items14[4] = tmp7;
  items14[5] = tmp9;
  items14[6] = closure_13;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67] = items14;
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
  const items15 = [tmp62, tmp63, tmp64, tmp65, tmp66, tmp67];
  ConjureEditorChatSheetTsx7.__closure = items15;
  ConjureEditorChatSheetTsx7.__workletHash = 1304723994799;
  ConjureEditorChatSheetTsx7.__initData = tmp61;
  const animatedStyle3 = useAnimatedStyle3(ConjureEditorChatSheetTsx7);
  const items16 = [closure_23, progress, 0.2];
  c0 = undefined;
  c1 = undefined;
  [tmp69, tmp70, tmp71] = items16;
  const tmp13Result23 = tmp13(tmp3[4]);
  class ConjureEditorChatSheetTsx8 {
    constructor() {
      return _undefined.get() > c1;
    }
  }
  const items17 = [tmp70, tmp71];
  ConjureEditorChatSheetTsx8.__closure = items17;
  ConjureEditorChatSheetTsx8.__workletHash = 17329649543776;
  ConjureEditorChatSheetTsx8.__initData = tmp69;
  const derivedValue3 = tmp13Result23.useDerivedValue(ConjureEditorChatSheetTsx8);
  const items18 = [closure_24, derivedValue3, , , , ];
  const useAnimatedStyle4 = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items18[2] = tmp13(tmp3[12]).withSpring;
  items18[3] = bound1;
  items18[4] = 30;
  items18[5] = 0.9;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp75, tmp76, tmp77, tmp78, tmp79, tmp80] = items18;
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
  const items19 = [tmp76, tmp77, tmp78, tmp79, tmp80];
  ConjureEditorChatSheetTsx9.__closure = items19;
  ConjureEditorChatSheetTsx9.__workletHash = 4891908135303;
  ConjureEditorChatSheetTsx9.__initData = tmp75;
  const animatedStyle4 = useAnimatedStyle4(ConjureEditorChatSheetTsx9);
  const items20 = [closure_25, derivedValue3, , , , ];
  const useAnimatedStyle5 = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items20[2] = tmp13(tmp3[12]).withSpring;
  items20[3] = bound1;
  items20[4] = 30;
  items20[5] = 0.9;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp83, tmp84, tmp85, tmp86, tmp87, tmp88] = items20;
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
  const items21 = [tmp84, tmp85, tmp86, tmp87, tmp88];
  ConjureEditorChatSheetTsx10.__closure = items21;
  ConjureEditorChatSheetTsx10.__workletHash = 6526052835442;
  ConjureEditorChatSheetTsx10.__initData = tmp83;
  const animatedStyle5 = useAnimatedStyle5(ConjureEditorChatSheetTsx10);
  const items22 = [closure_26, , , , ];
  const useDerivedValue2 = tmp13(tmp3[4]).useDerivedValue;
  tmp13(tmp3[4]);
  items22[1] = tmp13(tmp3[12]).withSpring;
  items22[2] = derivedValue3;
  items22[3] = sum;
  items22[4] = bound1;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp91, tmp92, tmp93, tmp94, tmp95] = items22;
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
  const items23 = [tmp92, tmp93, tmp94, tmp95];
  ConjureEditorChatSheetTsx11.__closure = items23;
  ConjureEditorChatSheetTsx11.__workletHash = 12319635296830;
  ConjureEditorChatSheetTsx11.__initData = tmp91;
  const derivedValue21 = useDerivedValue2(ConjureEditorChatSheetTsx11);
  const items24 = [closure_27, derivedValue21];
  c0 = undefined;
  [tmp97, tmp98] = items24;
  const tmp13Result27 = tmp13(tmp3[4]);
  class ConjureEditorChatSheetTsx12 {
    constructor() {
      const obj = { height: _undefined.get() };
      return obj;
    }
  }
  const items25 = [tmp98];
  ConjureEditorChatSheetTsx12.__closure = items25;
  ConjureEditorChatSheetTsx12.__workletHash = 16380182451114;
  ConjureEditorChatSheetTsx12.__initData = tmp97;
  const animatedStyle6 = tmp13Result27.useAnimatedStyle(ConjureEditorChatSheetTsx12);
  const items26 = [closure_28, docked, derivedValue21, , , , , , ];
  const useDerivedValue3 = tmp13(tmp3[4]).useDerivedValue;
  tmp13(tmp3[4]);
  items26[3] = tmp13(tmp3[4]).interpolate;
  items26[4] = progress;
  items26[5] = tmp23;
  items26[6] = tmp7;
  items26[7] = tmp9;
  items26[8] = closure_13;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  let c6;
  let c7;
  [tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107, tmp108, tmp109] = items26;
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
  const items27 = [tmp102, tmp103, tmp104, tmp105, tmp106, tmp107, tmp108, tmp109];
  ConjureEditorChatSheetTsx13.__closure = items27;
  ConjureEditorChatSheetTsx13.__workletHash = 17405331610675;
  ConjureEditorChatSheetTsx13.__initData = tmp101;
  const derivedValue31 = useDerivedValue3(ConjureEditorChatSheetTsx13);
  const items28 = [closure_29, , , , ];
  const useAnimatedStyle6 = tmp13(tmp3[4]).useAnimatedStyle;
  tmp13(tmp3[4]);
  items28[1] = tmp13(tmp3[4]).interpolate;
  items28[2] = progress;
  items28[3] = closure_13;
  items28[4] = derivedValue31;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp112, tmp113, tmp114, tmp115, tmp116] = items28;
  class ConjureEditorChatSheetTsx14 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), [0, 0.25], [0, 1], c2), transform: items };
      items = [{ translateY: _undefined3.get() }];
      ({ translateY: _undefined3.get() });
      return obj;
    }
  }
  const items29 = [tmp113, tmp114, tmp115, tmp116];
  ConjureEditorChatSheetTsx14.__closure = items29;
  ConjureEditorChatSheetTsx14.__workletHash = 12296457487365;
  ConjureEditorChatSheetTsx14.__initData = tmp112;
  const animatedStyle61 = useAnimatedStyle6(ConjureEditorChatSheetTsx14);
  const items30 = [closure_30, derivedValue31, derivedValue2, derivedValue1, derivedValue];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp118, tmp119, tmp120, tmp121, tmp122] = items30;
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
  const items31 = [tmp119, tmp120, tmp121, tmp122];
  ConjureEditorChatSheetTsx15.__closure = items31;
  ConjureEditorChatSheetTsx15.__workletHash = 16928910163465;
  ConjureEditorChatSheetTsx15.__initData = tmp118;
  const animatedStyle7 = tmp13Result30.useAnimatedStyle(ConjureEditorChatSheetTsx15);
  const tmp13Result31 = tmp13(tmp3[4]);
  sharedValue = tmp13Result31.useSharedValue(0);
  const tmp13Result32 = tmp13(tmp3[4]);
  sharedValue1 = tmp13Result32.useSharedValue(false);
  const items32 = [docked, sharedValue, sharedValue1, onDragDismissKeyboard, onSnapChange, progress, bound1];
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
    let tmp31;
    let tmp6;
    let tmp7;
    let tmp8;
    let tmp9;
    const tmp = require;
    const tmp2 = dependencyMap;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const enabledResult = PanResult.enabled(!docked);
    const items = [closure_31, , , ];
    let tmp3 = sharedValue;
    items[1] = sharedValue;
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
    items2[5] = 0.36;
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
    const items4 = [closure_33, tmp3, c11, tmp4, , , , , , ];
    const onEnd = onUpdate(ConjureEditorChatSheetTsx17).onEnd;
    onUpdate(ConjureEditorChatSheetTsx17);
    items4[4] = spring_spring.withSpring;
    items4[5] = springPresets.springStandard;
    items4[6] = _mod1715.scheduleOnRN;
    items4[7] = onSnapChange;
    items4[8] = 750;
    items4[9] = 0.22;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    c8 = undefined;
    [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31] = items4;
    class ConjureEditorChatSheetTsx18 {
      constructor(arg0, arg1) {
        value = closure_0.get();
        tmp2 = closure_1;
        str = "closed";
        if (value >= 0.5 * closure_1) {
          num = 1;
          str2 = "full";
          if (value < 0.5 * (tmp2 + 1)) {
            str2 = "peek";
          }
          str = str2;
        }
        tmp3 = arg1;
        if (tmp3) {
          tmp11 = arg0;
          obj = closure_2;
          value1 = closure_2.get();
          if (arg0.velocityY < -closure_7) {
            str10 = "full";
            str11 = "full";
            if ("closed" === str) {
              num8 = 1;
              str12 = "peek";
              if (value1 > 0.5 * (tmp2 + 1)) {
                str12 = "full";
              }
              str11 = str12;
            }
            str5 = str11;
          } else if (arg0.velocityY > tmp13) {
            str7 = "full";
            str8 = "closed";
            if ("full" === str) {
              num7 = 0.7;
              str9 = "peek";
              if (value1 < 0.7 * tmp2) {
                str9 = "closed";
              }
              str8 = str9;
            }
            str5 = str8;
          } else {
            if ("closed" === str) {
              tmp16 = closure_8;
              result = tmp2 * closure_8;
              tmp14 = closure_8;
            } else {
              tmp14 = closure_8;
              num4 = 1;
              result = tmp2 * (1 - closure_8);
            }
            str5 = "closed";
            if (value1 >= result) {
              str6 = "full";
              if ("full" === str) {
                num6 = 1;
                sum = tmp2 + (1 - tmp2) * (1 - tmp14);
              } else {
                num5 = 1;
                sum = tmp2 + (1 - tmp2) * tmp14;
              }
              if (value1 < sum) {
                str6 = "peek";
              }
              str5 = str6;
            }
          }
          num9 = 1;
          str13 = "full";
          if ("full" !== str5) {
            str14 = "peek";
            num10 = 0;
            if ("peek" === str5) {
              num10 = tmp2;
            }
            num9 = num10;
          }
          tmp18 = closure_3;
          tmp19 = closure_4;
          result1 = obj.set(closure_3(num9, closure_4));
          tmp21 = closure_5;
          tmp22 = closure_6;
          tmp23 = closure_5(closure_6, str5);
          return;
        } else {
          num2 = 1;
          str3 = "full";
          if ("full" !== str) {
            str4 = "peek";
            num3 = 0;
            if ("peek" === str) {
              num3 = tmp2;
            }
            num2 = num3;
          }
          tmp4 = closure_2;
          tmp5 = closure_3;
          tmp6 = closure_4;
          result2 = closure_2.set(closure_3(num2, closure_4));
          tmp8 = closure_5;
          tmp9 = closure_6;
          tmp10 = closure_5(closure_6, str);
          return;
        }
      }
    }
    const items5 = [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31];
    ConjureEditorChatSheetTsx18.__closure = items5;
    ConjureEditorChatSheetTsx18.__workletHash = 3919202599372;
    ConjureEditorChatSheetTsx18.__initData = tmp22;
    return onEnd(ConjureEditorChatSheetTsx18);
  }, items32);
  const items33 = [docked, tmp20, onSwipeSurface];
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
      let tmp5 = closure_13;
      tmp4 = !closure_13;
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
  }, items33);
  const items34 = [memo, memo1];
  const items35 = [docked, onClose];
  const memo2 = obj.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    return Gesture.Race(memo, memo1);
  }, items34);
  let tmp130Result = null;
  const callback3 = obj.useCallback(() => {
    const tmp = docked;
    if (!tmp) {
      onClose();
    }
  }, items35);
  const tmp131 = c10;
  if (!docked) {
    const obj4 = { style: onTravelChange.absoluteFill, pointerEvents: str, children: items37 };
    str = "none";
    const tmp133 = onSwipeSurface;
    const tmp134 = onTravelChange;
    if (tmp20) {
      str = "auto";
    }
    const obj5 = { style: items36, pointerEvents: "none" };
    items36 = [tmp.backdrop, animatedStyle2];
    items37 = [c8(tmp2(tmp3[4]).View, obj5), ];
    const obj6 = { style: tmp134.absoluteFill, onPress: onClose, accessible: false, importantForAccessibility: "no-hide-descendants" };
    items37[1] = c8(onRestingHeightChange, obj6);
    tmp130Result = tmp130(tmp133, obj4);
  }
  const items38 = [tmp130Result, ];
  const obj7 = { style: items39, onLayout: callback, pointerEvents: "box-none", accessibilityViewIsModal: tmp137, onAccessibilityEscape: callback3, children: items41 };
  items39 = [tmp.sheet, { top }, animatedStyle];
  tmp137 = !docked;
  View = tmp2(tmp3[4]).View;
  if (!docked) {
    tmp137 = tmp20;
  }
  let tmp138 = null;
  if (!docked) {
    const obj8 = { style: items40, pointerEvents: "none", children: themeGradient };
    items40 = [tmp.chrome, animatedStyle1];
    tmp138 = c8(tmp2(tmp3[4]).View, obj8);
  }
  items41 = [tmp138, , ];
  let tmp141Result = null;
  if (!docked) {
    const obj9 = { gesture: memo2, children: c9(onSwipeSurface, obj10) };
    obj10 = { style: tmp.overlay, children: items42 };
    const GestureDetector = tmp13(tmp3[13]).GestureDetector;
    const obj11 = { style: animatedStyle6 };
    items42 = [c8(tmp2(tmp3[4]).View, obj11), , ];
    const obj12 = { style: items43, children: items45 };
    items43 = [tmp.headerZone, animatedStyle3];
    const View2 = tmp2(tmp3[4]).View;
    const obj13 = { style: items44, onLayout: callback1, pointerEvents: str3, accessibilityElementsHidden: tmp20, importantForAccessibility: str5, children: bar };
    items44 = [tmp.headerLayer, animatedStyle4];
    let str2 = "box-none";
    str3 = "box-none";
    const View3 = tmp2(tmp3[4]).View;
    if (tmp20) {
      str3 = "none";
    }
    str5 = "auto";
    if (tmp20) {
      str5 = "no-hide-descendants";
    }
    items45 = [c8(View3, obj13), , ];
    const obj14 = { style: items46, onLayout: callback2, pointerEvents: str6, accessibilityElementsHidden: !tmp20, importantForAccessibility: str7, children: c9(onSwipeSurface, obj15) };
    items46 = [tmp.headerLayer, animatedStyle5];
    str6 = "none";
    const View4 = tmp2(tmp3[4]).View;
    if (tmp20) {
      str6 = "box-none";
    }
    str7 = "no-hide-descendants";
    if (tmp20) {
      str7 = "auto";
    }
    obj15 = { style: tmp.header, children: items47 };
    const obj16 = { variant: "body-md/semibold", color: "text-default", accessibilityRole: "header", style: tmp.title, children: intl.string(tmp2(tmp3[18]).ottGOH) };
    const Text = tmp13(tmp3[16]).Text;
    intl = tmp13(tmp3[17]).intl;
    items47 = [c8(Text, obj16), , , ];
    const obj17 = { projectId, guildId, animate: tmp20 };
    items47[1] = c8(tmp2(tmp3[19]), obj17);
    const obj18 = { projectId };
    items47[2] = c8(tmp2(tmp3[20]), obj18);
    const obj19 = { variant: "icon-only", icon: c8(tmp13(tmp3[22]).ChevronSmallDownIcon, {}), onPress: onClose, accessibilityLabel: intl2.string(tmp13(tmp3[17]).t.cpT0Cq) };
    const IconButton = tmp13(tmp3[21]).IconButton;
    intl2 = tmp13(tmp3[17]).intl;
    items47[3] = c8(IconButton, obj19);
    items45[1] = c8(View4, obj14);
    const obj20 = { style: items48, pointerEvents: "none" };
    items48 = [tmp.divider, animatedStyle1];
    items45[2] = c8(tmp2(tmp3[4]).View, obj20);
    items42[1] = c9(View2, obj12);
    const obj21 = { style: tmp.overlay, pointerEvents: "none", accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: c8(tmp13(tmp3[23]).ActionSheetHeaderBar, {}) };
    items42[2] = c8(onSwipeSurface, obj21);
    tmp141Result = tmp141(GestureDetector, obj9);
  }
  items41[1] = tmp141Result;
  const items49 = [tmp.body, , ];
  let num2 = 0;
  const View5 = tmp2(tmp3[4]).View;
  if (!docked) {
    num2 = tmp9;
  }
  items49[1] = { marginTop: num2 };
  items49[2] = animatedStyle61;
  const obj22 = { style: items49, pointerEvents: str8, accessibilityElementsHidden: !(docked || tmp20), importantForAccessibility: str9, children: c8(tmp2(tmp3[4]).View, obj24) };
  str8 = "none";
  if (docked || tmp20) {
    str8 = "box-none";
  }
  str9 = "no-hide-descendants";
  if (docked || tmp20) {
    str9 = "auto";
  }
  obj24 = { style: items50, pointerEvents: "box-none", children };
  items50 = [onTravelChange.absoluteFill, animatedStyle7];
  const obj23 = { children: items38 };
  items41[2] = c8(View5, obj22);
  items38[1] = c9(View, obj7);
  return c9(tmp131, obj23);
};
export const CONJURE_CHAT_SHEET_PEEK_PROGRESS = 0.6;
export function sheetProgressForSnap(first3) {
  let num = 1;
  if ("full" !== first3) {
    let num2 = 0;
    if ("peek" === first3) {
      num2 = c11;
    }
    num = num2;
  }
  return num;
}
