// Module ID: 19583
// Function ID: 19584
// Name: ConjureEditorChatSheet
// Dependencies: [32, 19, 17, 21, 5396, 575, 7157, 5989, 9297, 1637, 1503, 5914, 1662, 5934, 7187, 1715, 5940, 10814, 5923, 1114, 4497, 19584, 19586, 7821, 2]
// Exports: default

// Module 19583 (ConjureEditorChatSheet)
import nativeDefault from "native" /* 575 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import _mod1662 from "module_1662" /* 1662 */;
import _mod1715 from "module_1715" /* 1715 */;
import useToken from "useToken" /* 5914 */;
import spring_spring from "spring/spring" /* 5934 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7157 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7187 */;
import ActionSheetHeaderBar from "ActionSheetHeaderBar" /* 7821 */;
import useIsUsingClientThemeDefault from "useIsUsingClientTheme" /* 9297 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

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
let tmp2;
const _modDef1662 = tmp2(1662);
const _modDef4497 = tmp2(4497);
const ChatInputUtils = tmp(5989);
const ThemedGradientDefault = tmp2(10814);
const ConjureActiveUsersFacepileDefault = tmp2(19584);
const ConjureInviteButtonDefault = tmp2(19586);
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
let closure_11 = { mass: 0.1, damping: 13, stiffness: 270, overshootClamping: true };
let createStyles = createStyles_mod;
let obj = { backdrop: obj2, sheet: { position: "absolute", left: 0, right: 0, bottom: 0, overflow: "hidden" }, chrome: obj3, overlay: { position: "absolute", top: 0, left: 0, right: 0 }, headerZone: { overflow: "hidden" }, headerLayer: { position: "absolute", top: 0, left: 0, right: 0 }, header: obj4, divider: rect, title: { flex: 1 }, body: { flex: 1, overflow: "hidden" } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderWidth: 1, borderBottomWidth: 0, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderTopLeftRadius: nativeDefault.radii.xl, borderTopRightRadius: nativeDefault.radii.xl };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: nativeDefault.space.PX_48 + nativeDefault.space.PX_8, paddingStart: nativeDefault.space.PX_20, paddingEnd: nativeDefault.space.PX_8 };
rect = { position: "absolute", left: 0, right: 0, bottom: 0, height: 1, backgroundColor: nativeDefault.colors.BORDER_MUTED };
let closure_12 = createStyles(obj);
let closure_14 = { code: "(function ConjureEditorChatSheetTsx1(){let[progress,travel]=this.__closure;return{transform:[{translateY:(1-progress.get())*travel}]};})" };
let closure_15 = { code: "(function ConjureEditorChatSheetTsx2(){let[interpolate,progress,CHROME_FADE_END,Extrapolation]=this.__closure;return{opacity:interpolate(progress.get(),[0,CHROME_FADE_END],[0,1],Extrapolation.CLAMP)};})" };
let closure_16 = { code: "(function ConjureEditorChatSheetTsx3(){let[progress]=this.__closure;return{opacity:progress.get()};})" };
let closure_17 = { code: "(function ConjureEditorChatSheetTsx4(){let[interpolate,progress,barHeight,headerHeight]=this.__closure;return{height:interpolate(progress.get(),[0,1],[barHeight,headerHeight])};})" };
let closure_18 = { code: "(function ConjureEditorChatSheetTsx5(){let[progress,HEADER_SWAP_THRESHOLD]=this.__closure;return progress.get()>HEADER_SWAP_THRESHOLD;})" };
let closure_19 = { code: "(function ConjureEditorChatSheetTsx6(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?0:1,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?-HEADER_SWAP_OFFSET:0,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?HEADER_SWAP_SCALE:1,HEADER_SWAP_SPRING)}]};})" };
let closure_20 = { code: "(function ConjureEditorChatSheetTsx7(){let[headerSwapped,withSpring,HEADER_SWAP_SPRING,HEADER_SWAP_OFFSET,HEADER_SWAP_SCALE]=this.__closure;const swapped=headerSwapped.get();return{opacity:withSpring(swapped?1:0,HEADER_SWAP_SPRING),transform:[{translateY:withSpring(swapped?0:HEADER_SWAP_OFFSET,HEADER_SWAP_SPRING)},{scale:withSpring(swapped?1:HEADER_SWAP_SCALE,HEADER_SWAP_SPRING)}]};})" };
let closure_21 = { code: "(function ConjureEditorChatSheetTsx8(){let[withSpring,headerSwapped,knobHeight,HEADER_SWAP_SPRING]=this.__closure;return withSpring(headerSwapped.get()?0:knobHeight,HEADER_SWAP_SPRING);})" };
let closure_22 = { code: "(function ConjureEditorChatSheetTsx9(){let[knobSpace]=this.__closure;return{height:knobSpace.get()};})" };
let closure_23 = { code: "(function ConjureEditorChatSheetTsx10(){let[docked,knobSpace,interpolate,progress,barHeight,headerHeight]=this.__closure;return docked?0:knobSpace.get()+interpolate(progress.get(),[0,1],[barHeight,headerHeight])-headerHeight;})" };
let closure_24 = { code: "(function ConjureEditorChatSheetTsx11(){let[interpolate,progress,Extrapolation,bodyClip]=this.__closure;return{opacity:interpolate(progress.get(),[0,0.3],[0,1],Extrapolation.CLAMP),transform:[{translateY:bodyClip.get()}]};})" };
let closure_25 = { code: "(function ConjureEditorChatSheetTsx12(){let[bodyClip]=this.__closure;return{transform:[{translateY:-bodyClip.get()}]};})" };
let closure_26 = { code: "(function ConjureEditorChatSheetTsx13(){let[dragStart,progress,keyboardDismissed]=this.__closure;dragStart.set(Math.round(progress.get()));keyboardDismissed.set(false);})" };
let closure_27 = { code: "(function ConjureEditorChatSheetTsx14(event){let[travel,progress,clamp,dragStart,KEYBOARD_DISMISS_PROGRESS,keyboardDismissed,scheduleOnRN,dismissKeyboardIfOpen]=this.__closure;if(travel>0)progress.set(clamp(dragStart.get()-event.translationY/travel,0,1));if(dragStart.get()===1&&progress.get()<=KEYBOARD_DISMISS_PROGRESS&&!keyboardDismissed.get()){keyboardDismissed.set(true);scheduleOnRN(dismissKeyboardIfOpen);}})" };
let closure_28 = { code: "(function ConjureEditorChatSheetTsx15(event){let[dragStart,SETTLE_VELOCITY,progress,SETTLE_FRACTION,withSpring,springStandard,scheduleOnRN,onOpen,onClose]=this.__closure;const from=dragStart.get();let to=from;if(!event.canceled){if(event.velocityY<-SETTLE_VELOCITY)to=1;else if(event.velocityY>SETTLE_VELOCITY)to=0;else if(Math.abs(progress.get()-from)>SETTLE_FRACTION)to=1-from;}progress.set(withSpring(to,springStandard));if(to!==from)scheduleOnRN(to===1?onOpen:onClose);})" };
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorChatSheet.tsx");

export default function ConjureEditorChatSheet(onRestingHeightChange) {
  let bar;
  let bound;
  let c3;
  let c4;
  let c5;
  let children;
  let docked;
  let guildId;
  let intl;
  let items32;
  let items34;
  let items35;
  let items36;
  let items37;
  let items38;
  let items39;
  let items40;
  let items41;
  let items42;
  let items43;
  let items45;
  let obj10;
  let obj15;
  let obj23;
  let obj6;
  let onClose;
  let onOpen;
  let open;
  let progress;
  let projectId;
  let str;
  let str3;
  let str5;
  let str6;
  let str7;
  let str8;
  let str9;
  let tmp10;
  let tmp100;
  let tmp101;
  let tmp102;
  let tmp103;
  let tmp104;
  let tmp105;
  let tmp106;
  let tmp107;
  let tmp108;
  let tmp109;
  let tmp110;
  let tmp111;
  let tmp112;
  let tmp113;
  let tmp114;
  let tmp115;
  let tmp116;
  let tmp117;
  let tmp126;
  let tmp128Result;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp32;
  let tmp33;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp56;
  let tmp57;
  let tmp58;
  let tmp59;
  let tmp6;
  let tmp60;
  let tmp61;
  let tmp64;
  let tmp65;
  let tmp66;
  let tmp67;
  let tmp68;
  let tmp70;
  let tmp71;
  let tmp74;
  let tmp75;
  let tmp76;
  let tmp77;
  let tmp78;
  let tmp79;
  let tmp8;
  let tmp80;
  let tmp83;
  let tmp84;
  let tmp85;
  let tmp86;
  let tmp87;
  let tmp89;
  let tmp90;
  let tmp95;
  let tmp96;
  let tmp97;
  let tmp98;
  let tmp99;
  let top;
  ({ projectId, progress, open, docked } = onRestingHeightChange);
  ({ top, onClose } = onRestingHeightChange);
  onRestingHeightChange = onRestingHeightChange.onRestingHeightChange;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  ({ guildId, onOpen, bar, children } = onRestingHeightChange);
  let tmp = closure_12();
  let tmp2 = importDefault;
  const tmp3 = dependencyMap;
  const tmp4 = useIsUsingClientThemeDefault();
  const bottom = useSafeAreaInsetsDefault().bottom;
  let obj = react;
  const height = useWindowDimensionsDefault().height;
  [tmp6, c3] = _slicedToArray(react.useState(0), 2);
  const tmp5 = _slicedToArray(react.useState(0), 2);
  let tmp7 = _slicedToArray(react.useState(0), 2);
  [tmp8, c4] = tmp7;
  [tmp10, c5] = _slicedToArray(react.useState(0), 2);
  const tmp9 = _slicedToArray(react.useState(0), 2);
  const callback = react.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback1 = react.useCallback((nativeEvent) => {
    _undefined2(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback2 = react.useCallback((nativeEvent) => {
    _undefined3(nativeEvent.nativeEvent.layout.height);
  }, []);
  const obj2 = useToken;
  const token = obj2.useToken(nativeDefault.modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  const obj3 = useToken;
  const sum = token + obj3.useToken(nativeDefault.modules.mobile.SHEET_HANDLE_HEIGHT) + token;
  let num = 0;
  if (!docked) {
    num = sum + tmp8 + bottom;
  }
  let items = [onRestingHeightChange, num];
  const effect = obj.useEffect(() => onRestingHeightChange(num), items);
  if (bound <= 0) {
    let _Math = Math;
    bound = Math.max(0, height - top);
  }
  const bound1 = Math.max(0, bound - num);
  const items1 = [closure_14, progress, bound1];
  let c0;
  let c1;
  [tmp21, tmp22, tmp23] = items1;
  const tmp14Result = _mod1662;
  class ConjureEditorChatSheetTsx1 {
    constructor() {
      let items;
      const obj = { transform: items };
      items = [{ translateY: (1 - _undefined.get()) * c1 }];
      ({ translateY: (1 - _undefined.get()) * c1 });
      return obj;
    }
  }
  const items2 = [tmp22, tmp23];
  ConjureEditorChatSheetTsx1.__closure = items2;
  ConjureEditorChatSheetTsx1.__workletHash = 4916208610005;
  ConjureEditorChatSheetTsx1.__initData = tmp21;
  const animatedStyle = tmp14Result.useAnimatedStyle(ConjureEditorChatSheetTsx1);
  const items3 = [closure_15, , , , ];
  const useAnimatedStyle = tmp14(1662).useAnimatedStyle;
  _mod1662;
  items3[1] = _mod1662.interpolate;
  items3[2] = progress;
  items3[3] = 0.05;
  items3[4] = _mod1662.Extrapolation;
  c0 = undefined;
  c1 = undefined;
  let c2;
  c3 = undefined;
  [tmp26, tmp27, tmp28, tmp29, tmp30] = items3;
  class ConjureEditorChatSheetTsx2 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), items, [0, 1], _undefined3.CLAMP) };
      items = [0, c2];
      return obj;
    }
  }
  const items4 = [tmp27, tmp28, tmp29, tmp30];
  ConjureEditorChatSheetTsx2.__closure = items4;
  ConjureEditorChatSheetTsx2.__workletHash = 17270676565712;
  ConjureEditorChatSheetTsx2.__initData = tmp26;
  const animatedStyle1 = useAnimatedStyle(ConjureEditorChatSheetTsx2);
  const items5 = [closure_16, progress];
  c0 = undefined;
  [tmp32, tmp33] = items5;
  const tmp14Result16 = _mod1662;
  class ConjureEditorChatSheetTsx3 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items6 = [tmp33];
  ConjureEditorChatSheetTsx3.__closure = items6;
  ConjureEditorChatSheetTsx3.__workletHash = 6424366759068;
  ConjureEditorChatSheetTsx3.__initData = tmp32;
  const animatedStyle2 = tmp14Result16.useAnimatedStyle(ConjureEditorChatSheetTsx3);
  const items7 = [closure_17, , , , ];
  const useAnimatedStyle2 = tmp14(1662).useAnimatedStyle;
  _mod1662;
  items7[1] = _mod1662.interpolate;
  items7[2] = progress;
  items7[3] = tmp8;
  items7[4] = tmp10;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp36, tmp37, tmp38, tmp39, tmp40] = items7;
  class ConjureEditorChatSheetTsx4 {
    constructor() {
      let items;
      const obj = { height: _undefined(_undefined2.get(), [0, 1], items) };
      items = [c2, c3];
      return obj;
    }
  }
  const items8 = [tmp37, tmp38, tmp39, tmp40];
  ConjureEditorChatSheetTsx4.__closure = items8;
  ConjureEditorChatSheetTsx4.__workletHash = 13115714815569;
  ConjureEditorChatSheetTsx4.__initData = tmp36;
  const animatedStyle21 = useAnimatedStyle2(ConjureEditorChatSheetTsx4);
  const items9 = [closure_18, progress, 0.25];
  c0 = undefined;
  c1 = undefined;
  [tmp42, tmp43, tmp44] = items9;
  const tmp14Result18 = _mod1662;
  class ConjureEditorChatSheetTsx5 {
    constructor() {
      return _undefined.get() > c1;
    }
  }
  const items10 = [tmp43, tmp44];
  ConjureEditorChatSheetTsx5.__closure = items10;
  ConjureEditorChatSheetTsx5.__workletHash = 11032032626189;
  ConjureEditorChatSheetTsx5.__initData = tmp42;
  const derivedValue = tmp14Result18.useDerivedValue(ConjureEditorChatSheetTsx5);
  const items11 = [closure_19, derivedValue, , , , ];
  const useAnimatedStyle3 = tmp14(1662).useAnimatedStyle;
  _mod1662;
  items11[2] = spring_spring.withSpring;
  items11[3] = closure_11;
  items11[4] = 30;
  items11[5] = 0.9;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp48, tmp49, tmp50, tmp51, tmp52, tmp53] = items11;
  class ConjureEditorChatSheetTsx6 {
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
  const items12 = [tmp49, tmp50, tmp51, tmp52, tmp53];
  ConjureEditorChatSheetTsx6.__closure = items12;
  ConjureEditorChatSheetTsx6.__workletHash = 1748695916584;
  ConjureEditorChatSheetTsx6.__initData = tmp48;
  const animatedStyle3 = useAnimatedStyle3(ConjureEditorChatSheetTsx6);
  const items13 = [closure_20, derivedValue, , , , ];
  const useAnimatedStyle4 = tmp14(1662).useAnimatedStyle;
  _mod1662;
  items13[2] = spring_spring.withSpring;
  items13[3] = closure_11;
  items13[4] = 30;
  items13[5] = 0.9;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp56, tmp57, tmp58, tmp59, tmp60, tmp61] = items13;
  class ConjureEditorChatSheetTsx7 {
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
  const items14 = [tmp57, tmp58, tmp59, tmp60, tmp61];
  ConjureEditorChatSheetTsx7.__closure = items14;
  ConjureEditorChatSheetTsx7.__workletHash = 8576513286340;
  ConjureEditorChatSheetTsx7.__initData = tmp56;
  const animatedStyle4 = useAnimatedStyle4(ConjureEditorChatSheetTsx7);
  const items15 = [closure_21, , , , ];
  const useDerivedValue = tmp14(1662).useDerivedValue;
  _mod1662;
  items15[1] = spring_spring.withSpring;
  items15[2] = derivedValue;
  items15[3] = sum;
  items15[4] = closure_11;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp64, tmp65, tmp66, tmp67, tmp68] = items15;
  class ConjureEditorChatSheetTsx8 {
    constructor() {
      let num = 0;
      const tmp = c0;
      if (!_undefined.get()) {
        num = c2;
      }
      return tmp(num, c3);
    }
  }
  const items16 = [tmp65, tmp66, tmp67, tmp68];
  ConjureEditorChatSheetTsx8.__closure = items16;
  ConjureEditorChatSheetTsx8.__workletHash = 16871545056326;
  ConjureEditorChatSheetTsx8.__initData = tmp64;
  const derivedValue1 = useDerivedValue(ConjureEditorChatSheetTsx8);
  const items17 = [closure_22, derivedValue1];
  c0 = undefined;
  [tmp70, tmp71] = items17;
  const tmp14Result22 = _mod1662;
  class ConjureEditorChatSheetTsx9 {
    constructor() {
      const obj = { height: _undefined.get() };
      return obj;
    }
  }
  const items18 = [tmp71];
  ConjureEditorChatSheetTsx9.__closure = items18;
  ConjureEditorChatSheetTsx9.__workletHash = 4445313811600;
  ConjureEditorChatSheetTsx9.__initData = tmp70;
  const animatedStyle5 = tmp14Result22.useAnimatedStyle(ConjureEditorChatSheetTsx9);
  const items19 = [closure_23, docked, derivedValue1, , , , ];
  const useDerivedValue2 = tmp14(1662).useDerivedValue;
  _mod1662;
  items19[3] = _mod1662.interpolate;
  items19[4] = progress;
  items19[5] = tmp8;
  items19[6] = tmp10;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp74, tmp75, tmp76, tmp77, tmp78, tmp79, tmp80] = items19;
  class ConjureEditorChatSheetTsx10 {
    constructor() {
      let num = 0;
      if (!c0) {
        const value = _undefined.get();
        const items = [c4, c5];
        num = value + _undefined2(_undefined3.get(), [0, 1], items) - c5;
      }
      return num;
    }
  }
  const items20 = [tmp75, tmp76, tmp77, tmp78, tmp79, tmp80];
  ConjureEditorChatSheetTsx10.__closure = items20;
  ConjureEditorChatSheetTsx10.__workletHash = 13985696730189;
  ConjureEditorChatSheetTsx10.__initData = tmp74;
  const derivedValue2 = useDerivedValue2(ConjureEditorChatSheetTsx10);
  const items21 = [closure_24, , , , ];
  const useAnimatedStyle5 = tmp14(1662).useAnimatedStyle;
  _mod1662;
  items21[1] = _mod1662.interpolate;
  items21[2] = progress;
  items21[3] = _mod1662.Extrapolation;
  items21[4] = derivedValue2;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp83, tmp84, tmp85, tmp86, tmp87] = items21;
  class ConjureEditorChatSheetTsx11 {
    constructor() {
      let items;
      const obj = { opacity: _undefined(_undefined2.get(), [0, 0.3], [0, 1], _undefined3.CLAMP), transform: items };
      items = [{ translateY: _undefined4.get() }];
      ({ translateY: _undefined4.get() });
      return obj;
    }
  }
  const items22 = [tmp84, tmp85, tmp86, tmp87];
  ConjureEditorChatSheetTsx11.__closure = items22;
  ConjureEditorChatSheetTsx11.__workletHash = 1693476848777;
  ConjureEditorChatSheetTsx11.__initData = tmp83;
  const animatedStyle51 = useAnimatedStyle5(ConjureEditorChatSheetTsx11);
  const items23 = [closure_25, derivedValue2];
  c0 = undefined;
  [tmp89, tmp90] = items23;
  const tmp14Result25 = _mod1662;
  class ConjureEditorChatSheetTsx12 {
    constructor() {
      let items;
      const obj = { transform: items };
      items = [{ translateY: -_undefined.get() }];
      ({ translateY: -_undefined.get() });
      return obj;
    }
  }
  const items24 = [tmp90];
  ConjureEditorChatSheetTsx12.__closure = items24;
  ConjureEditorChatSheetTsx12.__workletHash = 13075561178609;
  ConjureEditorChatSheetTsx12.__initData = tmp89;
  const animatedStyle6 = tmp14Result25.useAnimatedStyle(ConjureEditorChatSheetTsx12);
  const tmp14Result26 = _mod1662;
  const sharedValue = tmp14Result26.useSharedValue(0);
  const tmp14Result27 = _mod1662;
  const sharedValue1 = tmp14Result27.useSharedValue(false);
  const items25 = [closure_26, sharedValue, progress, sharedValue1];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  const obj4 = { enabled: !docked, activeOffsetY: [-10, 10], failOffsetX: [-20, 20], onActivate: ConjureEditorChatSheetTsx13, onUpdate: ConjureEditorChatSheetTsx14, onDeactivate: ConjureEditorChatSheetTsx15 };
  [tmp95, tmp96, tmp97, tmp98] = items25;
  const tmp14Result28 = LegacyBaseButton;
  class ConjureEditorChatSheetTsx13 {
    constructor() {
      const result = _undefined.set(Math.round(_undefined2.get()));
      const result1 = _undefined3.set(false);
    }
  }
  const items26 = [tmp96, tmp97, tmp98];
  ConjureEditorChatSheetTsx13.__closure = items26;
  ConjureEditorChatSheetTsx13.__workletHash = 16829118875033;
  ConjureEditorChatSheetTsx13.__initData = tmp95;
  const items27 = [closure_27, bound1, progress, , , , , , ];
  const usePanGesture = tmp14Result28.usePanGesture;
  items27[3] = _mod1662.clamp;
  items27[4] = sharedValue;
  items27[5] = 0.5;
  items27[6] = sharedValue1;
  items27[7] = _mod1715.scheduleOnRN;
  items27[8] = dismissKeyboardIfOpen;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  let c6;
  let c7;
  [tmp99, tmp100, tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107] = items27;
  class ConjureEditorChatSheetTsx14 {
    constructor(translationY) {
      if (c0 > 0) {
        const result = _undefined.set(_undefined2(_undefined3.get() - translationY.translationY / tmp, 0, 1));
      }
      const tmp7 = 1 === _undefined3.get() && _undefined.get() <= c4 && !_undefined4.get();
      if (tmp7) {
        const result1 = _undefined4.set(true);
        _undefined5(c7);
      }
    }
  }
  const items28 = [tmp100, tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107];
  ConjureEditorChatSheetTsx14.__closure = items28;
  ConjureEditorChatSheetTsx14.__workletHash = 10431620919230;
  ConjureEditorChatSheetTsx14.__initData = tmp99;
  const items29 = [closure_28, sharedValue, 800, progress, 0.2, tmp14(5934).withSpring, tmp14(5940).springStandard, tmp14(1715).scheduleOnRN, onOpen, onClose];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  let c8;
  [tmp108, tmp109, tmp110, tmp111, tmp112, tmp113, tmp114, tmp115, tmp116, tmp117] = items29;
  class ConjureEditorChatSheetTsx15 {
    constructor(canceled) {
      const value = _undefined.get();
      let tmp2 = value;
      if (!canceled.canceled) {
        let num2 = 1;
        if (canceled.velocityY >= -c1) {
          let num3 = 0;
          if (canceled.velocityY <= tmp3) {
            const _Math = Math;
            let diff = value;
            if (Math.abs(_undefined2.get() - value) > c3) {
              diff = 1 - value;
            }
            num3 = diff;
          }
          num2 = num3;
        }
        tmp2 = num2;
      }
      const result = _undefined2.set(_undefined3(tmp2, c5));
      if (tmp2 !== value) {
        _undefined4(1 === tmp2 ? c7 : c8);
      }
    }
  }
  const items30 = [tmp109, tmp110, tmp111, tmp112, tmp113, tmp114, tmp115, tmp116, tmp117];
  ConjureEditorChatSheetTsx15.__closure = items30;
  ConjureEditorChatSheetTsx15.__workletHash = 12220638680504;
  ConjureEditorChatSheetTsx15.__initData = tmp108;
  const items31 = [docked, onClose];
  const panGesture = usePanGesture(obj4);
  let tmp123Result = null;
  const callback3 = obj.useCallback(() => {
    const tmp = docked;
    if (!tmp) {
      onClose();
    }
  }, items31);
  const tmp121 = authStore;
  if (!docked) {
    const obj5 = { style: items32, pointerEvents: str, children: metroImportAll(hasOwnProperty, obj6) };
    items32 = [tmp.backdrop, animatedStyle2];
    str = "none";
    View = _modDef1662.View;
    if (open) {
      str = "auto";
    }
    obj6 = { style: StyleSheet.absoluteFill, onPress: onClose, accessible: false, importantForAccessibility: "no-hide-descendants" };
    tmp123Result = tmp123(View, obj5);
  }
  const items33 = [tmp123Result, ];
  const obj7 = { style: items34, onLayout: callback, pointerEvents: "box-none", accessibilityViewIsModal: tmp126, onAccessibilityEscape: callback3, children: items36 };
  items34 = [tmp.sheet, { top }, animatedStyle];
  tmp126 = !docked;
  const View2 = _modDef1662.View;
  if (!docked) {
    tmp126 = open;
  }
  let tmp128Result2 = null;
  if (!docked) {
    const obj8 = { style: items35, pointerEvents: "none", children: tmp128Result };
    items35 = [tmp.chrome, animatedStyle1];
    tmp128Result = null;
    const View3 = _modDef1662.View;
    if (tmp4) {
      tmp128Result = tmp128(ThemedGradientDefault, { absolute: true, mix: true });
    }
    tmp128Result2 = tmp128(View3, obj8);
  }
  items36 = [tmp128Result2, , ];
  let tmp131Result = null;
  if (!docked) {
    const obj9 = { gesture: panGesture, children: React4(View, obj10) };
    obj10 = { style: tmp.overlay, children: items37 };
    const GestureDetector = tmp14(7187).GestureDetector;
    const obj11 = { style: animatedStyle5 };
    items37 = [metroImportAll(_modDef1662.View, obj11), , ];
    const obj12 = { style: items38, children: items40 };
    items38 = [tmp.headerZone, animatedStyle21];
    const View4 = _modDef1662.View;
    const obj13 = { style: items39, onLayout: callback1, pointerEvents: str3, accessibilityElementsHidden: open, importantForAccessibility: str5, children: bar };
    items39 = [tmp.headerLayer, animatedStyle3];
    str3 = "box-none";
    const View5 = _modDef1662.View;
    if (open) {
      str3 = "none";
    }
    str5 = "auto";
    if (open) {
      str5 = "no-hide-descendants";
    }
    items40 = [metroImportAll(View5, obj13), , ];
    const obj14 = { style: items41, onLayout: callback2, pointerEvents: str6, accessibilityElementsHidden: !open, importantForAccessibility: str7, children: React4(View, obj15) };
    items41 = [tmp.headerLayer, animatedStyle4];
    str6 = "none";
    const View6 = _modDef1662.View;
    if (open) {
      str6 = "box-none";
    }
    str7 = "no-hide-descendants";
    if (open) {
      str7 = "auto";
    }
    obj15 = { style: tmp.header, children: items42 };
    const obj16 = { variant: "body-md/semibold", color: "text-default", accessibilityRole: "header", style: tmp.title, children: intl.string(_modDef4497.ottGOH) };
    const Text = tmp14(5923).Text;
    intl = tmp14(1114).intl;
    items42 = [metroImportAll(Text, obj16), , ];
    const obj17 = { projectId, guildId };
    items42[1] = metroImportAll(ConjureActiveUsersFacepileDefault, obj17);
    const obj18 = { projectId };
    items42[2] = metroImportAll(ConjureInviteButtonDefault, obj18);
    items40[1] = metroImportAll(View6, obj14);
    const obj19 = { style: items43, pointerEvents: "none" };
    items43 = [, ];
    class ConjureEditorChatSheetTsx1 {
      constructor() {
        let items;
        const obj = { transform: items };
        items = [{ translateY: (1 - _undefined.get()) * c1 }];
        ({ translateY: (1 - _undefined.get()) * c1 });
        return obj;
      }
    }
    items43[1] = animatedStyle1;
    items40[2] = metroImportAll(_modDef1662.View, obj19);
    items37[1] = React4(View4, obj12);
    const obj20 = { style: tmp.overlay, pointerEvents: "none", accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: metroImportAll(ActionSheetHeaderBar.ActionSheetHeaderBar, {}) };
    items37[2] = metroImportAll(View, obj20);
    tmp131Result = tmp131(GestureDetector, obj9);
  }
  items36[1] = tmp131Result;
  const items44 = [tmp.body, , ];
  let num2 = 0;
  const View7 = _modDef1662.View;
  if (!docked) {
    num2 = tmp10;
  }
  items44[1] = { marginTop: num2 };
  items44[2] = animatedStyle51;
  const obj21 = { style: items44, pointerEvents: str8, accessibilityElementsHidden: !(docked || open), importantForAccessibility: str9, children: metroImportAll(_modDef1662.View, obj23) };
  str8 = "none";
  if (docked || open) {
    str8 = "box-none";
  }
  str9 = "no-hide-descendants";
  if (docked || open) {
    str9 = "auto";
  }
  obj23 = { style: items45, pointerEvents: "box-none", children };
  items45 = [StyleSheet.absoluteFill, animatedStyle6];
  const obj22 = { children: items33 };
  items36[2] = metroImportAll(View7, obj21);
  items33[1] = React4(View2, obj7);
  return React4(tmp121, obj22);
};
