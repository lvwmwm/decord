// Module ID: 20418
// Function ID: 20419
// Name: ActivityPanelFocusedView
// Dependencies: [19, 17, 5397, 5248, 5247, 5580, 20256, 1071, 12111, 11192, 21, 5396, 575, 1637, 504, 1503, 20409, 19491, 5429, 1662, 1715, 5949, 5934, 5903, 5318, 20411, 20419, 10161, 14726, 2]
// Exports: useBaseActivityPanelFocusedView

// Module 20418 (ActivityPanelFocusedView)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import Constants2 from "Constants" /* 11192 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12111 */;
import EmbeddedActivityViewDefault from "EmbeddedActivityView" /* 14726 */;
import ActivityPanelStateContextDefault from "ActivityPanelStateContext" /* 20411 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5247 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5580 */;
import ActivityPanelNativeConstants from "ActivityPanelNativeConstants" /* 20256 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let diff, diff1, importDefault, num2, num3, num4, num5, num6, num7, num8, str, str2, str3, tmp7, tmp8;

let StyleSheet;
let c10;
let c9;
let closure_12;
let closure_17;
let closure_18;
let closure_4;
let map1;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let unpackModuleId;
class BaseActivityPanelFocusedView {
  constructor(arg0) {
    let children;
    let context;
    let hasActivity;
    let header;
    let height2;
    let items10;
    let items11;
    let items9;
    let renderWebView;
    let shown;
    let tmp13;
    let tmp14;
    let tmp15;
    let tmp16;
    let tmp17;
    let tmp18;
    let tmp19;
    let tmp20;
    let tmp21;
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
    let tmp32;
    let tmp33;
    let tmp36;
    let tmp37;
    let tmp38;
    let tmp39;
    let tmp40;
    let tmp41;
    let tmp44;
    let tmp45;
    let tmp46;
    let tmp47;
    let tmp48;
    let tmp53;
    let transitionCleanUp;
    let transitionState;
    let updateActivityPanelModeToPIP;
    let useReducedMotion;
    let width2;
    let wrapper;
    let wrapperDimensions;
    let wrapperOffset;
    ({ transitionState, updateActivityPanelModeToPIP } = arg0);
    ({ hasActivity, context } = arg0);
    let animatedStyle;
    const tmp = updateActivityPanelModeToPIP;
    const tmp2 = animatedStyle;
    ({ children, header, transitionCleanUp } = arg0);
    let obj = updateActivityPanelModeToPIP(animatedStyle[14]);
    items = [AccessibilityStore];
    const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
    const tmp4 = closure_23();
    importDefault = tmp4;
    size = require("useWindowDimensions")();
    let obj2 = react;
    const tmp6 = require("useSafeAreaInsets")();
    const context1 = react.useContext(context);
    ({ wrapperDimensions, wrapperOffset } = context1);
    const obj3 = updateActivityPanelModeToPIP(animatedStyle[16]);
    const lockedWebView = obj3.useLockedWebView({ transitionState, hasActivity, context });
    ({ shown, renderWebView } = lockedWebView);
    const tmp9 = require("useAnimatedKeyboardHeight")();
    const height = size.height;
    const lg = require("native").radii.lg;
    const isWindowLandscape = wrapperDimensions.isWindowLandscape;
    width = size.width;
    const top = tmp6.top;
    const YEETED = updateActivityPanelModeToPIP(animatedStyle[18]).TransitionStates.YEETED;
    const tmp10 = updateActivityPanelModeToPIP(animatedStyle[19]);
    let items1 = [closure_25, isWindowLandscape, lg, IS_IOS, tmp9, width, height, top, shown, wrapperOffset, closure_24, transitionState, YEETED, , , , , , , , ];
    const useAnimatedStyle = tmp10.useAnimatedStyle;
    const tmp11 = IS_IOS;
    items1[13] = updateActivityPanelModeToPIP(animatedStyle[20]).scheduleOnRN;
    items1[14] = transitionCleanUp;
    items1[15] = stateFromStores;
    items1[16] = updateActivityPanelModeToPIP(animatedStyle[21]).withTiming;
    items1[17] = closure_19;
    items1[18] = updateActivityPanelModeToPIP(animatedStyle[22]).withSpring;
    items1[19] = closure_8;
    items1[20] = closure_9;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    let c6;
    let c7;
    let c8;
    let c9;
    let c10;
    let c11;
    let c12;
    let c13;
    let c14;
    let c15;
    let c16;
    let c17;
    let c18;
    let c19;
    [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33] = items1;
    class ActivityPanelFocusedViewTsx2 {
      constructor() {
        tmp = closure_0;
        num = 0;
        if (!closure_0) {
          num = closure_1;
        }
        num2 = 0;
        if (closure_2) {
          tmp2 = closure_3;
          num2 = closure_3.get();
        }
        tmp3 = closure_5;
        num3 = 0;
        diff = closure_5 - num2;
        if (!tmp) {
          num3 = closure_6;
        }
        obj = closure_7;
        diff1 = diff - num3;
        y = tmp3;
        if (closure_7.get()) {
          tmp6 = closure_8;
          y = closure_8.get().y;
        }
        items = [, , , , ];
        items[0] = closure_9;
        items[1] = closure_10;
        items[2] = closure_11;
        items[3] = closure_12;
        items[4] = closure_13;
        [tmp9, tmp10, tmp11, tmp12, tmp13] = items;
        transitionComplete = function transitionComplete() {
          let flag = arg0;
          if (arg0 === undefined) {
            flag = false;
          }
          if (flag) {
            flag = closure_1_0 === closure_1_1;
          }
          if (flag) {
            closure_1_2(closure_1_3);
          }
        };
        items1 = [, , , ];
        items1[0] = tmp10;
        items1[1] = tmp11;
        items1[2] = tmp12;
        items1[3] = tmp13;
        transitionComplete.__closure = items1;
        transitionComplete.__workletHash = 1415917562056;
        transitionComplete.__initData = tmp9;
        tmp14 = closure_14;
        num4 = 0;
        tmp7 = closure_10;
        tmp8 = closure_11;
        if (closure_14) {
          num4 = 0;
          if (obj.get()) {
            tmp15 = closure_8;
            num5 = 1;
            num4 = 1 - closure_8.get().y / tmp3;
          }
        }
        num6 = 1;
        if (tmp14) {
          tmp17 = closure_16;
          tmp16 = closure_15;
          str = "animate-always";
          str2 = "animate-always";
          if (obj.get()) {
            tmp18 = closure_8;
            str2 = "animate-always";
            if (closure_8.get().gestureActive) {
              str2 = "animate-never";
            }
          }
          tmp19 = num4;
          tmp20 = tmp17;
          tmp21 = str2;
          tmp22 = transitionComplete;
          num6 = tmp16(num4, tmp17, str2, transitionComplete);
        }
        size = { opacity: num6, transform: null, top: null, width: null, height: null, borderTopStartRadius: null, borderTopEndRadius: null };
        num7 = 0;
        if (!tmp14) {
          tmp24 = closure_8;
          tmp23 = closure_17;
          if (closure_8.get().gestureActive) {
            if (tmp7 !== tmp8) {
              tmp25 = closure_18;
            }
            str3 = "animate-always";
            tmp26 = y;
            tmp27 = tmp25;
            tmp28 = transitionComplete;
            num7 = tmp23(y, tmp25, "animate-always", transitionComplete);
          }
          tmp25 = closure_19;
        }
        items2 = [];
        items2[0] = { translateY: num7 };
        size.transform = items2;
        num8 = 0;
        if (!tmp) {
          num8 = closure_6;
        }
        size.top = num8;
        size.width = closure_4;
        size.height = diff1;
        size.borderTopStartRadius = num;
        size.borderTopEndRadius = num;
        return size;
      }
    }
    let items2 = [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33];
    ActivityPanelFocusedViewTsx2.__closure = items2;
    ActivityPanelFocusedViewTsx2.__workletHash = 9189718446312;
    ActivityPanelFocusedViewTsx2.__initData = tmp13;
    const tmp12 = closure_9;
    animatedStyle = useAnimatedStyle(ActivityPanelFocusedViewTsx2);
    const items3 = [closure_26, wrapperOffset, shown, height, , ];
    const useAnimatedStyle2 = tmp(tmp2[19]).useAnimatedStyle;
    tmp(tmp2[19]);
    items3[4] = tmp(tmp2[22]).withSpring;
    items3[5] = tmp12;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41] = items3;
    class ActivityPanelFocusedViewTsx3 {
      constructor() {
        let num;
        const obj = _undefined;
        if (_undefined.get().gestureActive) {
          num = 1 - obj.get().y / c2;
        } else {
          num = 0;
          if (_undefined2.get()) {
            num = 1;
          }
        }
        const obj2 = { opacity: _undefined3(num, c4) };
        return obj2;
      }
    }
    const items4 = [tmp37, tmp38, tmp39, tmp40, tmp41];
    ActivityPanelFocusedViewTsx3.__closure = items4;
    ActivityPanelFocusedViewTsx3.__workletHash = 8286558906885;
    ActivityPanelFocusedViewTsx3.__initData = tmp36;
    const items5 = [animatedStyle, tmp4.wrapper];
    const animatedStyle2 = useAnimatedStyle2(ActivityPanelFocusedViewTsx3);
    const memo = obj2.useMemo(() => {
      items = [wrapper.wrapper, animatedStyle];
      return items;
    }, items5);
    ({ height: height2, width: width2 } = wrapperDimensions);
    const items6 = [closure_27, tmp11, tmp9, width2, height2];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp44, tmp45, tmp46, tmp47, tmp48] = items6;
    const tmpResult2 = tmp(tmp2[19]);
    class ActivityPanelFocusedViewTsx4 {
      constructor() {
        let num = 0;
        if (c0) {
          num = _undefined.get();
        }
        size = { width, height: c3 - num };
        return size;
      }
    }
    const items7 = [tmp45, tmp46, tmp47, tmp48];
    ActivityPanelFocusedViewTsx4.__closure = items7;
    ActivityPanelFocusedViewTsx4.__workletHash = 1337458784475;
    ActivityPanelFocusedViewTsx4.__initData = tmp44;
    const items8 = [updateActivityPanelModeToPIP];
    const animatedStyle1 = tmpResult2.useAnimatedStyle(ActivityPanelFocusedViewTsx4);
    const callback = obj2.useCallback(() => {
      updateActivityPanelModeToPIP();
    }, items8);
    const obj4 = { theme: ThemeTypes.DARK, children: items10 };
    const ThemeContextProvider = tmp(tmp2[18]).ThemeContextProvider;
    const obj5 = { style: items9, pointerEvents: "none" };
    items9 = [tmp4.shade, animatedStyle2];
    items10 = [closure_17(tmp5(tmp2[19]).View, obj5), ];
    const obj6 = { style: memo, nativeID: "activity-panel-focused-view", accessibilityViewIsModal: true, onAccessibilityEscape: callback, experimental_accessibilityOrder: items, children: items11 };
    const AccessibilityViewAnimated = tmp(tmp2[23]).AccessibilityViewAnimated;
    const obj7 = { nativeID: nativeID2, style: animatedStyle1, children: tmp53 };
    tmp53 = null;
    const View = tmp5(tmp2[19]).View;
    if (renderWebView) {
      tmp53 = null;
      if (hasActivity) {
        tmp53 = children;
      }
    }
    items11 = [closure_17(View, obj7), ];
    const obj8 = { nativeID, style: tmp4.headerLayer, pointerEvents: "box-none", children: header };
    items11[1] = closure_17(width, obj8);
    items10[1] = closure_18(AccessibilityViewAnimated, obj6);
    return closure_18(ThemeContextProvider, obj4);
  }
}
({ StyleSheet, View: closure_4 } = react_native);
({ ACTIVITY_LAYOUT_PHYSICS_GESTURE: metroImportAll, ACTIVITY_LAYOUT_PHYSICS_DEFAULT: c9, ActivityPanelModes: c10 } = ActivityPanelConstants);
({ DEFAULT_PORTRAIT_SAFE_AREAS_CONFIG: unpackModuleId, DEFAULT_PORTRAIT_LETTERBOX_CONFIG: closure_12, DEFAULT_LANDSCAPE_PILLERBOX_CONFIG: map1 } = ActivityPanelNativeConstants);
const ThemeTypes = Constants.ThemeTypes;
const IS_IOS = VoicePanelConstants.IS_IOS;
const ActivityLayoutMode = Constants2.ActivityLayoutMode;
({ jsx: closure_17, jsxs: closure_18 } = Fragment);
let closure_19 = { duration: 300 };
let c20 = "activity-panel-focused-view-header";
let c21 = "activity-panel-focused-view-activity";
let items = ["activity-panel-focused-view-header", "activity-panel-focused-view-activity"];
let createStyles = createStyles_mod;
let obj = { wrapper: obj2, shade: obj3, headerLayer: obj4 };
obj2 = { position: "absolute", flexDirection: "row", alignItems: "center", justifyContent: "center", overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { backgroundColor: nativeDefault.colors.BLACK };
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj4 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
const sidebars = createStyles(obj);
let closure_24 = { code: "(function transitionComplete_ActivityPanelFocusedViewTsx1(finished=false){let[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]=this.__closure;if(finished&&transitionState===workletTransitionStatesYeeted){scheduleOnRN(transitionCleanUp);}})" };
let closure_25 = { code: "(function ActivityPanelFocusedViewTsx2(){let[workletWrapperDimensionsIsWindowLandscape,lg,IS_IOS,animatedKeyboardHeight,workletWindowDimensionsWidth,workletWindowDimensionsHeight,workletSafeAreaTop,shown,wrapperOffset,_worklet_1415917562056_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp,reduceMotion,withTiming,REDUCED_MOTION_TIMING,withSpring,ACTIVITY_LAYOUT_PHYSICS_GESTURE,ACTIVITY_LAYOUT_PHYSICS_DEFAULT]=this.__closure;const topBorderRadius=!workletWrapperDimensionsIsWindowLandscape?lg:0;const keyboardHeight=IS_IOS?animatedKeyboardHeight.get():0;const width=workletWindowDimensionsWidth;const height=workletWindowDimensionsHeight-keyboardHeight-(!workletWrapperDimensionsIsWindowLandscape?workletSafeAreaTop:0);const y=shown.get()?wrapperOffset.get().y:workletWindowDimensionsHeight;const transitionComplete=function transitionComplete_ActivityPanelFocusedViewTsx1Factory([_worklet_1415917562056_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]){const transitionComplete=function(finished=false){if(finished&&transitionState===workletTransitionStatesYeeted){scheduleOnRN(transitionCleanUp);}};transitionComplete.__closure=[transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp];transitionComplete.__workletHash=1415917562056;transitionComplete.__initData=_worklet_1415917562056_init_data;return transitionComplete;}([_worklet_1415917562056_init_data,transitionState,workletTransitionStatesYeeted,scheduleOnRN,transitionCleanUp]);const targetOpacity=reduceMotion&&shown.get()?1-wrapperOffset.get().y/workletWindowDimensionsHeight:0;return{opacity:reduceMotion?withTiming(targetOpacity,REDUCED_MOTION_TIMING,shown.get()&&wrapperOffset.get().gestureActive?'animate-never':'animate-always',transitionComplete):1,transform:[{translateY:!reduceMotion?withSpring(y,wrapperOffset.get().gestureActive&&transitionState!==workletTransitionStatesYeeted?ACTIVITY_LAYOUT_PHYSICS_GESTURE:ACTIVITY_LAYOUT_PHYSICS_DEFAULT,'animate-always',transitionComplete):0}],top:!workletWrapperDimensionsIsWindowLandscape?workletSafeAreaTop:0,width:width,height:height,borderTopStartRadius:topBorderRadius,borderTopEndRadius:topBorderRadius};})" };
let closure_26 = { code: "(function ActivityPanelFocusedViewTsx3(){let[wrapperOffset,shown,workletWindowDimensionsHeight,withSpring,ACTIVITY_LAYOUT_PHYSICS_DEFAULT]=this.__closure;const opacity=function(){if(!wrapperOffset.get().gestureActive){return shown.get()?1:0;}return 1-wrapperOffset.get().y/workletWindowDimensionsHeight;}();return{opacity:withSpring(opacity,ACTIVITY_LAYOUT_PHYSICS_DEFAULT)};})" };
let closure_27 = { code: "(function ActivityPanelFocusedViewTsx4(){let[IS_IOS,animatedKeyboardHeight,workletWrapperDimensionsWidth,workletWrapperDimensionsHeight]=this.__closure;const keyboardHeight=IS_IOS?animatedKeyboardHeight.get():0;return{width:workletWrapperDimensionsWidth,height:workletWrapperDimensionsHeight-keyboardHeight};})" };
const memoResult = react.memo(function ActivityPanelFocusedView(transitionState) {
  let constants;
  transitionState = transitionState.transitionState;
  const transitionCleanUp = transitionState.transitionCleanUp;
  let channel;
  let memo1;
  let updateActivityPanelModeToPIP;
  let obj = transitionState(channel[14]);
  items = [updateActivityPanelModeToPIP, memo1];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const connectedActivityLocation = callback.getConnectedActivityLocation();
    const selfEmbeddedActivityForLocation = callback.getSelfEmbeddedActivityForLocation(connectedActivityLocation);
    const obj = transitionState(channel[24]);
    const obj2 = { channel: memo1.getChannel(obj.getEmbeddedActivityLocationChannelId(connectedActivityLocation)), hasActivity: null != selfEmbeddedActivityForLocation };
    return obj2;
  }, []);
  channel = stateFromStoresObject.channel;
  const hasActivity = stateFromStoresObject.hasActivity;
  const tmp2 = transitionCleanUp(channel[25]);
  const tmp3 = transitionCleanUp(channel[13])();
  let closure_0 = tmp3;
  let obj2 = hasActivity;
  const wrapperDimensions = hasActivity.useContext(tmp2).wrapperDimensions;
  let closure_1 = tmp5;
  const tmp6 = wrapperDimensions.isLandscape && !wrapperDimensions.isWindowLandscape ? closure_12 : closure_11;
  const items1 = [tmp3.right, !wrapperDimensions.isLandscape && wrapperDimensions.isWindowLandscape];
  const memo = obj2.useMemo(() => {
    let obj;
    let obj2;
    const tmp = closure_1;
    if (tmp) {
      obj = closure_2_13;
    } else {
      obj = { right: obj2 };
      const _Math = Math;
      obj2 = { disable: false, override: Math.max(64, right.right) };
    }
    return obj;
  }, items1);
  const portraitSafeAreasConfig = tmp6;
  memo1 = obj2.useMemo(() => closure_1_17(transitionCleanUp(channel[26]), {}), []);
  updateActivityPanelModeToPIP = obj2.useCallback(() => {
    const obj = transitionState(channel[27]);
    const result = obj.updateActivityPanelMode(constants.PIP);
  }, []);
  const items2 = [transitionState, transitionCleanUp, updateActivityPanelModeToPIP, hasActivity, memo1, channel, tmp6, memo];
  return obj2.useMemo(() => {
    let obj2;
    const obj = { transitionState, transitionCleanUp, updateActivityPanelModeToPIP, hasActivity, context: ActivityPanelStateContextDefault, header: memo1, children: authStore4(EmbeddedActivityViewDefault, obj2) };
    obj2 = { channel, layoutMode: ActivityLayoutMode.FOCUSED, portraitSafeAreasConfig, landscapeSafeAreasConfig: memo };
    return authStore4(BaseActivityPanelFocusedView, obj);
  }, items2);
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/activities/panel/native/ActivityPanelFocusedView.tsx");

export default memoResult;
export function useBaseActivityPanelFocusedView(context) {
  let closure_1;
  context = context.context;
  const tmp = useSafeAreaInsetsDefault();
  let closure_0 = tmp;
  const wrapperDimensions = react.useContext(context).wrapperDimensions;
  importDefault = tmp3;
  const obj2 = {
    portraitSafeAreasConfig: wrapperDimensions.isLandscape && !wrapperDimensions.isWindowLandscape ? closure_12 : closure_11,
    landscapeSafeAreasConfig: react.useMemo(() => {
      let obj;
      let obj2;
      const tmp = closure_1;
      if (tmp) {
        obj = closure_2_13;
      } else {
        obj = { right: obj2 };
        const _Math = Math;
        obj2 = { disable: false, override: Math.max(64, right.right) };
      }
      return obj;
    }, items)
  };
  items = [tmp.right, !wrapperDimensions.isLandscape && wrapperDimensions.isWindowLandscape];
  return obj2;
}
export { BaseActivityPanelFocusedView };
