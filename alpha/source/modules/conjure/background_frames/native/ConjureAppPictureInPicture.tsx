// Module ID: 20282
// Function ID: 20283
// Name: ConjureAppPictureInPicture
// Dependencies: [19, 17, 5480, 5163, 1071, 20137, 5481, 11998, 21, 5256, 575, 5299, 20281, 7865, 504, 6775, 5827, 9319, 1661, 5853, 6763, 7091, 14995, 14154, 1114, 12145, 7740, 14188, 20283, 16811, 16806, 14157, 1714, 5738, 5838, 4434, 5332, 12724, 12728, 2]

// Module 20282 (ConjureAppPictureInPicture)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7091 */;
import getGuildIdForEmbeddedSurfaceDefault from "getGuildIdForEmbeddedSurface" /* 7865 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11998 */;
import XSmallBoldIcon2 from "XSmallBoldIcon" /* 12145 */;
import conjureFrameSound from "conjureFrameSound" /* 14995 */;
import conjureBackgroundFrames from "conjureBackgroundFrames" /* 16806 */;
import ActivityPanelNativeConstants from "ActivityPanelNativeConstants" /* 20137 */;
import conjureAppPictureInPictureLayout from "conjureAppPictureInPictureLayout" /* 20281 */;
import conjureAppPictureInPictureActions2 from "conjureAppPictureInPictureActions" /* 20283 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5480 */;
import GuildStore from "GuildStore" /* 5163 */;
import FramesConstants from "FramesConstants" /* 5481 */;
import Fragment from "Fragment" /* 21 */;
import DeviceUtils_mod from "DeviceUtils" /* 5256 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, point, point1, point2, result1, result2, result3, set;

let FrameLayoutModes;
let c10;
let metroImportAll;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let rect;
let rect1;
let size;
let size1;
let tmp;
let tmp2;
let unpackModuleId;
const _mod1714 = tmp(1714);
const GuildIconDefault = tmp2(6775);
const getConjureAppSoundButton = tmp2(14154);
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
  const tmp3 = sharedValue(9319)(onPress, accessibilityLabel);
  const tmp4 = onPress;
  obj = onPress(1661);
  sharedValue = obj.useSharedValue(false);
  const tmp6 = onPress(1661);
  let items = [closure_19, , , ];
  const useAnimatedStyle = tmp6.useAnimatedStyle;
  items[1] = onPress(5853).withTiming;
  items[2] = sharedValue;
  items[3] = onPress(6763).timingFast;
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
    const runOnJSResult = TapResult.runOnJS(true);
    const items = [closure_20, sharedValue];
    let c0;
    [tmp2, tmp3] = items;
    const maxDurationResult = runOnJSResult.maxDuration(10000);
    const maxDistanceResult = maxDurationResult.maxDistance(MIN_PAN_GESTURE_MOVE);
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
  const GestureDetector = tmp4(7091).GestureDetector;
  obj3 = { style: items3, accessible: true, accessibilityRole: "button", accessibilityLabel, children };
  items3 = [style, animatedStyle];
  View = tmp(1661).View;
  const merged = Object.assign(tmp3);
  return closure_10(GestureDetector, obj2);
}
function SoundBadge(canMute) {
  let IconComponent;
  let accessibilityLabel;
  let deviceMuted;
  let frame;
  let interactive;
  let obj4;
  let onPress;
  ({ frame, interactive } = canMute);
  canMute = canMute.canMute;
  const tmp = closure_17();
  obj = get_initialized;
  const items = [FramesStore];
  const stateFromStores = obj.useStateFromStores(items, () => deviceMuted.isDeviceMuted());
  const obj2 = conjureFrameSound;
  if (obj2.showsFrameSoundToggle(frame)) {
    let tmp7Result;
    const tmp2Result = getConjureAppSoundButton;
    const conjureAppSoundToggle = tmp2Result.getConjureAppSoundToggle(frame.id, frame.data.userMuted, stateFromStores);
    const items1 = [, , ];
    ({ badgeButton: arr2[0], soundButton: arr2[1] } = tmp);
    ({ IconComponent, accessibilityLabel, onPress } = conjureAppSoundToggle);
    if (interactive) {
      interactive = tmp.interactiveSoundButton;
    }
    items1[2] = interactive;
    const obj3 = { style: tmp.badge, children: authStore(IconComponent, obj4) };
    obj4 = {};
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
  obj = { style: items, accessibilityLabel: intl.string(intl2.t.VkMnR2), onPress, children: authStore(View, obj2) };
  items = [, ];
  ({ badgeButton: arr[0], closeButton: arr[1] } = tmp);
  intl = intl2.intl;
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
let MIN_PAN_GESTURE_MOVE = MorphablePanelConstants.MIN_PAN_GESTURE_MOVE;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let DeviceUtils = DeviceUtils_mod;
DeviceUtils = DeviceUtils.getRamSize();
if (DeviceUtils == null) {
  DeviceUtils = Infinity;
}
let tmp4 = DeviceUtils < 4;
let closure_12 = tmp4;
let closure_13 = { mass: 0.25, damping: 40, stiffness: 300, overshootClamping: true };
const duration = { mass: 0.4, damping: 22, stiffness: 220 };
let obj = { size: "xs", color: nativeDefault.colors.ICON_STRONG };
const PX_6 = nativeDefault.space.PX_6;
const sum = nativeDefault.space.PX_24 + 2 * PX_6;
let closure_16 = { layoutMode: FrameLayoutModes.PIP, portraitSafeAreasConfig: DEFAULT_PORTRAIT_LETTERBOX_CONFIG };
let createStyles = createStyles_mod;
let obj2 = { window: rect, content: { flex: 1 }, mask: obj3, interactiveMask: obj4, handle: obj5, grip: size, card: rect1, badge: obj6, badgeButton: size1, soundButton: obj7, interactiveSoundButton: obj8, closeButton: obj9 };
rect = { position: "absolute", top: 0, left: 0, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj3 = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.lg };
obj4 = { borderTopLeftRadius: nativeDefault.radii.none, borderTopRightRadius: nativeDefault.radii.none };
obj5 = { height: conjureAppPictureInPictureLayout.INTERACTIVE_HANDLE_HEIGHT, alignItems: "center", justifyContent: "center", borderTopLeftRadius: nativeDefault.radii.lg, borderTopRightRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
size = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.ICON_MUTED };
rect1 = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj6 = { padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
size1 = { position: "absolute", top: nativeDefault.space.PX_0, width: sum, height: sum, alignItems: "center", justifyContent: "center", overflow: "hidden" };
obj7 = { left: nativeDefault.space.PX_0, borderTopLeftRadius: nativeDefault.radii.lg };
obj8 = { top: conjureAppPictureInPictureLayout.INTERACTIVE_HANDLE_HEIGHT };
obj9 = { right: nativeDefault.space.PX_0, borderTopRightRadius: nativeDefault.radii.lg };
let closure_17 = createStyles(obj2);
let closure_19 = { code: "(function ConjureAppPictureInPictureTsx1(){let[withTiming,pressed,timingFast]=this.__closure;return{opacity:withTiming(pressed.get()?0.5:1,timingFast)};})" };
let closure_20 = { code: "(function ConjureAppPictureInPictureTsx2(){let[pressed]=this.__closure;pressed.set(true);})" };
let closure_21 = { code: "(function ConjureAppPictureInPictureTsx3(_event,success){let[pressed,onPress]=this.__closure;pressed.set(false);if(success)onPress();})" };
let closure_25 = { code: "(function ConjureAppPictureInPictureTsx4(specs){let[getPictureInPictureBounds,windowWidth,windowHeight,safeArea,windowSize]=this.__closure;return getPictureInPictureBounds({windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,size:windowSize,topAvoidance:specs.top,bottomAvoidance:specs.bottom});})" };
let closure_26 = { code: "(function ConjureAppPictureInPictureTsx5(){let[closing,scheduleOnRN,closeAfterShrink]=this.__closure;closing.set(true);scheduleOnRN(closeAfterShrink);})" };
let closure_27 = { code: "(function ConjureAppPictureInPictureTsx6(){let[moved,dragStart,clampToBounds,position,getBounds,avoidance,dragging,closeTargetShown]=this.__closure;moved.set(true);dragStart.set(clampToBounds(position.get(),getBounds(avoidance.get())));dragging.set(true);closeTargetShown.set(true);})" };
let closure_28 = { code: "(function ConjureAppPictureInPictureTsx7(event){let[dragStart,position,isOverCloseTarget,closeTargetCenter,overCloseTarget,closeTargetHovered,scheduleOnRN,hapticOverCloseTarget]=this.__closure;const start=dragStart.get();position.set({x:start.x+event.translationX,y:start.y+event.translationY});const over=isOverCloseTarget({x:event.absoluteX,y:event.absoluteY},closeTargetCenter);if(over!==overCloseTarget.get()){overCloseTarget.set(over);closeTargetHovered.set(over);if(over)scheduleOnRN(hapticOverCloseTarget);}})" };
let closure_29 = { code: "(function ConjureAppPictureInPictureTsx8(event){let[overCloseTarget,close,position,getSnappedPosition,getBounds,avoidance]=this.__closure;if(overCloseTarget.get()){close();return;}position.set(getSnappedPosition(position.get(),{x:event.velocityX,y:event.velocityY},getBounds(avoidance.get())));})" };
let closure_30 = { code: "(function ConjureAppPictureInPictureTsx9(){let[dragging,overCloseTarget,closeTargetShown,closeTargetHovered]=this.__closure;dragging.set(false);overCloseTarget.set(false);closeTargetShown.set(false);closeTargetHovered.set(false);})" };
let closure_31 = { code: "(function ConjureAppPictureInPictureTsx10(_event,success){let[open]=this.__closure;if(success)open();})" };
let closure_32 = { code: "(function ConjureAppPictureInPictureTsx11(){let[dragging,overCloseTarget,closing,position,clampToBounds,getBounds,avoidance,DRAGGING_SCALE,closeTargetCenter,windowSize,OVER_CLOSE_TARGET_SCALE,FOLLOW_SPRING,SETTLE_SPRING,withTiming,CLOSE_ANIMATION_MS,withSpring]=this.__closure;const isDragging=dragging.get();const onCloseTarget=overCloseTarget.get()||closing.get();let{x:x,y:y}=isDragging?position.get():clampToBounds(position.get(),getBounds(avoidance.get()));let scale=isDragging?DRAGGING_SCALE:1;if(onCloseTarget){x=closeTargetCenter.x-windowSize.width/2;y=closeTargetCenter.y-windowSize.height/2;scale=closing.get()?0:OVER_CLOSE_TARGET_SCALE;}const spring=isDragging&&!onCloseTarget?FOLLOW_SPRING:SETTLE_SPRING;return{width:windowSize.width,height:windowSize.height,opacity:closing.get()?withTiming(0,{duration:CLOSE_ANIMATION_MS}):1,transform:[{translateX:withSpring(x,spring)},{translateY:withSpring(y,spring)},{scale:withSpring(scale,spring)}]};})" };
const memoResult = react.memo(function ConjureAppPictureInPicture(frameId) {
  let View;
  let avoidance;
  let closure_9;
  let handleGesture;
  let intl;
  let items17;
  let items18;
  let items20;
  let obj11;
  let obj12;
  let obj3;
  let obj6;
  let obj8;
  let obj9;
  let str2;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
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
  let windowGesture;
  let windowHeight;
  let windowWidth;
  frameId = frameId.frameId;
  const stackOffset = frameId.stackOffset;
  size = frameId.size;
  ({ windowWidth, windowHeight, safeArea, avoidance } = frameId);
  const closeTargetCenter = frameId.closeTargetCenter;
  const closeTargetShown = frameId.closeTargetShown;
  const closeTargetHovered = frameId.closeTargetHovered;
  let str;
  MIN_PAN_GESTURE_MOVE = undefined;
  let c10;
  let callback;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  let sharedValue3;
  let sharedValue4;
  let callback1;
  let callback2;
  let callback21;
  let callback4;
  let memo2;
  let tmp = callback1();
  let tmp2 = frameId;
  obj = frameId(size[14]);
  let items = [closeTargetShown];
  let items1 = [frameId];
  const stateFromStores = obj.useStateFromStores(items, () => metroImportAll(FramesStore.getFrame(frameId)), items1);
  const tmp5 = frameId(size[26]);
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
  const tmp2Result = tmp2(size[27]);
  let tmp8 = 2 === tmp2Result.useEmbeddedAppShimVersion(tmp2(tmp3[28]).CONJURE_APP_PICTURE_IN_PICTURE_LOCATION);
  MIN_PAN_GESTURE_MOVE = tmp8;
  let tmp9 = sharedValue;
  const tmp2Result10 = tmp2(size[29]);
  let result = tmp2Result10.isConjureAppPictureInPictureInteractive(stateFromStores, sharedValue);
  c10 = result;
  let obj4 = avoidance;
  let items2 = [result, size];
  const memo = avoidance.useMemo(() => {
    obj = conjureAppPictureInPictureLayout;
    return obj.getPictureInPictureWindowSize(size, c10);
  }, items2);
  let items3 = [closure_25, , , , , ];
  const useCallback = avoidance.useCallback;
  items3[1] = tmp2(size[12]).getPictureInPictureBounds;
  items3[2] = windowWidth;
  items3[3] = windowHeight;
  items3[4] = safeArea;
  items3[5] = memo;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items3;
  class ConjureAppPictureInPictureTsx4 {
    constructor(top) {
      obj = { windowWidth, windowHeight, safeArea, size, topAvoidance: top.top, bottomAvoidance: top.bottom };
      return _undefined(obj);
    }
  }
  let items4 = [tmp13, tmp14, tmp15, tmp16, tmp17];
  ConjureAppPictureInPictureTsx4.__closure = items4;
  ConjureAppPictureInPictureTsx4.__workletHash = 5117941240630;
  ConjureAppPictureInPictureTsx4.__initData = tmp12;
  let items5 = [windowWidth, windowHeight, safeArea, memo];
  callback = useCallback(ConjureAppPictureInPictureTsx4, items5);
  const useSharedValue = tmp2(tmp3[18]).useSharedValue;
  tmp2(size[18]);
  const tmp2Result12 = tmp2(size[12]);
  sharedValue = useSharedValue(tmp2Result12.getStackedPosition(stackOffset, callback(avoidance.get())));
  const tmp2Result13 = tmp2(size[18]);
  sharedValue1 = tmp2Result13.useSharedValue(sharedValue.get());
  const tmp2Result14 = tmp2(size[18]);
  sharedValue2 = tmp2Result14.useSharedValue(false);
  let items6 = [avoidance, callback, stackOffset, sharedValue2, sharedValue];
  const effect = obj4.useEffect(() => {
    if (!sharedValue2.get()) {
      set = sharedValue.set;
      obj = conjureAppPictureInPictureLayout;
      const result = set(obj.getStackedPosition(stackOffset, callback(avoidance.get())));
    }
  }, items6);
  const tmp2Result15 = tmp2(size[18]);
  sharedValue3 = tmp2Result15.useSharedValue(false);
  const tmp2Result16 = tmp2(size[18]);
  sharedValue4 = tmp2Result16.useSharedValue(false);
  const tmp2Result17 = tmp2(size[18]);
  const sharedValue5 = tmp2Result17.useSharedValue(false);
  let items7 = [frameId];
  callback1 = obj4.useCallback(() => {
    const tmp = metroImportAll(FramesStore.getFrame(frameId));
    if (null != tmp) {
      obj = conjureBackgroundFrames;
      const result = obj.returnToConjureFrameSurface(tmp);
    }
  }, items7);
  let items8 = [frameId, str];
  callback2 = obj4.useCallback(() => {
    obj = conjureAppPictureInPictureActions2;
    return obj.showConjureAppPictureInPictureActions(frameId, str);
  }, items8);
  let items9 = [frameId];
  const callback3 = obj4.useCallback(() => {
    const timerId = setTimeout(() => stackOffset(size[31])(frameId), 180);
  }, items9);
  const items10 = [closure_26, sharedValue5, , ];
  const useCallback2 = obj4.useCallback;
  items10[2] = tmp2(size[32]).scheduleOnRN;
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
  callback4 = obj4.useCallback(() => {
    obj = frameId(size[33]);
    return obj.triggerHapticFeedback(frameId(size[33]).HapticFeedbackTypes.IMPACT_MEDIUM);
  }, []);
  const items13 = [avoidance, callback21, sharedValue1, sharedValue3, callback, callback4, result, sharedValue2, callback1, sharedValue4, sharedValue, callback2, closeTargetCenter, closeTargetHovered, closeTargetShown];
  const memo1 = obj4.useMemo(() => {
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
    let tmp49;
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
    items2[7] = _mod1714.scheduleOnRN;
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
    obj = { windowGesture: null, handleGesture: null };
    const Gesture4 = LegacyBaseButton.Gesture;
    if (c10) {
      const TapResult1 = Gesture4.Tap();
      obj.windowGesture = TapResult1.enabled(false);
      const Gesture5 = LegacyBaseButton.Gesture;
      obj.handleGesture = Gesture5.Race(onFinalizeResult, onStartResult1, onEndResult1);
      tmp49 = obj;
    } else {
      obj.windowGesture = Gesture4.Race(onFinalizeResult, onStartResult1, onEndResult1);
      tmp49 = obj;
    }
    return tmp49;
  }, items13);
  ({ handleGesture, windowGesture } = memo1);
  const items14 = [closure_32, sharedValue3, sharedValue4, sharedValue5, sharedValue, , , , , , , , , , , , ];
  const useAnimatedStyle = tmp2(tmp3[18]).useAnimatedStyle;
  tmp2(size[18]);
  items14[5] = tmp2(size[12]).clampToBounds;
  items14[6] = callback;
  items14[7] = avoidance;
  items14[8] = 1.05;
  items14[9] = closeTargetCenter;
  items14[10] = memo;
  items14[11] = 0.4;
  items14[12] = sharedValue1;
  items14[13] = sharedValue2;
  items14[14] = tmp2(size[19]).withTiming;
  items14[15] = 180;
  items14[16] = tmp2(size[34]).withSpring;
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
  c10 = undefined;
  let c11;
  let c12;
  let c13;
  let c14;
  let c15;
  [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53] = items14;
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
        const diff = _undefined8.x - _undefined9.width / 2;
        const diff1 = _undefined8.y - _undefined9.height / 2;
        let num4 = 0;
        if (!_undefined3.get()) {
          num4 = c10;
        }
        num2 = num4;
        y = diff1;
        x = diff;
      }
      if (value) {
        let tmp16;
        if (!value4) {
          tmp16 = c11;
        }
        size = { width: null, height: null, opacity: num, transform: items };
        ({ width: obj.width, height: obj.height } = _undefined9);
        if (_undefined3.get()) {
          const obj2 = { duration };
          num = _undefined10(0, obj2);
        }
        items = [{ translateX: _undefined11(x, tmp16) }, , ];
        const obj3 = { translateX: _undefined11(x, tmp16) };
        items[1] = { translateY: _undefined11(y, tmp16) };
        const obj4 = { translateY: _undefined11(y, tmp16) };
        items[2] = { scale: _undefined11(num2, tmp16) };
        const obj5 = { scale: _undefined11(num2, tmp16) };
        return size;
      }
      tmp16 = c12;
    }
  }
  const items15 = [tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53];
  ConjureAppPictureInPictureTsx11.__closure = items15;
  ConjureAppPictureInPictureTsx11.__workletHash = 14536841169314;
  ConjureAppPictureInPictureTsx11.__initData = tmp37;
  const items16 = [stateFromStores, str, tmp8];
  const animatedStyle = useAnimatedStyle(ConjureAppPictureInPictureTsx11);
  memo2 = obj4.useMemo(() => {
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
  [][0] = memo2;
  if (null == stateFromStores) {
    return null;
  } else {
    let obj2 = { accessibilityRole: "button", accessibilityLabel: intl.formatToPlainString(stackOffset(tmp3[35]).dPf03z, obj3), accessibilityActions: memo2.map((name) => ({ name: name.name, label: name.label })), onAccessibilityAction: tmp55 };
    intl = tmp2(tmp3[24]).intl;
    obj3 = { appName: str };
    let obj5 = { theme: stateFromStores.DARK, children: callback(View, obj6) };
    const ThemeContextProvider = tmp2(tmp3[36]).ThemeContextProvider;
    obj6 = { style: items17, children: items18 };
    items17 = [tmp.window, animatedStyle];
    let tmp73Result = null;
    View = stackOffset(tmp3[18]).View;
    const tmp72 = stackOffset;
    if (null != handleGesture) {
      const obj7 = { gesture: handleGesture, children: c10(closeTargetCenter, obj8) };
      obj8 = { style: tmp.handle, accessible: true, children: c10(closeTargetCenter, obj9) };
      const GestureDetector = tmp2(tmp3[21]).GestureDetector;
      const merged = Object.assign(obj2);
      obj9 = { style: tmp.grip };
      tmp73Result = tmp73(GestureDetector, obj7);
    }
    items18 = [tmp73Result, , , ];
    const obj10 = { gesture: windowGesture, children: c10(closeTargetCenter, obj11) };
    obj11 = { style: tmp.content, accessible: !result, children: callback(closeTargetCenter, obj12) };
    const GestureDetector2 = tmp2(tmp3[21]).GestureDetector;
    if (result) {
      obj2 = {};
    }
    const merged1 = Object.assign(obj2);
    const items19 = [tmp.mask, ];
    obj12 = { style: items19, pointerEvents: str2, children: items20 };
    const tmp65 = result && tmp.interactiveMask;
    items19[1] = tmp65;
    str2 = "none";
    if (result) {
      str2 = "auto";
    }
    const obj13 = { frameId, level: tmp2(size[38]).FrameStackLevel.AboveAppContent, presentation: sharedValue4 };
    const tmp72Result = tmp72(size[37]);
    items20 = [c10(tmp72Result, obj13), ];
    let tmp73Result2 = null;
    if (tmp9) {
      const obj14 = { frame: stateFromStores, appName: str };
      tmp73Result2 = tmp73(callback2, obj14);
    }
    items20[1] = tmp73Result2;
    items18[1] = c10(GestureDetector2, obj10);
    const obj15 = { frame: stateFromStores, canMute: tmp8, interactive: result };
    items18[2] = c10(SoundBadge, obj15);
    const obj16 = { onPress: callback21 };
    items18[3] = c10(CloseButton, obj16);
    return c10(ThemeContextProvider, obj5);
  }
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/background_frames/native/ConjureAppPictureInPicture.tsx");

export default memoResult;
export const SHOWS_STATIC_CARD = tmp4;
