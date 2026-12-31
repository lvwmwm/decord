// Module ID: 20483
// Function ID: 20484
// Name: ConjureAppPictureInPicture
// Dependencies: [19, 17, 5579, 5262, 1071, 20342, 5580, 12252, 21, 5355, 575, 5398, 7969, 504, 6874, 5926, 9437, 1662, 5952, 6862, 7190, 12320, 12321, 1114, 12482, 7841, 14484, 20484, 12315, 5581, 5588, 12314, 12310, 12304, 1715, 5837, 5937, 5431, 4499, 13057, 12308, 2]

// Module 20483 (ConjureAppPictureInPicture)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import getChannelIdForEmbeddedSurfaceDefault from "getChannelIdForEmbeddedSurface" /* 5588 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7190 */;
import getGuildIdForEmbeddedSurfaceDefault from "getGuildIdForEmbeddedSurface" /* 7969 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 12252 */;
import conjureBackgroundFrames from "conjureBackgroundFrames" /* 12310 */;
import AppChannelTransition from "AppChannelTransition" /* 12314 */;
import conjureAppPictureInPictureLayout from "conjureAppPictureInPictureLayout" /* 12315 */;
import conjureFrameSound from "conjureFrameSound" /* 12320 */;
import XSmallBoldIcon2 from "XSmallBoldIcon" /* 12482 */;
import ActivityPanelNativeConstants from "ActivityPanelNativeConstants" /* 20342 */;
import conjureAppPictureInPictureActions2 from "conjureAppPictureInPictureActions" /* 20484 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5579 */;
import GuildStore from "GuildStore" /* 5262 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import Fragment from "Fragment" /* 21 */;
import DeviceUtils_mod from "DeviceUtils" /* 5355 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, point1, point2, result2, result3, set;

let FrameLayoutModes;
let c10;
let metroImportAll;
let obj3;
let obj4;
let obj5;
let obj6;
let rect;
let rect1;
let size;
let tmp;
let tmp2;
let unpackModuleId;
const _mod1715 = tmp(1715);
const GuildIconDefault = tmp2(6874);
const getConjureAppSoundButton = tmp2(12321);
function StaticCard(arg0) {
  let appName;
  let closure_0;
  let frame;
  let items2;
  ({ frame, appName } = arg0);
  const tmp = closure_17();
  const tmp4 = getGuildIdForEmbeddedSurfaceDefault(frame.surface);
  _require = tmp4;
  const items = [GuildStore];
  const items1 = [tmp4];
  obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(closure_0), items1);
  let tmp9 = null;
  const obj2 = { style: tmp.card, children: items2 };
  const tmp7 = closure_11;
  const tmp8 = View;
  if (null != stateFromStores) {
    const obj3 = { guild: stateFromStores, size: require("GuildIcon").GuildIconSizes.NORMAL };
    const tmp2Result = GuildIconDefault;
    tmp9 = closure_10(tmp2Result, obj3);
  }
  items2 = [tmp9, closure_10(require("Text/Text").Text, { variant: "body-xs/semibold", color: "text-strong", lineClamp: 2, children: appName })];
  return tmp7(tmp8, obj2);
}
function BadgeButton(arg0) {
  let View;
  let accessibilityLabel;
  let children;
  let items3;
  let obj3;
  let onPress;
  let style;
  let tmp10;
  let tmp7;
  let tmp8;
  let tmp9;
  ({ accessibilityLabel, onPress } = arg0);
  let sharedValue;
  let tmp2 = dependencyMap;
  ({ style, children } = arg0);
  let tmp = sharedValue;
  const tmp3 = sharedValue(9437)(onPress, accessibilityLabel);
  const tmp4 = onPress;
  obj = onPress(1662);
  sharedValue = obj.useSharedValue(false);
  const tmp6 = onPress(1662);
  let items = [closure_19, , , ];
  const useAnimatedStyle = tmp6.useAnimatedStyle;
  items[1] = onPress(5952).withTiming;
  items[2] = sharedValue;
  items[3] = onPress(6862).timingFast;
  let c0;
  let c1;
  let c2;
  [tmp7, tmp8, tmp9, tmp10] = items;
  class ConjureAppPictureInPictureTsx1 {
    constructor() {
      let num = 1;
      const tmp = c0;
      if (_undefined.get()) {
        num = 0.5;
      }
      obj = { opacity: tmp(num, c2) };
      return obj;
    }
  }
  let items1 = [tmp8, tmp9, tmp10];
  ConjureAppPictureInPictureTsx1.__closure = items1;
  ConjureAppPictureInPictureTsx1.__workletHash = 16989553803162;
  ConjureAppPictureInPictureTsx1.__initData = tmp7;
  let items2 = [onPress, sharedValue];
  const animatedStyle = useAnimatedStyle(ConjureAppPictureInPictureTsx1);
  const memo = react.useMemo(() => {
    let tmp2;
    let tmp3;
    let tmp4;
    let tmp5;
    let tmp6;
    const Gesture = LegacyBaseButton.Gesture;
    const TapResult = Gesture.Tap();
    const items = [closure_20, sharedValue];
    let c0;
    [tmp2, tmp3] = items;
    const runOnJSResult = TapResult.runOnJS(true);
    const maxDistanceResult = runOnJSResult.maxDistance(MIN_PAN_GESTURE_MOVE);
    class ConjureAppPictureInPictureTsx2 {
      constructor() {
        result = closure_0.set(true);
        return;
      }
    }
    const items1 = [tmp3];
    ConjureAppPictureInPictureTsx2.__closure = items1;
    ConjureAppPictureInPictureTsx2.__workletHash = 4904964564806;
    ConjureAppPictureInPictureTsx2.__initData = tmp2;
    const items2 = [closure_21, sharedValue, onPress];
    c0 = undefined;
    let c1;
    [tmp4, tmp5, tmp6] = items2;
    const onBeginResult = maxDistanceResult.onBegin(ConjureAppPictureInPictureTsx2);
    class ConjureAppPictureInPictureTsx3 {
      constructor(arg0, arg1) {
        result = closure_0.set(false);
        tmp2 = arg1;
        if (tmp2) {
          tmp3 = closure_1;
          tmp4 = closure_1();
        }
        return;
      }
    }
    const items3 = [tmp5, tmp6];
    ConjureAppPictureInPictureTsx3.__closure = items3;
    ConjureAppPictureInPictureTsx3.__workletHash = 10360025582443;
    ConjureAppPictureInPictureTsx3.__initData = tmp4;
    return onBeginResult.onFinalize(ConjureAppPictureInPictureTsx3);
  }, items2);
  const obj2 = { gesture: memo, children: closure_10(View, obj3) };
  const GestureDetector = tmp4(7190).GestureDetector;
  obj3 = { style: items3, accessible: true, accessibilityRole: "button", accessibilityLabel, children };
  items3 = [style, animatedStyle];
  View = tmp(1662).View;
  const merged = Object.assign(tmp3);
  return closure_10(GestureDetector, obj2);
}
function SoundBadge(frame) {
  let IconComponent;
  let accessibilityLabel;
  let deviceMuted;
  let obj4;
  let onPress;
  frame = frame.frame;
  const canMute = frame.canMute;
  const tmp = closure_17();
  obj = get_initialized;
  const items = [FramesStore];
  const stateFromStores = obj.useStateFromStores(items, () => deviceMuted.isDeviceMuted());
  const obj2 = conjureFrameSound;
  if (obj2.showsFrameSoundToggle(frame)) {
    let tmp7Result;
    const tmp2Result = getConjureAppSoundButton;
    const conjureAppSoundToggle = tmp2Result.getConjureAppSoundToggle(frame.id, frame.data.userMuted, stateFromStores);
    const items1 = [, ];
    ({ badgeButton: arr2[0], soundButton: arr2[1] } = tmp);
    const obj3 = { style: tmp.badge, children: authStore(IconComponent, obj4) };
    obj4 = {};
    ({ IconComponent, accessibilityLabel, onPress } = conjureAppSoundToggle);
    const merged = Object.assign(obj);
    const tmp12 = authStore(View, obj3);
    const tmp8 = View;
    if (canMute) {
      const obj5 = { style: items1, accessibilityLabel, onPress, children: tmp12 };
      tmp7Result = tmp7(BadgeButton, obj5);
    } else {
      const obj6 = { style: items1, pointerEvents: "none", children: tmp12 };
      tmp7Result = tmp7(tmp8, obj6);
    }
    return tmp7Result;
  } else {
    return null;
  }
}
function CloseButton(onPress) {
  let XSmallBoldIcon;
  let intl;
  let items;
  let obj2;
  let obj3;
  onPress = onPress.onPress;
  const tmp = closure_17();
  obj = { style: items, accessibilityLabel: intl.string(intl3.t.VkMnR2), onPress, children: authStore(View, obj2) };
  items = [, ];
  ({ badgeButton: arr[0], closeButton: arr[1] } = tmp);
  intl = intl3.intl;
  obj2 = { style: tmp.badge, children: authStore(XSmallBoldIcon, obj3) };
  obj3 = {};
  XSmallBoldIcon = XSmallBoldIcon2.XSmallBoldIcon;
  const merged = Object.assign(obj);
  return authStore(BadgeButton, obj);
}
let View = react_native.View;
const ThemeTypes = Constants.ThemeTypes;
const DEFAULT_PORTRAIT_LETTERBOX_CONFIG = ActivityPanelNativeConstants.DEFAULT_PORTRAIT_LETTERBOX_CONFIG;
({ asLaunched: metroImportAll, FrameLayoutModes } = FramesConstants);
const MIN_PAN_GESTURE_MOVE = MorphablePanelConstants.MIN_PAN_GESTURE_MOVE;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let DeviceUtils = DeviceUtils_mod;
DeviceUtils = DeviceUtils.getRamSize();
if (DeviceUtils == null) {
  DeviceUtils = Infinity;
}
let closure_12 = DeviceUtils < 4;
let closure_13 = { mass: 0.25, damping: 40, stiffness: 300, overshootClamping: true };
let closure_14 = { mass: 0.4, damping: 22, stiffness: 220 };
let obj = { size: "xs", color: nativeDefault.colors.ICON_STRONG };
const PX_6 = nativeDefault.space.PX_6;
const sum = nativeDefault.space.PX_24 + 2 * PX_6;
const duration = { layoutMode: FrameLayoutModes.PIP, portraitSafeAreasConfig: DEFAULT_PORTRAIT_LETTERBOX_CONFIG };
let createStyles = createStyles_mod;
let obj2 = { window: rect, content: { flex: 1 }, mask: obj3, card: rect1, badge: obj4, badgeButton: size, soundButton: obj5, closeButton: obj6 };
rect = { position: "absolute", top: 0, left: 0, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj3 = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.lg };
rect1 = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj4 = { padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
size = { position: "absolute", top: nativeDefault.space.PX_0, width: sum, height: sum, alignItems: "center", justifyContent: "center", overflow: "hidden" };
obj5 = { left: nativeDefault.space.PX_0, borderTopLeftRadius: nativeDefault.radii.lg };
obj6 = { right: nativeDefault.space.PX_0, borderTopRightRadius: nativeDefault.radii.lg };
let closure_17 = createStyles(obj2);
let closure_19 = { code: "(function ConjureAppPictureInPictureTsx1(){let[withTiming,pressed,timingFast]=this.__closure;return{opacity:withTiming(pressed.get()?0.5:1,timingFast)};})" };
let closure_20 = { code: "(function ConjureAppPictureInPictureTsx2(){let[pressed]=this.__closure;pressed.set(true);})" };
let closure_21 = { code: "(function ConjureAppPictureInPictureTsx3(_event,success){let[pressed,onPress]=this.__closure;pressed.set(false);if(success)onPress();})" };
let closure_25 = { code: "(function ConjureAppPictureInPictureTsx4(specs){let[getPictureInPictureBounds,windowWidth,windowHeight,safeArea,size]=this.__closure;return getPictureInPictureBounds({windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,size:size,topAvoidance:specs.top,bottomAvoidance:specs.bottom});})" };
let closure_26 = { code: "(function ConjureAppPictureInPictureTsx5(){let[closing,scheduleOnRN,closeAfterShrink]=this.__closure;closing.set(true);scheduleOnRN(closeAfterShrink);})" };
let closure_27 = { code: "(function ConjureAppPictureInPictureTsx6(){let[moved,dragStart,clampToBounds,position,getBounds,avoidance,dragging,closeTargetShown]=this.__closure;moved.set(true);dragStart.set(clampToBounds(position.get(),getBounds(avoidance.get())));dragging.set(true);closeTargetShown.set(true);})" };
let closure_28 = { code: "(function ConjureAppPictureInPictureTsx7(event){let[dragStart,position,isOverCloseTarget,closeTargetCenter,overCloseTarget,closeTargetHovered,scheduleOnRN,hapticOverCloseTarget]=this.__closure;const start=dragStart.get();position.set({x:start.x+event.translationX,y:start.y+event.translationY});const over=isOverCloseTarget({x:event.absoluteX,y:event.absoluteY},closeTargetCenter);if(over!==overCloseTarget.get()){overCloseTarget.set(over);closeTargetHovered.set(over);if(over)scheduleOnRN(hapticOverCloseTarget);}})" };
let closure_29 = { code: "(function ConjureAppPictureInPictureTsx8(event){let[overCloseTarget,close,position,getSnappedPosition,getBounds,avoidance]=this.__closure;if(overCloseTarget.get()){close();return;}position.set(getSnappedPosition(position.get(),{x:event.velocityX,y:event.velocityY},getBounds(avoidance.get())));})" };
let closure_30 = { code: "(function ConjureAppPictureInPictureTsx9(){let[dragging,overCloseTarget,closeTargetShown,closeTargetHovered]=this.__closure;dragging.set(false);overCloseTarget.set(false);closeTargetShown.set(false);closeTargetHovered.set(false);})" };
let closure_31 = { code: "(function ConjureAppPictureInPictureTsx10(_event,success){let[open]=this.__closure;if(success)open();})" };
let closure_32 = { code: "(function ConjureAppPictureInPictureTsx11(){let[dragging,overCloseTarget,closing,position,clampToBounds,getBounds,avoidance,DRAGGING_SCALE,closeTargetX,width,closeTargetY,height,OVER_CLOSE_TARGET_SCALE,FOLLOW_SPRING,SETTLE_SPRING,withTiming,CLOSE_ANIMATION_MS,withSpring]=this.__closure;const isDragging=dragging.get();const onCloseTarget=overCloseTarget.get()||closing.get();let{x:x,y:y}=isDragging?position.get():clampToBounds(position.get(),getBounds(avoidance.get()));let scale=isDragging?DRAGGING_SCALE:1;if(onCloseTarget){x=closeTargetX-width/2;y=closeTargetY-height/2;scale=closing.get()?0:OVER_CLOSE_TARGET_SCALE;}const spring=isDragging&&!onCloseTarget?FOLLOW_SPRING:SETTLE_SPRING;return{width:width,height:height,opacity:closing.get()?withTiming(0,{duration:CLOSE_ANIMATION_MS}):1,transform:[{translateX:withSpring(x,spring)},{translateY:withSpring(y,spring)},{scale:withSpring(scale,spring)}]};})" };
const memoResult = react.memo(function ConjureAppPictureInPicture(frameId) {
  let View;
  let avoidance;
  let closure_9;
  let intl;
  let intl2;
  let items17;
  let items18;
  let items19;
  let obj4;
  let obj6;
  let obj7;
  let obj8;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp9;
  let windowHeight;
  let windowWidth;
  let x;
  let y;
  frameId = frameId.frameId;
  const stackOffset = frameId.stackOffset;
  size = frameId.size;
  ({ windowWidth, windowHeight, safeArea, avoidance } = frameId);
  const closeTargetCenter = frameId.closeTargetCenter;
  const closeTargetShown = frameId.closeTargetShown;
  const closeTargetHovered = frameId.closeTargetHovered;
  let str;
  width = undefined;
  let callback;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  closure_14 = undefined;
  let sharedValue3;
  let sharedValue4;
  let callback1;
  let callback2;
  let callback21;
  let callback4;
  let memo1;
  let tmp = callback1();
  let tmp2 = frameId;
  obj = frameId(size[13]);
  let items = [closeTargetShown];
  let items1 = [frameId];
  const stateFromStores = obj.useStateFromStores(items, () => metroImportAll(FramesStore.getFrame(frameId)), items1);
  const tmp5 = frameId(size[25]);
  let applicationId;
  const useGetOrFetchApplication = tmp5.useGetOrFetchApplication;
  if (stateFromStores != null) {
    applicationId = stateFromStores.applicationId;
  }
  const getOrFetchApplication = useGetOrFetchApplication(applicationId);
  str = undefined;
  if (getOrFetchApplication != null) {
    str = getOrFetchApplication.name;
  }
  if (str == null) {
    str = "";
  }
  const tmp2Result = tmp2(size[26]);
  let tmp8 = 2 === tmp2Result.useEmbeddedAppShimVersion(tmp2(tmp3[27]).CONJURE_APP_PICTURE_IN_PICTURE_LOCATION);
  width = tmp8;
  let obj3 = avoidance;
  let items2 = [closure_25, , , , , ];
  const useCallback = avoidance.useCallback;
  items2[1] = tmp2(size[28]).getPictureInPictureBounds;
  items2[2] = windowWidth;
  items2[3] = windowHeight;
  items2[4] = safeArea;
  items2[5] = size;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14] = items2;
  class ConjureAppPictureInPictureTsx4 {
    constructor(top) {
      obj = { windowWidth, windowHeight, safeArea, size, topAvoidance: top.top, bottomAvoidance: top.bottom };
      return _undefined(obj);
    }
  }
  let items3 = [tmp10, tmp11, tmp12, tmp13, tmp14];
  ConjureAppPictureInPictureTsx4.__closure = items3;
  ConjureAppPictureInPictureTsx4.__workletHash = 6089027629686;
  ConjureAppPictureInPictureTsx4.__initData = tmp9;
  let items4 = [windowWidth, windowHeight, safeArea, size];
  callback = useCallback(ConjureAppPictureInPictureTsx4, items4);
  const useSharedValue = tmp2(tmp3[17]).useSharedValue;
  tmp2(size[17]);
  const tmp2Result10 = tmp2(size[28]);
  sharedValue = useSharedValue(tmp2Result10.getStackedPosition(stackOffset, callback(avoidance.get())));
  const tmp2Result11 = tmp2(size[17]);
  sharedValue1 = tmp2Result11.useSharedValue(sharedValue.get());
  const tmp2Result12 = tmp2(size[17]);
  sharedValue2 = tmp2Result12.useSharedValue(false);
  let tmp19 = null;
  if (null != stateFromStores) {
    tmp19 = null;
    if (stateFromStores.surface.type === tmp2(size[29]).EmbeddedSurfaceType.APP_CHANNEL) {
      tmp19 = stackOffset(tmp3[30])(stateFromStores.surface);
    }
  }
  closure_14 = tmp19;
  let items5 = [avoidance, callback, stackOffset, sharedValue2, sharedValue];
  const effect = obj3.useEffect(() => {
    if (!sharedValue2.get()) {
      set = sharedValue.set;
      obj = conjureAppPictureInPictureLayout;
      const result = set(obj.getStackedPosition(stackOffset, callback(avoidance.get())));
    }
  }, items5);
  let items6 = [tmp19, avoidance, callback, sharedValue, , ];
  ({ height: arr7[4], width: arr7[5] } = size);
  const effect1 = obj3.useEffect(() => {
    let styles;
    if (null != closure_14) {
      function getLiveRect() {
        const clampToBounds = frameId(size[28]).clampToBounds;
        frameId(size[28]);
        const value = sharedValue.get();
        const point = clampToBounds(value, callback(avoidance.get()));
        size = { x: point.x, y: point.y, width: styles.width, height: styles.height };
        return size;
      }
      obj = frameId(size[31]);
      let result = obj.registerAppChannelPipRect(tmp, getLiveRect);
      return () => {
        obj = AppChannelTransition;
        const result = obj.unregisterAppChannelPipRect(closure_14, getLiveRect);
      };
    }
  }, items6);
  const tmp2Result13 = tmp2(size[17]);
  sharedValue3 = tmp2Result13.useSharedValue(false);
  const tmp2Result14 = tmp2(size[17]);
  sharedValue4 = tmp2Result14.useSharedValue(false);
  const tmp2Result15 = tmp2(size[17]);
  const sharedValue5 = tmp2Result15.useSharedValue(false);
  let items7 = [avoidance, frameId, callback, sharedValue, , ];
  ({ height: arr8[4], width: arr8[5] } = size);
  callback1 = obj3.useCallback(() => {
    const tmp = metroImportAll(FramesStore.getFrame(frameId));
    if (null != tmp) {
      if (tmp.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL) {
        const tmp6 = getChannelIdForEmbeddedSurfaceDefault(tmp.surface);
        if (null != tmp6) {
          const clampToBounds = conjureAppPictureInPictureLayout.clampToBounds;
          conjureAppPictureInPictureLayout;
          const value = sharedValue.get();
          size = { x: null, y: null, width: null, height: null };
          ({ x: obj3.x, y: obj3.y } = clampToBounds(value, callback(avoidance.get())));
          ({ width: obj3.width, height: obj3.height } = size);
          const clampToBoundsResult = clampToBounds(value, callback(avoidance.get()));
          const tmp3Result3 = AppChannelTransition;
          const result = tmp3Result3.setAppChannelTransitionOrigin(tmp6, size, "pip");
        }
      }
      const tmp3Result4 = conjureBackgroundFrames;
      const result1 = tmp3Result4.returnToConjureFrameSurface(tmp);
    }
  }, items7);
  let items8 = [frameId, str];
  callback2 = obj3.useCallback(() => {
    obj = conjureAppPictureInPictureActions2;
    return obj.showConjureAppPictureInPictureActions(frameId, str);
  }, items8);
  let items9 = [frameId];
  const callback3 = obj3.useCallback(() => {
    const timerId = setTimeout(() => stackOffset(size[33])(frameId), 180);
  }, items9);
  const items10 = [closure_26, sharedValue5, , ];
  const useCallback2 = obj3.useCallback;
  items10[2] = tmp2(size[34]).scheduleOnRN;
  items10[3] = callback3;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp29, tmp30, tmp31, tmp32] = items10;
  class ConjureAppPictureInPictureTsx5 {
    constructor() {
      const result = _undefined.set(true);
      _undefined2(c2);
    }
  }
  const items11 = [tmp30, tmp31, tmp32];
  ConjureAppPictureInPictureTsx5.__closure = items11;
  ConjureAppPictureInPictureTsx5.__workletHash = 6488143319835;
  ConjureAppPictureInPictureTsx5.__initData = tmp29;
  const items12 = [sharedValue5, callback3];
  callback21 = useCallback2(ConjureAppPictureInPictureTsx5, items12);
  callback4 = obj3.useCallback(() => {
    obj = frameId(size[35]);
    return obj.triggerHapticFeedback(frameId(size[35]).HapticFeedbackTypes.IMPACT_MEDIUM);
  }, []);
  const items13 = [avoidance, callback21, sharedValue1, sharedValue3, callback, callback4, sharedValue2, callback1, sharedValue4, sharedValue, callback2, closeTargetCenter, closeTargetHovered, closeTargetShown];
  const memo = obj3.useMemo(() => {
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp15;
    let tmp16;
    let tmp17;
    let tmp18;
    let tmp22;
    let tmp23;
    let tmp24;
    let tmp25;
    let tmp26;
    let tmp27;
    let tmp28;
    let tmp29;
    let tmp30;
    let tmp32;
    let tmp33;
    let tmp34;
    let tmp35;
    let tmp36;
    let tmp37;
    let tmp38;
    let tmp39;
    let tmp40;
    let tmp41;
    let tmp42;
    let tmp43;
    let tmp46;
    let tmp47;
    let tmp = require;
    let tmp2 = dependencyMap;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const maxPointersResult = PanResult.maxPointers(1);
    const items = [closure_27, sharedValue2, sharedValue1, , , , , , ];
    const onStart = maxPointersResult.minDistance(MIN_PAN_GESTURE_MOVE).onStart;
    maxPointersResult.minDistance(MIN_PAN_GESTURE_MOVE);
    items[3] = conjureAppPictureInPictureLayout.clampToBounds;
    items[4] = sharedValue;
    items[5] = callback;
    items[6] = avoidance;
    items[7] = sharedValue3;
    items[8] = closeTargetShown;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    let c6;
    let c7;
    [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18] = items;
    const tmp4 = sharedValue1;
    class ConjureAppPictureInPictureTsx6 {
      constructor() {
        result = closure_0.set(true);
        set = closure_1.set;
        value = closure_3.get();
        result1 = set(closure_2(value, closure_4(closure_5.get())));
        result2 = closure_6.set(true);
        result3 = closure_7.set(true);
        return;
      }
    }
    const items1 = [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18];
    ConjureAppPictureInPictureTsx6.__closure = items1;
    ConjureAppPictureInPictureTsx6.__workletHash = 8281085916212;
    ConjureAppPictureInPictureTsx6.__initData = tmp10;
    const items2 = [closure_28, tmp4, tmp5, , , , , , ];
    const onUpdate = onStart(ConjureAppPictureInPictureTsx6).onUpdate;
    onStart(ConjureAppPictureInPictureTsx6);
    items2[3] = conjureAppPictureInPictureLayout.isOverCloseTarget;
    items2[4] = closeTargetCenter;
    items2[5] = sharedValue4;
    items2[6] = closeTargetHovered;
    items2[7] = _mod1715.scheduleOnRN;
    items2[8] = callback4;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30] = items2;
    const tmp21 = closeTargetHovered;
    const tmp6 = callback;
    const tmp7 = avoidance;
    const tmp8 = sharedValue3;
    const tmp9 = closeTargetShown;
    class ConjureAppPictureInPictureTsx7 {
      constructor(arg0) {
        point = closure_0.get();
        point1 = { x: point.x + arg0.translationX, y: point.y + arg0.translationY };
        result = closure_1.set(point1);
        point2 = { x: arg0.absoluteX, y: arg0.absoluteY };
        tmp2 = closure_2(point2, closure_3);
        obj3 = closure_4;
        if (tmp2 !== closure_4.get()) {
          result1 = obj3.set(tmp2);
          tmp4 = closure_5;
          result2 = closure_5.set(tmp2);
          if (tmp2) {
            tmp6 = closure_6;
            tmp7 = closure_7;
            tmp8 = closure_6(closure_7);
          }
        }
        return;
      }
    }
    const items3 = [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30];
    ConjureAppPictureInPictureTsx7.__closure = items3;
    ConjureAppPictureInPictureTsx7.__workletHash = 1820802032611;
    ConjureAppPictureInPictureTsx7.__initData = tmp22;
    const items4 = [closure_29, sharedValue4, callback21, tmp5, , , ];
    const onEnd = onUpdate(ConjureAppPictureInPictureTsx7).onEnd;
    onUpdate(ConjureAppPictureInPictureTsx7);
    items4[4] = conjureAppPictureInPictureLayout.getSnappedPosition;
    items4[5] = tmp6;
    items4[6] = tmp7;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    [tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38] = items4;
    class ConjureAppPictureInPictureTsx8 {
      constructor(arg0) {
        if (closure_0.get()) {
          tmp8 = closure_1;
          tmp9 = closure_1();
        } else {
          tmp = arg0;
          tmp2 = closure_2;
          tmp3 = closure_3;
          set = closure_2.set;
          point = { x: null, y: null };
          ({ velocityX: obj.x, velocityY: obj.y } = arg0);
          tmp5 = closure_4;
          tmp6 = closure_5;
          value = closure_2.get();
          result = set(closure_3(value, point, closure_4(closure_5.get())));
        }
        return;
      }
    }
    const items5 = [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38];
    ConjureAppPictureInPictureTsx8.__closure = items5;
    ConjureAppPictureInPictureTsx8.__workletHash = 2102313652243;
    ConjureAppPictureInPictureTsx8.__initData = tmp32;
    const items6 = [closure_30, tmp8, sharedValue4, tmp9, tmp21];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp39, tmp40, tmp41, tmp42, tmp43] = items6;
    const onEndResult = onEnd(ConjureAppPictureInPictureTsx8);
    class ConjureAppPictureInPictureTsx9 {
      constructor() {
        result = closure_0.set(false);
        result1 = closure_1.set(false);
        result2 = closure_2.set(false);
        result3 = closure_3.set(false);
        return;
      }
    }
    const items7 = [tmp40, tmp41, tmp42, tmp43];
    ConjureAppPictureInPictureTsx9.__closure = items7;
    ConjureAppPictureInPictureTsx9.__workletHash = 5804317807681;
    ConjureAppPictureInPictureTsx9.__initData = tmp39;
    const onFinalizeResult = onEndResult.onFinalize(ConjureAppPictureInPictureTsx9);
    const Gesture2 = LegacyBaseButton.Gesture;
    const LongPressResult = Gesture2.LongPress();
    const runOnJSResult = LongPressResult.runOnJS(true);
    const minDurationResult = runOnJSResult.minDuration(400);
    const onStartResult1 = minDurationResult.onStart(callback2);
    const Gesture3 = LegacyBaseButton.Gesture;
    const items8 = [closure_31, callback1];
    c0 = undefined;
    [tmp46, tmp47] = items8;
    const TapResult = Gesture3.Tap();
    const runOnJSResult1 = TapResult.runOnJS(true);
    class ConjureAppPictureInPictureTsx10 {
      constructor(arg0, arg1) {
        tmp = arg1;
        if (tmp) {
          tmp2 = closure_0;
          tmp3 = closure_0();
        }
        return;
      }
    }
    const items9 = [tmp47];
    ConjureAppPictureInPictureTsx10.__closure = items9;
    ConjureAppPictureInPictureTsx10.__workletHash = 5483540211134;
    ConjureAppPictureInPictureTsx10.__initData = tmp46;
    const onEndResult1 = runOnJSResult1.onEnd(ConjureAppPictureInPictureTsx10);
    const Gesture4 = LegacyBaseButton.Gesture;
    return Gesture4.Race(onFinalizeResult, onStartResult1, onEndResult1);
  }, items13);
  ({ width, height } = size);
  ({ x, y } = closeTargetCenter);
  const items14 = [closure_32, sharedValue3, sharedValue4, sharedValue5, sharedValue, , , , , , , , , , , , , , ];
  const useAnimatedStyle = tmp2(tmp3[17]).useAnimatedStyle;
  tmp2(size[17]);
  items14[5] = tmp2(size[28]).clampToBounds;
  items14[6] = callback;
  items14[7] = avoidance;
  items14[8] = 1.05;
  items14[9] = x;
  items14[10] = width;
  items14[11] = y;
  items14[12] = height;
  items14[13] = 0.4;
  items14[14] = sharedValue2;
  items14[15] = closure_14;
  items14[16] = tmp2(size[18]).withTiming;
  items14[17] = 180;
  items14[18] = tmp2(size[36]).withSpring;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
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
  [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55] = items14;
  class ConjureAppPictureInPictureTsx11 {
    constructor() {
      let items;
      let value5;
      let x;
      let y;
      const value = _undefined.get();
      const value4 = _undefined2.get() || _undefined3.get();
      if (value) {
        value5 = _undefined4.get();
      } else {
        const value6 = _undefined4.get();
        value5 = _undefined5(value6, _undefined6(_undefined7.get()));
      }
      ({ x, y } = value5);
      let num = 1;
      let num2 = 1;
      if (value) {
        num2 = c7;
      }
      if (value4) {
        const diff = c8 - width / 2;
        const diff1 = c10 - height / 2;
        let num4 = 0;
        if (!_undefined3.get()) {
          num4 = c12;
        }
        num2 = num4;
        y = diff1;
        x = diff;
      }
      if (value) {
        let tmp18;
        if (!value4) {
          tmp18 = c13;
        }
        size = { width, height, opacity: num, transform: items };
        if (_undefined3.get()) {
          obj = { duration };
          num = _undefined8(0, obj);
        }
        items = [{ translateX: _undefined9(x, tmp18) }, , ];
        const obj2 = { translateX: _undefined9(x, tmp18) };
        items[1] = { translateY: _undefined9(y, tmp18) };
        const obj3 = { translateY: _undefined9(y, tmp18) };
        items[2] = { scale: _undefined9(num2, tmp18) };
        const obj4 = { scale: _undefined9(num2, tmp18) };
        return size;
      }
      tmp18 = c14;
    }
  }
  const items15 = [tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55];
  ConjureAppPictureInPictureTsx11.__closure = items15;
  ConjureAppPictureInPictureTsx11.__workletHash = 15844268533119;
  ConjureAppPictureInPictureTsx11.__initData = tmp37;
  const items16 = [stateFromStores, str, tmp8];
  const animatedStyle = useAnimatedStyle(ConjureAppPictureInPictureTsx11);
  memo1 = obj3.useMemo(() => {
    let mapped;
    if (null != stateFromStores) {
      obj = conjureAppPictureInPictureActions2;
      const conjureAppPictureInPictureActions = obj.getConjureAppPictureInPictureActions(tmp, str, closure_9);
      mapped = conjureAppPictureInPictureActions.map((label, index) => {
        str = "activate";
        if (0 !== index) {
          const _HermesInternal = HermesInternal;
          str = "action-" + index;
        }
        return { name: str, label: label.label, onPress: label.onPress };
      });
    } else {
      mapped = [];
    }
    return mapped;
  }, items16);
  [][0] = memo1;
  let tmp59Result2 = null;
  if (null != stateFromStores) {
    let obj2 = { theme: stateFromStores.DARK, children: sharedValue(View, obj4) };
    const ThemeContextProvider = tmp2(tmp3[37]).ThemeContextProvider;
    obj4 = { style: items17, children: items19 };
    items17 = [tmp.window, animatedStyle];
    View = stackOffset(tmp3[17]).View;
    const obj5 = { gesture: memo, children: callback(closeTargetCenter, obj6) };
    obj6 = { style: tmp.content, accessible: true, accessibilityRole: "button", accessibilityLabel: intl.formatToPlainString(stackOffset(size[38]).dPf03z, obj7), accessibilityHint: intl2.string(tmp2(size[23]).t.X2x0MF), accessibilityActions: memo1.map((name) => ({ name: name.name, label: name.label })), onAccessibilityAction: tmp57, children: sharedValue(closeTargetCenter, obj8) };
    const GestureDetector = tmp2(tmp3[20]).GestureDetector;
    intl = tmp2(tmp3[23]).intl;
    obj7 = { appName: str };
    intl2 = tmp2(tmp3[23]).intl;
    obj8 = { style: tmp.mask, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items18 };
    const obj9 = { frameId, level: tmp2(size[40]).FrameStackLevel.AboveAppContent, presentation: sharedValue4 };
    const tmp64 = stackOffset(size[39]);
    items18 = [callback(tmp64, obj9), ];
    let tmp59Result = null;
    if (sharedValue1) {
      const obj10 = { frame: stateFromStores, appName: str };
      tmp59Result = tmp59(callback2, obj10);
    }
    items18[1] = tmp59Result;
    items19 = [callback(GestureDetector, obj5), , ];
    const obj11 = { frame: stateFromStores, canMute: tmp8 };
    items19[1] = callback(SoundBadge, obj11);
    const obj12 = { onPress: callback21 };
    items19[2] = callback(CloseButton, obj12);
    tmp59Result2 = tmp59(ThemeContextProvider, obj2);
  }
  return tmp59Result2;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/background_frames/native/ConjureAppPictureInPicture.tsx");

export default memoResult;
