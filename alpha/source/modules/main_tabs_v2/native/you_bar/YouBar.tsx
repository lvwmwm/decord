// Module ID: 19027
// Function ID: 19028
// Name: YouBar
// Dependencies: [5, 19, 17, 5323, 19028, 5669, 1391, 17545, 1071, 5148, 21, 5299, 575, 17536, 11981, 11977, 11990, 12183, 17544, 17549, 1661, 5838, 9069, 9080, 9805, 19029, 17087, 504, 10735, 19038, 5445, 5738, 1258, 12, 18972, 7761, 19039, 2127, 5444, 12543, 9088, 5135, 1114, 8341, 11984, 7091, 1714, 1189, 19053, 19054, 19055, 19060, 19062, 19064, 13695, 5332, 19065, 19066, 2]

// Module 19027 (YouBar)
import _mod12 from "module_12" /* 12 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import GlobalUtils from "GlobalUtils" /* 1258 */;
import dismissible_content from "dismissible_content" /* 5135 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5148 */;
import native from "native" /* 5332 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5444 */;
import HapticUtils from "HapticUtils" /* 5738 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7091 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7761 */;
import openUserSettings from "openUserSettings" /* 8341 */;
import transitionToGuild from "transitionToGuild" /* 9088 */;
import getNavigatorCurrentRouteDefault from "getNavigatorCurrentRoute" /* 12543 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 18972 */;
import SurveyInviteStore from "SurveyInviteStore" /* 19028 */;
import YouBarFloatingShadeDefault from "YouBarFloatingShade" /* 19065 */;
import ConnectionBannerDefault from "ConnectionBanner" /* 19066 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5323 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5669 */;
import UserStore from "UserStore" /* 1391 */;
import YouBarConstants from "YouBarConstants" /* 17545 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let abs, failResult, gesture, importDefault, tmp4;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_19;
let closure_20;
let closure_21;
let hasOwnProperty;
let map1;
let metroRequire;
let obj2;
let obj3;
let rect;
let rect1;
let tmp;
let unpackModuleId;
const _mod1714 = tmp(1714);
({ View: hasOwnProperty, Pressable: metroRequire } = react_native);
const useIsSurveyInviteVisible = SurveyInviteStore.useIsSurveyInviteVisible;
({ YOU_BAR_HEIGHT: unpackModuleId, YOU_BAR_PADDING: closure_12, YOU_BAR_SPRING_CONFIG: map1, YOU_BAR_AVATAR_LARGE_SIZE: closure_14, YOU_BAR_AVATAR_SIZE: closure_15, YOU_BAR_BUTTON_HIT_SLOP: closure_16 } = YouBarConstants);
const ME = Constants.ME;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: closure_19, jsxs: closure_20, Fragment: closure_21 } = Fragment);
let createStyles = createStyles_mod;
let obj = { dockRimRow: rect, dockRim: { bottom: 0 }, youRow: rect1, youRowRight: obj2, youPressable: obj3 };
rect = { position: "absolute", left: 0, right: 0, bottom: 0, elevation: nativeDefault.shadows.SHADOW_HIGH.elevation };
createStyles = createStyles.createStyles;
rect1 = { position: "absolute", left: 0, right: 0, bottom: 0, flexDirection: "row", alignItems: "center", backgroundColor: "transparent" };
const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj2 = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
obj3 = { flex: 1, marginRight: nativeDefault.space.PX_12, borderRadius: nativeDefault.modules.mobile.YOU_BAR_BORDER_RADIUS };
let closure_22 = createStyles(obj);
let closure_23 = { code: "(function YouBarTsx1(){let[withSpring,barMarginBottom,connectionBannerHeight,marginSpringConfig,isPressedValue,isCondensed,YOU_BAR_SPRING_CONFIG]=this.__closure;return{marginBottom:withSpring(barMarginBottom+connectionBannerHeight,marginSpringConfig),transform:[{scale:withSpring(isPressedValue.get()&&!isCondensed?0.98:1,YOU_BAR_SPRING_CONFIG)}]};})" };
let closure_24 = { code: "(function YouBarTsx2(){let[startingTranslateX,translateX]=this.__closure;startingTranslateX.set(translateX.get());})" };
let closure_25 = { code: "(function YouBarTsx3(_,manager){let[startingTranslateX,translateX]=this.__closure;if(Math.abs(startingTranslateX.get()-translateX.get())>=10){manager.fail();}})" };
let closure_26 = { code: "(function YouBarTsx4(_,success){let[scheduleOnRN,handleNavBetweenGuildsAndDMs]=this.__closure;if(!success)return;scheduleOnRN(handleNavBetweenGuildsAndDMs);})" };
let closure_27 = react.memo(function YouBar() {
  let DOCK_SPACE_SPRING_CONFIG;
  let animatedRef;
  let avatarAnchorRef;
  let intl;
  let items13;
  let items14;
  let items15;
  let items17;
  let markAsDismissed;
  let obj8;
  let sharedValue;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp52;
  let tmp56Result4;
  let youBarHorizontalMargin;
  let tmp = closure_22();
  const tmp2 = youBarHorizontalMargin;
  let tmp3 = sharedValue;
  let obj = youBarHorizontalMargin(sharedValue[13]);
  const mobileQuestDock = obj.useMobileQuestDock();
  let obj2 = youBarHorizontalMargin(sharedValue[13]);
  const isMobileQuestDockRenderedBase = obj2.useIsMobileQuestDockRenderedBase(mobileQuestDock);
  let obj3 = youBarHorizontalMargin(sharedValue[14]);
  const isMobileRTCV2Enabled = obj3.useIsMobileRTCV2Enabled("YouBar");
  let obj4 = youBarHorizontalMargin(sharedValue[15]);
  let tmp56Result5 = obj4.useVoicePanelDockHeight() > 0;
  let str = "quest-bar";
  if (!isMobileQuestDockRenderedBase) {
    let str2 = "survey-card";
    if (!tmp8) {
      let str3 = null;
      if (tmp56Result5) {
        str3 = "voice-panel-dock";
      }
      str2 = str3;
    }
    str = str2;
  }
  if (isMobileRTCV2Enabled) {
    DOCK_SPACE_SPRING_CONFIG = tmp2(tmp3[16]).DOCK_SPACE_SPRING_CONFIG;
  } else {
    DOCK_SPACE_SPRING_CONFIG = closure_13;
  }
  const tmp9 = null != str;
  const tmp2Result = tmp2(tmp3[17]);
  const drawerWidth = tmp2Result.useDrawerWidth({ whileSliding: "wider" });
  const tmp2Result14 = tmp2(tmp3[18]);
  youBarHorizontalMargin = tmp2Result14.useYouBarHorizontalMargin();
  const diff = drawerWidth - 2 * youBarHorizontalMargin;
  importDefault = diff;
  const tmp2Result15 = tmp2(tmp3[18]);
  const youBarBottomMargin = tmp2Result15.useYouBarBottomMargin();
  let items = [diff, youBarHorizontalMargin];
  const tmp2Result16 = tmp2(tmp3[19]);
  const connectionBannerHeight = tmp2Result16.useConnectionBannerHeight();
  const memo = markAsDismissed.useMemo(() => {
    size = { marginHorizontal: youBarHorizontalMargin, height: unpackModuleId, padding, width: importDefault };
    return size;
  }, items);
  const tmp2Result17 = tmp2(tmp3[20]);
  sharedValue = tmp2Result17.useSharedValue(false);
  let items1 = [closure_23, , , , , , , ];
  const useAnimatedStyle = tmp2(tmp3[20]).useAnimatedStyle;
  tmp2(tmp3[20]);
  items1[1] = tmp2(tmp3[21]).withSpring;
  items1[2] = youBarBottomMargin;
  items1[3] = connectionBannerHeight;
  items1[4] = DOCK_SPACE_SPRING_CONFIG;
  items1[5] = sharedValue;
  items1[6] = tmp9;
  items1[7] = closure_13;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25] = items1;
  class YouBarTsx1 {
    constructor() {
      let items;
      let num = 1;
      const obj = { marginBottom: _undefined(c1 + c2, c3), transform: items };
      if (_undefined2.get()) {
        num = 1;
        if (!c5) {
          num = 0.98;
        }
      }
      items = [{ scale: tmp(num, c6) }];
      ({ scale: _undefined(num, c6) });
      return obj;
    }
  }
  let items2 = [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25];
  YouBarTsx1.__closure = items2;
  YouBarTsx1.__workletHash = 9061810726804;
  YouBarTsx1.__initData = tmp18;
  const animatedStyle = useAnimatedStyle(YouBarTsx1);
  const tmp2Result19 = tmp2(tmp3[22]);
  const waterwheelsDiscoverEnabled = tmp2Result19.useWaterwheelsDiscoverEnabled("YouBar");
  const tmp2Result20 = tmp2(tmp3[23]);
  const tmp28 = tmp2Result20.useICYMIEnabled("TabsNavigator") && !waterwheelsDiscoverEnabled;
  const tmp30 = require("useConjureEntryPointPlacement")("YouBar");
  const tmp2Result21 = tmp2(tmp3[25]);
  const youBarCoachmark = tmp2Result21.useYouBarCoachmark({ isCondensed: tmp9 });
  const visibleContent = youBarCoachmark.visibleContent;
  markAsDismissed = youBarCoachmark.markAsDismissed;
  ({ animatedRef, avatarAnchorRef } = youBarCoachmark);
  const tmp2Result22 = tmp2(tmp3[26]);
  const showAgeNoticePromoSheet = tmp2Result22.useShowAgeNoticePromoSheet({ visibleContent, markAsDismissed });
  const ref = obj9.useRef(markAsDismissed);
  const ref2 = obj9.useRef(visibleContent);
  let items3 = [markAsDismissed, visibleContent];
  const effect = obj9.useEffect(() => {
    ref2.current = visibleContent;
    ref.current = markAsDismissed;
  }, items3);
  let items4 = [gesture];
  const tmp2Result23 = tmp2(tmp3[27]);
  const stateFromStores = tmp2Result23.useStateFromStores(items4, () => gesture.getCurrentUser());
  const tmp2Result24 = tmp2(tmp3[28]);
  const nameplate = tmp2Result24.useNameplate({ user: stateFromStores });
  const tmp2Result25 = tmp2(tmp3[29]);
  const youBarAccessibilityLabel = tmp2Result25.useYouBarAccessibilityLabel(stateFromStores);
  let closure_7 = obj9.useRef(null);
  const effect1 = obj9.useEffect(() => {
    const obj = youBarHorizontalMargin(sharedValue[30]);
    const rootNavigationRef = obj.getRootNavigationRef();
    if (null != rootNavigationRef) {
      function checkYouScreenPresence() {
        if (null != rootNavigationRef) {
          const state = obj.getState();
          let someResult;
          if (state != null) {
            const routes = state.routes;
            if (routes != null) {
              someResult = routes.some((name) => "you" === name.name);
            }
          }
          if (!someResult) {
            if (null != ref.current) {
              if ("press" === ref.current) {
                const obj3 = HapticUtils;
                const result = obj3.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SOFT);
                rootNavigationRef.navigate("you");
              } else {
                const obj2 = GlobalUtils;
                obj2.assertNever(ref.current);
              }
              ref.current = null;
            }
          }
        }
      }
      let result = checkYouScreenPresence();
      let closure_1 = rootNavigationRef.addListener("state", checkYouScreenPresence);
      return () => {
        closure_1();
      };
    }
  }, []);
  let items5 = [sharedValue];
  const memo1 = obj9.useMemo(() => {
    let obj = _mod12;
    return obj.debounce(() => {
      const obj = youBarHorizontalMargin(sharedValue[30]);
      const rootNavigationRef = obj.getRootNavigationRef();
      if (null != rootNavigationRef) {
        const state = rootNavigationRef.getState();
        let someResult;
        if (state != null) {
          const routes = state.routes;
          if (routes != null) {
            someResult = routes.some((name) => "you" === name.name);
          }
        }
        if (someResult) {
          closure_1_7.current = "press";
        }
      }
      if (null != rootNavigationRef) {
        const tmpResult = youBarHorizontalMargin(sharedValue[31]);
        const result = tmpResult.triggerHapticFeedback(tmp(tmp2[31]).HapticFeedbackTypes.SOFT);
        rootNavigationRef.navigate("you");
        const result1 = closure_1_2.set(false);
      }
    }, 500, { leading: true, trailing: false });
  }, items5);
  const items6 = [memo1];
  const items7 = [memo1];
  const callback = obj9.useCallback(() => {
    const obj = { location: AnalyticsLocationDefault.YOU_BAR, button: "profile" };
    const tmp = trackNavButtonClickedDefault;
    tmp(obj);
    memo1();
  }, items6);
  const callback1 = obj9.useCallback(() => {
    const obj = { location: AnalyticsLocationDefault.YOU_BAR, button: "avatar" };
    const tmp = trackNavButtonClickedDefault;
    tmp(obj);
    memo1();
  }, items7);
  const items8 = [sharedValue];
  const items9 = [sharedValue];
  const callback2 = obj9.useCallback(visibleContent(function*(arg0, value) {
    let closure_0;
    let closure_1;
    let paths;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        let tmp;
        c3 = 2;
        if (0 === sharedValue) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            tmp = undefined;
            const obj4 = { location: tmp4(sharedValue[35]).YOU_BAR, button: "profile", gesture: "long_press" };
            const tmp22 = tmp4(sharedValue[34]);
            tmp22(obj4);
            sharedValue = 1;
            c3 = 1;
            const obj6 = { value: tmp(sharedValue[37])(sharedValue[36], sharedValue.paths), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          tmp = value;
          const obj5 = tmp(sharedValue[31]);
          const result = obj5.triggerHapticFeedback(tmp(sharedValue[31]).HapticFeedbackTypes.SOFT);
          const result1 = tmp.showYouAccountActionSheet();
          const result2 = closure_129_2.set(false);
          c3 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp5) {
        c3 = 3;
        throw tmp5;
      }
    }
  }), items8);
  const items10 = [sharedValue];
  const callback3 = obj9.useCallback(() => {
    const result = sharedValue.set(true);
  }, items9);
  const callback4 = obj9.useCallback(() => {
    const result = sharedValue.set(false);
  }, items10);
  const callback5 = obj9.useCallback(() => {
    const obj = NavigationRouteUtils;
    const coerceGuildsRouteResult = obj.coerceGuildsRoute(getNavigatorCurrentRouteDefault());
    if (null != coerceGuildsRouteResult) {
      const tmpResult = HapticUtils;
      const result = tmpResult.triggerHapticFeedback(tmp(5738).HapticFeedbackTypes.SOFT);
      const params = coerceGuildsRouteResult.params;
      let guildId;
      if (params != null) {
        guildId = params.guildId;
      }
      if (guildId === ME) {
        const lastSelectedGuildId = SelectedGuildStore.getLastSelectedGuildId();
        if (null != lastSelectedGuildId) {
          const tmpResult3 = transitionToGuild;
          tmpResult3.transitionToGuild(lastSelectedGuildId);
        }
      } else {
        if (ref2.current === dismissible_content.DismissibleContent.YOU_BAR_DM_SWIPE_COACHMARK) {
          ref.current(ContentDismissActionType.TAKE_ACTION);
        }
        const tmpResult4 = transitionToGuild;
        tmpResult4.transitionToGuild(tmp5);
      }
    }
  }, []);
  const items11 = [callback5];
  const memo2 = obj9.useMemo(() => {
    let intl;
    let intl2;
    const obj = { name: "open-settings", label: intl.string(youBarHorizontalMargin(sharedValue[42]).t["3/IlR0"]) };
    intl = youBarHorizontalMargin(sharedValue[42]).intl;
    const items = [obj, ];
    const obj2 = { name: "open-dms", label: intl2.string(youBarHorizontalMargin(sharedValue[42]).t.GqXUt1) };
    intl2 = youBarHorizontalMargin(sharedValue[42]).intl;
    items[1] = obj2;
    return items;
  }, []);
  const callback6 = obj9.useCallback((nativeEvent) => {
    const actionName = nativeEvent.nativeEvent.actionName;
    if ("open-settings" === actionName) {
      const obj = openUserSettings;
      obj.openUserSettings();
    } else if ("open-dms" === actionName) {
      callback5();
    }
  }, items11);
  const context = obj9.useContext(require("MainTabsNavigatorPanelContext"));
  gesture = context.gesture;
  const translateX = context.translateX;
  const tmp2Result26 = tmp2(tmp3[20]);
  const sharedValue1 = tmp2Result26.useSharedValue(0);
  const items12 = [callback5, gesture, sharedValue1, translateX];
  const memo3 = obj9.useMemo(() => {
    let tmp10;
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp5;
    let tmp6;
    let tmp7;
    let tmp8;
    let tmp9;
    let tmp = require;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const hitSlopResult = PanResult.hitSlop(closure_16);
    let result = hitSlopResult.simultaneousWithExternalGesture(gesture);
    const activeOffsetXResult = result.activeOffsetX(50);
    const items = [closure_24, sharedValue1, translateX];
    let c0;
    let c1;
    [tmp5, tmp6, tmp7] = items;
    const failOffsetXResult = activeOffsetXResult.failOffsetX(-10);
    const failOffsetYResult = failOffsetXResult.failOffsetY([-40, 40]);
    class YouBarTsx2 {
      constructor() {
        result = closure_0.set(closure_1.get());
        return;
      }
    }
    const items1 = [tmp6, tmp7];
    YouBarTsx2.__closure = items1;
    YouBarTsx2.__workletHash = 16283529753051;
    YouBarTsx2.__initData = tmp5;
    const items2 = [closure_25, sharedValue1, translateX];
    c0 = undefined;
    c1 = undefined;
    [tmp8, tmp9, tmp10] = items2;
    const onBeginResult = failOffsetYResult.onBegin(YouBarTsx2);
    class YouBarTsx3 {
      constructor(arg0, arg1) {
        abs = Math.abs;
        value = closure_0.get();
        if (abs(value - closure_1.get()) >= 10) {
          tmp2 = arg1;
          failResult = arg1.fail();
        }
        return;
      }
    }
    const items3 = [tmp9, tmp10];
    YouBarTsx3.__closure = items3;
    YouBarTsx3.__workletHash = 12226847969400;
    YouBarTsx3.__initData = tmp8;
    const items4 = [closure_26, , ];
    const onEnd = onBeginResult.onTouchesMove(YouBarTsx3).onEnd;
    onBeginResult.onTouchesMove(YouBarTsx3);
    items4[1] = _mod1714.scheduleOnRN;
    items4[2] = callback5;
    c0 = undefined;
    c1 = undefined;
    [tmp12, tmp13, tmp14] = items4;
    class YouBarTsx4 {
      constructor(arg0, arg1) {
        tmp = arg1;
        if (tmp) {
          tmp2 = closure_0;
          tmp3 = closure_1;
          tmp4 = closure_0(closure_1);
        }
        return;
      }
    }
    const items5 = [tmp13, tmp14];
    YouBarTsx4.__closure = items5;
    YouBarTsx4.__workletHash = 14643495293573;
    YouBarTsx4.__initData = tmp12;
    return onEnd(YouBarTsx4);
  }, items12);
  const AVATAR_SIZE_MAP = tmp2(tmp3[47]).AVATAR_SIZE_MAP;
  if (tmp9) {
    tmp52 = AVATAR_SIZE_MAP[closure_15];
  } else {
    tmp52 = AVATAR_SIZE_MAP[closure_14];
  }
  let obj5 = { ref: animatedRef, style: items13, shouldRasterizeIOS: true, children: items14 };
  items13 = [tmp.youRow, memo, animatedStyle];
  const View = tmp29(tmp3[20]).View;
  items14 = [closure_19(require("YouBarBackground"), { hasNameplate: null != nameplate, barWidth: diff, condensedReason: str, avatarSize: tmp52 }), , , ];
  let tmp56Result = tmp36;
  const tmp55 = closure_21;
  if (tmp56Result) {
    let obj6 = { nameplate, barWidth: diff, isQuestRendered: isMobileQuestDockRenderedBase, avatarSize: tmp52 };
    tmp56Result = tmp56(tmp29(tmp3[49]), obj6);
  }
  items14[1] = tmp56Result;
  const obj7 = { gesture: memo3, children: closure_19(ref2, obj8) };
  obj8 = { style: tmp.youPressable, android_ripple: { color: "transparent" }, accessibilityRole: "button", accessibilityLabel: youBarAccessibilityLabel, accessibilityHint: intl.string(tmp2(tmp3[42]).t.cSgdvE), accessibilityActions: memo2, onAccessibilityAction: callback6, onPressIn: callback3, onPressOut: callback4, onPress: callback, onLongPress: callback2, hitSlop, testID: "you_bar_profile_button", children: closure_19(require("YouBarUser"), { isCondensed: tmp9, onAvatarPress: callback1, avatarCoachmarkAnchorRef: avatarAnchorRef }) };
  const GestureDetector = tmp2(tmp3[45]).GestureDetector;
  intl = tmp2(tmp3[42]).intl;
  items14[2] = closure_19(GestureDetector, obj7);
  let placement;
  const obj10 = { style: tmp.youRowRight, children: items15 };
  const tmp58 = ref;
  if (tmp30 != null) {
    placement = tmp30.placement;
  }
  if ("you_bar" === placement) {
    const obj11 = { hasNameplate: null != nameplate, canUnpin: tmp30.canPin };
    tmp56Result4 = tmp56(tmp29(tmp3[51]), obj11);
  } else {
    tmp56Result4 = null;
    if (tmp28) {
      const obj12 = { hasNameplate: null != nameplate };
      tmp56Result4 = tmp56(tmp29(tmp3[52]), obj12);
    }
  }
  items15 = [tmp56Result4, closure_19(require("YouBarNotificationsButton"), { hasNameplate: null != nameplate })];
  items14[3] = closure_20(tmp58, obj10);
  const children = [closure_20(View, obj5), ];
  let tmp56Result6 = isMobileRTCV2Enabled;
  if (tmp56Result6) {
    const obj13 = { style: items17, pointerEvents: "none", collapsable: false, children: tmp56Result5 };
    items17 = [tmp.dockRimRow, memo, animatedStyle];
    const View2 = tmp29(tmp3[20]).View;
    if (tmp56Result5) {
      const obj14 = { style: tmp.dockRim };
      tmp56Result5 = tmp56(tmp29(tmp3[54]), obj14);
    }
    tmp56Result6 = tmp56(View2, obj13);
  }
  children[1] = tmp56Result6;
  return closure_20(tmp55, { children });
});
const memoResult = react.memo(function YouBarThemed() {
  let gradientPreset;
  let items1;
  const items = [ClientThemesBackgroundStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => gradientPreset.gradientPreset);
  const obj2 = { gradient: stateFromStores, children: items1 };
  const ThemeContextProvider = native.ThemeContextProvider;
  items1 = [closure_19(YouBarFloatingShadeDefault, {}), closure_19(closure_27, {}), closure_19(ConnectionBannerDefault, {})];
  return closure_20(ThemeContextProvider, obj2);
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/you_bar/YouBar.tsx");

export default memoResult;
