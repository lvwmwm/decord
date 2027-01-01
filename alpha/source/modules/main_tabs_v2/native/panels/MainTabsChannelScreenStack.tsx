// Module ID: 19555
// Function ID: 19556
// Name: MainTabsChannelScreenStack
// Dependencies: [32, 19, 17, 19556, 9286, 1071, 5256, 1082, 21, 5398, 1662, 1715, 19557, 19559, 5935, 6215, 5547, 5549, 19560, 5431, 5877, 19561, 12575, 12325, 19562, 1510, 18855, 5992, 12293, 7190, 5539, 18852, 20146, 6067, 18854, 572, 5993, 2]

// Module 19555 (MainTabsChannelScreenStack)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants2 from "Constants" /* 1082 */;
import Link from "Link" /* 1510 */;
import _mod1662 from "module_1662" /* 1662 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import native from "native" /* 5431 */;
import useChatLayoutDefault from "useChatLayout" /* 5547 */;
import useBaseAppContainerDimensionsDefault from "useBaseAppContainerDimensions" /* 5549 */;
import useMountEffect from "useMountEffect" /* 5935 */;
import useThemeDefault from "useTheme" /* 6215 */;
import react_native from "react-native" /* 9286 */;
import AppChannelTransition from "AppChannelTransition" /* 12325 */;
import reactDefault from "react" /* 12575 */;
import useChannelScreensFromNavigation from "useChannelScreensFromNavigation" /* 18852 */;
import MainTabsBackgroundChat from "MainTabsBackgroundChat" /* 18854 */;
import VisibleChannelScreenStore from "VisibleChannelScreenStore" /* 19556 */;
import navigationTTIEnabled from "navigationTTIEnabled" /* 19557 */;
import HideCoveredChannelsExperimentDefault from "HideCoveredChannelsExperiment" /* 19559 */;
import StandaloneChannelScreenDefault from "StandaloneChannelScreen" /* 19562 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault, navigation;

let c10;
let c9;
let closure_14;
let closure_15;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let tmp;
let tmp4;
let tmp5;
let unpackModuleId;
const _modDef1662 = tmp(1662);
const _mod1715 = tmp4(1715);
const react2 = tmp5(5877);
const useMainTabsChannelScreenStyles = tmp5(19560);
const ChannelScreenFrameContainerDefault = tmp(19561);
function EnabledChannelScreenNavigationTTIVisibility(children) {
  let alwaysVisible;
  let highestFullyRenderedScreenIndex;
  let index;
  let isStackVisible;
  let maxWidth;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp2;
  let tmp3;
  let tmp7;
  let tmp8;
  let tmp9;
  let translateX;
  ({ translateX, maxWidth, highestFullyRenderedScreenIndex, index, isStackVisible, alwaysVisible } = children);
  if (alwaysVisible === undefined) {
    alwaysVisible = false;
  }
  alwaysVisible = undefined;
  children = children.children;
  if (alwaysVisible === undefined) {
    alwaysVisible = false;
  }
  let tmp = _slicedToArray(react.useState(() => {
    let tmp = isStackVisible && highestFullyRenderedScreenIndex.get() <= index;
    if (tmp) {
      tmp = alwaysVisible || translateX.get() < maxWidth;
      const tmp4 = alwaysVisible || translateX.get() < maxWidth;
    }
    return tmp;
  }), 2);
  [tmp2, tmp3] = tmp;
  let tmp4 = require;
  const items = [closure_17, isStackVisible, highestFullyRenderedScreenIndex, index, alwaysVisible, translateX, maxWidth];
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13] = items;
  const tmp6 = _mod1662;
  class MainTabsChannelScreenStackTsx1 {
    constructor() {
      let tmp = c0 && _undefined.get() <= c2;
      if (tmp) {
        tmp = c3 || _undefined2.get() < c5;
        const tmp4 = c3 || _undefined2.get() < c5;
      }
      return tmp;
    }
  }
  const items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13];
  MainTabsChannelScreenStackTsx1.__closure = items1;
  MainTabsChannelScreenStackTsx1.__workletHash = 1997617240646;
  MainTabsChannelScreenStackTsx1.__initData = tmp7;
  const items2 = [closure_18, , ];
  const useAnimatedReaction = tmp6.useAnimatedReaction;
  items2[1] = _mod1715.scheduleOnRN;
  items2[2] = tmp3;
  c0 = undefined;
  c1 = undefined;
  [tmp14, tmp15, tmp16] = items2;
  class MainTabsChannelScreenStackTsx2 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0);
      }
    }
  }
  const items3 = [tmp15, tmp16];
  MainTabsChannelScreenStackTsx2.__closure = items3;
  MainTabsChannelScreenStackTsx2.__workletHash = 2538011711038;
  MainTabsChannelScreenStackTsx2.__initData = tmp14;
  const animatedReaction = useAnimatedReaction(MainTabsChannelScreenStackTsx1, MainTabsChannelScreenStackTsx2);
  return children(tmp2);
}
function ChannelScreenNavigationTTIVisibility(children) {
  let childrenResult;
  const obj = navigationTTIEnabled;
  if (obj.isNavigationTTIEnabled()) {
    const obj2 = {};
    const merged = Object.assign(children);
    childrenResult = gesture(EnabledChannelScreenNavigationTTIVisibility, obj2);
  } else {
    childrenResult = children.children(false);
  }
  return childrenResult;
}
function useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX) {
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  _require = index;
  importDefault = highestFullyRenderedScreenIndex;
  let tmp = dependencyMap;
  let obj = HideCoveredChannelsExperimentDefault;
  const tmp2 = _require;
  const enabled = obj.useConfig({ location: "MainTabsChannelScreenStack" }).enabled;
  let items = [closure_21, translateX];
  let c0;
  [tmp3, tmp4] = items;
  const obj2 = require("module_1662");
  class MainTabsChannelScreenStackTsx3 {
    constructor() {
      return _undefined.get() > 0;
    }
  }
  let items1 = [tmp4];
  MainTabsChannelScreenStackTsx3.__closure = items1;
  MainTabsChannelScreenStackTsx3.__workletHash = 14030664707715;
  MainTabsChannelScreenStackTsx3.__initData = tmp3;
  const items2 = [closure_22, highestFullyRenderedScreenIndex, index];
  c0 = undefined;
  let c1;
  [tmp5, tmp6, tmp7] = items2;
  class MainTabsChannelScreenStackTsx4 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        const value = _undefined.get();
        if (arg0) {
          if (value >= c1) {
            const result = obj.set(tmp2 - 1);
          }
        } else if (value < c1) {
          const result1 = obj.set(tmp2);
        }
      }
    }
  }
  const items3 = [tmp6, tmp7];
  MainTabsChannelScreenStackTsx4.__closure = items3;
  MainTabsChannelScreenStackTsx4.__workletHash = 15152975546238;
  MainTabsChannelScreenStackTsx4.__initData = tmp5;
  const animatedReaction = obj2.useAnimatedReaction(MainTabsChannelScreenStackTsx3, MainTabsChannelScreenStackTsx4);
  const tmp2Result = tmp2(5935);
  const unmountEffect = tmp2Result.useUnmountEffect(() => {
    let tmp;
    let tmp2;
    let tmp3;
    let obj = _mod1715;
    const items = [closure_23, highestFullyRenderedScreenIndex, index];
    let c0;
    let c1;
    [tmp, tmp2, tmp3] = items;
    class MainTabsChannelScreenStackTsx5 {
      constructor() {
        obj = closure_0;
        if (closure_0.get() >= closure_1) {
          num = 1;
          result = obj.set(tmp - 1);
        }
        return;
      }
    }
    const items1 = [tmp2, tmp3];
    MainTabsChannelScreenStackTsx5.__closure = items1;
    MainTabsChannelScreenStackTsx5.__workletHash = 11869296074582;
    MainTabsChannelScreenStackTsx5.__initData = tmp;
    obj.scheduleOnUI(MainTabsChannelScreenStackTsx5);
  });
  const items4 = [closure_24, enabled, highestFullyRenderedScreenIndex, index];
  c0 = undefined;
  c1 = undefined;
  let c2;
  [tmp10, tmp11, tmp12, tmp13] = items4;
  const tmp2Result2 = tmp2(1662);
  class MainTabsChannelScreenStackTsx6 {
    constructor() {
      const tmp = c0 && _undefined.get() > c2;
      return tmp;
    }
  }
  const items5 = [tmp11, tmp12, tmp13];
  MainTabsChannelScreenStackTsx6.__closure = items5;
  MainTabsChannelScreenStackTsx6.__workletHash = 4301094108950;
  MainTabsChannelScreenStackTsx6.__initData = tmp10;
  return tmp2Result2.useDerivedValue(MainTabsChannelScreenStackTsx6);
}
function getKey(index) {
  return String(index.index);
}
({ NativeModules: hasOwnProperty, StyleSheet: metroRequire, View: metroImportDefault } = react_native2);
const setVisibleChannelScreen = VisibleChannelScreenStore.setVisibleChannelScreen;
const ONYX_BORDER_WIDTH = react_native.ONYX_BORDER_WIDTH;
({ AnalyticsObjectTypes: c9, AnalyticsObjects: c10, AnalyticsSections: unpackModuleId } = Constants);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const ThemeTypes = Constants2.ThemeTypes;
({ jsx: closure_14, jsxs: closure_15 } = Fragment);
let obj = { onyxContainerStyles: { marginTop: -ONYX_BORDER_WIDTH, marginLeft: -ONYX_BORDER_WIDTH } };
let closure_16 = createStyles.createStyles(obj);
let closure_17 = { code: "(function MainTabsChannelScreenStackTsx1(){let[isStackVisible,highestFullyRenderedScreenIndex,index,alwaysVisible,translateX,maxWidth]=this.__closure;return isStackVisible&&highestFullyRenderedScreenIndex.get()<=index&&(alwaysVisible||translateX.get()<maxWidth);})" };
let closure_18 = { code: "(function MainTabsChannelScreenStackTsx2(visible,wasVisible){let[scheduleOnRN,setIsVisible]=this.__closure;if(visible===wasVisible)return;scheduleOnRN(setIsVisible,visible);})" };
let closure_21 = { code: "(function MainTabsChannelScreenStackTsx3(){let[translateX]=this.__closure;return translateX.get()>0;})" };
let closure_22 = { code: "(function MainTabsChannelScreenStackTsx4(isVisibleBeneath,wasVisibleBeneath){let[highestFullyRenderedScreenIndex,index]=this.__closure;if(isVisibleBeneath===wasVisibleBeneath)return;if(isVisibleBeneath){if(highestFullyRenderedScreenIndex.get()>=index){highestFullyRenderedScreenIndex.set(index-1);}return;}if(highestFullyRenderedScreenIndex.get()<index){highestFullyRenderedScreenIndex.set(index);}})" };
let closure_23 = { code: "(function MainTabsChannelScreenStackTsx5(){let[highestFullyRenderedScreenIndex,index]=this.__closure;if(highestFullyRenderedScreenIndex.get()>=index){highestFullyRenderedScreenIndex.set(index-1);}})" };
let closure_24 = { code: "(function MainTabsChannelScreenStackTsx6(){let[enabled,highestFullyRenderedScreenIndex,index]=this.__closure;return enabled&&highestFullyRenderedScreenIndex.get()>index;})" };
let closure_26 = { code: "(function MainTabsChannelScreenStackTsx7(){let[maxWidth,translateX]=this.__closure;if(maxWidth<=0)return 1;return Math.max(0,Math.min(1,1-translateX.get()/maxWidth));})" };
let closure_27 = react.memo(function FirstChannelScreen(index) {
  let channelId;
  let containerWidth;
  let focusChatPressableComponent;
  let frame;
  let freeze;
  let guildId;
  let highestFullyRenderedScreenIndex;
  let isDragging;
  let isNavigationTTIStackVisible;
  let isScreenDefault;
  let items4;
  let maxWidth;
  let obj6;
  let obj7;
  let parentFreezeValue;
  let require;
  let showCreateThread;
  let str;
  let subRouteId;
  let tmp17;
  let tmp18;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmpResult;
  let transitionState;
  let translateX;
  let useZoomTransition;
  ({ guildId: require, channelId: importDefault, subRouteId: dependencyMap, showCreateThread: _slicedToArray, frame } = index);
  index = index.index;
  ({ isDragging, translateX, containerWidth } = index);
  const isActive = index.isActive;
  ({ maxWidth, transitionState } = index);
  const cleanup = index.cleanup;
  ({ highestFullyRenderedScreenIndex, useZoomTransition } = index);
  let progress;
  const tmp = importDefault;
  let tmp2 = dependencyMap;
  ({ freeze, isNavigationTTIStackVisible, focusChatPressableComponent, parentFreezeValue, isScreenDefault } = index);
  const tmp3 = useThemeDefault();
  let tmp4 = closure_16();
  const isChatBesideChannelList = useChatLayoutDefault().isChatBesideChannelList;
  const width = useBaseAppContainerDimensionsDefault().width;
  let tmp5 = require;
  let obj = _mod1662;
  const items = [closure_26, maxWidth, translateX];
  let c0;
  let c1;
  [tmp6, tmp7, tmp8] = items;
  class MainTabsChannelScreenStackTsx7 {
    constructor() {
      let num = 1;
      if (c0 > 0) {
        const _Math = Math;
        const _Math2 = Math;
        num = Math.max(0, Math.min(1, 1 - _undefined.get() / tmp));
      }
      return num;
    }
  }
  const items1 = [tmp7, tmp8];
  MainTabsChannelScreenStackTsx7.__closure = items1;
  MainTabsChannelScreenStackTsx7.__workletHash = 1748423003396;
  MainTabsChannelScreenStackTsx7.__initData = tmp6;
  progress = obj.useDerivedValue(MainTabsChannelScreenStackTsx7);
  let obj2 = { isCompletelyCovered: useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX), freezeValue: parentFreezeValue, useZoomTransition };
  const items2 = [cleanup, transitionState];
  const tmp9 = useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX);
  const tmp5Result = useMainTabsChannelScreenStyles;
  const mainTabsChannelScreenStyles = tmp5Result.useMainTabsChannelScreenStyles(isDragging, translateX, maxWidth, obj2);
  const effect = frame.useEffect(() => {
    if (transitionState === native.TransitionStates.YEETED) {
      cleanup();
    }
  }, items2);
  const items3 = [mainTabsChannelScreenStyles, , ];
  let tmp13 = null;
  const View = _modDef1662.View;
  const tmp12 = closure_15;
  if (null != containerWidth) {
    let obj3 = { width: containerWidth };
    tmp13 = obj3;
  }
  items3[1] = tmp13;
  let onyxContainerStyles;
  if (tmp3 === ThemeTypes.ONYX) {
    if (!isChatBesideChannelList) {
      if (!useZoomTransition) {
        onyxContainerStyles = tmp4.onyxContainerStyles;
      }
    }
  }
  const obj4 = { style: items3, children: items4 };
  items3[2] = onyxContainerStyles;
  const obj5 = { freeze, children: closure_14(tmpResult, obj6) };
  const Freeze = react2.Freeze;
  obj6 = { collapsable: false, translateX, roundCorners: tmp17, pointerEvents: str, accessibilityElementsHidden: tmp18, importantForAccessibility: "no-hide-descendants", children: closure_14(ChannelScreenNavigationTTIVisibility, obj7) };
  tmp17 = null == frame;
  tmpResult = ChannelScreenFrameContainerDefault;
  if (tmp17) {
    tmp17 = !useZoomTransition;
  }
  if (!useZoomTransition) {
    let str2 = "box-only";
    if (isActive) {
      str2 = "auto";
    }
    str = str2;
  } else {
    str = "none";
  }
  obj7 = {
    translateX,
    maxWidth,
    highestFullyRenderedScreenIndex,
    index,
    isStackVisible: isNavigationTTIStackVisible,
    alwaysVisible: null != containerWidth,
    children(isNavigationTTIVisible) {
      let AppChannelTransitionProvider;
      let obj2;
      let obj3;
      let tmp5 = containerWidth;
      const Provider = reactDefault.Provider;
      const tmp4 = containerWidth;
      if (containerWidth == null) {
        tmp5 = width;
      }
      const obj = { value: tmp5, children: gesture(AppChannelTransitionProvider, obj2) };
      obj2 = { progress, enabled: useZoomTransition, children: gesture(StandaloneChannelScreenDefault, obj3) };
      AppChannelTransitionProvider = AppChannelTransition.AppChannelTransitionProvider;
      obj3 = { guildId: require, channelId: importDefault, subRouteId: dependencyMap, isActive, isNavigationTTIVisible, showCreateThread: _slicedToArray, isNavigationScreen: null == tmp4, frame, screenIndex: index };
      return gesture(Provider, obj);
    }
  };
  tmp18 = !isActive;
  items4 = [closure_14(Freeze, obj5), focusChatPressableComponent];
  return tmp12(View, obj4);
});
let closure_28 = { code: "(function MainTabsChannelScreenStackTsx8(){let[maxWidth,translateX]=this.__closure;if(maxWidth<=0)return 1;return Math.max(0,Math.min(1,1-translateX.get()/maxWidth));})" };
let closure_29 = { code: "(function MainTabsChannelScreenStackTsx9(){let[translateX,maxWidth]=this.__closure;return translateX.get()<maxWidth;})" };
let closure_30 = { code: "(function MainTabsChannelScreenStackTsx10(isCoveringMainChat,prev){let[index,mainTabsDisallowGesture]=this.__closure;if(isCoveringMainChat===prev)return;if(index!==1)return;mainTabsDisallowGesture.set(isCoveringMainChat);})" };
let closure_31 = react.memo(function ChannelScreen(transitionState) {
  let Provider;
  let View;
  let channelId;
  let freeze;
  let guildId;
  let isDragging;
  let isNavigationTTIStackVisible;
  let items9;
  let maxWidth;
  let movePanel;
  let obj10;
  let obj7;
  let obj8;
  let onZoomExitChange;
  let panelGestureContext;
  let parentFreezeValue;
  let prop;
  let prop1;
  let require;
  let showCreateThread;
  let subRouteId;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp30;
  let tmp32;
  let translateX;
  ({ guildId: require, channelId } = transitionState);
  ({ subRouteId: dependencyMap, showCreateThread } = transitionState);
  transitionState = transitionState.transitionState;
  const cleanup = transitionState.cleanup;
  const isActive = transitionState.isActive;
  const index = transitionState.index;
  const highestFullyRenderedScreenIndex = transitionState.highestFullyRenderedScreenIndex;
  let progress;
  let obj4;
  let ref3;
  let tmp = channelId;
  let tmp2 = dependencyMap;
  ({ isNavigationTTIStackVisible, freeze, parentFreezeValue, onZoomExitChange } = transitionState);
  const tmp3 = channelId(6215)();
  const tmp4 = closure_16();
  const isChatBesideChannelList = channelId(5547)().isChatBesideChannelList;
  let obj = AppChannelTransition;
  const tmp6 = obj.useIsGuildAppZoomChannel(channelId, showCreateThread) && !isChatBesideChannelList;
  const enabled = tmp6;
  const tmp5Result = Link;
  navigation = tmp5Result.useNavigation();
  const ref = transitionState.useRef(false);
  const ref2 = transitionState.useRef(null);
  const items = [cleanup, navigation];
  const callback = transitionState.useCallback((arg0) => {
    const tmp = arg0;
    if (!tmp) {
      if (ref.current) {
        cleanup();
      } else {
        tmp2.current = true;
        navigation.goBack();
      }
    }
  }, items);
  const tmpResult = tmp(18855);
  const tmp10 = transitionState !== native.TransitionStates.YEETED && !tmp6;
  let obj2 = { canDrag: tmp10, onVisibilityChange: callback, onDragStart: tmp5(5992).dismissKeyboard, startShown: false, openAnimationConfig: prop, closeAnimationConfig: prop1 };
  prop = undefined;
  if (tmp6) {
    prop = tmp5(12325).APP_CHANNEL_ZOOM_OPEN_CONFIG;
  }
  prop1 = undefined;
  if (tmp6) {
    prop1 = tmp5(12325).APP_CHANNEL_ZOOM_CLOSE_CONFIG;
  }
  ({ isDragging, translateX, maxWidth, gesture, panelGestureContext, movePanel } = tmpResult(obj2));
  tmpResult(obj2);
  const items1 = [closure_28, maxWidth, translateX];
  let c0;
  let c1;
  [tmp14, tmp15, tmp16] = items1;
  const tmp5Result5 = _mod1662;
  class MainTabsChannelScreenStackTsx8 {
    constructor() {
      let num = 1;
      if (c0 > 0) {
        const _Math = Math;
        const _Math2 = Math;
        num = Math.max(0, Math.min(1, 1 - _undefined.get() / tmp));
      }
      return num;
    }
  }
  const items2 = [tmp15, tmp16];
  MainTabsChannelScreenStackTsx8.__closure = items2;
  MainTabsChannelScreenStackTsx8.__workletHash = 13907540814123;
  MainTabsChannelScreenStackTsx8.__initData = tmp14;
  progress = tmp5Result5.useDerivedValue(MainTabsChannelScreenStackTsx8);
  const tmp17 = useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX);
  const disallowGesture = obj3.useContext(tmp(12293)).disallowGesture;
  const items3 = [closure_29, translateX, maxWidth];
  c0 = undefined;
  c1 = undefined;
  [tmp18, tmp19, tmp20] = items3;
  const tmp5Result6 = _mod1662;
  class MainTabsChannelScreenStackTsx9 {
    constructor() {
      return _undefined.get() < c1;
    }
  }
  const items4 = [tmp19, tmp20];
  MainTabsChannelScreenStackTsx9.__closure = items4;
  MainTabsChannelScreenStackTsx9.__workletHash = 17539872937847;
  MainTabsChannelScreenStackTsx9.__initData = tmp18;
  const items5 = [closure_30, index, disallowGesture];
  c0 = undefined;
  c1 = undefined;
  [tmp21, tmp22, tmp23] = items5;
  class MainTabsChannelScreenStackTsx10 {
    constructor(arg0, arg1) {
      const tmp = arg0 !== arg1 && 1 === c0;
      if (tmp) {
        const result = _undefined.set(arg0);
      }
    }
  }
  const items6 = [tmp22, tmp23];
  MainTabsChannelScreenStackTsx10.__closure = items6;
  MainTabsChannelScreenStackTsx10.__workletHash = 15992250736910;
  MainTabsChannelScreenStackTsx10.__initData = tmp21;
  const animatedReaction = tmp5Result6.useAnimatedReaction(MainTabsChannelScreenStackTsx9, MainTabsChannelScreenStackTsx10);
  obj4 = { cleanup, movePanel, onZoomExitChange, useZoomTransition: tmp6, channelId };
  ref3 = obj3.useRef(obj4);
  const effect = obj3.useEffect(() => {
    ref3.current = obj4;
  });
  const items7 = [transitionState];
  const effect1 = obj3.useEffect(() => {
    let movePanel;
    let onZoomExitChange;
    let useZoomTransition;
    const current = ref3.current;
    ({ movePanel, onZoomExitChange, channelId } = current);
    ({ cleanup, useZoomTransition } = current);
    const tmp = transitionState;
    if (transitionState !== native.TransitionStates.MOUNTED) {
      if (tmp !== native.TransitionStates.ENTERED) {
        if (ref.current) {
          const current2 = ref2.current;
          if (null != current2) {
            ref2.current = null;
            if (onZoomExitChange != null) {
              onZoomExitChange(current2, false);
            }
          }
          cleanup();
        } else {
          tmp4.current = true;
          if (useZoomTransition) {
            ref2.current = channelId;
            if (onZoomExitChange != null) {
              onZoomExitChange(channelId, true);
            }
          }
          movePanel(false, false, 0, true);
        }
      }
    }
    const current3 = ref.current;
    ref.current = false;
    const current4 = ref2.current;
    if (null != current4) {
      ref2.current = null;
      if (onZoomExitChange != null) {
        onZoomExitChange(current4, false);
      }
    }
    movePanel(true, false, 0, current3);
  }, items7);
  const tmp5Result7 = useMountEffect;
  const unmountEffect = tmp5Result7.useUnmountEffect(() => {
    const current = ref2.current;
    if (null != current) {
      ref2.current = null;
      const current2 = ref3.current;
      const onZoomExitChange = current2.onZoomExitChange;
      if (onZoomExitChange != null) {
        onZoomExitChange(current, false);
      }
    }
  });
  const obj5 = { isCompletelyCovered: tmp17, freezeValue: parentFreezeValue, useZoomTransition: tmp6 };
  const tmp5Result8 = useMainTabsChannelScreenStyles;
  const mainTabsChannelScreenStyles = tmp5Result8.useMainTabsChannelScreenStyles(isDragging, translateX, maxWidth, obj5);
  const obj6 = { gesture, children: ref3(Provider, obj7) };
  const GestureDetector = tmp5(7190).GestureDetector;
  obj7 = { value: panelGestureContext, children: tmp30(View, obj8) };
  Provider = tmp5(12293).MainTabsChannelScreenStackContext.Provider;
  const items8 = [mainTabsChannelScreenStyles, ];
  let onyxContainerStyles;
  View = tmp(1662).View;
  tmp30 = closure_15;
  if (tmp3 === obj4.ONYX) {
    if (!isChatBesideChannelList) {
      if (!tmp6) {
        onyxContainerStyles = tmp4.onyxContainerStyles;
      }
    }
  }
  obj8 = { style: items8, accessibilityElementsHidden: tmp32, importantForAccessibility: "no-hide-descendants", children: items9 };
  items8[1] = onyxContainerStyles;
  tmp32 = !isActive;
  const obj9 = { freeze, children: ref3(ChannelScreenNavigationTTIVisibility, obj10) };
  obj10 = {
    translateX,
    maxWidth,
    highestFullyRenderedScreenIndex,
    index,
    isStackVisible: isNavigationTTIStackVisible,
    children(isNavigationTTIVisible) {
      let obj2;
      const obj = { progress, enabled, children: gesture(StandaloneChannelScreenDefault, obj2) };
      const AppChannelTransitionProvider = AppChannelTransition.AppChannelTransitionProvider;
      obj2 = { guildId: require, channelId, subRouteId: dependencyMap, isActive, isNavigationTTIVisible, showCreateThread, isNavigationScreen: true, frame: null, screenIndex: index };
      return gesture(AppChannelTransitionProvider, obj);
    }
  };
  const Freeze = tmp5(5877).Freeze;
  items9 = [ref3(Freeze, obj9), ];
  let tmp29Result = null;
  if (!tmp6) {
    tmp29Result = tmp29(tmp5(19561).ChannelScreenFrameTopBorder, {});
  }
  items9[1] = tmp29Result;
  return ref3(GestureDetector, obj6);
});
let closure_33 = { code: "(function MainTabsChannelScreenStackTsx11(){let[translateX,maxWidth,savingProjectList,isDragging]=this.__closure;const currentTranslateX=translateX.get();const nextPanelState=currentTranslateX===maxWidth?'hidden':savingProjectList&&isDragging.get()?'dragging':'visible';const nearEnd=maxWidth>0&&currentTranslateX>=maxWidth*0.97;return nextPanelState+\":\"+(nearEnd?'1':'0');})" };
let closure_34 = { code: "(function MainTabsChannelScreenStackTsx12(value,prev){let[scheduleOnRN,setPanelState,setIsRootZoomNearEnd]=this.__closure;if(value===prev)return;const sep=value.indexOf(':');const nextPanelState=value.slice(0,sep);const nearEnd=value.slice(sep+1)==='1';scheduleOnRN(setPanelState,nextPanelState);scheduleOnRN(setIsRootZoomNearEnd,nearEnd);})" };
const memoResult = react.memo(function MainTabsChannelScreenStack(screens) {
  let ThemeContextProvider;
  let focusChatPressableComponent;
  let obj4;
  let obj5;
  let obj6;
  let shouldFreeze;
  let str4;
  let tmp11;
  let tmp12;
  let tmp14;
  let tmp15;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp39;
  let tmp55;
  const f121635 = () => {
    const tmp2 = maxWidth > 0 && translateX.get() >= 0.97 * tmp;
    return tmp2;
  };
  screens = screens.screens;
  const screenStackActive = screens.screenStackActive;
  const screenStackVisible = screens.screenStackVisible;
  const navigationTTIStackVisible = screens.navigationTTIStackVisible;
  const translateX = screens.translateX;
  const isDragging = screens.isDragging;
  const maxWidth = screens.maxWidth;
  const highestFullyRenderedScreenIndex = screens.highestFullyRenderedScreenIndex;
  ({ shouldFreeze, focusChatPressableComponent } = screens);
  const firstScreenWidth = screens.firstScreenWidth;
  const firstScreenFrame = screens.firstScreenFrame;
  let flag = screens.useFirstScreenZoomTransition;
  if (flag === undefined) {
    flag = false;
  }
  let memo;
  let channelId;
  let first1;
  closure_16 = undefined;
  let onZoomExitChange;
  closure_18 = undefined;
  let sharedValue;
  let ref;
  let ref2;
  let tmp2 = screenStackVisible;
  let tmp = screenStackActive;
  let value = screens[0];
  let type;
  let tmp3 = screenStackActive(screenStackVisible[30])();
  if (value != null) {
    type = value.type;
  }
  const tmp6 = screens;
  let tmp7 = type === screens(tmp2[31]).ChannelScreenType.BACKGROUND_SAVED;
  if (tmp7) {
    tmp7 = value.channelId === value.CONJURE_PROJECT;
  }
  let obj = translateX;
  const tmp9 = navigationTTIStackVisible;
  const tmp10 = navigationTTIStackVisible(translateX.useState(() => {
    let str = "visible";
    if (translateX.get() === maxWidth) {
      str = "hidden";
    }
    return str;
  }), 2);
  [tmp11, tmp12] = tmp10;
  [tmp14, tmp15] = navigationTTIStackVisible(translateX.useState(f121635), 2);
  const items = [closure_33, translateX, maxWidth, tmp7, isDragging];
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp17, tmp18, tmp19, tmp20, tmp21] = items;
  const tmp13 = navigationTTIStackVisible(translateX.useState(f121635), 2);
  const tmp6Result = tmp6(tmp2[10]);
  class MainTabsChannelScreenStackTsx11 {
    constructor() {
      value = _undefined.get();
      let str = "hidden";
      if (value !== c1) {
        let str3 = "visible";
        if (c2) {
          str3 = "visible";
          if (_undefined2.get()) {
            str3 = "dragging";
          }
        }
        str = str3;
      }
      let str4 = "0";
      if (c1 > 0) {
        str4 = "0";
        if (value >= 0.97 * c1) {
          str4 = "1";
        }
      }
      return "" + str + ":" + str4;
    }
  }
  const items1 = [tmp18, tmp19, tmp20, tmp21];
  MainTabsChannelScreenStackTsx11.__closure = items1;
  MainTabsChannelScreenStackTsx11.__workletHash = 16576113434425;
  MainTabsChannelScreenStackTsx11.__initData = tmp17;
  const items2 = [closure_34, , , ];
  const useAnimatedReaction = tmp6Result.useAnimatedReaction;
  items2[1] = tmp6(tmp2[11]).scheduleOnRN;
  items2[2] = tmp12;
  items2[3] = tmp15;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp22, tmp23, tmp24, tmp25] = items2;
  class MainTabsChannelScreenStackTsx12 {
    constructor(arr, arg1) {
      if (arr !== arg1) {
        const index = arr.indexOf(":");
        const substr = arr.slice(0, index);
        const substr1 = arr.slice(index + 1);
        _undefined(c1, substr);
        _undefined(c2, "1" === substr1);
      }
    }
  }
  const items3 = [tmp23, tmp24, tmp25];
  MainTabsChannelScreenStackTsx12.__closure = items3;
  MainTabsChannelScreenStackTsx12.__workletHash = 7193382650245;
  MainTabsChannelScreenStackTsx12.__initData = tmp22;
  const animatedReaction = useAnimatedReaction(MainTabsChannelScreenStackTsx11, MainTabsChannelScreenStackTsx12);
  const items4 = [screens];
  memo = obj.useMemo(() => {
    const atResult = screens.at(-1);
    let type;
    if (atResult != null) {
      type = atResult.type;
    }
    channelId = null;
    if (type === useChannelScreensFromNavigation.ChannelScreenType.DEFAULT) {
      channelId = atResult.channelId;
    }
    return channelId;
  }, items4);
  channelId = null;
  if (shouldFreeze) {
    channelId = null;
    if (flag) {
      channelId = null;
      if (1 === screens.length) {
        let type1;
        if (value != null) {
          type1 = value.type;
        }
        channelId = null;
        if (type1 === tmp6(tmp2[31]).ChannelScreenType.BACKGROUND_SAVED) {
          channelId = value.channelId;
        }
      }
    }
  }
  let tmp30 = null;
  if (!tmp14) {
    tmp30 = channelId;
  }
  channelId = tmp30;
  const tmp9Result = tmp9(obj.useState(null), 2);
  first1 = tmp9Result[0];
  closure_16 = tmp9Result[1];
  onZoomExitChange = obj.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    const tmp = closure_16((arg0) => {
      let tmp3;
      if (closure_1) {
        tmp3 = tmp;
      } else {
        tmp3 = null;
        if (arg0 !== closure_0) {
          tmp3 = arg0;
        }
      }
      return tmp3;
    });
  }, []);
  const items5 = [screenStackVisible, memo, first1, tmp30];
  const effect = obj.useEffect(() => {
    let tmp2 = null;
    const tmp = setVisibleChannelScreen;
    if (screenStackVisible) {
      let tmp3 = first1;
      if (first1 == null) {
        tmp3 = memo;
      }
      if (tmp3 == null) {
        tmp3 = channelId;
      }
      tmp2 = tmp3;
    }
    tmp(tmp2);
  }, items5);
  const effect1 = obj.useEffect(() => () => focusChatPressableComponent(null), []);
  const items6 = [memo];
  const effect2 = obj.useEffect(() => {
    const MediaPlayerManager = isDragging.MediaPlayerManager;
    if (MediaPlayerManager != null) {
      const pauseAllMediaPlayers = MediaPlayerManager.pauseAllMediaPlayers;
      if (pauseAllMediaPlayers != null) {
        pauseAllMediaPlayers();
      }
    }
  }, items6);
  const tmp37 = tmp(tmp2[32])();
  closure_18 = tmp37;
  let obj2 = { value, shouldUpdate: tmp39 };
  tmp39 = !tmp7;
  const usePreviousWhen = tmp6(tmp2[33]).usePreviousWhen;
  tmp6(tmp2[33]);
  if (tmp7) {
    let str = "visible";
    tmp39 = "visible" !== tmp11;
  }
  const previousWhen = usePreviousWhen(obj2);
  if (tmp7) {
    let subRouteId;
    if (previousWhen != null) {
      subRouteId = previousWhen.subRouteId;
    }
    tmp7 = null != subRouteId;
  }
  if (tmp7) {
    tmp7 = previousWhen.guildId === value.guildId;
  }
  if (tmp7) {
    tmp7 = previousWhen.channelId === value.channelId;
  }
  if (shouldFreeze) {
    shouldFreeze = "hidden" === tmp11;
  }
  if (shouldFreeze) {
    shouldFreeze = null == value || value.type !== tmp6(tmp2[31]).ChannelScreenType.DEFAULT;
    const tmp42 = null == value || value.type !== tmp6(tmp2[31]).ChannelScreenType.DEFAULT;
  }
  if (shouldFreeze) {
    shouldFreeze = !screens.some((channelId) => closure_18.includes(channelId.channelId));
  }
  const tmp6Result5 = tmp6(tmp2[10]);
  sharedValue = tmp6Result5.useSharedValue(0);
  const items7 = [shouldFreeze, sharedValue];
  const effect3 = obj.useEffect(() => {
    let closure_0;
    const timeout = setTimeout(() => {
      const result = sharedValue.set(sharedValue.get() + 1);
    }, 10);
    return () => clearTimeout(closure_0);
  }, items7);
  const items8 = [screens.length, tmp37, focusChatPressableComponent, isDragging, translateX, firstScreenWidth, firstScreenFrame, maxWidth, sharedValue, screenStackActive, navigationTTIStackVisible, highestFullyRenderedScreenIndex, onZoomExitChange, flag];
  let channelId1;
  const callback1 = obj.useCallback((arg0, channelId, transitionState, cleanup) => {
    let showCreateThread;
    let showCreateThread2;
    let tmp15;
    let tmp19;
    let tmp5;
    const NumberResult = Number(arg0);
    if (0 === NumberResult) {
      const obj = { guildId: null, channelId: null, subRouteId: null, showCreateThread: showCreateThread2, focusChatPressableComponent, index: NumberResult, transitionState, cleanup, isDragging, translateX, isActive: tmp15, isNavigationTTIStackVisible: navigationTTIStackVisible, freeze: tmp19, containerWidth: firstScreenWidth, frame: firstScreenFrame, parentFreezeValue: sharedValue, maxWidth, highestFullyRenderedScreenIndex, isScreenDefault: channelId.type === useChannelScreensFromNavigation.ChannelScreenType.DEFAULT, useZoomTransition: flag };
      ({ guildId: obj.guildId, channelId: obj.channelId, subRouteId: obj.subRouteId, showCreateThread: showCreateThread2 } = channelId);
      if (showCreateThread2 == null) {
        showCreateThread2 = false;
      }
      tmp15 = screenStackActive && NumberResult === screens.length - 1;
      tmp19 = NumberResult < screens.length - 2 && !closure_18.includes(channelId.channelId);
      const obj2 = { screen: channelId, children: gesture(closure_27, obj, arg0) };
      gesture(closure_27, obj, arg0);
      return gesture(MainTabsBackgroundChat.BackgroundChatPortal, obj2, arg0);
    } else {
      const obj5 = { guildId: null, channelId: null, subRouteId: null, showCreateThread, index: NumberResult, transitionState, parentFreezeValue: sharedValue, cleanup, isActive: NumberResult === screens.length - 1, isNavigationTTIStackVisible: navigationTTIStackVisible, freeze: tmp5, highestFullyRenderedScreenIndex, onZoomExitChange };
      ({ guildId: obj3.guildId, channelId: obj3.channelId, subRouteId: obj3.subRouteId, showCreateThread } = channelId);
      const tmp31 = gesture;
      const tmp32 = closure_31;
      if (showCreateThread == null) {
        showCreateThread = false;
      }
      tmp5 = NumberResult < screens.length - 2 && !closure_18.includes(channelId.channelId);
      return tmp31(tmp32, obj5, arg0);
    }
  }, items8);
  const useRef = obj.useRef;
  if (value != null) {
    channelId1 = value.channelId;
  }
  if (channelId1 == null) {
    channelId1 = null;
  }
  ref = useRef(channelId1);
  ref2 = obj.useRef(null);
  let type2;
  const useEffect = obj.useEffect;
  if (value != null) {
    type2 = value.type;
  }
  const items9 = [type2, ];
  let channelId2;
  if (value != null) {
    channelId2 = value.channelId;
  }
  items9[1] = channelId2;
  const effect4 = useEffect(() => {
    let obj3;
    let type;
    if (first != null) {
      type = tmp.type;
    }
    const tmp3 = null != type && ref2.current !== tmp.type;
    if (tmp3) {
      ref2.current = first.type;
      if (first.channelId === ref.current) {
        let isChatLockedOpen = tmp.type !== useChannelScreensFromNavigation.ChannelScreenType.DEFAULT;
        const tmp7 = require;
        if (!isChatLockedOpen) {
          const tmp7Result = tmp7(5547);
          isChatLockedOpen = tmp7Result.getChatLayout().isChatLockedOpen;
        }
        if (!isChatLockedOpen) {
          const obj = { type: "TRY_ACK", location: obj3, channelId: first.channelId };
          obj3 = { section: unpackModuleId.CHANNEL, object: firstScreenFrame.ACK_CHANNEL_SELECT_SAME_CHANNEL_DISPATCH, objectType: firstScreenWidth.ACK_AUTOMATIC };
          const obj2 = DispatcherDefault;
          obj2.dispatch(obj);
        }
      } else {
        tmp6.current = first.channelId;
      }
    }
  }, items9);
  const tmp6Result6 = tmp6(tmp2[36]);
  tmp6Result6.freezeScreenIndex(shouldFreeze, 0);
  if (shouldFreeze) {
    let showCreateThread;
    if (value != null) {
      showCreateThread = value.showCreateThread;
    }
    return null;
  }
  let tmp52 = screens;
  if (tmp7) {
    let str3 = "visible";
    tmp52 = screens;
    if ("visible" === tmp11) {
      const items10 = [previousWhen];
      tmp52 = items10;
    }
  }
  let obj3 = { freeze: shouldFreeze, children: channelId(highestFullyRenderedScreenIndex, obj4) };
  obj4 = { collapsable: false, style: maxWidth.absoluteFill, pointerEvents: "box-none", accessibilityElementsHidden: tmp55, importantForAccessibility: str4, children: channelId(ThemeContextProvider, obj5) };
  tmp55 = !screenStackActive;
  const Freeze = tmp6(tmp2[20]).Freeze;
  str4 = "no-hide-descendants";
  obj5 = { gradient: tmp3, children: channelId(tmp6(tmp2[19]).TransitionGroup, obj6) };
  ThemeContextProvider = tmp6(tmp2[19]).ThemeContextProvider;
  obj6 = { items: tmp52, renderItem: callback1, getItemKey: getKey };
  return channelId(Freeze, obj3);
});
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/MainTabsChannelScreenStack.tsx");

export default memoResult;
