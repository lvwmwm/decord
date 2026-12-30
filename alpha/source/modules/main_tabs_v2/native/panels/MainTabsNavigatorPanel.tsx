// Module ID: 18818
// Function ID: 18819
// Name: MainTabsNavigatorPanel
// Dependencies: [32, 19, 17, 1071, 5256, 21, 3, 5398, 575, 18819, 5544, 1510, 5547, 12204, 12446, 12205, 18820, 5992, 18821, 5966, 1109, 18822, 8191, 18825, 1662, 7053, 9301, 12168, 18826, 18827, 7190, 18834, 18835, 19520, 19521, 19522, 20129, 19306, 12169, 2]

// Module 18818 (MainTabsNavigatorPanel)
import LoggerDefault from "Logger" /* 3 */;
import nativeDefault from "native" /* 575 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import transitionToChannel from "transitionToChannel" /* 5966 */;
import ChatInputUtils from "ChatInputUtils" /* 5992 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8191 */;
import useChannelScreensFromNavigation from "useChannelScreensFromNavigation" /* 18819 */;
import PanelsNavigationUtils from "PanelsNavigationUtils" /* 18820 */;
import ChannelScreenAnimatedFrameDefault from "ChannelScreenAnimatedFrame" /* 18825 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let navigation, set;

let c9;
let closure_12;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let unpackModuleId;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ View: hasOwnProperty, StyleSheet: metroRequire, Pressable: metroImportDefault } = react_native);
({ ComponentActions: metroImportAll, ME: c9 } = Constants);
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
const tmp5 = new LoggerDefault("MainTabsNavigatorPanel");
let closure_13 = tmp5;
let obj = { container: { flex: 1 }, containerBackground: obj2, tabsContainer: { flex: 1 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
let closure_14 = createStyles.createStyles(obj);
let closure_15 = { code: "(function MainTabsNavigatorPanelTsx1(){let[translateX,highestFullyRenderedScreenIndex]=this.__closure;return{opacity:translateX.get()>0&&highestFullyRenderedScreenIndex.get()<1?1:0};})" };
const memoResult = react.memo(function MainTabsNavigatorPanel(showHeaderGradient) {
  let SidebarCoachmarkOverlay;
  let c3;
  let channelId1;
  let closure_2;
  let closure_4;
  let closure_6;
  let closure_7;
  let first1;
  let first3;
  let first4;
  let flag2;
  let isChatBesideChannelList;
  let isChatLockedOpen;
  let isDragging;
  let items15;
  let items17;
  let items18;
  let items19;
  let obj10;
  let obj9;
  let ref;
  let tmp25;
  let tmp41;
  let tmp60;
  let tmp61;
  let tmp62;
  let tmp72;
  let tmp73;
  let tmp78;
  let tmp79;
  let tmp81;
  let type1;
  const f139992 = () => first4;
  let flag = showHeaderGradient.showHeaderGradient;
  if (flag === undefined) {
    flag = true;
  }
  navigation = undefined;
  isChatLockedOpen = undefined;
  let drawerWidth;
  _slicedToArray = undefined;
  react = undefined;
  first1 = undefined;
  closure_6 = undefined;
  closure_7 = undefined;
  let first2;
  let ref2;
  let handleExit;
  let isNavigatorPanelsBesideChannelList;
  let ref3;
  let logger;
  let panelGestureContext;
  let translateX;
  let movePanel;
  let maxWidth;
  let isDraggingRef;
  let obj5;
  let ref4;
  let callback4;
  let tmp = panelGestureContext();
  let tmp2 = navigation;
  const tmp3 = drawerWidth;
  let obj = navigation(drawerWidth[11]);
  navigation = obj.useNavigation();
  let tmp6 = isChatLockedOpen(drawerWidth[12])();
  ({ isChatBesideChannelList, isChatLockedOpen } = tmp6);
  let obj2 = navigation(drawerWidth[13]);
  drawerWidth = obj2.useDrawerWidth();
  const tmp8 = isChatLockedOpen(drawerWidth[14])();
  const tmp9 = isChatLockedOpen(drawerWidth[15])();
  let seam;
  if (tmp9 != null) {
    seam = tmp9.seam;
  }
  if (seam == null) {
    seam = null;
  }
  let obj3 = react;
  _slicedToArray = react.useRef(isChatLockedOpen);
  react = react.useRef(false);
  const items = [isChatLockedOpen];
  const layoutEffect = react.useLayoutEffect(() => {
    if (ref.current !== isChatLockedOpen) {
      ref.current = isChatLockedOpen;
      if (isChatLockedOpen) {
        const tmp2Result = PanelsNavigationUtils;
        const result = tmp2Result.convertPortraitToLandscapeScreens();
      } else {
        const tmp2Result2 = ChatInputUtils;
        tmp2Result2.dismissKeyboard();
        const obj2 = PanelsNavigationUtils;
        const result1 = obj2.convertLandscapeToPortraitScreens();
      }
      closure_4.current = true;
    }
  }, items);
  const arr2 = isChatLockedOpen(tmp3[9])(navigation);
  const first = arr2[0];
  let type;
  if (first != null) {
    type = first.type;
  }
  const tmp14 = type === tmp2(tmp3[9]).ChannelScreenType.DEFAULT;
  [first1, closure_6] = obj3.useState(tmp14);
  [first3, closure_7] = obj3.useState(tmp14);
  first2 = arr2[0];
  ref2 = obj3.useRef(first2);
  const items1 = [first2];
  const effect = obj3.useEffect(() => {
    ref2.current = first2;
  }, items1);
  const items2 = [navigation];
  handleExit = obj3.useCallback(() => {
    let name1;
    closure_6(false);
    const state = navigation.getState();
    let index = state.index;
    let name;
    if (state.routes[index] != null) {
      name = tmp3.name;
    }
    let num = 0;
    let num2 = 0;
    if ("channel" === name) {
      do {
        let diff = index - 1;
        let tmp6 = state.routes[diff];
        name1 = undefined;
        if (tmp6 != null) {
          name1 = tmp6.name;
        }
        num = num + 1;
        index = diff;
        num2 = num;
      } while ("channel" === name1);
    }
    if (0 < num2) {
      navigation.pop(num2);
    }
  }, items2);
  first4 = undefined;
  closure_2 = undefined;
  c3 = undefined;
  [first4, closure_2] = obj3.useState(() => {
    const obj = navigation(drawerWidth[9]);
    return obj.isActiveTabsGuilds(navigation.getState());
  });
  [tmp25, c3] = obj3.useState(f139992);
  const items3 = [navigation];
  _slicedToArray(obj3.useState(f139992), 2);
  const effect1 = obj3.useEffect(() => {
    let addListenerResult1;
    let state;
    let obj = navigation(addListenerResult1[10]);
    const rootNavigationRef = obj.getRootNavigationRef();
    let current;
    const tmp = navigation;
    const tmp2 = addListenerResult1;
    if (rootNavigationRef != null) {
      current = rootNavigationRef.current;
    }
    function handleStateChange() {
      const obj = navigation(addListenerResult1[9]);
      addListenerResult1(obj.isActiveTabsGuilds(state.getState()));
    }
    const obj2 = navigation;
    navigation = navigation.addListener("state", handleStateChange);
    let addListenerResult;
    if (current != null) {
      addListenerResult = current.addListener("state", handleStateChange);
    }
    first4 = addListenerResult;
    addListenerResult1 = undefined;
    if (current != null) {
      addListenerResult1 = current.addListener("ready", handleStateChange);
    }
    const tmpResult = tmp(tmp2[9]);
    addListenerResult1(tmpResult.isActiveTabsGuilds(obj2.getState()));
    return () => {
      state();
      if (first4 != null) {
        first4();
      }
      if (addListenerResult1 != null) {
        addListenerResult1();
      }
    };
  }, items3);
  const items4 = [first4];
  const effect2 = obj3.useEffect(() => {
    _undefined(first4);
  }, items4);
  let tmp2Result = tmp2(tmp3[18]);
  let tmp30 = isChatBesideChannelList;
  if (tmp30) {
    tmp30 = tmp25 || tmp29;
  }
  isNavigatorPanelsBesideChannelList = tmp30;
  ref3 = obj3.useRef(false);
  const items5 = [navigation, handleExit];
  const callback1 = obj3.useCallback((arg0) => {
    let channelId;
    let guildId;
    closure_6(arg0);
    closure_7(arg0);
    ref3.current = false;
    if (arg0) {
      if (null != ref2.current) {
        if ("channel" !== navigation.getState().routes[navigation.getState(navigation).index].name) {
          const obj3 = RootNavigationRef;
          const rootNavigationRef = obj3.getRootNavigationRef();
          let name;
          if (rootNavigationRef != null) {
            const state = rootNavigationRef.getState();
            if (state != null) {
              let index;
              const routes = state.routes;
              if (rootNavigationRef != null) {
                const state1 = rootNavigationRef.getState();
                if (state1 != null) {
                  index = state1.index;
                }
              }
              if (routes[index] != null) {
                name = tmp12.name;
              }
            }
          }
          if ("modal" !== name) {
            tmp3.current = true;
            ({ guildId, channelId } = tmp6.current);
            if (null != guildId) {
              if (isStaticChannelRoute(channelId)) {
                const tmp17Result = transitionToChannel;
                const result = tmp17Result.transitionToStaticChannelRoute(guildId, channelId);
              }
            }
            const tmp17Result2 = transitionToChannel;
            tmp17Result2.transitionToChannel(channelId);
          }
        }
      }
    } else {
      callback();
    }
  }, items5);
  const callback2 = obj3.useCallback((arg0) => {
    const tmp = arg0;
    if (tmp) {
      closure_7(true);
    }
  }, []);
  let tmp35 = null != first2;
  const callback3 = obj3.useCallback(() => {
    const ComponentDispatch = navigation(drawerWidth[20]).ComponentDispatch;
    ComponentDispatch.dispatch(first2.BOTTOM_CHANNEL_SCREEN_DRAG_START);
    const obj = navigation(drawerWidth[17]);
    obj.dismissKeyboard();
  }, []);
  if (tmp35) {
    tmp35 = first2.type !== tmp2(tmp3[9]).ChannelScreenType.FALLBACK_RENDERED;
  }
  logger = tmp35;
  let tmp37 = tmp30;
  const tmp5Result = isChatLockedOpen(tmp3[21]);
  if (tmp30) {
    tmp37 = isChatLockedOpen;
  }
  const first5 = arr2[0];
  const obj4 = { canDrag: !tmp37 && tmp35, onVisibilityChange: callback1, onPreMovement: callback2, onDragStart: callback3, startShown: type1 === tmp2(tmp3[9]).ChannelScreenType.DEFAULT, openWidth: tmp41, foldSeam: seam };
  type1 = undefined;
  if (first5 != null) {
    type1 = first5.type;
  }
  tmp41 = undefined;
  if (tmp30) {
    tmp41 = drawerWidth;
  }
  const tmp5ResultResult = tmp5Result(obj4);
  panelGestureContext = tmp5ResultResult.panelGestureContext;
  translateX = tmp5ResultResult.translateX;
  movePanel = tmp5ResultResult.movePanel;
  maxWidth = tmp5ResultResult.maxWidth;
  isDraggingRef = tmp5ResultResult.isDraggingRef;
  const items6 = [tmp30, drawerWidth];
  ({ gesture, isDragging } = tmp5ResultResult);
  const effect3 = obj3.useEffect(() => {
    const obj = { isNavigatorPanelsBesideChannelList, drawerWidth };
    logger.log("Chat Layout Changed", obj);
  }, items6);
  const items7 = [panelGestureContext, tmp30];
  obj5 = { handleExit, maxWidth, movePanel, screens: arr2, firstScreen: first2 };
  const memo = obj3.useMemo(() => {
    const obj = { isInMainTabs: true, isNavigatorPanelsBesideChannelList };
    const merged = Object.assign(panelGestureContext);
    return obj;
  }, items7);
  ref4 = obj3.useRef(obj5);
  const effect4 = obj3.useEffect(() => {
    ref4.current = obj5;
  });
  let type2;
  const useEffect = obj3.useEffect;
  if (first2 != null) {
    type2 = first2.type;
  }
  const items8 = [type2, translateX, isDraggingRef];
  const effect5 = useEffect(() => {
    let screens;
    if (!isDraggingRef.current) {
      const current = ref4.current;
      ({ maxWidth, movePanel } = current);
      let type;
      ({ handleExit, screens } = current);
      if (first2 != null) {
        type = first2.type;
      }
      const tmp6 = type === useChannelScreensFromNavigation.ChannelScreenType.DEFAULT;
      const tmp4 = require;
      if (screens.length >= 2) {
        let num4 = 0;
        set = translateX.set;
        if (!tmp6) {
          num4 = maxWidth;
        }
        const result = set(num4);
        closure_6(tmp6);
        closure_7(tmp6);
      } else if (tmp6) {
        if (ref3.current) {
          ref3.current = false;
          if (translateX.get() === maxWidth) {
            handleExit();
          }
        } else {
          movePanel(true, false, 0, true);
        }
      } else if (movePanel(false, false, 0, false)) {
        const tmp4Result = tmp4(5992);
        tmp4Result.dismissKeyboard();
      }
    }
  }, items8);
  let channelId;
  const useEffect2 = obj3.useEffect;
  if (first2 != null) {
    channelId = first2.channelId;
  }
  const items9 = [channelId];
  const effect21 = useEffect2(() => {
    const firstScreen = ref4.current.firstScreen;
    let type;
    if (firstScreen != null) {
      type = firstScreen.type;
    }
    if (type === useChannelScreensFromNavigation.ChannelScreenType.BACKGROUND_SAVED) {
      let guildId = firstScreen.guildId;
      const preload = ChannelActionCreatorsDefault.preload;
      ChannelActionCreatorsDefault;
      if (guildId == null) {
        guildId = React4;
      }
      preload(guildId, firstScreen.channelId);
    }
  }, items9);
  const items10 = [movePanel, tmp35];
  callback4 = obj3.useCallback(() => {
    const tmp = logger;
    if (tmp) {
      movePanel(true, false, 0, false);
    }
  }, items10);
  const items11 = [callback4, first1, isChatLockedOpen, tmp30];
  if (tmp30) {
    let tmp52;
    let tmp71Result4;
    if (isChatLockedOpen) {
      let num = 1;
      tmp52 = arr2.length <= 1;
    }
    let tmp53 = first1;
    if (!tmp53) {
      tmp53 = tmp25 && isChatLockedOpen;
    }
    const items12 = [isChatLockedOpen, tmp30, maxWidth, translateX];
    const memo1 = obj3.useMemo(() => {
      let tmp = null;
      if (isNavigatorPanelsBesideChannelList) {
        const obj = { translateX, maxWidth, isChatLockedOpen };
        tmp = unpackModuleId(ChannelScreenAnimatedFrameDefault, obj);
      }
      return tmp;
    }, items12);
    const useSharedValue = tmp2(tmp3[24]).useSharedValue;
    let num2 = 0;
    let num3 = 0;
    tmp2(tmp3[24]);
    if (translateX.get() > 0) {
      num3 = -1;
    }
    const sharedValue = useSharedValue(num3);
    const items13 = [translateX, translateX, sharedValue];
    let c0;
    let c1;
    [tmp60, tmp61, tmp62] = items13;
    const tmp2Result6 = tmp2(tmp3[24]);
    class MainTabsNavigatorPanelTsx1 {
      constructor() {
        let opacity = 0;
        if (_undefined.get() > 0) {
          opacity = 0;
          if (_undefined2.get() < 1) {
            opacity = 1;
          }
        }
        return { opacity };
      }
    }
    const items14 = [tmp61, tmp62];
    MainTabsNavigatorPanelTsx1.__closure = items14;
    let num4 = 9133325578128;
    MainTabsNavigatorPanelTsx1.__workletHash = 9133325578128;
    MainTabsNavigatorPanelTsx1.__initData = tmp60;
    const animatedStyle = tmp2Result6.useAnimatedStyle(MainTabsNavigatorPanelTsx1);
    const tmp64 = isChatLockedOpen(tmp3[25])("channel_list_scrim");
    const tmp2Result7 = tmp2(tmp3[26]);
    const isCustomThemeActive = tmp2Result7.useIsCustomThemeActive();
    const obj6 = { value: memo, children: items15 };
    const Provider = tmp5(tmp3[27]).Provider;
    let tmp68Result = null;
    const tmp2Result8 = tmp2(tmp3[28]);
    if (tmp2Result8.isJankScreenReportingEnabled()) {
      const obj7 = { translateX, maxWidth, channelId: channelId1, showCreateThread: flag2 };
      channelId1 = undefined;
      const tmp5Result4 = isChatLockedOpen(tmp3[29]);
      const tmp68 = isNavigatorPanelsBesideChannelList;
      if (first2 != null) {
        channelId1 = first2.channelId;
      }
      flag2 = undefined;
      if (first2 != null) {
        flag2 = first2.showCreateThread;
      }
      if (flag2 == null) {
        flag2 = false;
      }
      tmp68Result = tmp68(tmp5Result4, obj7);
    }
    items15 = [tmp68Result, ];
    const items16 = [tmp.container, ];
    let containerBackground = !isCustomThemeActive;
    const obj8 = { gesture, children: isNavigatorPanelsBesideChannelList(tmp72, obj9) };
    const GestureDetector = tmp2(tmp3[30]).GestureDetector;
    tmp72 = first1;
    if (!isCustomThemeActive) {
      containerBackground = tmp.containerBackground;
    }
    items16[1] = containerBackground;
    obj9 = { style: items16, collapsable: false, children: ref3(SidebarCoachmarkOverlay, obj10) };
    SidebarCoachmarkOverlay = tmp2(tmp3[31]).SidebarCoachmarkOverlay;
    const obj11 = { style: items17, accessibilityElementsHidden: tmp73, importantForAccessibility: str2, children: items18 };
    items17 = [tmp.tabsContainer, animatedStyle];
    obj10 = { enabled: tmp25, children: items19 };
    tmp73 = !tmp52;
    const View = tmp5(tmp3[24]).View;
    items18 = [isNavigatorPanelsBesideChannelList(tmp5(tmp3[32]), {}), ];
    let tmp71Result;
    if (tmp64) {
      const obj12 = { translateX, maxWidth };
      tmp71Result = tmp71(tmp2(tmp3[33]).MainTabsContentScrim, obj12);
    }
    items18[1] = tmp71Result;
    items19 = [ref3(View, obj11), , , , ];
    let tmp71Result3 = null;
    if (flag) {
      tmp71Result3 = tmp71(tmp5(tmp3[34]), {});
    }
    items19[1] = tmp71Result3;
    if (arr2.length > 0) {
      const obj13 = { screens: arr2, screenStackActive: tmp53, screenStackVisible: tmp78, navigationTTIStackVisible: tmp53, translateX, isDragging, maxWidth, highestFullyRenderedScreenIndex: sharedValue, shouldFreeze: !tmp30, focusChatPressableComponent: tmp51, firstScreenWidth: tmp79, firstScreenFrame: memo1 };
      tmp78 = tmp53;
      const tmp5Result5 = isChatLockedOpen(tmp3[35]);
      if (!tmp53) {
        tmp78 = tmp30;
      }
      if (!tmp53) {
        tmp53 = first3;
      }
      tmp79 = undefined;
      if (tmp30) {
        if (isChatLockedOpen) {
          tmp79 = tmp8;
        }
      }
      tmp71Result4 = tmp71(tmp5Result5, obj13);
    } else {
      tmp71Result4 = null;
      if (tmp30) {
        tmp71Result4 = null;
        if (isChatLockedOpen) {
          const obj14 = { children: isNavigatorPanelsBesideChannelList(isChatLockedOpen(tmp3[36]), {}) };
          const BackgroundChatPortal = tmp2(tmp3[18]).BackgroundChatPortal;
          tmp71Result4 = tmp71(BackgroundChatPortal, obj14);
        }
      }
    }
    items19[2] = tmp71Result4;
    items19[3] = isNavigatorPanelsBesideChannelList(isChatLockedOpen(tmp3[37]), { placement: "main-tabs" });
    const obj15 = { placement: "main-tabs", isChannelOpen: first1, activeChannelId: tmp81 };
    tmp81 = undefined;
    const tmp5Result6 = isChatLockedOpen(tmp3[38]);
    if (first1) {
      let channelId2;
      if (arr2[arr2.length - 1] != null) {
        channelId2 = tmp82.channelId;
      }
      tmp81 = channelId2;
    }
    items19[4] = isNavigatorPanelsBesideChannelList(tmp5Result6, obj15);
    items15[1] = isNavigatorPanelsBesideChannelList(GestureDetector, obj8);
    return ref3(Provider, obj6);
  }
  tmp52 = !first1;
});
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/MainTabsNavigatorPanel.tsx");

export default memoResult;
