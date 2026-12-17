// Module ID: 16667
// Function ID: 16668
// Name: AppContainer
// Dependencies: [32, 19, 17, 11023, 5167, 5219, 5347, 1071, 5173, 21, 5315, 575, 1661, 10055, 16668, 5897, 1109, 1246, 5488, 5489, 11024, 5774, 7491, 16670, 5487, 1100, 6135, 5843, 1259, 16671, 7497, 1509, 1258, 16672, 1714, 1382, 12019, 16673, 16681, 5431, 16683, 1505, 14494, 14717, 14723, 16684, 5919, 16685, 16687, 16688, 16689, 18370, 1245, 2]

// Module 16667 (AppContainer)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import router_utils from "router_utils" /* 1100 */;
import ComponentDispatchUtils from "ComponentDispatchUtils" /* 1109 */;
import SentryInitUtils from "SentryInitUtils" /* 1246 */;
import GlobalUtils from "GlobalUtils" /* 1258 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import AppEntryKeyContext from "AppEntryKeyContext" /* 1505 */;
import Link from "Link" /* 1509 */;
import ChannelConstants from "ChannelConstants" /* 5173 */;
import ManaContext from "ManaContext" /* 5431 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5487 */;
import RootNavigationRef from "RootNavigationRef" /* 5488 */;
import getInitialNavigationState from "getInitialNavigationState" /* 5489 */;
import enableScreens from "enableScreens" /* 5774 */;
import BackPressTracking from "BackPressTracking" /* 5843 */;
import ModalDispatchQueueDefault from "ModalDispatchQueue" /* 5897 */;
import Portal from "Portal" /* 5919 */;
import useThemeDefault from "useTheme" /* 6135 */;
import useNavigationTheme from "useNavigationTheme" /* 7497 */;
import useIsScreenLandscape from "useIsScreenLandscape" /* 10055 */;
import NavigationHistoryStore from "NavigationHistoryStore" /* 11023 */;
import getChannelDetailsFromRouteDefault from "getChannelDetailsFromRoute" /* 11024 */;
import StartupProfiler from "StartupProfiler" /* 12019 */;
import WebViewContext from "WebViewContext" /* 14494 */;
import _mod14717 from "module_14717" /* 14717 */;
import RouteManagerDefault from "RouteManager" /* 14723 */;
import DiscordGestureHandlerRootViewDefault from "DiscordGestureHandlerRootView" /* 16668 */;
import useTrackNavigatorScreenImpression from "useTrackNavigatorScreenImpression" /* 16670 */;
import MainNavigationLoggerDefault from "MainNavigationLogger" /* 16671 */;
import _mod16673 from "module_16673" /* 16673 */;
import RootThemeContextProvider2 from "RootThemeContextProvider" /* 16681 */;
import AccessibilityPreferencesContextProviderDefault from "AccessibilityPreferencesContextProvider" /* 16683 */;
import components_native_ErrorBoundaryDefault from "components_native/ErrorBoundary" /* 16684 */;
import AnimatedKeyboardProviderDefault from "AnimatedKeyboardProvider" /* 16685 */;
import ThemedStatusBarDefault from "ThemedStatusBar" /* 16687 */;
import SafeAreaProvider2 from "SafeAreaProvider" /* 16688 */;
import DevToolsLazyDefault from "DevToolsLazy" /* 16689 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5167 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5219 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5347 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5315 */;
import module_1661 from "module_1661" /* 1661 */;
import config from "config" /* 7491 */;
import SentryUtils from "SentryUtils" /* 1245 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const getInitialNavigationStateDefault = getInitialNavigationState;
const StartupProfilerDefault = StartupProfiler;
let _require;

let closure_12;
let closure_15;
let closure_16;
let map1;
let obj2;
let unpackModuleId;
function GestureWrapper(children) {
  children = children.children;
  const tmp = closure_17();
  let closure_0 = tmp;
  const obj = useIsScreenLandscape;
  const isScreenLandscape = obj.useIsScreenLandscape();
  let items = [isScreenLandscape, tmp];
  const style = react.useMemo(() => {
    const items = [styles.flex, ];
    let rootBackgroundColor;
    if (isScreenLandscape) {
      rootBackgroundColor = styles.rootBackgroundColor;
    }
    items[1] = rootBackgroundColor;
    return items;
  }, items);
  return closure_15(DiscordGestureHandlerRootViewDefault, { style, children });
}
function handleNavigationOnReady() {
  let currentRoute;
  const obj = ModalDispatchQueueDefault;
  obj.flush();
  const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
  ComponentDispatch.dispatch(constants2.NAVIGATOR_READY);
  const routingInstrumentation = SentryInitUtils.routingInstrumentation;
  const registerNavigationContainer = routingInstrumentation.registerNavigationContainer;
  const obj2 = RootNavigationRef;
  const result = registerNavigationContainer(obj2.getRootNavigationRef());
  closure_7();
  const selectInitialPrivateChannel = getInitialNavigationState.selectInitialPrivateChannel;
  getInitialNavigationState;
  const tmp6 = getChannelDetailsFromRouteDefault;
  const obj3 = RootNavigationRef;
  const rootNavigationRef = obj3.getRootNavigationRef();
  if (rootNavigationRef != null) {
    currentRoute = rootNavigationRef.getCurrentRoute();
  }
  const items = [...tmp6(currentRoute, true)];
  selectInitialPrivateChannel.apply(items);
}
function AppNavigationContainer(children) {
  let obj4;
  let ref2;
  _require = undefined;
  children = children.children;
  let tmp = useThemeDefault();
  const tmp2 = require("BackPressTracking");
  const useTrackNavigationBackPress = tmp2.useTrackNavigationBackPress;
  let obj = require("RootNavigationRef");
  const trackNavigationBackPress = useTrackNavigationBackPress(obj.getRootNavigationRef());
  const ref = react.useRef(undefined);
  const callback = react.useCallback(() => {
    let tmp13;
    let tmp14;
    const obj = RootNavigationRef;
    const rootNavigationRef = obj.getRootNavigationRef();
    if (null != rootNavigationRef) {
      if (rootNavigationRef.isReady()) {
        const currentRoute = rootNavigationRef.getCurrentRoute();
        const tmpResult = NavigationRouteUtils;
        const tmp4 = null != tmpResult.coerceGuildsRoute(currentRoute);
        const tmpResult4 = NavigationRouteUtils;
        const tmp5 = ref;
        const tmp6 = null != tmpResult4.coerceChannelRoute(ref.current) && tmp4;
        if (tmp6) {
          const obj5 = AnalyticsUtilsDefault;
          obj5.track(unpackModuleId.NAV_DRAWER_OPENED);
        }
        tmp5.current = currentRoute;
        [tmp13, tmp14] = getChannelDetailsFromRouteDefault(currentRoute, true);
        _slicedToArray(getChannelDetailsFromRouteDefault(currentRoute, true), 2);
        if (null != tmp14) {
          if (isStaticChannelRoute(tmp14)) {
            let subRouteId;
            const channelId = SelectedChannelStore.getChannelId();
            const tmpResult5 = NavigationRouteUtils;
            const coerceChannelRouteResult = tmpResult5.coerceChannelRoute(currentRoute);
            if (coerceChannelRouteResult != null) {
              subRouteId = coerceChannelRouteResult.params.subRouteId;
            }
            let tmp19 = tmp14 !== channelId;
            if (!tmp19) {
              tmp19 = null != subRouteId && tmp13 !== SelectedGuildStore.getGuildId();
              const tmp20 = null != subRouteId && tmp13 !== SelectedGuildStore.getGuildId();
            }
            if (tmp19) {
              const tmp22 = null != coerceChannelRouteResult && coerceChannelRouteResult.params.showCreateThread;
              if (!tmp22) {
                const tmpResult6 = router_utils;
                tmpResult6.transitionTo(map1.CHANNEL(tmp13, tmp14, subRouteId), { openChannel: true, navigationReplace: false });
              }
            }
          }
        }
      }
    }
    closure_7();
  }, []);
  const memo = react.useMemo(() => {
    const tmp = getInitialNavigationStateDefault();
    let name;
    const log = MainNavigationLoggerDefault.log;
    MainNavigationLoggerDefault;
    if (tmp != null) {
      const first = tmp.routes[0];
      if (first != null) {
        name = first.name;
      }
    }
    log("Initial Screen: " + name);
    return tmp;
  }, []);
  _require = react.useRef(true);
  const effect = react.useEffect(() => {
    let tmp;
    if (ref2.current) {
      tmp.current = false;
    } else {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => {
        const obj = ref2(closure_1_3[18]);
        const rootNavigationRef = obj.getRootNavigationRef();
        const tmp = ref2;
        if (null != rootNavigationRef) {
          if (rootNavigationRef.isReady()) {
            const tmpResult = tmp(closure_1_3[24]);
            const modalRoutesAboveMainResult = tmpResult.modalRoutesAboveMain(rootNavigationRef.getState().routes);
            rootNavigationRef.reset(closure_1_2(closure_1_3[19])(modalRoutesAboveMainResult));
          }
        }
      }, 0);
      return () => {
        clearTimeout(closure_0);
      };
    }
  }, []);
  const obj2 = require("useNavigationTheme");
  const navigationTheme = obj2.useNavigationTheme(tmp);
  const obj3 = { theme: navigationTheme, ref: obj4.getRootNavigationRef(), onReady: handleNavigationOnReady, onStateChange: callback, initialState: memo, navigationInChildEnabled: true, children };
  const NavigationContainer = require("Link").NavigationContainer;
  obj4 = require("RootNavigationRef");
  return closure_15(NavigationContainer, obj3);
}
function ShareNavigationContainer(children) {
  children = children.children;
  const tmp = useThemeDefault();
  const obj = useNavigationTheme;
  const theme = obj.useNavigationTheme(tmp);
  const obj2 = Link;
  const ref = obj2.useNavigationContainerRef();
  const obj3 = BackPressTracking;
  const trackNavigationBackPress = obj3.useTrackNavigationBackPress(ref);
  return closure_15(Link.NavigationContainer, { ref, theme, navigationInChildEnabled: true, children });
}
function AppNavigationContainerOrEmpty(arg0) {
  let appEntryKey;
  let children;
  ({ children, appEntryKey } = arg0);
  if ("main" === appEntryKey) {
    const obj2 = { children };
    return closure_15(AppNavigationContainer, obj2);
  } else if ("share" === appEntryKey) {
    const obj3 = { children };
    return closure_15(ShareNavigationContainer, obj3);
  } else {
    const obj = GlobalUtils;
    return obj.assertNever(appEntryKey);
  }
}
const NativeModules = react_native.NativeModules;
let closure_7 = NavigationHistoryStore.handleHistoryStoreNavigationChange;
({ AnalyticEvents: unpackModuleId, ComponentActions: closure_12, Routes: map1 } = Constants);
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
({ jsx: closure_15, jsxs: closure_16 } = Fragment);
let obj = { flex: { flex: 1 }, rootBackgroundColor: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.ANDROID_NAVIGATION_BAR_BACKGROUND };
let closure_17 = createStyles.createStyles(obj);
let obj3 = { level: module_1661.ReanimatedLogLevel.error, strict: false };
let result = module_1661.configureReanimatedLogger(obj3);
try {
  const _module4 = enableScreens;
  _module4.enableFreeze();
} catch (err) {
}
let obj4 = { useTrackNavigatorScreenImpression: useTrackNavigatorScreenImpression.useTrackNavigatorScreenImpression };
config.setDesignConfig(obj4);
let c23 = false;
let closure_24 = { code: "(function AppContainerTsx1(){let[RNScreensTurboModule]=this.__closure;global.RNScreensTurboModule=RNScreensTurboModule;})" };
const result1 = SentryUtils.profiledRootComponent(function AppContainer(children) {
  children = children.children;
  const appEntryKey = children.appEntryKey;
  let obj = appEntryKey(16672);
  const requestGatewaySocket = obj.useRequestGatewaySocket("AppContainer:" + appEntryKey);
  const effect = react.useEffect(() => {
    let tmp7;
    let tmp8;
    const tmp = c23;
    if (!tmp) {
      RNScreensTurboModule = RNScreensTurboModule.RNScreensTurboModule;
      const items = [closure_24, RNScreensTurboModule];
      RNScreensTurboModule = undefined;
      [tmp7, tmp8] = items;
      const obj = appEntryKey(closure_3[34]);
      class AppContainerTsx1 {
        constructor() {
          children.RNScreensTurboModule = closure_0;
          return;
        }
      }
      const items1 = [tmp8];
      AppContainerTsx1.__closure = items1;
      AppContainerTsx1.__workletHash = 16271393189451;
      AppContainerTsx1.__initData = tmp7;
      obj.scheduleOnUI(AppContainerTsx1);
      c23 = true;
    }
  }, []);
  const effect1 = react.useEffect(() => {
    const obj = appEntryKey(dependencyMap[35]);
    const SplashScreenManager = obj.isIOS() && NativeModules.SplashScreenManager;
    if (SplashScreenManager) {
      const SplashScreenManager2 = NativeModules.SplashScreenManager;
      SplashScreenManager2.hideSplashScreen();
    }
  }, []);
  let obj2 = appEntryKey(18370);
  const riveAppStatePlaybackExperiment = obj2.useRiveAppStatePlaybackExperiment("AppContainer");
  let items = [riveAppStatePlaybackExperiment];
  const memo = react.useMemo(() => {
    const items = [];
    const tmp = riveAppStatePlaybackExperiment;
    if (tmp) {
      items.push("rive-app-state-playback");
    }
    return items;
  }, items);
  let items1 = [memo];
  const memo1 = react.useMemo(() => {
    let obj2;
    let obj = {
      experiments: obj2,
      captureException(arg0, tags) {
        const obj = closure_1_2(closure_1_3[52]);
        const obj2 = { tags };
        return obj.captureException(arg0, obj2);
      }
    };
    obj2 = { enabledExperiments: memo };
    return obj;
  }, items1);
  const items2 = [appEntryKey, children, memo1];
  return react.useMemo(() => {
    let Component;
    let ManaContextProvider;
    let PortalProvider;
    let Provider;
    let ReanimatedScreenProvider;
    let RootThemeContextProvider;
    let Router;
    let WebViewContextProvider;
    let items;
    let items1;
    let obj10;
    let obj11;
    let obj12;
    let obj13;
    let obj14;
    let obj2;
    let obj3;
    let obj4;
    let obj5;
    let obj6;
    let obj7;
    let obj8;
    let obj9;
    let tmp2;
    let tmp3;
    const obj = { profile: StartupProfiler.Profiles.AppContainer, children: closure_15(ReanimatedScreenProvider, obj2) };
    const tmp = StartupProfilerDefault;
    obj2 = { children: closure_15(RootThemeContextProvider, obj3) };
    ReanimatedScreenProvider = _mod16673.ReanimatedScreenProvider;
    obj3 = { children: closure_15(ManaContextProvider, obj4) };
    RootThemeContextProvider = RootThemeContextProvider2.RootThemeContextProvider;
    obj4 = { value: memo1, children: closure_15(tmp2, obj5) };
    ManaContextProvider = ManaContext.ManaContextProvider;
    obj5 = { children: closure_15(Provider, obj6) };
    obj6 = { value: appEntryKey, children: closure_15(AppNavigationContainerOrEmpty, obj7) };
    obj7 = { appEntryKey, children: closure_15(WebViewContextProvider, obj8) };
    tmp2 = AccessibilityPreferencesContextProviderDefault;
    Provider = AppEntryKeyContext.AppEntryKeyContext.Provider;
    obj8 = { children: closure_15(Router, obj9) };
    WebViewContextProvider = WebViewContext.WebViewContextProvider;
    obj9 = { history: obj10.getHistory(), children: closure_15(GestureWrapper, obj11) };
    Router = _mod14717.Router;
    obj10 = RouteManagerDefault;
    obj11 = { children: closure_15(tmp3, obj12) };
    obj12 = { children: closure_15(PortalProvider, obj13) };
    obj13 = { children: authStore3(Component, obj14) };
    tmp3 = components_native_ErrorBoundaryDefault;
    PortalProvider = Portal.PortalProvider;
    obj14 = { children: items };
    Component = AnimatedKeyboardProviderDefault.Component;
    items = [closure_15(ThemedStatusBarDefault, {}), ];
    const obj15 = { children: items1 };
    items1 = [children, , ];
    const SafeAreaProvider = SafeAreaProvider2.SafeAreaProvider;
    items1[1] = closure_15(SafeAreaProvider2.SafeAreaReporter, {});
    items1[2] = closure_15(DevToolsLazyDefault, {});
    items[1] = authStore3(SafeAreaProvider, obj15);
    return closure_15(tmp, obj);
  }, items2);
});
const result2 = size.fileFinishedImporting("components_native/AppContainer.tsx");

export default result1;
