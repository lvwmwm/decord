// Module ID: 12861
// Function ID: 12862
// Name: PortalKeyboardBottomSheet
// Dependencies: [32, 19, 17, 10776, 21, 1381, 5218, 575, 9119, 5719, 1658, 12862, 5279, 7626, 12863, 504, 1499, 6965, 5647, 10751, 1711, 2023, 5745, 5727, 1633, 5808, 5390, 5716, 10921, 7379, 2]
// Exports: default

// Module 12861 (PortalKeyboardBottomSheet)
import nativeDefault from "native" /* 575 */;
import _modDef1658 from "module_1658" /* 1658 */;
import HapticUtils from "HapticUtils" /* 5647 */;
import useIsScreenReaderEnabled from "useIsScreenReaderEnabled" /* 5719 */;
import BottomSheetModal from "BottomSheetModal" /* 6965 */;
import native from "native" /* 9119 */;
import isChannelFocused from "isChannelFocused" /* 10751 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import NativeMenuStore from "NativeMenuStore" /* 10776 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import createStyles_mod from "createStyles" /* 5218 */;
import size_mod from "module_2" /* 2 */;

let Platform;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let size;
function PortalKeyboardBottomSheetHeader(arg0) {
  let handleCollapse;
  let style;
  ({ style, handleCollapse } = arg0);
  const tmp = closure_10();
  const items = [tmp.headerContainer, , ];
  let prop;
  const obj = useIsScreenReaderEnabled;
  const tmp5 = hasOwnProperty;
  if (obj.useIsScreenReaderEnabled()) {
    prop = tmp.headerContainerScreenReaderEnabled;
  }
  items[1] = prop;
  items[2] = style;
  const obj2 = { style: items, children: metroImportDefault(native.ActionSheetDragHandle, { onPress: handleCollapse }) };
  return metroImportDefault(tmp5, obj2);
}
function PortalKeyboardBackground(arg0) {
  let items;
  let pointerEvents;
  let roundingStyle;
  let style;
  ({ pointerEvents, style, roundingStyle } = arg0);
  const obj = { pointerEvents, style: items };
  items = [style, closure_10().background, roundingStyle];
  closure_10();
  return metroImportDefault(_modDef1658.View, obj);
}
({ Platform, View: hasOwnProperty } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = PlatformUtils.isIOS();
let createStyles = createStyles_mod;
let obj = { container: { position: "absolute", top: 0, left: 0 }, background: obj2, headerContainer: size, headerContainerScreenReaderEnabled: obj3, roundingView: { overflow: "hidden", display: "flex" } };
obj2 = { backgroundColor: nativeDefault.colors.MOBILE_KEYBOARD_PANEL_BACKGROUND, overflow: "hidden" };
createStyles = createStyles.createStyles;
size = { borderTopLeftRadius: nativeDefault.radii.none, borderTopRightRadius: nativeDefault.radii.none, width: "100%", height: native.ACTION_SHEET_DRAG_HANDLE_HEIGHT, marginBottom: -native.ACTION_SHEET_DRAG_HANDLE_HEIGHT };
obj3 = { marginBottom: -nativeDefault.space.PX_8 };
let closure_10 = createStyles(obj);
let closure_13 = { code: "(function PortalKeyboardBottomSheetTsx1(){let[animatedIndex]=this.__closure;return animatedIndex.get()>0.975;})" };
let closure_14 = { code: "(function PortalKeyboardBottomSheetTsx2(){let[isFullyExpanded]=this.__closure;return isFullyExpanded.get();})" };
let closure_15 = { code: "(function PortalKeyboardBottomSheetTsx3(isFullyExpanded,isFullExpandedPrevious){let[forceMaxHeight,scheduleOnRN,dismissGlobalKeyboard]=this.__closure;if(isFullExpandedPrevious==null){return;}if(!isFullyExpanded&&!forceMaxHeight){scheduleOnRN(dismissGlobalKeyboard);}})" };
let closure_16 = { code: "(function PortalKeyboardBottomSheetTsx4(){let[interpolate,animatedIndex,cornerRadiusInputStart,cornerRadiusInputEnd,cornerRadius]=this.__closure;return{borderTopLeftRadius:interpolate(animatedIndex.get(),[cornerRadiusInputStart,cornerRadiusInputEnd],[0,cornerRadius],'clamp'),borderTopRightRadius:interpolate(animatedIndex.get(),[cornerRadiusInputStart,cornerRadiusInputEnd],[0,cornerRadius],'clamp')};})" };
let closure_17 = { code: "(function PortalKeyboardBottomSheetTsx5(){let[animatedIndex]=this.__closure;return Math.max(animatedIndex.get(),0)>0;})" };
let closure_18 = { code: "(function PortalKeyboardBottomSheetTsx6(result,previous){let[scheduleOnRN,setAccessibilityViewIsModal]=this.__closure;if(result===previous)return;scheduleOnRN(setAccessibilityViewIsModal,result);})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/keyboard/native/PortalKeyboardBottomSheet.tsx");

export default function PortalKeyboardBottomSheet(isAppsKeyboard) {
  let AccessibilityViewAnimated;
  let View;
  let animatedIndex;
  let animatedPosition;
  let animationConfigs;
  let backdropComponent;
  let chatInputRef;
  let children;
  let disableHeaderRoundingAnimation;
  let forceMaxHeight;
  let headerStyle;
  let items17;
  let items19;
  let left;
  let num;
  let obj6;
  let obj8;
  let onAnimate;
  let rendersHandle;
  let right;
  let roundingViewStyle;
  let tmp14;
  let tmp15;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp42;
  let tmp43;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp54;
  let tmp56;
  let transitionState;
  let width;
  ({ animatedIndex, chatInputRef } = isAppsKeyboard);
  let flag = isAppsKeyboard.isAppsKeyboard;
  ({ animatedPosition, children } = isAppsKeyboard);
  if (flag === undefined) {
    flag = false;
  }
  const onClose = isAppsKeyboard.onClose;
  ({ backdropComponent, headerStyle } = isAppsKeyboard);
  ({ disableHeaderRoundingAnimation, onAnimate } = isAppsKeyboard);
  ({ rendersHandle, animationConfigs, transitionState, roundingViewStyle } = isAppsKeyboard);
  if (rendersHandle === undefined) {
    rendersHandle = true;
  }
  ({ width, forceMaxHeight } = isAppsKeyboard);
  if (forceMaxHeight === undefined) {
    forceMaxHeight = false;
  }
  let flag2 = isAppsKeyboard.enablePanDownToClose;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = isAppsKeyboard.renderExpressionFooter;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let isScreenReaderEnabled;
  let height;
  let derivedValue;
  let animatedStyle;
  const ref = isAppsKeyboard.ref;
  let tmp = derivedValue();
  let obj = onAnimate;
  const ref1 = onAnimate.useRef(null);
  let tmp3 = flag;
  let tmp5 = flag(onClose[11])({ forceMaxHeight, enablePanDownToClose: flag2 });
  const tmp7 = transitionState === chatInputRef(onClose[12]).TransitionStates.YEETED;
  let closure_7 = tmp7;
  let obj2 = chatInputRef(onClose[13]);
  const bottomSheetImperativeHandle = obj2.useBottomSheetImperativeHandle(ref, ref1);
  let items = [ref1, tmp7];
  const layoutEffect = onAnimate.useLayoutEffect(() => {
    const tmp = closure_7;
    if (tmp) {
      const current = ref1.current;
      if (current != null) {
        current.forceClose();
      }
    }
  }, items);
  const obj3 = { animatedIndex, bottomSheetRef: ref1, containerHeight: tmp5.containerHeight, forceMaxHeight, isYeeted: tmp7, snapPoints: tmp5.snapPoints };
  let tmp10 = flag(onClose[14])(obj3);
  let items1 = [ref1];
  const obj4 = chatInputRef(onClose[15]);
  const stateFromStores = obj4.useStateFromStores(items1, () => ref1.isOpen());
  if (flag3) {
    flag3 = !tmp7;
  }
  const tmp6Result = chatInputRef(onClose[9]);
  isScreenReaderEnabled = tmp6Result.useIsScreenReaderEnabled();
  size = tmp3(tmp4[16])({ ignoreKeyboard: true });
  height = size.height;
  let items2 = [chatInputRef, tmp7, onAnimate, onClose, flag, height];
  const width2 = size.width;
  const callback = obj.useCallback((arg0, arg1, arg2, arg3, arg4) => {
    const rounded = Math.round(arg3);
    const tmp3 = closure_7;
    if (!tmp3) {
      const tmp5 = arg0 !== arg1 && -1 !== arg1;
      if (tmp5) {
        if (onAnimate != null) {
          tmp7(arg0, arg1, arg4);
        }
        if (0 === arg0) {
          if (arg4 !== BottomSheetModal.ANIMATION_SOURCE.KEYBOARD) {
            const obj2 = HapticUtils;
            const result = obj2.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_LIGHT);
          }
        } else {
          let tmp10 = 1 === arg0 && 0 === arg1;
          if (tmp10) {
            const obj = isChannelFocused;
            tmp10 = !obj.isChannelFocused();
          }
          if (tmp10) {
            tmp10 = flag;
          }
          if (tmp10) {
            const current = chatInputRef.current;
            if (current != null) {
              current.closeCustomKeyboard();
            }
          }
        }
      }
    } else if (onClose != null) {
      tmp21();
    }
  }, items2);
  let items3 = [closure_13, animatedIndex];
  let c0;
  [tmp14, tmp15] = items3;
  const tmp6Result7 = chatInputRef(onClose[10]);
  class PortalKeyboardBottomSheetTsx1 {
    constructor() {
      return _undefined.get() > 0.975;
    }
  }
  const items4 = [tmp15];
  PortalKeyboardBottomSheetTsx1.__closure = items4;
  PortalKeyboardBottomSheetTsx1.__workletHash = 856294233955;
  PortalKeyboardBottomSheetTsx1.__initData = tmp14;
  derivedValue = tmp6Result7.useDerivedValue(PortalKeyboardBottomSheetTsx1);
  const items5 = [closure_14, derivedValue];
  c0 = undefined;
  [tmp18, tmp19] = items5;
  const tmp6Result8 = chatInputRef(onClose[10]);
  class PortalKeyboardBottomSheetTsx2 {
    constructor() {
      return _undefined.get();
    }
  }
  const items6 = [tmp19];
  PortalKeyboardBottomSheetTsx2.__closure = items6;
  PortalKeyboardBottomSheetTsx2.__workletHash = 6167248889275;
  PortalKeyboardBottomSheetTsx2.__initData = tmp18;
  const items7 = [closure_15, forceMaxHeight, , ];
  const useAnimatedReaction = tmp6Result8.useAnimatedReaction;
  items7[2] = chatInputRef(onClose[20]).scheduleOnRN;
  items7[3] = chatInputRef(onClose[21]).dismissGlobalKeyboard;
  c0 = undefined;
  let c1;
  let c2;
  [tmp20, tmp21, tmp22, tmp23] = items7;
  class PortalKeyboardBottomSheetTsx3 {
    constructor(arg0, arg1) {
      if (null != arg1) {
        const tmp = arg0 || c0;
        if (!tmp) {
          _undefined(c2);
        }
      }
    }
  }
  const items8 = [tmp21, tmp22, tmp23];
  PortalKeyboardBottomSheetTsx3.__closure = items8;
  PortalKeyboardBottomSheetTsx3.__workletHash = 2281542026606;
  PortalKeyboardBottomSheetTsx3.__initData = tmp20;
  const animatedReaction = useAnimatedReaction(PortalKeyboardBottomSheetTsx2, PortalKeyboardBottomSheetTsx3);
  tmp3(onClose[22])(() => () => {
    if (onClose != null) {
      tmp();
    }
  });
  const items9 = [headerStyle, ref1, rendersHandle, derivedValue, isScreenReaderEnabled];
  const callback1 = obj.useCallback((arg0) => {
    const obj = { pressBehavior: "collapse" };
    const BottomSheetBackdrop = chatInputRef(onClose[17]).BottomSheetBackdrop;
    const merged = Object.assign(arg0);
    return closure_7(BottomSheetBackdrop, obj);
  }, []);
  const callback2 = obj.useCallback(() => {
    let ref;
    let tmp = null;
    if (false !== rendersHandle) {
      let tmp3 = PortalKeyboardBottomSheetHeader;
      const obj = {
        style: headerStyle,
        handleCollapse() {
            const current = ref.current;
            const tmp = ref;
            if (current != null) {
              current.collapse();
            }
            const tmp3 = isScreenReaderEnabled;
            if (tmp3) {
              const current2 = tmp.current;
              if (current2 != null) {
                current2.forceClose();
              }
            }
          },
        isFullyExpanded: derivedValue
      };
      tmp = metroImportDefault(PortalKeyboardBottomSheetHeader, obj);
    }
    return tmp;
  }, items9);
  const tmp6Result9 = chatInputRef(onClose[23]);
  const token = tmp6Result9.useToken(tmp3(tmp4[7]).modules.mobile.MOBILE_KEYBOARD_TOP_BORDER_RADIUS);
  const items10 = [closure_16, , , , , ];
  const useAnimatedStyle = tmp6(tmp4[10]).useAnimatedStyle;
  chatInputRef(onClose[10]);
  items10[1] = chatInputRef(onClose[10]).interpolate;
  items10[2] = animatedIndex;
  items10[3] = -1;
  items10[4] = 0;
  items10[5] = token;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  let c4;
  [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35] = items10;
  class PortalKeyboardBottomSheetTsx4 {
    constructor() {
      let items;
      let items1;
      let items2;
      let items3;
      const obj = { borderTopLeftRadius: _undefined(_undefined2.get(), items, items1, "clamp"), borderTopRightRadius: _undefined(_undefined2.get(), items2, items3, "clamp") };
      items = [c2, c3];
      items1 = [0, c4];
      items2 = [c2, c3];
      items3 = [0, c4];
      return obj;
    }
  }
  const items11 = [tmp31, tmp32, tmp33, tmp34, tmp35];
  PortalKeyboardBottomSheetTsx4.__closure = items11;
  PortalKeyboardBottomSheetTsx4.__workletHash = 10458527292035;
  PortalKeyboardBottomSheetTsx4.__initData = tmp30;
  animatedStyle = useAnimatedStyle(PortalKeyboardBottomSheetTsx4);
  let tmp37;
  if (!disableHeaderRoundingAnimation) {
    tmp37 = animatedStyle;
  }
  animatedStyle = tmp37;
  const items12 = [tmp37];
  const callback3 = obj.useCallback((arg0) => {
    const obj = { roundingStyle: animatedStyle };
    const merged = Object.assign(arg0);
    return metroImportDefault(PortalKeyboardBackground, obj);
  }, items12);
  ({ left, right } = tmp3(onClose[24])());
  tmp3(onClose[24])();
  const callback4 = obj.useCallback((arg0) => {
    const obj = { children: closure_7(chatInputRef(onClose[25]).PortalHost, { name: "expression-footer" }) };
    const BottomSheetFooter = chatInputRef(onClose[17]).BottomSheetFooter;
    const merged = Object.assign(arg0);
    return closure_7(BottomSheetFooter, obj);
  }, []);
  [tmp42, tmp43] = headerStyle(obj.useState(false), 2);
  headerStyle(obj.useState(false), 2);
  const items13 = [closure_17, animatedIndex];
  c0 = undefined;
  [tmp45, tmp46] = items13;
  const tmp6Result11 = chatInputRef(onClose[10]);
  class PortalKeyboardBottomSheetTsx5 {
    constructor() {
      return Math.max(_undefined.get(), 0) > 0;
    }
  }
  const items14 = [tmp46];
  PortalKeyboardBottomSheetTsx5.__closure = items14;
  PortalKeyboardBottomSheetTsx5.__workletHash = 10562013634405;
  PortalKeyboardBottomSheetTsx5.__initData = tmp45;
  const items15 = [closure_18, , ];
  const useAnimatedReaction2 = tmp6Result11.useAnimatedReaction;
  items15[1] = chatInputRef(onClose[20]).scheduleOnRN;
  items15[2] = tmp43;
  c0 = undefined;
  c1 = undefined;
  [tmp47, tmp48, tmp49] = items15;
  class PortalKeyboardBottomSheetTsx6 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0);
      }
    }
  }
  const items16 = [tmp48, tmp49];
  PortalKeyboardBottomSheetTsx6.__closure = items16;
  PortalKeyboardBottomSheetTsx6.__workletHash = 8913266183594;
  PortalKeyboardBottomSheetTsx6.__initData = tmp47;
  const animatedReaction2 = useAnimatedReaction2(PortalKeyboardBottomSheetTsx5, PortalKeyboardBottomSheetTsx6);
  const obj5 = { gradient: tmp3(onClose[26])(), children: tmp54(View, obj6) };
  const ThemeContextProvider = tmp6(tmp4[12]).ThemeContextProvider;
  let str;
  View = tmp3(tmp4[10]).View;
  tmp54 = isScreenReaderEnabled;
  if (stateFromStores) {
    str = "no-hide-descendants";
  }
  obj6 = { importantForAccessibility: str, style: items17, pointerEvents: "box-none", children: items19 };
  items17 = [tmp.container, { marginLeft: left, marginRight: right }, ];
  const _Math = Math;
  if (width == null) {
    const _Number = Number;
    width = Number.MAX_SAFE_INTEGER;
  }
  const size1 = { width: min(width, width2 - left - right), height };
  items17[2] = size1;
  const obj7 = { ref: ref1, animatedIndex, animatedPosition, animationConfigs, onClose, onAnimate: callback, enableContentPanningGesture: !(isScreenReaderEnabled || tmp7), enableHandlePanningGesture: !(isScreenReaderEnabled || tmp7), handleComponent: callback2, renderFooter: tmp56, backgroundComponent: callback3, backgroundStyle: tmp.background, backdropComponent, activeOffsetY: [-10, 10], handleHeight: num, children: closure_7(AccessibilityViewAnimated, obj8) };
  tmp56 = undefined;
  const tmp3Result = tmp3(onClose[17]);
  const tmp6Result12 = chatInputRef(onClose[5]);
  if (tmp6Result12.isAndroid()) {
    if (flag3) {
      tmp56 = callback4;
    }
  }
  if (backdropComponent == null) {
    backdropComponent = callback1;
  }
  num = 0;
  if (rendersHandle) {
    num = tmp6(tmp4[8]).ACTION_SHEET_DRAG_HANDLE_HEIGHT;
  }
  let merged = Object.assign(tmp5);
  const items18 = [tmp.roundingView, , ];
  let tmp58 = !disableHeaderRoundingAnimation;
  AccessibilityViewAnimated = tmp6(tmp4[27]).AccessibilityViewAnimated;
  if (!disableHeaderRoundingAnimation) {
    tmp58 = animatedStyle;
  }
  obj8 = {
    nativeID: "portal-keyboard-sheet",
    style: items18,
    onAccessibilityEscape: function handleClose() {
      const current = ref1.current;
      if (current != null) {
        current.collapse();
      }
    },
    accessibilityViewIsModal: tmp42,
    children
  };
  items18[1] = tmp58;
  items18[2] = roundingViewStyle;
  items19 = [closure_7(tmp3Result, obj7), , ];
  let tmp53Result = height && flag3;
  if (tmp53Result) {
    const obj9 = { animatedSheetIndex: animatedIndex };
    tmp53Result = tmp53(tmp3(tmp4[28]), obj9);
  }
  items19[1] = tmp53Result;
  items19[2] = closure_7(chatInputRef(onClose[29]).NavScrim, {});
  return closure_7(ThemeContextProvider, obj5);
};
