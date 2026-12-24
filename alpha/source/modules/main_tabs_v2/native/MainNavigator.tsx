// Module ID: 18679
// Function ID: 18680
// Name: MainNavigator
// Dependencies: [32, 19, 17, 502, 18680, 1071, 21, 5398, 1383, 5355, 15993, 18681, 18682, 18739, 20075, 20082, 20114, 20146, 12489, 20211, 20212, 20215, 20219, 20221, 20253, 20259, 20260, 5991, 1507, 1635, 20261, 20272, 5785, 9285, 20276, 20358, 563, 10138, 5547, 7534, 12368, 20127, 20361, 20392, 14803, 20394, 10902, 2]
// Exports: getChannelScreen

// Module 18679 (MainNavigator)
import react_native from "react-native" /* 17 */;
import KeyboardUIStore from "KeyboardUIStore" /* 1507 */;
import KeyboardTypes from "KeyboardTypes" /* 1635 */;
import DeviceUtils from "DeviceUtils" /* 5355 */;
import ChatInputUtils from "ChatInputUtils" /* 5991 */;
import StartupProfiler from "StartupProfiler" /* 12368 */;
import GlobalStatusIndicatorDefault from "GlobalStatusIndicator" /* 14803 */;
import createAccessibleNativeStackNavigatorDefault from "createAccessibleNativeStackNavigator" /* 15993 */;
import NavigationConstants from "NavigationConstants" /* 18680 */;
import createChatPanelNativeStackNavigatorDefault from "createChatPanelNativeStackNavigator" /* 18681 */;
import AutoAnalytics from "AutoAnalytics" /* 20075 */;
import VisualEffectViewTargetDefault from "VisualEffectViewTarget" /* 20127 */;
import LaunchPadContainerDefault from "LaunchPadContainer" /* 20361 */;
import ParentalConsentWarningBannerDefault from "ParentalConsentWarningBanner" /* 20392 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import PlatformUtils_mod from "PlatformUtils" /* 1383 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const StartupProfilerDefault = StartupProfiler;
let _require;

let c10;
let c9;
let closure_12;
let metroImportAll;
let tmp2;
let unpackModuleId;
const getNavigationModalPresentationDefault = tmp2(10902);
function getId(params) {
  return params.params.screenKey;
}
function beforeRemove(data) {
  let SWIPE;
  const obj = closure_1_0(closure_1_2[27]);
  if (null != obj.getBestActiveInput()) {
    const obj2 = { type: closure_1_0(closure_1_2[29]).KeyboardTypes.SYSTEM };
    const setKeyboardType = closure_1_0(closure_1_2[28]).setKeyboardType;
    closure_1_0(closure_1_2[28]);
    setKeyboardType(obj2);
  }
  data = data.data;
  let type;
  if (data != null) {
    const action = data.action;
    if (action != null) {
      type = action.type;
    }
  }
  const trackWithMetadata = closure_1_1(closure_1_2[32]).trackWithMetadata;
  const CHANNEL_BACK_NAVIGATED = constants.CHANNEL_BACK_NAVIGATED;
  closure_1_1(closure_1_2[32]);
  if ("GO_BACK" === type) {
    SWIPE = constants2.BACK_BUTTON;
  } else {
    SWIPE = constants2.SWIPE;
  }
  trackWithMetadata(CHANNEL_BACK_NAVIGATED, { source: SWIPE });
}
function getAuthComponent() {
  return require("Auth").default;
}
function getTabsComponent() {
  return require("MainTabs").default;
}
function getChannelComponent() {
  return View;
}
function WrappedAutoAnalytics() {
  return authStore(AutoAnalytics.default, {});
}
function getFriendsNavigatorComponent() {
  return require("FriendsNavigator").default;
}
function getYouComponent() {
  return require("YouScreenContainer").default;
}
function getChannelDetailsComponent() {
  return require("ChannelDetailsNavigator").default;
}
function getConversationsComponent() {
  return require("ConversationNavigator").default;
}
function getChannelSecondaryViewChatComponent() {
  return require("ChannelSecondaryViewChatNavigator").default;
}
function getSearchComponent() {
  return require("SearchNavigator").default;
}
function getContextMenuCommandNavigatorComponent() {
  return require("ContextMenuCommandNavigator").default;
}
function getModalComponent() {
  return require("modal/ModalScreen").default;
}
function getMessageRequestsComponent() {
  return require("MessageRequestsNavigator").default;
}
function getSettingsComponent() {
  return require("Settings").default;
}
function getConjureHomeComponent() {
  return require("ConjureHomeScreen").default;
}
function getAccountStanding() {
  return require("SuspendedUserPage").default;
}
function resetChatKeyboard() {
  const obj = ChatInputUtils;
  if (null != obj.getBestActiveInput()) {
    const obj2 = { type: KeyboardTypes.KeyboardTypes.SYSTEM };
    const setKeyboardType = KeyboardUIStore.setKeyboardType;
    KeyboardUIStore;
    setKeyboardType(obj2);
  }
}
function getPlayableGameComponent() {
  return require("PlayableGameScreen").default;
}
function getOrbsArcadeGameComponent() {
  return require("OrbsArcadeGameScreen").default;
}
const View = react_native.View;
let closure_7 = NavigationConstants.StackNavigationAnimationSettings;
({ AnalyticEvents: metroImportAll, DrawerSourceTypes: c9 } = Constants);
({ jsx: c10, jsxs: unpackModuleId, Fragment: closure_12 } = Fragment);
const mainNavigator = "mainNavigator";
let closure_14 = createStyles.createStyles({ flex: { flex: 1 } });
let PlatformUtils = PlatformUtils_mod;
PlatformUtils = PlatformUtils.isIOS();
if (PlatformUtils) {
  const _module4 = DeviceUtils;
  PlatformUtils = _module4.getSystemVersionMajor() <= 15;
}
function getChannelScreen() {
  let animation = arg0;
  if (arg0 === undefined) {
    animation = closure_7.animation;
  }
  const obj = {
    name: "channel",
    getId,
    listeners: { beforeRemove },
    options(arg0) {
      let route;
      ({ navigation, route } = arg0);
      const obj = { headerShown: true, header: closure_2_0(closure_2_2[33]).renderHeader, animation };
      const obj2 = closure_2_0(closure_2_2[33]);
      const merged = Object.assign(obj2.getDefaultChannelStackHeaderProps(navigation, route));
      const merged1 = Object.assign(animation2);
      return obj;
    },
    getComponent: getChannelComponent
  };
  return closure_10(Screen.Screen, obj);
}
let closure_16 = createAccessibleNativeStackNavigatorDefault();
let Screen = createChatPanelNativeStackNavigatorDefault();
let closure_30 = Object.freeze({ animation: "none" });
const memoResult = react.memo(function StackNavigator() {
  let accessibilityNativeStackOptions;
  let closure_3;
  let first;
  let getComponent;
  let getComponent2;
  let homeIndicatorStore;
  let options;
  let stateFromStores;
  let styles;
  let tmp = closure_14();
  _require = tmp;
  let obj = require("MainShared");
  const screenReaderEnabled = obj.useScreenReaderEnabled();
  let obj2 = require("MainShared");
  const appKeyCommands = obj2.useAppKeyCommands();
  let tmp4 = stateFromStores(first[35])();
  let obj3 = require("useStateFromStores");
  let items = [accessibilityNativeStackOptions];
  stateFromStores = obj3.useStateFromStores(items, () => null != accessibilityNativeStackOptions.getSessionId());
  [first, _slicedToArray] = homeIndicatorStore.useState(closure_7.animation);
  let obj4 = require("HomeIndicator");
  homeIndicatorStore = obj4.useHomeIndicatorStore((autoHideHomeIndicator) => autoHideHomeIndicator.autoHideHomeIndicator);
  const isChatBesideChannelList = stateFromStores(first[38])().isChatBesideChannelList;
  let obj5 = require("Navigator");
  accessibilityNativeStackOptions = obj5.useAccessibilityNativeStackOptions();
  let items1 = [tmp, stateFromStores, homeIndicatorStore, accessibilityNativeStackOptions, first, isChatBesideChannelList];
  return homeIndicatorStore.useMemo(() => {
    let Navigator;
    let autoHideHomeIndicator;
    let fn;
    let items1;
    let items2;
    let obj12;
    let obj18;
    let obj19;
    let obj2;
    let obj25;
    let obj4;
    let obj9;
    let tmp6;
    let tmp7;
    let tmp = authStore;
    let tmp2 = importDefault;
    let tmp3 = dependencyMap;
    let obj = { profile: StartupProfiler.Profiles.MainNavigator, children: tmp6(tmp7, obj2) };
    let tmp4 = StartupProfilerDefault;
    tmp6 = unpackModuleId;
    obj2 = { style: styles.flex, nativeID: mainNavigator, collapsableChildren: false, children: items2 };
    tmp7 = VisualEffectViewTargetDefault;
    let tmpResult = null;
    const tmp8 = LaunchPadContainerDefault;
    const tmp9 = ParentalConsentWarningBannerDefault;
    const tmp10 = GlobalStatusIndicatorDefault;
    if (stateFromStores) {
      tmpResult = tmp(WrappedAutoAnalytics, {});
    }
    let items = [tmpResult, ];
    let obj3 = { profile: tmp5(12368).Profiles.StackNavigator, children: tmp6(Navigator, obj4) };
    obj4 = {
      id: "root",
      screenOptions() {
        return { headerShown: false, autoHideHomeIndicator };
      },
      children: items1
    };
    let obj5 = {
      name: "main",
      options,
      children() {
        let constants;
        let constants2;
        let items;
        let items1;
        let obj = {
          id: "tabs",
          screenOptions(navigation) {
            let str;
            navigation = navigation.navigation;
            if (closure_1_15) {
              str = "default";
            }
            const obj = { orientation: str, headerShown: false };
            const obj2 = closure_1_0(closure_1_2[33]);
            const merged = Object.assign(obj2.getDefaultStackHeaderProps(navigation));
            const merged1 = Object.assign(animation2);
            return obj;
          },
          children: items
        };
        let obj2 = { name: "tabs", getComponent, options };
        const Navigator = Screen.Navigator;
        items = [closure_2_10(Screen.Screen, obj2), ];
        animation = undefined;
        const tmp2 = closure_2_12;
        const tmp3 = Screen;
        const tmp4 = closure_2_10;
        if (animation != null) {
          animation = animation.animation;
        }
        if (animation == null) {
          animation = closure_1_2;
        }
        if (animation === undefined) {
          animation = closure_2_7.animation;
        }
        const obj3 = { children: items1 };
        const obj4 = {
          name: "channel",
          getId,
          listeners: { beforeRemove },
          options(arg0) {
            let route;
            ({ navigation, route } = arg0);
            const obj = { headerShown: true, header: closure_2_0(closure_2_2[33]).renderHeader, animation };
            const obj2 = closure_2_0(closure_2_2[33]);
            const merged = Object.assign(obj2.getDefaultChannelStackHeaderProps(navigation, route));
            const merged1 = Object.assign(animation2);
            return obj;
          },
          getComponent: getComponent2
        };
        items[1] = tmp4(tmp3.Screen, obj4);
        items1 = [tmp(Navigator, obj), styles(first[45]).APP_EXTRA_COMPONENTS_VOICE_AND_VIDEO];
        return closure_2_11(tmp2, obj3);
      }
    };
    Navigator = closure_16.Navigator;
    const tmp2Result = StartupProfilerDefault;
    items1 = [tmp(closure_16.Screen, obj5), , , , , , , , , , , , , , , ];
    const obj6 = { name: "search", getComponent: getSearchComponent };
    items1[1] = tmp(closure_16.Screen, obj6);
    const obj7 = {
      name: "conversations",
      getComponent: getConversationsComponent,
      options() {
        return stateFromStores(first[46])();
      }
    };
    items1[2] = tmp(closure_16.Screen, obj7);
    const obj8 = {
      name: "channel-secondary-view-chat",
      getComponent: getChannelSecondaryViewChatComponent,
      options() {
        return stateFromStores(first[46])();
      },
      listeners: obj9
    };
    obj9 = { beforeRemove: resetChatKeyboard };
    items1[3] = tmp(closure_16.Screen, obj8);
    const obj10 = { name: "auth", getComponent: getAuthComponent, options };
    items1[4] = tmp(closure_16.Screen, obj10);
    Screen = closure_16.Screen;
    const obj11 = { name: "account-standing", getComponent: getAccountStanding, options: obj12 };
    obj12 = { presentation: "fullScreenModal", gestureEnabled: false };
    let merged = Object.assign(options);
    items1[5] = tmp(Screen, obj11);
    const obj13 = { name: "playable-game", getComponent: getPlayableGameComponent, options: { presentation: "fullScreenModal", animation: "slide_from_bottom", gestureEnabled: false, orientation: "portrait" } };
    items1[6] = tmp(closure_16.Screen, obj13);
    const obj14 = { name: "orbs-arcade-game", getComponent: getOrbsArcadeGameComponent, options: { presentation: "fullScreenModal", animation: "slide_from_bottom", gestureEnabled: false, orientation: "portrait" } };
    items1[7] = tmp(closure_16.Screen, obj14);
    const obj15 = {
      name: "you",
      options() {
        let obj4;
        const tmp2 = stateFromStores(first[46]);
        const obj = styles(first[9]);
        if (obj.isIpadOS()) {
          let obj2;
          const tmp3Result = styles(first[9]);
          if (!tmp3Result.isDuo()) {
            obj2 = { presentation: "modal" };
          }
          const obj3 = { contentStyle: obj4, animation: "slide_from_bottom" };
          const merged = Object.assign(tmp2(obj2));
          obj4 = undefined;
          const tmp3Result3 = styles(first[8]);
          if (tmp3Result3.isAndroid()) {
            if (isChatBesideChannelList) {
              obj4 = { backgroundColor: "transparent" };
            }
          }
          return obj3;
        }
        let obj5;
        const tmp3Result4 = styles(first[8]);
        if (tmp3Result4.isAndroid()) {
          if (isChatBesideChannelList) {
            obj5 = { presentation: "transparentModal" };
          }
        }
        obj2 = obj5;
      },
      getComponent: getYouComponent
    };
    items1[8] = tmp(closure_16.Screen, obj15);
    const Screen2 = closure_16.Screen;
    const obj16 = {
      name: "friends",
      options(route) {
        let presentation;
        route = route.route;
        const params = route.params;
        let str;
        const tmp = stateFromStores(first[46]);
        if (params != null) {
          const params2 = params.params;
          if (params2 != null) {
            str = params2.presentation;
          }
        }
        if (str == null) {
          str = "modal";
        }
        const obj = { fullScreenGestureEnabled: "card" === presentation };
        const merged = Object.assign(tmp({ presentation: str }));
        const params3 = route.params;
        presentation = undefined;
        if (params3 != null) {
          const params4 = params3.params;
          if (params4 != null) {
            presentation = params4.presentation;
          }
        }
        return obj;
      },
      listeners: { beforeRemove: fn },
      getComponent: getFriendsNavigatorComponent
    };
    fn = undefined;
    const tmp5Result = PlatformUtils;
    if (!tmp5Result.isAndroid()) {
      fn = () => {
        closure_1_3("none");
        const timerId = setTimeout(() => closure_1_3(animation2.animation), closure_2_7.duration);
      };
    }
    const obj17 = { children: tmp(tmp9, obj18) };
    obj18 = { children: tmp6(tmp10, obj19) };
    obj19 = { children: items };
    items1[9] = tmp(Screen2, obj16);
    const obj20 = {
      name: "settings",
      options() {
        let obj2;
        const tmp2 = stateFromStores(first[46]);
        const obj = styles(first[9]);
        const tmp = first;
        const tmp3 = styles;
        if (obj.isIpadOS()) {
          const tmp3Result = tmp3(tmp[9]);
          if (!tmp3Result.isDuo()) {
            obj2 = { presentation: "modal" };
          }
        }
        const obj3 = { animation: "slide_from_bottom", fullScreenGestureEnabled: true };
        const merged = Object.assign(tmp2(obj2));
        return obj3;
      },
      getComponent: getSettingsComponent
    };
    items1[10] = tmp(closure_16.Screen, obj20);
    const obj21 = {
      name: "sidebar",
      getComponent: getChannelDetailsComponent,
      options() {
        return stateFromStores(first[46])({ lockOrientation: false });
      }
    };
    items1[11] = tmp(closure_16.Screen, obj21);
    const obj22 = { name: "message-requests", options: getNavigationModalPresentationDefault(), getComponent: getMessageRequestsComponent };
    items1[12] = tmp(closure_16.Screen, obj22);
    const obj23 = { name: "context-menu-commands", options: getNavigationModalPresentationDefault(), getComponent: getContextMenuCommandNavigatorComponent };
    items1[13] = tmp(closure_16.Screen, obj23);
    const obj24 = { name: "conjure", options: obj25, getComponent: getConjureHomeComponent };
    const Screen3 = tmp14.Screen;
    obj25 = { gestureEnabled: true };
    let merged1 = Object.assign(animation2);
    items1[14] = tmp(Screen3, obj24);
    const obj26 = {
      name: "modal",
      getId(params) {
        return params.params.modal.key;
      },
      options(route) {
        let str;
        route = route.route;
        const obj = { fullScreenGestureEnabled: route.params.fullScreenGestureEnabled, animation: str };
        str = route.params.animation;
        if (str == null) {
          str = "slide_from_bottom";
        }
        let str2 = "transparentModal";
        const tmp = stateFromStores(first[46]);
        if ("card" !== route.params.presentation) {
          let str3 = route.params.presentation;
          if (str3 == null) {
            str3 = "transparentModal";
          }
          str2 = str3;
        }
        const merged = Object.assign(tmp({ presentation: str2 }));
        return obj;
      },
      getComponent: getModalComponent
    };
    items1[15] = tmp(closure_16.Screen, obj26);
    items[1] = tmp(tmp2Result, obj3);
    items2 = [tmp(tmp8, obj17), tmp5(20394).APP_EXTRA_COMPONENTS, tmp5(20394).APP_EXTRA_COMPONENTS_NEVER_FREEZE, tmp5(20394).APP_EXTRA_COMPONENTS_EXTERNAL_PIP];
    return tmp(tmp4, obj);
  }, items1);
});
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/MainNavigator.tsx");

export default memoResult;
export const MAIN_NAVIGATOR_ID = "mainNavigator";
export { getChannelScreen };
