// Module ID: 19237
// Function ID: 19238
// Name: MainTabsChannelScreenStack
// Dependencies: [32, 19, 17, 19238, 9195, 1071, 5185, 1082, 21, 5327, 1661, 1714, 19239, 19241, 5864, 6144, 5476, 5478, 19242, 5360, 5806, 19243, 12030, 19244, 1509, 18550, 5921, 11830, 7119, 5468, 18547, 19968, 5996, 18549, 572, 5922, 2]

// Module 19237 (MainTabsChannelScreenStack)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants2 from "Constants" /* 1082 */;
import Link from "Link" /* 1509 */;
import _mod1661 from "module_1661" /* 1661 */;
import ChannelConstants from "ChannelConstants" /* 5185 */;
import native from "native" /* 5360 */;
import useChatLayoutDefault from "useChatLayout" /* 5476 */;
import useBaseAppContainerDimensionsDefault from "useBaseAppContainerDimensions" /* 5478 */;
import ChatInputUtils from "ChatInputUtils" /* 5921 */;
import useThemeDefault from "useTheme" /* 6144 */;
import react_native from "react-native" /* 9195 */;
import MainTabsNavigatorPanelContextDefault from "MainTabsNavigatorPanelContext" /* 11830 */;
import reactDefault from "react" /* 12030 */;
import useChannelScreensFromNavigation from "useChannelScreensFromNavigation" /* 18547 */;
import MainTabsBackgroundChat from "MainTabsBackgroundChat" /* 18549 */;
import useMainTabsPanelsGestureDefault from "useMainTabsPanelsGesture" /* 18550 */;
import VisibleChannelScreenStore from "VisibleChannelScreenStore" /* 19238 */;
import navigationTTIEnabled from "navigationTTIEnabled" /* 19239 */;
import HideCoveredChannelsExperimentDefault from "HideCoveredChannelsExperiment" /* 19241 */;
import useMainTabsChannelScreenStyles from "useMainTabsChannelScreenStyles" /* 19242 */;
import StandaloneChannelScreenDefault from "StandaloneChannelScreen" /* 19244 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const _modDef1661 = _mod1661;
let _require, importDefault, navigation, num;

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
let tmp6;
let unpackModuleId;
const _mod1714 = tmp4(1714);
const react2 = tmp6(5806);
const LegacyBaseButton = tmp5(7119);
const MainTabsNavigatorPanelContext = tmp5(11830);
const ChannelScreenFrameContainer = tmp5(19243);
const ChannelScreenFrameContainerDefault = tmp(19243);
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
  const tmp6 = _mod1661;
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
  items2[1] = _mod1714.scheduleOnRN;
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
  const obj2 = require("module_1661");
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
  const tmp2Result = tmp2(5864);
  const unmountEffect = tmp2Result.useUnmountEffect(() => {
    let tmp;
    let tmp2;
    let tmp3;
    let obj = _mod1714;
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
  const tmp2Result2 = tmp2(1661);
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
let closure_26 = react.memo(function FirstChannelScreen(index) {
  let channelId;
  let containerWidth;
  let focusChatPressableComponent;
  let frame;
  let freeze;
  let guildId;
  let isDragging;
  let isNavigationTTIStackVisible;
  let items2;
  let maxWidth;
  let obj5;
  let obj6;
  let parentFreezeValue;
  let require;
  let showCreateThread;
  let str;
  let subRouteId;
  let tmp14;
  let tmpResult;
  let transitionState;
  let translateX;
  ({ guildId: require, channelId: importDefault, subRouteId: dependencyMap, showCreateThread: _slicedToArray, frame } = index);
  index = index.index;
  ({ isDragging, translateX, containerWidth } = index);
  const isActive = index.isActive;
  ({ maxWidth, transitionState } = index);
  const cleanup = index.cleanup;
  const highestFullyRenderedScreenIndex = index.highestFullyRenderedScreenIndex;
  let tmp2 = dependencyMap;
  ({ freeze, isNavigationTTIStackVisible, focusChatPressableComponent, parentFreezeValue } = index);
  const tmp3 = useThemeDefault();
  let tmp4 = closure_16();
  const isChatBesideChannelList = useChatLayoutDefault().isChatBesideChannelList;
  const width = useBaseAppContainerDimensionsDefault().width;
  let tmp5 = useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX);
  let obj = useMainTabsChannelScreenStyles;
  const items = [cleanup, transitionState];
  const mainTabsChannelScreenStyles = obj.useMainTabsChannelScreenStyles(isDragging, translateX, maxWidth, tmp5, parentFreezeValue);
  const effect = frame.useEffect(() => {
    if (transitionState === native.TransitionStates.YEETED) {
      cleanup();
    }
  }, items);
  const items1 = [mainTabsChannelScreenStyles, , ];
  let tmp10 = null;
  const View = _modDef1661.View;
  const tmp9 = closure_15;
  if (null != containerWidth) {
    let obj2 = { width: containerWidth };
    tmp10 = obj2;
  }
  items1[1] = tmp10;
  let onyxContainerStyles;
  if (tmp3 === ThemeTypes.ONYX) {
    if (!isChatBesideChannelList) {
      onyxContainerStyles = tmp4.onyxContainerStyles;
    }
  }
  const obj3 = { style: items1, children: items2 };
  items1[2] = onyxContainerStyles;
  const obj4 = { freeze, children: closure_14(tmpResult, obj5) };
  const Freeze = react2.Freeze;
  obj5 = { collapsable: false, translateX, roundCorners: null == frame, pointerEvents: str, accessibilityElementsHidden: tmp14, importantForAccessibility: "no-hide-descendants", children: closure_14(ChannelScreenNavigationTTIVisibility, obj6) };
  str = "box-only";
  tmpResult = ChannelScreenFrameContainerDefault;
  if (isActive) {
    str = "auto";
  }
  obj6 = {
    translateX,
    maxWidth,
    highestFullyRenderedScreenIndex,
    index,
    isStackVisible: isNavigationTTIStackVisible,
    alwaysVisible: null != containerWidth,
    children(isNavigationTTIVisible) {
      let obj2;
      let tmp5 = containerWidth;
      const Provider = reactDefault.Provider;
      const tmp4 = containerWidth;
      if (containerWidth == null) {
        tmp5 = width;
      }
      const obj = { value: tmp5, children: gesture(StandaloneChannelScreenDefault, obj2) };
      obj2 = { guildId: require, channelId: importDefault, subRouteId: dependencyMap, isActive, isNavigationTTIVisible, showCreateThread: _slicedToArray, isNavigationScreen: null == tmp4, frame, screenIndex: index };
      return gesture(Provider, obj);
    }
  };
  tmp14 = !isActive;
  items2 = [closure_14(Freeze, obj4), focusChatPressableComponent];
  return tmp9(View, obj3);
});
let closure_27 = { code: "(function MainTabsChannelScreenStackTsx7(){let[translateX,maxWidth]=this.__closure;return translateX.get()<maxWidth;})" };
let closure_28 = { code: "(function MainTabsChannelScreenStackTsx8(isCoveringMainChat,prev){let[index,mainTabsDisallowGesture]=this.__closure;if(isCoveringMainChat===prev)return;if(index!==1)return;mainTabsDisallowGesture.set(isCoveringMainChat);})" };
let closure_29 = react.memo(function ChannelScreen(cleanup) {
  let Provider;
  let View;
  let channelId;
  let freeze;
  let guildId;
  let index;
  let isDragging;
  let isNavigationTTIStackVisible;
  let items7;
  let maxWidth;
  let movePanel;
  let obj10;
  let obj7;
  let obj8;
  let panelGestureContext;
  let parentFreezeValue;
  let require;
  let showCreateThread;
  let subRouteId;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp22;
  let tmp24;
  let transitionState;
  let translateX;
  ({ guildId: require, channelId: importDefault, subRouteId: dependencyMap, showCreateThread: _slicedToArray, transitionState } = cleanup);
  cleanup = cleanup.cleanup;
  const isActive = cleanup.isActive;
  ({ parentFreezeValue, index } = cleanup);
  const highestFullyRenderedScreenIndex = cleanup.highestFullyRenderedScreenIndex;
  let obj5;
  let ref2;
  let tmp2 = dependencyMap;
  ({ isNavigationTTIStackVisible, freeze } = cleanup);
  let tmp = importDefault;
  const tmp5 = require;
  const tmp3 = useThemeDefault();
  const tmp4 = closure_16();
  const isChatBesideChannelList = useChatLayoutDefault().isChatBesideChannelList;
  let obj = Link;
  navigation = obj.useNavigation();
  const ref = transitionState.useRef(false);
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
  const obj3 = { canDrag: transitionState !== native.TransitionStates.YEETED, onVisibilityChange: callback, onDragStart: ChatInputUtils.dismissKeyboard, startShown: false };
  const tmp8 = useMainTabsPanelsGestureDefault;
  const tmp8Result = tmp8(obj3);
  ({ isDragging, translateX, maxWidth } = tmp8Result);
  ({ gesture, panelGestureContext, movePanel } = tmp8Result);
  const tmp10 = useIsCompletelyCovered(index, highestFullyRenderedScreenIndex, translateX);
  const disallowGesture = transitionState.useContext(MainTabsNavigatorPanelContextDefault).disallowGesture;
  const items1 = [closure_27, translateX, maxWidth];
  let c0;
  let c1;
  [tmp11, tmp12, tmp13] = items1;
  const obj4 = _mod1661;
  class MainTabsChannelScreenStackTsx7 {
    constructor() {
      return _undefined.get() < c1;
    }
  }
  const items2 = [tmp12, tmp13];
  MainTabsChannelScreenStackTsx7.__closure = items2;
  MainTabsChannelScreenStackTsx7.__workletHash = 3557207088057;
  MainTabsChannelScreenStackTsx7.__initData = tmp11;
  const items3 = [closure_28, index, disallowGesture];
  c0 = undefined;
  c1 = undefined;
  [tmp14, tmp15, tmp16] = items3;
  class MainTabsChannelScreenStackTsx8 {
    constructor(arg0, arg1) {
      const tmp = arg0 !== arg1 && 1 === c0;
      if (tmp) {
        const result = _undefined.set(arg0);
      }
    }
  }
  const items4 = [tmp15, tmp16];
  MainTabsChannelScreenStackTsx8.__closure = items4;
  MainTabsChannelScreenStackTsx8.__workletHash = 16536080514711;
  MainTabsChannelScreenStackTsx8.__initData = tmp14;
  const animatedReaction = obj4.useAnimatedReaction(MainTabsChannelScreenStackTsx7, MainTabsChannelScreenStackTsx8);
  obj5 = { cleanup, movePanel };
  ref2 = obj2.useRef(obj5);
  const effect = obj2.useEffect(() => {
    ref2.current = obj5;
  });
  const items5 = [transitionState];
  const effect1 = obj2.useEffect(() => {
    const current = ref2.current;
    const movePanel = current.movePanel;
    cleanup = current.cleanup;
    const tmp = transitionState;
    if (transitionState !== native.TransitionStates.MOUNTED) {
      if (tmp !== native.TransitionStates.ENTERED) {
        if (ref.current) {
          cleanup();
        } else {
          tmp5.current = true;
          movePanel(false, false, 0, true);
        }
      }
    }
    movePanel(true, false, 0, false);
  }, items5);
  const tmp5Result = useMainTabsChannelScreenStyles;
  const mainTabsChannelScreenStyles = tmp5Result.useMainTabsChannelScreenStyles(isDragging, translateX, maxWidth, tmp10, parentFreezeValue);
  const obj6 = { gesture, children: closure_14(Provider, obj7) };
  const GestureDetector = LegacyBaseButton.GestureDetector;
  obj7 = { value: panelGestureContext, children: tmp22(View, obj8) };
  Provider = MainTabsNavigatorPanelContext.MainTabsChannelScreenStackContext.Provider;
  const items6 = [mainTabsChannelScreenStyles, ];
  let onyxContainerStyles;
  View = _modDef1661.View;
  tmp22 = closure_15;
  if (tmp3 === ThemeTypes.ONYX) {
    if (!isChatBesideChannelList) {
      onyxContainerStyles = tmp4.onyxContainerStyles;
    }
  }
  obj8 = { style: items6, accessibilityElementsHidden: tmp24, importantForAccessibility: "no-hide-descendants", children: items7 };
  items6[1] = onyxContainerStyles;
  tmp24 = !isActive;
  const obj9 = { freeze, children: closure_14(ChannelScreenNavigationTTIVisibility, obj10) };
  obj10 = {
    translateX,
    maxWidth,
    highestFullyRenderedScreenIndex,
    index,
    isStackVisible: isNavigationTTIStackVisible,
    children(isNavigationTTIVisible) {
      const obj = { guildId: require, channelId: importDefault, subRouteId: dependencyMap, isActive, isNavigationTTIVisible, showCreateThread: _slicedToArray, isNavigationScreen: true, frame: null, screenIndex: index };
      return gesture(StandaloneChannelScreenDefault, obj);
    }
  };
  const Freeze = react2.Freeze;
  items7 = [closure_14(Freeze, obj9), closure_14(ChannelScreenFrameContainer.ChannelScreenFrameTopBorder, {})];
  return closure_14(GestureDetector, obj6);
});
let closure_31 = { code: "(function MainTabsChannelScreenStackTsx9(){let[translateX,maxWidth,savingProjectList,isDragging]=this.__closure;if(translateX.get()===maxWidth)return'hidden';return savingProjectList&&isDragging.get()?'dragging':'visible';})" };
let closure_32 = { code: "(function MainTabsChannelScreenStackTsx10(value,prev){let[scheduleOnRN,setPanelState]=this.__closure;if(value===prev)return;scheduleOnRN(setPanelState,value);})" };
const memoResult = react.memo(function MainTabsChannelScreenStack(screens) {
  let ThemeContextProvider;
  let focusChatPressableComponent;
  let obj4;
  let obj5;
  let obj6;
  let shouldFreeze;
  let tmp10;
  let tmp11;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp28;
  let tmp44;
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
  let memo;
  let closure_13;
  let sharedValue;
  let ref;
  let ref2;
  let tmp2 = screenStackVisible;
  let tmp = screenStackActive;
  const value = screens[0];
  let type;
  let tmp3 = screenStackActive(screenStackVisible[29])();
  if (value != null) {
    type = value.type;
  }
  const tmp6 = screens;
  let tmp7 = type === screens(tmp2[30]).ChannelScreenType.BACKGROUND_SAVED;
  if (tmp7) {
    tmp7 = value.channelId === memo.CONJURE_PROJECT;
  }
  let obj = translateX;
  const tmp9 = navigationTTIStackVisible(translateX.useState(() => {
    let str = "visible";
    if (translateX.get() === maxWidth) {
      str = "hidden";
    }
    return str;
  }), 2);
  [tmp10, tmp11] = tmp9;
  const items = [closure_31, translateX, maxWidth, tmp7, isDragging];
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp13, tmp14, tmp15, tmp16, tmp17] = items;
  const tmp6Result = tmp6(tmp2[10]);
  class MainTabsChannelScreenStackTsx9 {
    constructor() {
      let str = "hidden";
      if (_undefined.get() !== c1) {
        let str3 = "visible";
        if (c2) {
          str3 = "visible";
          if (_undefined2.get()) {
            str3 = "dragging";
          }
        }
        str = str3;
      }
      return str;
    }
  }
  const items1 = [tmp14, tmp15, tmp16, tmp17];
  MainTabsChannelScreenStackTsx9.__closure = items1;
  MainTabsChannelScreenStackTsx9.__workletHash = 584252512390;
  MainTabsChannelScreenStackTsx9.__initData = tmp13;
  const items2 = [closure_32, , ];
  const useAnimatedReaction = tmp6Result.useAnimatedReaction;
  items2[1] = tmp6(tmp2[11]).scheduleOnRN;
  items2[2] = tmp11;
  c0 = undefined;
  c1 = undefined;
  [tmp18, tmp19, tmp20] = items2;
  class MainTabsChannelScreenStackTsx10 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0);
      }
    }
  }
  const items3 = [tmp19, tmp20];
  MainTabsChannelScreenStackTsx10.__closure = items3;
  MainTabsChannelScreenStackTsx10.__workletHash = 12465090429960;
  MainTabsChannelScreenStackTsx10.__initData = tmp18;
  const animatedReaction = useAnimatedReaction(MainTabsChannelScreenStackTsx9, MainTabsChannelScreenStackTsx10);
  const items4 = [screens];
  memo = obj.useMemo(() => {
    const atResult = screens.at(-1);
    let type;
    if (atResult != null) {
      type = atResult.type;
    }
    let channelId = null;
    if (type === useChannelScreensFromNavigation.ChannelScreenType.DEFAULT) {
      channelId = atResult.channelId;
    }
    return channelId;
  }, items4);
  const items5 = [screenStackVisible, memo];
  const effect = obj.useEffect(() => {
    let tmp2 = null;
    const tmp = setVisibleChannelScreen;
    if (screenStackVisible) {
      tmp2 = memo;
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
  const tmp26 = tmp(tmp2[31])();
  closure_13 = tmp26;
  let obj2 = { value, shouldUpdate: tmp28 };
  tmp28 = !tmp7;
  const usePreviousWhen = tmp6(tmp2[32]).usePreviousWhen;
  tmp6(tmp2[32]);
  if (tmp7) {
    let str = "visible";
    tmp28 = "visible" !== tmp10;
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
    shouldFreeze = "hidden" === tmp10;
  }
  if (shouldFreeze) {
    shouldFreeze = null == value || value.type !== tmp6(tmp2[30]).ChannelScreenType.DEFAULT;
    const tmp31 = null == value || value.type !== tmp6(tmp2[30]).ChannelScreenType.DEFAULT;
  }
  if (shouldFreeze) {
    shouldFreeze = !screens.some((channelId) => closure_13.includes(channelId.channelId));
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
  const items8 = [screens.length, tmp26, focusChatPressableComponent, isDragging, translateX, firstScreenWidth, firstScreenFrame, maxWidth, sharedValue, screenStackActive, navigationTTIStackVisible, highestFullyRenderedScreenIndex];
  let channelId;
  const callback = obj.useCallback((arg0, channelId, transitionState, cleanup) => {
    let showCreateThread;
    let showCreateThread2;
    let tmp14;
    let tmp18;
    let tmp5;
    const NumberResult = Number(arg0);
    if (0 === NumberResult) {
      const obj = { guildId: null, channelId: null, subRouteId: null, showCreateThread: showCreateThread2, focusChatPressableComponent, index: NumberResult, transitionState, cleanup, isDragging, translateX, isActive: tmp14, isNavigationTTIStackVisible: navigationTTIStackVisible, freeze: tmp18, containerWidth: firstScreenWidth, frame: firstScreenFrame, parentFreezeValue: sharedValue, maxWidth, highestFullyRenderedScreenIndex };
      ({ guildId: obj.guildId, channelId: obj.channelId, subRouteId: obj.subRouteId, showCreateThread: showCreateThread2 } = channelId);
      if (showCreateThread2 == null) {
        showCreateThread2 = false;
      }
      tmp14 = screenStackActive && NumberResult === screens.length - 1;
      tmp18 = NumberResult < screens.length - 2 && !closure_13.includes(channelId.channelId);
      const obj2 = { screen: channelId, children: gesture(closure_26, obj, arg0) };
      gesture(closure_26, obj, arg0);
      return gesture(MainTabsBackgroundChat.BackgroundChatPortal, obj2, arg0);
    } else {
      const obj5 = { guildId: null, channelId: null, subRouteId: null, showCreateThread, index: NumberResult, transitionState, parentFreezeValue: sharedValue, cleanup, isActive: NumberResult === screens.length - 1, isNavigationTTIStackVisible: navigationTTIStackVisible, freeze: tmp5, highestFullyRenderedScreenIndex };
      ({ guildId: obj3.guildId, channelId: obj3.channelId, subRouteId: obj3.subRouteId, showCreateThread } = channelId);
      const tmp29 = gesture;
      const tmp30 = closure_29;
      if (showCreateThread == null) {
        showCreateThread = false;
      }
      tmp5 = NumberResult < screens.length - 2 && !closure_13.includes(channelId.channelId);
      return tmp29(tmp30, obj5, arg0);
    }
  }, items8);
  const useRef = obj.useRef;
  if (value != null) {
    channelId = value.channelId;
  }
  if (channelId == null) {
    channelId = null;
  }
  ref = useRef(channelId);
  ref2 = obj.useRef(null);
  let type1;
  const useEffect = obj.useEffect;
  if (value != null) {
    type1 = value.type;
  }
  const items9 = [type1, ];
  let channelId1;
  if (value != null) {
    channelId1 = value.channelId;
  }
  items9[1] = channelId1;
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
          const tmp7Result = tmp7(5476);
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
  const tmp6Result6 = tmp6(tmp2[35]);
  tmp6Result6.freezeScreenIndex(shouldFreeze, 0);
  if (shouldFreeze) {
    let showCreateThread;
    if (value != null) {
      showCreateThread = value.showCreateThread;
    }
    return null;
  }
  let tmp41 = screens;
  if (tmp7) {
    let str3 = "visible";
    tmp41 = screens;
    if ("visible" === tmp10) {
      const items10 = [previousWhen];
      tmp41 = items10;
    }
  }
  let obj3 = { freeze: shouldFreeze, children: sharedValue(highestFullyRenderedScreenIndex, obj4) };
  obj4 = { collapsable: false, style: maxWidth.absoluteFill, pointerEvents: "box-none", accessibilityElementsHidden: tmp44, importantForAccessibility: "no-hide-descendants", children: sharedValue(ThemeContextProvider, obj5) };
  tmp44 = !screenStackActive;
  const Freeze = tmp6(tmp2[20]).Freeze;
  obj5 = { gradient: tmp3, children: sharedValue(tmp6(tmp2[19]).TransitionGroup, obj6) };
  ThemeContextProvider = tmp6(tmp2[19]).ThemeContextProvider;
  obj6 = { items: tmp41, renderItem: callback, getItemKey: getKey };
  return sharedValue(Freeze, obj3);
});
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/MainTabsChannelScreenStack.tsx");

export default memoResult;
