// Module ID: 7818
// Function ID: 7819
// Name: Sheet/BottomSheet
// Dependencies: [32, 19, 17, 7819, 21, 5398, 575, 1383, 7161, 1662, 7820, 1715, 7189, 1637, 5908, 7108, 5952, 1091, 1503, 7821, 5548, 5412, 7822, 5934, 7823, 7824, 7575, 5539, 7825, 7826, 7828, 5431, 2]
// Exports: BottomSheet, useBottomSheetBottomInset, useBottomSheetContainerStyle, useBottomSheetWidth

// Module 7818 (Sheet/BottomSheet)
import nativeDefault from "native" /* 575 */;
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import _mod1662 from "module_1662" /* 1662 */;
import _mod1715 from "module_1715" /* 1715 */;
import LinearGradientDefault from "LinearGradient" /* 5952 */;
import BottomSheetModal from "BottomSheetModal" /* 7161 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7189 */;
import BottomSheetSnapPoints from "BottomSheetSnapPoints" /* 7820 */;
import ActionSheetHeaderBar from "ActionSheetHeaderBar" /* 7823 */;
import Sheet_BottomSheetBackdrop from "Sheet/BottomSheetBackdrop" /* 7824 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7819 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let tmp3;

let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let hasOwnProperty;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp2;
let unpackModuleId;
const NavScrim = tmp2(7575);
function useStartHeightContentMaxHeight(arg0) {
  let animatedHandleHeight;
  let animatedIndex;
  let fullHeight;
  let hasStartSnapPoint;
  let startHeight;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp5;
  let tmp6;
  let tmp8;
  let tmp9;
  ({ hasStartSnapPoint, startHeight, fullHeight } = arg0);
  const obj = BottomSheetModal;
  const bottomSheetInternal = obj.useBottomSheetInternal();
  ({ animatedIndex, animatedHandleHeight } = bottomSheetInternal);
  [tmp5, tmp6] = react.useState(true);
  _slicedToArray(react.useState(true), 2);
  [tmp8, tmp9] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  const items = [closure_19, animatedIndex, ];
  const useAnimatedReaction = _mod1662.useAnimatedReaction;
  _mod1662;
  items[2] = BottomSheetSnapPoints.START_SNAP_POINT_INDEX_THRESHOLD;
  let c0;
  let c1;
  [tmp11, tmp12, tmp13] = items;
  class BottomSheetNativeTsx1 {
    constructor() {
      return closure_0.get() < closure_1;
    }
  }
  const items1 = [tmp12, tmp13];
  BottomSheetNativeTsx1.__closure = items1;
  BottomSheetNativeTsx1.__workletHash = 3081082109104;
  BottomSheetNativeTsx1.__initData = tmp11;
  const items2 = [closure_20, tmp(1715).scheduleOnRN, tmp6];
  c0 = undefined;
  c1 = undefined;
  [tmp14, tmp15, tmp16] = items2;
  class BottomSheetNativeTsx2 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, arg0);
      }
      return;
    }
  }
  const items3 = [tmp15, tmp16];
  BottomSheetNativeTsx2.__closure = items3;
  BottomSheetNativeTsx2.__workletHash = 15246626863163;
  BottomSheetNativeTsx2.__initData = tmp14;
  const animatedReaction = useAnimatedReaction(BottomSheetNativeTsx1, BottomSheetNativeTsx2);
  const items4 = [closure_21, animatedHandleHeight];
  c0 = undefined;
  [tmp19, tmp20] = items4;
  const tmpResult = _mod1662;
  class BottomSheetNativeTsx3 {
    constructor() {
      return Math.max(closure_0.get(), 0);
    }
  }
  const items5 = [tmp20];
  BottomSheetNativeTsx3.__closure = items5;
  BottomSheetNativeTsx3.__workletHash = 4471250183157;
  BottomSheetNativeTsx3.__initData = tmp19;
  const items6 = [closure_22, , ];
  const useAnimatedReaction2 = tmpResult.useAnimatedReaction;
  items6[1] = _mod1715.scheduleOnRN;
  items6[2] = tmp9;
  c0 = undefined;
  c1 = undefined;
  [tmp21, tmp22, tmp23] = items6;
  class BottomSheetNativeTsx4 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = closure_0(closure_1, arg0);
      }
      return;
    }
  }
  const items7 = [tmp22, tmp23];
  BottomSheetNativeTsx4.__closure = items7;
  BottomSheetNativeTsx4.__workletHash = 6377669829197;
  BottomSheetNativeTsx4.__initData = tmp21;
  const animatedReaction2 = useAnimatedReaction2(BottomSheetNativeTsx3, BottomSheetNativeTsx4);
  const tmpResult2 = BottomSheetSnapPoints;
  return tmpResult2.getStartHeightContentMaxHeight({ hasStartSnapPoint, isAtStartSnapPoint, startHeight, handleHeight, fullHeight });
}
function StartHeightLimitedView(hasStartSnapPoint) {
  let children;
  let items;
  let style;
  const obj = { hasStartSnapPoint: hasStartSnapPoint.hasStartSnapPoint, startHeight: hasStartSnapPoint.startHeight, fullHeight: hasStartSnapPoint.fullHeight };
  ({ style, children } = hasStartSnapPoint);
  const obj2 = { style: items, children };
  items = [style, { maxHeight: useStartHeightContentMaxHeight(obj) }];
  ({ maxHeight: useStartHeightContentMaxHeight(obj) });
  return authStore3(metroRequire, obj2);
}
function DraggableHeader(arg0) {
  let children;
  let style;
  let activeOffsetX;
  let failOffsetX;
  ({ style, children } = arg0);
  const obj = activeOffsetX(failOffsetX[8]);
  const bottomSheetInternal = obj.useBottomSheetInternal();
  activeOffsetX = bottomSheetInternal.activeOffsetX;
  const activeOffsetY = bottomSheetInternal.activeOffsetY;
  failOffsetX = bottomSheetInternal.failOffsetX;
  const failOffsetY = bottomSheetInternal.failOffsetY;
  const waitFor = bottomSheetInternal.waitFor;
  const simultaneousHandlers = bottomSheetInternal.simultaneousHandlers;
  const obj2 = activeOffsetX(failOffsetX[8]);
  const handlePanGestureHandler = obj2.useBottomSheetGestureHandlers().handlePanGestureHandler;
  const items = [activeOffsetX, activeOffsetY, failOffsetX, failOffsetY, waitFor, simultaneousHandlers, handlePanGestureHandler];
  const memo = waitFor.useMemo(() => {
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const result = PanResult.shouldCancelWhenOutside(false);
    const runOnJSResult = result.runOnJS(false);
    const onStartResult = runOnJSResult.onStart(handlePanGestureHandler.handleOnStart);
    const onChangeResult = onStartResult.onChange(handlePanGestureHandler.handleOnChange);
    const onEndResult = onChangeResult.onEnd(handlePanGestureHandler.handleOnEnd);
    const onFinalizeResult = onEndResult.onFinalize(handlePanGestureHandler.handleOnFinalize);
    let result1 = onFinalizeResult;
    if (null != waitFor) {
      result1 = onFinalizeResult.requireExternalGestureToFail(tmp);
    }
    let result2 = result1;
    if (null != simultaneousHandlers) {
      result2 = result1.simultaneousWithExternalGesture(tmp2);
    }
    let activeOffsetXResult = result2;
    if (null != activeOffsetX) {
      activeOffsetXResult = result2.activeOffsetX(tmp3);
    }
    let activeOffsetYResult = activeOffsetXResult;
    if (null != activeOffsetY) {
      activeOffsetYResult = activeOffsetXResult.activeOffsetY(tmp4);
    }
    let failOffsetXResult = activeOffsetYResult;
    if (null != failOffsetX) {
      failOffsetXResult = activeOffsetYResult.failOffsetX(tmp5);
    }
    let failOffsetYResult = failOffsetXResult;
    if (null != failOffsetY) {
      failOffsetYResult = failOffsetXResult.failOffsetY(tmp6);
    }
    return failOffsetYResult;
  }, items);
  const obj3 = { gesture: memo, children: closure_16(handlePanGestureHandler, { style, children }) };
  const GestureDetector = activeOffsetX(failOffsetX[12]).GestureDetector;
  return closure_16(GestureDetector, obj3);
}
function StartHeightLimitedScrollView(arg0) {
  let hasStartSnapPoint;
  let items;
  let startHeight;
  let style;
  ({ hasStartSnapPoint, startHeight, style } = arg0);
  const merged = Object.assign(arg0, Object.assign({ hasStartSnapPoint: 0, startHeight: 0, style: 0 }));
  const obj = { style: items };
  const tmp2 = useStartHeightContentMaxHeight({ hasStartSnapPoint, startHeight });
  const BottomSheetScrollView = BottomSheetModal.BottomSheetScrollView;
  const merged1 = Object.assign(merged);
  items = [style, { maxHeight: tmp2 }];
  return authStore3(BottomSheetScrollView, obj);
}
function Background(arg0) {
  const obj = {};
  const merged = Object.assign(arg0);
  return authStore3(metroRequire, obj);
}
function GradientBackground(arg0) {
  let obj2;
  const obj = { children: authStore3(metroRequire, obj2) };
  const tmp = closure_18(false);
  const merged = Object.assign(arg0);
  obj2 = { style: tmp.backgroundOverlay };
  return authStore3(metroRequire, obj);
}
function BorderGradientBackground(borderGradient) {
  let items;
  let items1;
  borderGradient = borderGradient.borderGradient;
  const merged = Object.assign(borderGradient, Object.assign({ borderGradient: 0 }));
  const tmp2 = closure_18(false);
  let flattenResult = hasOwnProperty.flatten(merged.style);
  if (flattenResult == null) {
    flattenResult = {};
  }
  const backgroundColor = flattenResult.backgroundColor;
  const obj = { children: items };
  const merged1 = Object.assign(merged);
  const obj2 = { style: tmp2.gradient, start: ConstantsIOS.VerticalGradient.START, end: ConstantsIOS.VerticalGradient.END, colors: borderGradient };
  const tmp4 = LinearGradientDefault;
  items = [authStore3(tmp4, obj2), ];
  const obj3 = { style: items1 };
  items1 = [tmp2.gradientInnerFill, { backgroundColor }];
  items[1] = authStore3(metroRequire, obj3);
  return authStore4(metroRequire, obj);
}
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
({ ACTION_SHEET_START_HEIGHT_RATIO: metroImportDefault, ACTION_SHEET_MAX_WIDTH: metroImportAll, ACTION_SHEET_SPRING_CONFIG: c9, ACTION_SHEET_SPRING_CONFIG_REDUCED_MOTION: c10, ACTION_SHEET_GRADIENT_BORDER_WIDTH: unpackModuleId, ACTION_SHEET_GRADIENT_BORDER_RADIUS: closure_12, ACTION_SHEET_BORDER_RADIUS: map1, ACTION_SHEET_INNER_BORDER_RADIUS: closure_14, ACTION_SHEET_MINIMUM_BOTTOM_PADDING: closure_15 } = ActionSheetConstants);
({ jsx: closure_16, jsxs: closure_17 } = Fragment);
let closure_18 = createStyles.createStyles((arg0) => {
  let num2;
  let obj4;
  let obj5;
  let obj8;
  let rect;
  let str;
  let str2;
  let tmp6;
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  const obj = { background: { overflow: "hidden", borderTopLeftRadius: borderTopRightRadius, borderTopRightRadius, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND }, wrapper: { overflow: "hidden", flex: 1 }, wrapperWithBorder: { overflow: "hidden", marginTop: marginHorizontal, marginHorizontal, borderTopLeftRadius: borderTopRightRadius, borderTopRightRadius, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND }, content: obj4, gradient: obj5, gradientInnerFill: rect, handleIndicator: { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG }, backgroundOverlay: obj8, header: { marginBottom: 16 }, draggableHeader: { paddingBottom: nativeDefault.space.PX_16 }, body: { flex: 1 } };
  ({ overflow: "hidden", borderTopLeftRadius: borderTopRightRadius, borderTopRightRadius, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND });
  let tmp5;
  ({ overflow: "hidden", marginTop: marginHorizontal, marginHorizontal, borderTopLeftRadius: borderTopRightRadius, borderTopRightRadius, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND });
  if (arg0) {
    tmp5 = tmp;
  }
  obj4 = { borderTopLeftRadius: tmp5, borderTopRightRadius: tmp6, overflow: str, marginBottom: num2, flex: 1 };
  tmp6 = undefined;
  if (arg0) {
    tmp6 = tmp;
  }
  str = undefined;
  if (arg0) {
    str = "hidden";
  }
  num2 = 0;
  if (!flag) {
    num2 = num;
  }
  obj5 = { overflow: str2, borderTopLeftRadius: borderTopRightRadius, borderTopRightRadius };
  const merged = Object.assign(hasOwnProperty.absoluteFillObject);
  str2 = undefined;
  const obj6 = PlatformUtils;
  const tmp7 = hasOwnProperty;
  if (obj6.isIOS()) {
    str2 = "hidden";
  }
  rect = { position: "absolute", top: tmp4, left: tmp4, right: tmp4, bottom: 0, borderTopLeftRadius: borderTopRightRadius, borderTopRightRadius };
  obj8 = { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_GRADIENT_BACKGROUND_DEFAULT };
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG });
  const merged1 = Object.assign(tmp7.absoluteFillObject);
  ({ paddingBottom: nativeDefault.space.PX_16 });
  return obj;
});
let closure_19 = { code: "(function BottomSheetNativeTsx1(){let[animatedIndex,START_SNAP_POINT_INDEX_THRESHOLD]=this.__closure;return animatedIndex.get()<START_SNAP_POINT_INDEX_THRESHOLD;})" };
let closure_20 = { code: "(function BottomSheetNativeTsx2(isAtStart,wasAtStart){let[scheduleOnRN,setIsAtStartSnapPoint]=this.__closure;if(isAtStart!==wasAtStart){scheduleOnRN(setIsAtStartSnapPoint,isAtStart);}})" };
let closure_21 = { code: "(function BottomSheetNativeTsx3(){let[animatedHandleHeight]=this.__closure;return Math.max(animatedHandleHeight.get(),0);})" };
let closure_22 = { code: "(function BottomSheetNativeTsx4(height,previousHeight){let[scheduleOnRN,setHandleHeight]=this.__closure;if(height!==previousHeight){scheduleOnRN(setHandleHeight,height);}})" };
function ContentSizeBottomSheetInner(windowDimensions) {
  let _undefined;
  let c8;
  let children;
  let followWindowHeight;
  let hasEverExpanded;
  let keyboardShouldPersistTaps;
  let maxDynamicContentSize;
  let ref;
  let scrollViewStyle;
  let scrollableAtStartHeight;
  let startExpanded;
  let startHeight;
  let tmp13;
  let tmp20Result;
  let wrapperStyle;
  ({ startHeight, hasEverExpanded } = windowDimensions);
  let height = windowDimensions.windowDimensions.height;
  ({ scrollViewStyle, startExpanded } = windowDimensions);
  const onChange = windowDimensions.onChange;
  const onExpand = windowDimensions.onExpand;
  ({ keyboardShouldPersistTaps, maxDynamicContentSize, followWindowHeight } = windowDimensions);
  ({ wrapperStyle, children, scrollableAtStartHeight, ref } = windowDimensions);
  const merged = Object.assign(windowDimensions, Object.assign({ startHeight: 0, hasEverExpanded: 0, windowDimensions: 0, wrapperStyle: 0, scrollViewStyle: 0, startExpanded: 0, onChange: 0, onExpand: 0, keyboardShouldPersistTaps: 0, children: 0, maxDynamicContentSize: 0, followWindowHeight: 0, scrollableAtStartHeight: 0, ref: 0 }));
  startHeight = undefined;
  let first1;
  let closure_7;
  c8 = undefined;
  let droppedStartHeight;
  let tmp2 = onChange;
  let tmp4 = startExpanded;
  const top = onChange(onExpand[13])().top;
  let obj = startExpanded(onExpand[14]);
  const isScreenReaderEnabled = obj.useIsScreenReaderEnabled();
  if (startHeight == null) {
    startHeight = height * closure_7;
  }
  let obj2 = isScreenReaderEnabled;
  startHeight = followWindowHeight(isScreenReaderEnabled.useState(startHeight), 1)[0];
  let tmp9 = isScreenReaderEnabled;
  const useState = obj2.useState;
  if (!isScreenReaderEnabled) {
    tmp9 = true === startExpanded;
  }
  const tmp7Result = followWindowHeight(useState(tmp9), 2);
  first1 = tmp7Result[0];
  closure_7 = tmp7Result[1];
  [tmp13, c8] = followWindowHeight(obj2.useState({ contentHeight: null, droppedStartHeight: null }), 2);
  const items = [isScreenReaderEnabled];
  followWindowHeight(obj2.useState({ contentHeight: null, droppedStartHeight: null }), 2);
  const effect = obj2.useEffect(() => {
    const tmp = isScreenReaderEnabled;
    if (tmp) {
      closure_7(true);
    }
  }, items);
  let obj3 = { startHeight };
  const resolveDroppedStartHeight = tmp4(tmp3[10]).resolveDroppedStartHeight;
  tmp4(onExpand[10]);
  const merged1 = Object.assign(tmp13);
  droppedStartHeight = resolveDroppedStartHeight(obj3);
  const items1 = [startHeight, droppedStartHeight, first1, startExpanded];
  const memo = obj2.useMemo(() => {
    let tmp2;
    const obj = { startHeight, droppedStartHeight, forceFullHeight: tmp2 };
    tmp2 = first1;
    const getContentSizeSnapPoints = BottomSheetSnapPoints.getContentSizeSnapPoints;
    BottomSheetSnapPoints;
    if (!first1) {
      tmp2 = true === startExpanded;
    }
    return getContentSizeSnapPoints(obj);
  }, items1);
  const items2 = [followWindowHeight, startHeight];
  const items3 = [onChange, onExpand];
  const callback = obj2.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    let tmp = _undefined((droppedStartHeight) => {
      let tmp = droppedStartHeight;
      const obj = BottomSheetSnapPoints;
      const obj2 = { droppedStartHeight: droppedStartHeight.droppedStartHeight, contentHeight: height, startHeight };
      droppedStartHeight = obj.resolveDroppedStartHeight(obj2);
      let tmp4 = null;
      const tmp2 = height;
      if (followWindowHeight) {
        tmp4 = tmp2;
      }
      if (tmp.contentHeight !== tmp4) {
        tmp = { contentHeight: tmp4, droppedStartHeight };
        const obj3 = { contentHeight: tmp4, droppedStartHeight };
      }
      return tmp;
    });
  }, items2);
  const callback1 = obj2.useCallback((arg0, arg1, arg2) => {
    if (onChange != null) {
      tmp(arg0, arg1, arg2);
    }
    if (0 === arg0) {
      if (onExpand != null) {
        tmp5();
      }
    }
  }, items3);
  const tmp21 = closure_16(first1, { onLayout: callback, style: wrapperStyle, children });
  const obj4 = { enableDynamicSizing: true, snapPoints: memo, maxDynamicContentSize, ref, onChange: callback1, children: tmp20Result };
  const tmp2Result = tmp2(onExpand[8]);
  const merged2 = Object.assign(merged);
  if (maxDynamicContentSize == null) {
    maxDynamicContentSize = height - tmp4(tmp3[15]).NAV_BAR_HEIGHT_MULTILINE - top;
  }
  if (scrollableAtStartHeight) {
    const obj5 = { hasStartSnapPoint: memo.length > 0, startHeight, bounces: false, keyboardShouldPersistTaps, style: scrollViewStyle, children: tmp21 };
    tmp20Result = tmp20(StartHeightLimitedScrollView, obj5);
  } else {
    const obj6 = { bounces: false, keyboardShouldPersistTaps, style: scrollViewStyle, children: tmp21 };
    tmp20Result = tmp20(tmp4(tmp3[8]).BottomSheetScrollView, obj6);
  }
  return closure_16(tmp2Result, obj4);
}
function ScrollableBottomSheetInner(windowDimensions) {
  let children;
  let contentHeight;
  let extraContent;
  let followWindowHeight;
  let hasEverExpanded;
  let items2;
  let items3;
  let maxHeight;
  let onChange;
  let ref;
  let scrollableAtStartHeight;
  let startHeight;
  let tmp9Result;
  let wrapperStyle;
  ({ startHeight, contentHeight, maxHeight, hasEverExpanded } = windowDimensions);
  const height = windowDimensions.windowDimensions.height;
  ({ wrapperStyle, onChange } = windowDimensions);
  const onExpand = windowDimensions.onExpand;
  ({ children, followWindowHeight, scrollableAtStartHeight } = windowDimensions);
  const startExpanded = windowDimensions.startExpanded;
  ({ extraContent, ref } = windowDimensions);
  const merged = Object.assign(windowDimensions, Object.assign({ startHeight: 0, contentHeight: 0, maxHeight: 0, hasEverExpanded: 0, windowDimensions: 0, wrapperStyle: 0, onChange: 0, onExpand: 0, children: 0, extraContent: 0, followWindowHeight: 0, scrollableAtStartHeight: 0, startExpanded: 0, ref: 0 }));
  startHeight = undefined;
  maxHeight = undefined;
  let c8;
  const top = onChange(onExpand[13])().top;
  let obj = hasEverExpanded(onExpand[14]);
  const isScreenReaderEnabled = obj.useIsScreenReaderEnabled();
  const tmp2 = onChange;
  const tmp4 = hasEverExpanded;
  if (startHeight == null) {
    startHeight = height * maxHeight;
  }
  if (maxHeight == null) {
    maxHeight = contentHeight;
  }
  if (maxHeight == null) {
    maxHeight = height - tmp4(tmp3[15]).NAV_BAR_HEIGHT_MULTILINE - top;
  }
  const items = [startHeight, maxHeight, isScreenReaderEnabled, startExpanded, hasEverExpanded, scrollableAtStartHeight];
  const memo = startExpanded.useMemo(() => {
    const obj = BottomSheetSnapPoints;
    const obj2 = { startHeight, maxHeight, isScreenReaderEnabled, startExpanded: true === startExpanded, hasEverExpanded: true === hasEverExpanded, keepsStartHeightAfterExpanding: scrollableAtStartHeight };
    return obj.getScrollableSnapPoints(obj2);
  }, items);
  const diff = memo.length - 1;
  c8 = diff;
  const items1 = [onChange, onExpand, diff];
  const callback = startExpanded.useCallback((arg0, arg1, arg2) => {
    if (onChange != null) {
      tmp(arg0, arg1, arg2);
    }
    if (arg0 === c8) {
      if (onExpand != null) {
        tmp5();
      }
    }
  }, items1);
  if (scrollableAtStartHeight) {
    let obj2 = { hasStartSnapPoint: memo.length > 1, startHeight, fullHeight: maxHeight, style: wrapperStyle, children };
    tmp9Result = tmp9(StartHeightLimitedView, obj2);
  } else {
    const obj3 = { style: items2, children };
    items2 = [wrapperStyle, ];
    const obj4 = { maxHeight };
    items2[1] = obj4;
    tmp9Result = tmp9(startHeight, obj3);
  }
  const obj5 = { ref, enableDynamicSizing: false, contentHeight, snapPoints: memo, onChange: callback, children: items3 };
  const tmp2Result = tmp2(onExpand[8]);
  const merged1 = Object.assign(merged);
  items3 = [tmp9Result, extraContent];
  return closure_17(tmp2Result, obj5);
}
let closure_32 = { code: "(function BottomSheetNativeTsx5(){let[animatedIndex]=this.__closure;return animatedIndex.get()<=-1;})" };
let closure_33 = { code: "(function BottomSheetNativeTsx6(){let[animatedIsVisuallyClosed]=this.__closure;return animatedIsVisuallyClosed.get();})" };
let closure_34 = { code: "(function BottomSheetNativeTsx7(isVisuallyClosed){let[transitionState,scheduleOnRN,onLeave]=this.__closure;if(isVisuallyClosed&&transitionState==='exiting'){scheduleOnRN(onLeave);}})" };
let result = size.fileFinishedImporting("design/components/Sheet/native/BottomSheet.native.tsx");

export function useBottomSheetContainerStyle(width) {
  width = width.width;
  const rect = useSafeAreaInsetsDefault();
  const left = rect.left;
  const right = rect.right;
  const result = Math.max(width - metroImportAll, 0) / 2;
  let c2 = result;
  const items = [result, left, right];
  return react.useMemo(() => {
    const obj = { marginLeft: Math.max(c2, left), marginRight: Math.max(c2, right) };
    return obj;
  }, items);
}
export function useBottomSheetWidth() {
  const tmp = useWindowDimensionsDefault({ ignoreKeyboard: true });
  const width = tmp.width;
  const rect = useSafeAreaInsetsDefault();
  const left = rect.left;
  const right = rect.right;
  const result = Math.max(width - metroImportAll, 0) / 2;
  let c2 = result;
  const items = [result, left, right];
  const memo = react.useMemo(() => {
    const obj = { marginLeft: Math.max(c2, left), marginRight: Math.max(c2, right) };
    return obj;
  }, items);
  return tmp.width - memo.marginLeft - memo.marginRight;
}
export function useBottomSheetBottomInset() {
  const bound = Math.max(useSafeAreaInsetsDefault().bottom, closure_15);
  let num = 0;
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    num = 4;
  }
  return bound + num;
}
export function BottomSheet(scrollable) {
  let _undefined;
  let backgroundStyles;
  let bodyStyles;
  let c12;
  let children;
  let containerHeight;
  let contentHeight;
  let contentStyles;
  let extraContent;
  let handleComponent;
  let handleDisabled;
  let header;
  let items15;
  let items16;
  let items17;
  let items18;
  let items19;
  let items20;
  let keyboardShouldPersistTaps;
  let maxHeight;
  let obj10;
  let ref;
  let resyncOnRotation;
  let showGradient;
  let simultaneousHandlers;
  let startExpanded;
  let startHeight;
  let str;
  let tmp11;
  let tmp20;
  let tmp21;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp44;
  let tmp6Result14;
  let waitFor;
  let flag = scrollable.scrollable;
  if (flag === undefined) {
    flag = false;
  }
  ({ startExpanded, startHeight, maxHeight, containerHeight } = scrollable);
  if (startExpanded === undefined) {
    startExpanded = false;
  }
  const backdropOpacity = scrollable.backdropOpacity;
  const backdropChildren = scrollable.backdropChildren;
  ({ header, handleComponent, handleDisabled } = scrollable);
  if (handleDisabled === undefined) {
    handleDisabled = false;
  }
  const dismissAccessibilityLabel = scrollable.dismissAccessibilityLabel;
  const footer = scrollable.footer;
  const onExpand = scrollable.onExpand;
  const onDismiss = scrollable.onDismiss;
  const borderGradient = scrollable.borderGradient;
  ({ showGradient, resyncOnRotation, keyboardShouldPersistTaps, children, backgroundStyles, contentStyles, bodyStyles, extraContent, contentHeight } = scrollable);
  if (resyncOnRotation === undefined) {
    resyncOnRotation = false;
  }
  let flag2 = scrollable.scrollableAtStartHeight;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ simultaneousHandlers, waitFor, ref } = scrollable);
  let merged = Object.assign(scrollable, Object.assign({ scrollable: 0, startHeight: 0, maxHeight: 0, containerHeight: 0, startExpanded: 0, backdropOpacity: 0, backdropChildren: 0, header: 0, handleComponent: 0, handleDisabled: 0, dismissAccessibilityLabel: 0, footer: 0, onExpand: 0, onDismiss: 0, keyboardShouldPersistTaps: 0, children: 0, backgroundStyles: 0, contentStyles: 0, bodyStyles: 0, borderGradient: 0, showGradient: 0, extraContent: 0, contentHeight: 0, resyncOnRotation: 0, scrollableAtStartHeight: 0, simultaneousHandlers: 0, waitFor: 0, ref: 0 }));
  let ref1;
  c12 = undefined;
  let ref2;
  ref = undefined;
  let obj = onExpand;
  let tmp2 = backdropChildren;
  const context = onExpand.useContext(backdropChildren(dismissAccessibilityLabel[19]));
  const transitionState = context.transitionState;
  const close = context.close;
  const onLeave = context.onLeave;
  const registerDismissHandler = context.registerDismissHandler;
  const top = backdropChildren(dismissAccessibilityLabel[13])().top;
  const bound = Math.max(backdropChildren(dismissAccessibilityLabel[13])().bottom, closure_15);
  let obj2 = backdropOpacity(dismissAccessibilityLabel[7]);
  let num = 0;
  if (obj2.isAndroid()) {
    num = 4;
  }
  const tmp7 = closure_18(handleDisabled, bound + num, flag);
  ref1 = obj.useRef(null);
  const tmp6Result = backdropOpacity(dismissAccessibilityLabel[20]);
  const windowHeightClassifier = tmp6Result.useWindowHeightClassifier();
  if (!startExpanded) {
    startExpanded = windowHeightClassifier === tmp6(tmp3[20]).WindowHeightClassifier.COMPACT;
  }
  [tmp11, c12] = footer(obj.useState(false), 2);
  footer(obj.useState(false), 2);
  ref2 = obj.useRef(false);
  ref = obj.useRef(true);
  let items = [onDismiss, registerDismissHandler];
  const tmp13 = obj.useContext(backdropOpacity(dismissAccessibilityLabel[21]).AccessibilityPreferencesContext).reducedMotion.enabled ? registerDismissHandler : onLeave;
  const layoutEffect = obj.useLayoutEffect(() => {
    registerDismissHandler(onDismiss);
  }, items);
  const tmp6Result8 = backdropOpacity(dismissAccessibilityLabel[22]);
  const bottomSheetImperativeHandle = tmp6Result8.useBottomSheetImperativeHandle(ref, ref1);
  let items1 = [transitionState, close];
  const effect = obj.useEffect(() => {
    let current = "exiting" !== transitionState;
    const tmp = transitionState;
    if (!current) {
      current = ref2.current;
    }
    if (!current) {
      ref.current = false;
      const current2 = ref1.current;
      if (current2 != null) {
        current2.forceClose();
      }
    }
    const current3 = "visible" === tmp && ref2.current;
    if (current3) {
      close();
    }
  }, items1);
  const tmp6Result9 = backdropOpacity(dismissAccessibilityLabel[23]);
  const unmountEffect = tmp6Result9.useUnmountEffect(() => {
    if (ref.current) {
      if (onDismiss != null) {
        tmp();
      }
    }
    onLeave();
  });
  const items2 = [close];
  const items3 = [onExpand];
  const callback = obj.useCallback((arg0, arg1, arg2, arg3, arg4) => {
    if (arg4 !== BottomSheetModal.ANIMATION_SOURCE.KEYBOARD) {
      if (-1 === arg1) {
        if (!ref2.current) {
          tmp2.current = true;
          close();
        }
      }
      const current = arg1 > -1 && ref2.current;
      if (current) {
        const current2 = ref1.current;
        if (current2 != null) {
          current2.forceClose();
        }
      }
    }
  }, items2);
  let animatedIndex = merged.animatedIndex;
  const callback1 = obj.useCallback(() => {
    _undefined(true);
    if (onExpand != null) {
      onExpand();
    }
  }, items3);
  const tmp6Result10 = backdropOpacity(dismissAccessibilityLabel[9]);
  if (animatedIndex == null) {
    animatedIndex = tmp6Result10.useSharedValue(-1);
  }
  const items4 = [closure_32, animatedIndex];
  let c0;
  [tmp20, tmp21] = items4;
  const tmp6Result11 = backdropOpacity(dismissAccessibilityLabel[9]);
  class BottomSheetNativeTsx5 {
    constructor() {
      return _undefined.get() <= -1;
    }
  }
  const items5 = [tmp21];
  BottomSheetNativeTsx5.__closure = items5;
  BottomSheetNativeTsx5.__workletHash = 3428283705849;
  BottomSheetNativeTsx5.__initData = tmp20;
  const derivedValue = tmp6Result11.useDerivedValue(BottomSheetNativeTsx5);
  const items6 = [closure_33, derivedValue];
  c0 = undefined;
  [tmp24, tmp25] = items6;
  const tmp6Result12 = backdropOpacity(dismissAccessibilityLabel[9]);
  class BottomSheetNativeTsx6 {
    constructor() {
      return _undefined.get();
    }
  }
  const items7 = [tmp25];
  BottomSheetNativeTsx6.__closure = items7;
  BottomSheetNativeTsx6.__workletHash = 9577310323975;
  BottomSheetNativeTsx6.__initData = tmp24;
  const items8 = [closure_34, transitionState, , ];
  const useAnimatedReaction = tmp6Result12.useAnimatedReaction;
  items8[2] = backdropOpacity(dismissAccessibilityLabel[11]).scheduleOnRN;
  items8[3] = onLeave;
  c0 = undefined;
  let c1;
  let c2;
  [tmp26, tmp27, tmp28, tmp29] = items8;
  class BottomSheetNativeTsx7 {
    constructor(arg0) {
      const tmp = arg0 && "exiting" === c0;
      if (tmp) {
        _undefined(c2);
      }
    }
  }
  const items9 = [tmp27, tmp28, tmp29];
  BottomSheetNativeTsx7.__closure = items9;
  BottomSheetNativeTsx7.__workletHash = 15032253266817;
  BottomSheetNativeTsx7.__initData = tmp26;
  const animatedReaction = useAnimatedReaction(BottomSheetNativeTsx6, BottomSheetNativeTsx7);
  const items10 = [dismissAccessibilityLabel];
  const items11 = [backdropOpacity, backdropChildren];
  const callback2 = obj.useCallback(() => {
    const obj = {
      accessibilityLabel: dismissAccessibilityLabel,
      onPress() {
        const current = ref.current;
        if (current != null) {
          current.close();
        }
      }
    };
    return authStore3(ActionSheetHeaderBar.ActionSheetHeaderBar, obj);
  }, items10);
  const items12 = [footer];
  const callback3 = obj.useCallback((animatedIndex) => {
    let items;
    let items1;
    const obj = { style: items, children: items1 };
    items = [hasOwnProperty.absoluteFill, animatedIndex.style];
    items1 = [, ];
    const obj2 = { animatedIndex: animatedIndex.animatedIndex, opacity: backdropOpacity };
    items1[0] = authStore3(Sheet_BottomSheetBackdrop.BottomSheetBackdrop, obj2);
    items1[1] = backdropChildren;
    return authStore4(metroRequire, obj);
  }, items11);
  const callback4 = obj.useCallback((arg0) => {
    let tmpResult;
    const obj = { children: tmpResult };
    const BottomSheetFooter = BottomSheetModal.BottomSheetFooter;
    const merged = Object.assign(arg0);
    tmpResult = footer;
    if (footer == null) {
      tmpResult = tmp(NavScrim.NavScrim, {});
    }
    return authStore3(BottomSheetFooter, obj);
  }, items12);
  const tmp34 = tmp2(dismissAccessibilityLabel[18])({ ignoreKeyboard: true });
  const width = tmp34.width;
  const rect = tmp2(tmp3[13])();
  const left = rect.left;
  const right = rect.right;
  const result = Math.max(width - close, 0) / 2;
  c2 = result;
  const items13 = [result, left, right];
  let tmp38 = flag;
  const memo = obj.useMemo(() => {
    const obj = { marginLeft: Math.max(c2, left), marginRight: Math.max(c2, right) };
    return obj;
  }, items13);
  const tmp37 = flag ? ScrollableBottomSheetInner : ContentSizeBottomSheetInner;
  if (flag) {
    tmp38 = flag2;
  }
  const obj3 = { resyncOnRotation, keepsStartHeightAfterExpanding: tmp38, isAndroid: tmp6Result14.isAndroid() };
  const isRotationResyncEnabled = tmp6(tmp3[10]).isRotationResyncEnabled;
  backdropOpacity(dismissAccessibilityLabel[10]);
  tmp6Result14 = backdropOpacity(dismissAccessibilityLabel[7]);
  let result1 = isRotationResyncEnabled(obj3);
  const tmp41 = tmp2(dismissAccessibilityLabel[27])();
  const items14 = [borderGradient];
  let callback5 = obj.useCallback((arg0) => {
    let tmp2 = null;
    if (null != borderGradient) {
      const obj = { borderGradient: tmp };
      const merged = Object.assign(arg0);
      tmp2 = authStore3(BorderGradientBackground, obj);
    }
    return tmp2;
  }, items14);
  let backgroundComponent = merged.backgroundComponent;
  if (backgroundComponent == null) {
    if (null == borderGradient) {
      callback5 = showGradient ? GradientBackground : Background;
    }
    backgroundComponent = callback5;
  }
  const obj4 = { ref: ref1, accessible: false, accessibilityRole: "none", accessibilityLabel: "", startHeight, contentHeight, maxHeight, containerHeight, startExpanded, hasEverExpanded: tmp11, windowDimensions: tmp34, followWindowHeight: result1, scrollableAtStartHeight: flag2, enableContentPanningGesture: !flag2, wrapperStyle: items15, onExpand: callback1, enablePanDownToClose: true, simultaneousHandlers, waitFor, containerStyle: memo, backgroundStyle: items16, topInset: top, keyboardBehavior: str, keyboardBlurBehavior: "restore", keyboardShouldPersistTaps, animationConfigs: tmp13, overrideReduceMotion: backdropOpacity(dismissAccessibilityLabel[9]).ReduceMotion.Never, handleIndicatorStyle: tmp7.handleIndicator, handleComponent: tmp44, backdropComponent: callback3, backgroundComponent, renderFooter: callback4, animatedIndex, onAnimate: callback, onClose: onLeave, extraContent, children: items17 };
  items15 = [tmp7.wrapper, null != borderGradient && tmp7.wrapperWithBorder];
  items16 = [tmp7.background, backgroundStyles];
  str = "interactive";
  if (flag) {
    str = "extend";
  }
  tmp44 = null;
  if (!handleDisabled) {
    if (handleComponent == null) {
      handleComponent = callback2;
    }
    tmp44 = handleComponent;
  }
  if (result1) {
    const obj5 = { bottomSheetRef: ref1, isExitingRef: ref2, isSingleSnapPointForced: tmp38 };
    result1 = closure_16(tmp6(tmp3[28]).BottomSheetRotationResync, obj5);
  }
  items17 = [result1, ];
  const obj6 = { style: items18, children: items19 };
  items18 = [tmp7.content, contentStyles];
  let tmp48 = null != header;
  const LayerScope = tmp6(tmp3[29]).LayerScope;
  if (tmp48) {
    let tmp46Result;
    const obj7 = { style: null, children: null };
    if (flag2) {
      obj7.style = tmp7.draggableHeader;
      obj7.children = header;
      tmp46Result = tmp46(DraggableHeader, obj7);
    } else {
      obj7.style = tmp7.header;
      obj7.children = header;
      tmp46Result = tmp46(tmp47, obj7);
    }
    tmp48 = tmp46Result;
  }
  items19 = [tmp48, ];
  let tmp51 = flag;
  const BottomSheetScrollRestorationContext = tmp6(tmp3[30]).BottomSheetScrollRestorationContext;
  if (flag) {
    tmp51 = flag2;
  }
  const obj8 = { children: closure_17(borderGradient, obj6) };
  const obj9 = { value: tmp51, children: closure_16(borderGradient, obj10) };
  obj10 = { style: items20, children };
  items20 = [tmp7.body, bodyStyles];
  items19[1] = closure_16(BottomSheetScrollRestorationContext, obj9);
  items17[1] = closure_16(LayerScope, obj8);
  const tmp43Result = closure_17(tmp37, obj4);
  let tmp46Result2 = tmp43Result;
  if (showGradient) {
    let tmp54 = tmp41;
    const ThemeContextProvider = tmp6(tmp3[31]).ThemeContextProvider;
    if (tmp41 == null) {
      tmp54 = null;
    }
    const obj11 = { gradient: tmp54, children: tmp43Result };
    tmp46Result2 = tmp46(ThemeContextProvider, obj11);
  }
  return tmp46Result2;
}
