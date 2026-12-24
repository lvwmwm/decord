// Module ID: 20614
// Function ID: 20615
// Name: MediaPlaybackPanelUI
// Dependencies: [32, 19, 14778, 16953, 12112, 12111, 21, 5396, 575, 1637, 1503, 20613, 1662, 10145, 12115, 20414, 5949, 6859, 5934, 20416, 7824, 7187, 20615, 2]
// Exports: default

// Module 20614 (MediaPlaybackPanelUI)
import react2 from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import _mod1662 from "module_1662" /* 1662 */;
import spring_spring from "spring/spring" /* 5934 */;
import timing_timing from "timing/timing" /* 5949 */;
import timingPresets from "timingPresets" /* 6859 */;
import cheapWorkletShallowEqual from "cheapWorkletShallowEqual" /* 10145 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12111 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 12112 */;
import MorphablePanelUtils from "MorphablePanelUtils" /* 20414 */;
import useMorphablePanelGesture from "useMorphablePanelGesture" /* 20416 */;
import MediaPlaybackPanelStateContextDefault from "MediaPlaybackPanelStateContext" /* 20613 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import SafeAreaDisabledStore from "SafeAreaDisabledStore" /* 14778 */;
import MediaPlaybackPanelConstants from "MediaPlaybackPanelConstants" /* 16953 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size_mod from "module_2" /* 2 */;

const react = react2;
let _require, set;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let rect;
let tmp3;
const useSafeAreaInsetsDefault = tmp3(1637);
const _modDef1662 = tmp3(1662);
const updateSharedValueIfChangedDefault = tmp3(12115);
const useMorphablePanelGestureDefault = tmp3(20416);
const useContext = react2.useContext;
({ MEDIA_PLAYBACK_PANEL_LAYOUT_PHYSICS: metroImportDefault, MediaPlaybackPanelModes: metroImportAll } = MediaPlaybackPanelConstants);
const IS_IOS = MorphablePanelConstants.IS_IOS;
const BORDER_RADIUS_PHYSICS = VoicePanelConstants.BORDER_RADIUS_PHYSICS;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { wrapperAnimationPresets: { opacity: 0 }, wrapper: { position: "absolute", top: 0, left: 0, zIndex: 1 }, mask: rect, maskElevation: obj2, maskEmptyElevation: { xOffset: 0, yOffset: 0, shadowColorIos: "#000000", shadowOpacity: 0, shadowRadius: 0, elevation: 0, shadowColorAndroid: "#000000" }, content: obj3 };
rect = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden", borderWidth: 1, borderRadius: nativeDefault.radii.xl, borderColor: nativeDefault.colors.CHAT_BORDER };
createStyles = createStyles.createStyles;
obj2 = {};
let merged = Object.assign(nativeDefault.shadows.SHADOW_LOW_HOVER);
obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let closure_12 = createStyles(obj);
let closure_13 = { code: "(function MediaPlaybackPanelUITsx1(){let[mode,windowDimensions,canShowPIP]=this.__closure;return{mode:mode.get(),windowDimensions:windowDimensions,canShowPIP:canShowPIP.get()};})" };
let closure_14 = { code: "(function MediaPlaybackPanelUITsx2(props,previous){let[cheapWorkletShallowEqual,workletMediaPlaybackPanelModesPip,updateSharedValueIfChanged,wrapperDimensions,workletMediaPlaybackPanelModesDismissed,wrapperOffset]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{mode:modeToSet,windowDimensions:windowDimensions,canShowPIP:canShowPIP}=props;switch(modeToSet){case workletMediaPlaybackPanelModesPip:{const{width:width,height:height}=canShowPIP?{width:120,height:120}:{width:0,height:0};updateSharedValueIfChanged(wrapperDimensions,{width:width,height:height});break;}case workletMediaPlaybackPanelModesDismissed:updateSharedValueIfChanged(wrapperOffset,{y:windowDimensions.height});break;default:modeToSet;}})" };
let closure_15 = { code: "(function MediaPlaybackPanelUITsx3(){let[mode,wrapperDimensions,pipAvoidanceSpecs,wrapperOffset,windowDimensions,safeArea,pipState]=this.__closure;return{mode:mode.get(),wrapperDimensions:wrapperDimensions.get(),pipAvoidanceSpecs:pipAvoidanceSpecs.get(),wrapperOffset:wrapperOffset.get(),windowDimensions:windowDimensions,safeArea:safeArea,pipState:pipState.get()};})" };
let closure_16 = { code: "(function MediaPlaybackPanelUITsx4(props,previous){let[cheapWorkletShallowEqual,workletMediaPlaybackPanelModesPip,getClampedPIPPosition,safeArea,disableHorizontalSafeAreas,wrapperOpacity,workletMediaPlaybackPanelModesDismissed,animateWrapperTranslation,wrapperTranslationX,wrapperTranslationY]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{mode:mode,wrapperDimensions:wrapperDimensions,pipAvoidanceSpecs:pipAvoidanceSpecs,wrapperOffset:wrapperOffset,windowDimensions:windowDimensions,pipState:pipState}=props;let x=0;let y=0;const{gestureActive:gestureActive}=wrapperOffset;const{x:pipX,y:pipY}=pipState;switch(mode){case workletMediaPlaybackPanelModesPip:{const clampedPosition=getClampedPIPPosition({pipX:pipX,pipY:pipY,width:120,height:120,windowDimensions:windowDimensions,safeArea:safeArea,bottomAvoidanceRegion:pipAvoidanceSpecs.bottom,topAvoidanceRegion:pipAvoidanceSpecs.top,positionOffset:gestureActive?wrapperOffset:undefined,disableHorizontalSafeAreas:disableHorizontalSafeAreas});x=clampedPosition.x;y=clampedPosition.y;wrapperOpacity.set(1);break;}case workletMediaPlaybackPanelModesDismissed:{y=wrapperDimensions.height;wrapperOpacity.set(0);break;}}const previousPIPState=previous===null||previous===void 0?void 0:previous.pipState;const pipPositionChanged=pipX!==(previousPIPState===null||previousPIPState===void 0?void 0:previousPIPState.x)||pipY!==(previousPIPState===null||previousPIPState===void 0?void 0:previousPIPState.y);const shouldAnimateForPIP=mode===workletMediaPlaybackPanelModesPip&&pipPositionChanged&&!wrapperOffset.gestureActive;animateWrapperTranslation.set(shouldAnimateForPIP||mode!==workletMediaPlaybackPanelModesPip);wrapperTranslationX.set(x);wrapperTranslationY.set(y);})" };
let closure_17 = { code: "(function MediaPlaybackPanelUITsx5(){let[withTiming,wrapperOpacity,timingFast,animateWrapperTranslation,withSpring,wrapperTranslationX,MEDIA_PLAYBACK_PANEL_LAYOUT_PHYSICS,wrapperTranslationY,wrapperDimensions,wrapperElevationStyles]=this.__closure;const opacity=withTiming(wrapperOpacity.get(),timingFast,'respect-motion-settings');return{transform:[{translateX:animateWrapperTranslation.get()?withSpring(wrapperTranslationX.get(),MEDIA_PLAYBACK_PANEL_LAYOUT_PHYSICS,'animate-always'):wrapperTranslationX.get()},{translateY:animateWrapperTranslation.get()?withSpring(wrapperTranslationY.get(),MEDIA_PLAYBACK_PANEL_LAYOUT_PHYSICS,animateWrapperTranslation.get()?'respect-motion-settings':'animate-never'):wrapperTranslationY.get()}],opacity:opacity,width:wrapperDimensions.get().width,height:wrapperDimensions.get().height,...wrapperElevationStyles};})" };
let closure_18 = { code: "(function MediaPlaybackPanelUITsx6(){let[withSpring,borderRadius,BORDER_RADIUS_PHYSICS,maskElevationStyles]=this.__closure;return{borderRadius:withSpring(borderRadius,BORDER_RADIUS_PHYSICS,'animate-always'),...maskElevationStyles};})" };
let closure_19 = { code: "(function MediaPlaybackPanelUITsx7(){let[workletWindowDimensionsWidth,workletWindowDimensionsHeight]=this.__closure;return{position:'absolute',top:0,left:0,width:workletWindowDimensionsWidth,height:workletWindowDimensionsHeight,overflow:'hidden'};})" };
let closure_20 = { code: "(function MediaPlaybackPanelUITsx8(){let[workletStylesContentBackgroundColor]=this.__closure;const topBorderRadius=0;const top=0;return{flexDirection:'column',backgroundColor:workletStylesContentBackgroundColor,borderTopStartRadius:topBorderRadius,borderTopEndRadius:topBorderRadius,top:top,overflow:'hidden'};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/media_panel/native/MediaPlaybackPanelUI.tsx");

export default function MediaPlaybackPanelUI() {
  let DISMISSED;
  let PIP;
  let canShowPIP;
  let height;
  let pipAvoidanceSpecs;
  let pipState;
  let pipState2;
  let tmp10;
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
  let tmp36;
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
  let tmp62;
  let tmp63;
  let tmp64;
  let tmp65;
  let tmp66;
  let tmp67;
  let tmp68;
  let tmp69;
  let tmp70;
  let tmp71;
  let tmp72;
  let tmp78;
  let tmp79;
  let tmp8;
  let tmp80;
  let tmp81;
  let tmp82;
  let tmp86;
  let tmp87;
  let tmp9;
  let tmp90;
  let tmp91;
  let width;
  let wrapperDimensions;
  let wrapperOffset;
  let wrapperOffset2;
  let tmp = closure_12;
  let tmp2 = closure_12();
  const tmp3 = importDefault;
  const tmp4 = dependencyMap;
  const tmp5 = useWindowDimensionsDefault();
  const tmp6 = useContext(MediaPlaybackPanelStateContextDefault);
  ({ wrapperDimensions, wrapperOffset } = tmp6);
  ({ height, width } = tmp5);
  let obj = _mod1662;
  let items = [closure_19, width, height];
  let c0;
  let c1;
  [tmp8, tmp9, tmp10] = items;
  class MediaPlaybackPanelUITsx7 {
    constructor() {
      size = { position: "absolute", top: 0, left: 0, width, height, overflow: "hidden" };
      return size;
    }
  }
  const items1 = [tmp9, tmp10];
  MediaPlaybackPanelUITsx7.__closure = items1;
  MediaPlaybackPanelUITsx7.__workletHash = 13954428877576;
  MediaPlaybackPanelUITsx7.__initData = tmp8;
  let animatedStyle1;
  let animatedStyle2;
  const animatedStyle = obj.useAnimatedStyle(MediaPlaybackPanelUITsx7);
  const tmpResult = tmp();
  _require = tmpResult;
  const tmp13 = useSafeAreaInsetsDefault();
  const tmp14 = useWindowDimensionsDefault();
  const obj2 = react;
  const context = react.useContext(MediaPlaybackPanelStateContextDefault);
  let mode = context.mode;
  ({ DISMISSED, PIP } = metroImportAll);
  ({ pipState, pipAvoidanceSpecs, canShowPIP } = context);
  const items2 = [closure_13, mode, tmp14, canShowPIP];
  c0 = undefined;
  c1 = undefined;
  let c2;
  [tmp18, tmp19, tmp20, tmp21] = items2;
  const tmp7Result = _mod1662;
  class MediaPlaybackPanelUITsx1 {
    constructor() {
      const obj = { mode: _undefined.get(), windowDimensions, canShowPIP: _undefined2.get() };
      return obj;
    }
  }
  const items3 = [tmp19, tmp20, tmp21];
  MediaPlaybackPanelUITsx1.__closure = items3;
  MediaPlaybackPanelUITsx1.__workletHash = 15013094532527;
  MediaPlaybackPanelUITsx1.__initData = tmp18;
  const items4 = [closure_14, , , , , , ];
  const useAnimatedReaction = tmp7Result.useAnimatedReaction;
  items4[1] = cheapWorkletShallowEqual.cheapWorkletShallowEqual;
  items4[2] = PIP;
  items4[3] = updateSharedValueIfChangedDefault;
  items4[4] = wrapperDimensions;
  items4[5] = DISMISSED;
  items4[6] = wrapperOffset;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  let c4;
  let c5;
  [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28] = items4;
  class MediaPlaybackPanelUITsx2 {
    constructor(mode, arg1) {
      const tmp = arg1;
      const tmp2 = c0;
      if (!tmp2(mode, tmp)) {
        mode = mode.mode;
        if (c1 === mode) {
          size = { width: null, height: null };
          const tmp9 = mode.canShowPIP ? { width: 120, height: 120 } : { width: 0, height: 0 };
          ({ width: obj2.width, height: obj2.height } = tmp9);
          _undefined(c3, size);
        } else if (c4 === mode) {
          const obj = { y: tmp3.height };
          _undefined(c5, obj);
        }
      }
    }
  }
  const items5 = [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28];
  MediaPlaybackPanelUITsx2.__closure = items5;
  MediaPlaybackPanelUITsx2.__workletHash = 11211713405293;
  MediaPlaybackPanelUITsx2.__initData = tmp22;
  const animatedReaction = useAnimatedReaction(MediaPlaybackPanelUITsx1, MediaPlaybackPanelUITsx2);
  const tmp7Result9 = _mod1662;
  const sharedValue = tmp7Result9.useSharedValue(0);
  const tmp7Result10 = _mod1662;
  const sharedValue1 = tmp7Result10.useSharedValue(0);
  const tmp7Result11 = _mod1662;
  const sharedValue2 = tmp7Result11.useSharedValue(0);
  const tmp7Result12 = _mod1662;
  const sharedValue3 = tmp7Result12.useSharedValue(false);
  const items6 = [closure_15, mode, wrapperDimensions, pipAvoidanceSpecs, wrapperOffset, tmp14, tmp13, pipState];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  let c6;
  [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43] = items6;
  const tmp34 = SafeAreaDisabledStore((shouldDisableSafeAreas) => shouldDisableSafeAreas.shouldDisableSafeAreas());
  const tmp7Result13 = _mod1662;
  class MediaPlaybackPanelUITsx3 {
    constructor() {
      const obj = { mode: _undefined.get(), wrapperDimensions: _undefined2.get(), pipAvoidanceSpecs: _undefined3.get(), wrapperOffset: _undefined4.get(), windowDimensions, safeArea, pipState: _undefined5.get() };
      return obj;
    }
  }
  const items7 = [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43];
  MediaPlaybackPanelUITsx3.__closure = items7;
  MediaPlaybackPanelUITsx3.__workletHash = 7830339562823;
  MediaPlaybackPanelUITsx3.__initData = tmp36;
  const items8 = [closure_16, , , , , , , , , , ];
  const useAnimatedReaction2 = tmp7Result13.useAnimatedReaction;
  items8[1] = cheapWorkletShallowEqual.cheapWorkletShallowEqual;
  items8[2] = PIP;
  items8[3] = MorphablePanelUtils.getClampedPIPPosition;
  items8[4] = tmp13;
  items8[5] = tmp34;
  items8[6] = sharedValue2;
  items8[7] = DISMISSED;
  items8[8] = sharedValue3;
  items8[9] = sharedValue;
  items8[10] = sharedValue1;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  let c7;
  let c8;
  let c9;
  [tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54] = items8;
  class MediaPlaybackPanelUITsx4 {
    constructor(arg0, pipState) {
      let mode;
      let pipAvoidanceSpecs;
      let tmp10;
      let wrapperOffset;
      let x;
      let x2;
      let y;
      let y2;
      const tmp = c0;
      const tmp2 = pipState;
      if (!tmp(arg0, tmp2)) {
        let pipState2;
        ({ mode, pipAvoidanceSpecs, wrapperOffset, pipState } = arg0);
        ({ x, y } = pipState);
        if (c1 === mode) {
          size = { pipX: x, pipY: y, width: 120, height: 120, windowDimensions: tmp4, safeArea, bottomAvoidanceRegion: null, topAvoidanceRegion: null, positionOffset: tmp10, disableHorizontalSafeAreas };
          ({ bottom: obj.bottomAvoidanceRegion, top: obj.topAvoidanceRegion } = pipAvoidanceSpecs);
          tmp10 = undefined;
          if (tmp5) {
            tmp10 = wrapperOffset;
          }
          ({ x: x2, y: y2 } = _undefined(size));
          _undefined(size);
          const result = _undefined.set(1);
        } else {
          y2 = 0;
          x2 = 0;
          if (c6 === mode) {
            y2 = tmp3.height;
            const result1 = _undefined.set(0);
            x2 = 0;
          }
        }
        if (pipState != null) {
          pipState2 = pipState.pipState;
        }
        let tmp15 = mode === tmp6;
        if (tmp15) {
          let x1;
          if (pipState2 != null) {
            x1 = pipState2.x;
          }
          let tmp17 = x !== x1;
          if (!tmp17) {
            let y1;
            if (pipState2 != null) {
              y1 = pipState2.y;
            }
            tmp17 = y !== y1;
          }
          tmp15 = tmp17;
        }
        if (tmp15) {
          tmp15 = !wrapperOffset.gestureActive;
        }
        set = _undefined2.set;
        if (!tmp15) {
          tmp15 = mode !== tmp6;
        }
        const result2 = set(tmp15);
        const result3 = _undefined3.set(x2);
        const result4 = _undefined4.set(y2);
      }
    }
  }
  const items9 = [tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54];
  MediaPlaybackPanelUITsx4.__closure = items9;
  MediaPlaybackPanelUITsx4.__workletHash = 4128197271475;
  MediaPlaybackPanelUITsx4.__initData = tmp44;
  const animatedReaction2 = useAnimatedReaction2(MediaPlaybackPanelUITsx3, MediaPlaybackPanelUITsx4);
  if (mode.get() === metroImportAll.PIP) {
    let maskEmptyElevation;
    const tmp56 = IS_IOS;
    if (tmp56) {
      maskEmptyElevation = tmpResult.maskElevation;
    }
    if (mode.get() === metroImportAll.PIP) {
      let maskEmptyElevation2;
      const tmp57 = IS_IOS;
      if (!tmp57) {
        maskEmptyElevation2 = tmpResult.maskElevation;
      }
      const items10 = [closure_17, , , , , , , , , , ];
      const useAnimatedStyle = tmp7(1662).useAnimatedStyle;
      _mod1662;
      items10[1] = timing_timing.withTiming;
      items10[2] = sharedValue2;
      items10[3] = timingPresets.timingFast;
      items10[4] = sharedValue3;
      items10[5] = spring_spring.withSpring;
      items10[6] = sharedValue;
      items10[7] = metroImportDefault;
      items10[8] = sharedValue1;
      items10[9] = wrapperDimensions;
      items10[10] = maskEmptyElevation;
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      c4 = undefined;
      class MediaPlaybackPanelUITsx7 {
        constructor() {
          size = { position: "absolute", top: 0, left: 0, width, height, overflow: "hidden" };
          return size;
        }
      }
      c6 = undefined;
      c7 = undefined;
      c8 = undefined;
      c9 = undefined;
      [tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72] = items10;
      class MediaPlaybackPanelUITsx5 {
        constructor() {
          let value;
          let value3;
          const tmp = _undefined(_undefined2.get(), c2, "respect-motion-settings");
          if (_undefined3.get()) {
            value = _undefined4(closure_1_5.get(), c6, "animate-always");
          } else {
            value = closure_1_5.get();
          }
          const items = [{ translateX: value }, ];
          if (_undefined3.get()) {
            const value2 = _undefined5.get();
            let str2 = "animate-never";
            const tmp12 = c6;
            const tmp9 = _undefined4;
            if (_undefined3.get()) {
              str2 = "respect-motion-settings";
            }
            value3 = tmp9(value2, tmp12, str2);
          } else {
            value3 = _undefined5.get();
          }
          size = { transform: items, opacity: tmp, width: _undefined6.get().width, height: _undefined6.get().height };
          items[1] = { translateY: value3 };
          const merged = Object.assign(c9);
          return size;
        }
      }
      const items11 = [tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72];
      MediaPlaybackPanelUITsx5.__closure = items11;
      MediaPlaybackPanelUITsx5.__workletHash = 9950483941301;
      MediaPlaybackPanelUITsx5.__initData = tmp62;
      animatedStyle1 = useAnimatedStyle(MediaPlaybackPanelUITsx5);
      const xl = nativeDefault.radii.xl;
      const items12 = [closure_18, , , , ];
      const useAnimatedStyle2 = tmp7(1662).useAnimatedStyle;
      _mod1662;
      items12[1] = spring_spring.withSpring;
      items12[2] = xl;
      items12[3] = BORDER_RADIUS_PHYSICS;
      items12[4] = maskEmptyElevation2;
      c0 = undefined;
      c1 = undefined;
      class MediaPlaybackPanelUITsx1 {
        constructor() {
          const obj = { mode: _undefined.get(), windowDimensions, canShowPIP: _undefined2.get() };
          return obj;
        }
      }
      c3 = undefined;
      [tmp78, tmp79, tmp80, tmp81, tmp82] = items12;
      class MediaPlaybackPanelUITsx6 {
        constructor() {
          const obj = { borderRadius: _undefined(c1, closure_1_2, "animate-always") };
          const merged = Object.assign(c3);
          return obj;
        }
      }
      const items13 = [tmp79, tmp80, tmp81, tmp82];
      MediaPlaybackPanelUITsx6.__closure = items13;
      MediaPlaybackPanelUITsx6.__workletHash = 12576524992190;
      MediaPlaybackPanelUITsx6.__initData = tmp78;
      animatedStyle2 = useAnimatedStyle2(MediaPlaybackPanelUITsx6);
      const items14 = [animatedStyle1, , ];
      ({ wrapper: arr15[1], wrapperAnimationPresets: arr15[2] } = tmpResult);
      const items15 = [
        obj2.useMemo(() => {
              const items = [animatedStyle1, , ];
              ({ wrapper: arr[1], wrapperAnimationPresets: arr[2] } = mask);
              return items;
            }, items14),

      ];
      const items16 = [animatedStyle2, tmpResult.mask];
      items15[1] = obj2.useMemo(() => {
        const items = [animatedStyle2, mask.mask];
        return items;
      }, items16);
      class MediaPlaybackPanelUITsx2 {
        constructor(mode, arg1) {
          const tmp = arg1;
          const tmp2 = c0;
          if (!tmp2(mode, tmp)) {
            mode = mode.mode;
            if (c1 === mode) {
              size = { width: null, height: null };
              const tmp9 = mode.canShowPIP ? { width: 120, height: 120 } : { width: 0, height: 0 };
              ({ width: obj2.width, height: obj2.height } = tmp9);
              _undefined(c3, size);
            } else if (c4 === mode) {
              const obj = { y: tmp3.height };
              _undefined(c5, obj);
            }
          }
        }
      }
      [tmp86, tmp87] = items15;
      const backgroundColor = tmp2.content.backgroundColor;
      _slicedToArray(items15, 2);
      const items17 = [closure_20, backgroundColor];
      c0 = undefined;
      [tmp90, tmp91] = items17;
      const tmp7Result16 = _mod1662;
      class MediaPlaybackPanelUITsx8 {
        constructor() {
          return { flexDirection: "column", backgroundColor, borderTopStartRadius: 0, borderTopEndRadius: 0, top: 0, overflow: "hidden" };
        }
      }
      const items18 = [tmp91];
      MediaPlaybackPanelUITsx8.__closure = items18;
      MediaPlaybackPanelUITsx8.__workletHash = 10244388432864;
      MediaPlaybackPanelUITsx8.__initData = tmp90;
      const animatedStyle3 = tmp7Result16.useAnimatedStyle(MediaPlaybackPanelUITsx8);
      const context1 = obj2.useContext(MediaPlaybackPanelStateContextDefault);
      ({ wrapperOffset: wrapperOffset2, pipState: pipState2 } = context1);
      const obj3 = { panGestureEnabled: true, mode: useMorphablePanelGesture.MorphablePanelModes.PIP, pipState: pipState2, wrapperOffset: wrapperOffset2 };
      const tmp3Result = useMorphablePanelGestureDefault;
      const tmp3ResultResult = tmp3Result(obj3);
      const LayerScope = tmp7(7824).LayerScope;
      const View = _modDef1662.View;
      const View2 = _modDef1662.View;
      const View3 = _modDef1662.View;
      class MediaPlaybackPanelUITsx3 {
        constructor() {
          const obj = { mode: _undefined.get(), wrapperDimensions: _undefined2.get(), pipAvoidanceSpecs: _undefined3.get(), wrapperOffset: _undefined4.get(), windowDimensions, safeArea, pipState: _undefined5.get() };
          return obj;
        }
      }
      const items19 = [tmp2.content, animatedStyle3];
      const View4 = _modDef1662.View;
      return <LayerScope>{null}</LayerScope>;
    }
    maskEmptyElevation2 = tmpResult.maskEmptyElevation;
  }
  maskEmptyElevation = tmpResult.maskEmptyElevation;
};
