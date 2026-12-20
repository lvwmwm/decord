// Module ID: 14812
// Function ID: 14813
// Name: MediaViewer
// Dependencies: [32, 19, 17, 21, 1381, 8918, 7667, 7694, 8948, 14813, 1659, 14797, 8983, 14815, 5756, 5788, 1712, 9940, 14816, 9942, 2]

// Module 14812 (MediaViewer)
import _mod1659 from "module_1659" /* 1659 */;
import _mod1712 from "module_1712" /* 1712 */;
import useBackPressHandlerDefault from "useBackPressHandler" /* 5756 */;
import timing_timing from "timing/timing" /* 5788 */;
import useAnalyticsLocations from "useAnalyticsLocations" /* 7667 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7694 */;
import useVideoControls from "useVideoControls" /* 8918 */;
import MediaViewerDimensionsContext from "MediaViewerDimensionsContext" /* 8948 */;
import DeviceOrientation from "DeviceOrientation" /* 8983 */;
import MediaViewerEntranceJankExperiment from "MediaViewerEntranceJankExperiment" /* 14797 */;
import useMediaViewerClosePositionDefault from "useMediaViewerClosePosition" /* 14813 */;
import useMediaViewerPanGesture from "useMediaViewerPanGesture" /* 14815 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size_mod from "module_2" /* 2 */;

const useAnalyticsLocationsDefault = useAnalyticsLocations;
let _undefined, _undefined2;

let StyleSheet;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let tmp;
const _modDef1659 = tmp(1659);
const StatusBarDefault = tmp(9940);
const HomeIndicatorDefault = tmp(9942);
const MediaViewerPagerDefault = tmp(14816);
function handleOrientationChange() {
  const tmp = closure_9;
  if (tmp) {
    const obj = useVideoControls;
    const result = obj.unpauseCurrentVideoIfNeeded();
  }
}
function MediaViewer(arg0) {
  let height;
  let index;
  let isClosing;
  let isInteracting;
  let items10;
  let items11;
  let items12;
  let items13;
  let onClose;
  let onLongPress;
  let originLayout;
  let overlayEnabled;
  let renderMedia;
  let renderOverlay;
  let sources;
  let str;
  let swipeVelocityThreshold;
  let syncer;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp7;
  let tmp8;
  let translatePos;
  let width;
  ({ onClose, syncer } = arg0);
  isClosing = undefined;
  ({ onLongPress, originLayout, renderMedia, renderOverlay, swipeVelocityThreshold } = arg0);
  const tmp3 = useAnalyticsLocationsDefault;
  let items = [AnalyticsLocationDefault.MEDIA_VIEWER];
  const analyticsLocations = tmp3(items).analyticsLocations;
  let tmp5 = _slicedToArray;
  [tmp7, tmp8] = _slicedToArray(react.useState(true), 2);
  const tmp6 = _slicedToArray(react.useState(true), 2);
  let obj = MediaViewerDimensionsContext;
  const mediaViewerDimensions = obj.useMediaViewerDimensions();
  ({ width, height } = mediaViewerDimensions);
  ({ index, sources } = syncer);
  const tmp11 = useMediaViewerClosePositionDefault({ index, onClose, sources, windowHeight: height, windowWidth: width });
  let obj2 = _mod1659;
  const sharedValue = obj2.useSharedValue(0);
  const obj3 = MediaViewerEntranceJankExperiment;
  const isMediaViewerEntranceJankFixEnabled = obj3.useIsMediaViewerEntranceJankFixEnabled();
  const obj4 = DeviceOrientation;
  const orientationListener = obj4.useOrientationListener(handleOrientationChange);
  const obj5 = useMediaViewerPanGesture;
  const mediaViewerPanGestureConfig = obj5.useMediaViewerPanGestureConfig(tmp11, swipeVelocityThreshold, onClose);
  const dismiss = mediaViewerPanGestureConfig.dismiss;
  ({ translatePos, isClosing } = mediaViewerPanGestureConfig);
  ({ isInteracting, overlayEnabled } = mediaViewerPanGestureConfig);
  let items1 = [dismiss, isClosing];
  const tmp16 = useBackPressHandlerDefault;
  tmp16(react.useCallback(() => {
    if (!isClosing.get()) {
      dismiss();
    }
    return true;
  }, items1));
  const items2 = [closure_12, isMediaViewerEntranceJankFixEnabled, closure_10, sharedValue, , , ];
  const useAnimatedStyle = _mod1659.useAnimatedStyle;
  _mod1659;
  items2[4] = _mod1659.interpolate;
  items2[5] = translatePos;
  items2[6] = tmp11;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26] = items2;
  const tmp4 = react;
  class MediaViewerTsx1 {
    constructor() {
      let items;
      let min;
      let value;
      let backdrop = null;
      if (!c0) {
        backdrop = _undefined.backdrop;
      }
      const obj = { opacity: min(value, _undefined3(_undefined4.get(), items, [0, 1, 0])) };
      const merged = Object.assign(backdrop);
      min = Math.min;
      value = _undefined2.get();
      items = [-c5, 0, c5];
      return obj;
    }
  }
  const items3 = [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26];
  MediaViewerTsx1.__closure = items3;
  MediaViewerTsx1.__workletHash = 9666528360997;
  MediaViewerTsx1.__initData = tmp20;
  const obj6 = { backgroundColor: "transparent" };
  const animatedStyle = useAnimatedStyle(MediaViewerTsx1);
  const useState = tmp4.useState;
  let merged = Object.assign(StyleSheet.absoluteFillObject);
  const first = tmp5(useState(obj6), 1)[0];
  const items4 = [closure_14, isClosing, overlayEnabled, isInteracting, , , , , ];
  const useAnimatedStyle2 = tmp9(1659).useAnimatedStyle;
  _mod1659;
  items4[4] = timing_timing.withTiming;
  items4[5] = _mod1659.Easing;
  items4[6] = closure_13;
  items4[7] = _mod1712.scheduleOnRN;
  items4[8] = tmp8;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  let c6;
  let c7;
  [tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40] = items4;
  const tmp28 = StyleSheet;
  class MediaViewerTsx3 {
    constructor() {
      let tmp11;
      let tmp12;
      let tmp13;
      let opacity = 0;
      if (!_undefined.get()) {
        if (_undefined2.get()) {
          let tmp5;
          if (!_undefined3.get()) {
            const obj = { easing: _undefined5.linear, duration: 150 };
            tmp5 = _undefined4(1, obj);
          }
          opacity = tmp5;
        }
        const items = [c5, c6, c7];
        _undefined = undefined;
        _undefined2 = undefined;
        const obj2 = { easing: _undefined5.linear, duration: 75 };
        [tmp11, tmp12, tmp13] = items;
        class MediaViewerTsx2 {
          constructor() {
            tmp = closure_0(closure_1, false);
            return;
          }
        }
        const items1 = [tmp12, tmp13];
        MediaViewerTsx2.__closure = items1;
        MediaViewerTsx2.__workletHash = 15511291801203;
        MediaViewerTsx2.__initData = tmp11;
        tmp5 = _undefined4(0, obj2, "respect-motion-settings", MediaViewerTsx2);
      }
      return { opacity };
    }
  }
  const items5 = [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40];
  MediaViewerTsx3.__closure = items5;
  MediaViewerTsx3.__workletHash = 1090128570772;
  MediaViewerTsx3.__initData = tmp32;
  const animatedStyle2 = useAnimatedStyle2(MediaViewerTsx3);
  const items6 = [closure_15, overlayEnabled, isInteracting, , ];
  const useDerivedValue = tmp9(1659).useDerivedValue;
  _mod1659;
  items6[3] = _mod1712.scheduleOnRN;
  items6[4] = tmp8;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp43, tmp44, tmp45, tmp46, tmp47] = items6;
  class MediaViewerTsx4 {
    constructor() {
      const value = _undefined.get() && !_undefined2.get();
      if (value) {
        _undefined3(c3, true);
      }
    }
  }
  const items7 = [tmp44, tmp45, tmp46, tmp47];
  MediaViewerTsx4.__closure = items7;
  MediaViewerTsx4.__workletHash = 12989709664247;
  MediaViewerTsx4.__initData = tmp43;
  const derivedValue = useDerivedValue(MediaViewerTsx4);
  const items8 = [closure_16, isMediaViewerEntranceJankFixEnabled, closure_10, translatePos];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp49, tmp50, tmp51, tmp52] = items8;
  const tmp9Result4 = _mod1659;
  class MediaViewerTsx5 {
    constructor() {
      let items;
      let pan = null;
      if (!c0) {
        pan = uri.pan;
      }
      const obj = { transform: items };
      const merged = Object.assign(pan);
      items = [{ translateY: _undefined2.get() }];
      ({ translateY: _undefined2.get() });
      return obj;
    }
  }
  const items9 = [tmp50, tmp51, tmp52];
  MediaViewerTsx5.__closure = items9;
  MediaViewerTsx5.__workletHash = 9860653287522;
  MediaViewerTsx5.__initData = tmp49;
  const obj7 = { style: tmp28.absoluteFill, onAccessibilityEscape: dismiss, children: items10 };
  const animatedStyle1 = tmp9Result4.useAnimatedStyle(MediaViewerTsx5);
  items10 = [, , , , ];
  const obj8 = { barStyle: "light-content", hidden: !tmp7 };
  items10[0] = metroImportDefault(StatusBarDefault, obj8);
  const obj9 = { style: items11 };
  items11 = [closure_10.backdrop, animatedStyle];
  items10[1] = metroImportDefault(_modDef1659.View, obj9);
  const obj10 = { style: items12, children: metroImportDefault(MediaViewerPagerDefault, { entranceAnimationDriver: sharedValue, onLongPress, originLayout, panGestureConfig: mediaViewerPanGestureConfig, renderMedia, syncer }) };
  items12 = [closure_10.pan, animatedStyle1];
  const View = _modDef1659.View;
  items10[2] = metroImportDefault(View, obj10);
  const obj11 = { style: items13, pointerEvents: str, children: renderOverlay(dismiss, overlayEnabled, sharedValue) };
  items13 = [first, animatedStyle2];
  str = "none";
  const View2 = _modDef1659.View;
  const tmp54 = metroImportAll;
  const tmp55 = hasOwnProperty;
  if (tmp7) {
    str = "box-none";
  }
  items10[3] = metroImportDefault(View2, obj11);
  items10[4] = metroImportDefault(HomeIndicatorDefault, {});
  const children = tmp54(tmp55, obj7);
  return metroImportDefault(useAnalyticsLocations.AnalyticsLocationProvider, { value: analyticsLocations, children });
}
({ View: hasOwnProperty, StyleSheet } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = PlatformUtils.isAndroid();
let obj = { backdrop: obj2, pan: obj3 };
obj2 = { backgroundColor: "black" };
const create = StyleSheet.create;
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { alignItems: "center", justifyContent: "center" };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
let closure_10 = create(obj);
let closure_12 = { code: "(function MediaViewerTsx1(){let[isEntranceJankFixEnabled,styles,entranceAnimationDriver,interpolate,translatePos,closePosition]=this.__closure;return{...(isEntranceJankFixEnabled?null:styles.backdrop),opacity:Math.min(entranceAnimationDriver.get(),interpolate(translatePos.get(),[-closePosition,0,closePosition],[0,1,0]))};})" };
let closure_13 = { code: "(function MediaViewerTsx2(){let[scheduleOnRN,setShowHeader]=this.__closure;scheduleOnRN(setShowHeader,false);})" };
let closure_14 = { code: "(function MediaViewerTsx3(){let[isClosing,overlayEnabled,isInteracting,withTiming,Easing,_worklet_15511291801203_init_data,scheduleOnRN,setShowHeader]=this.__closure;return{opacity:isClosing.get()?0:overlayEnabled.get()&&!isInteracting.get()?withTiming(1,{easing:Easing.linear,duration:150}):withTiming(0,{easing:Easing.linear,duration:75},'respect-motion-settings',function MediaViewerTsx2Factory([_worklet_15511291801203_init_data,scheduleOnRN,setShowHeader]){const MediaViewerTsx2=function(){scheduleOnRN(setShowHeader,false);};MediaViewerTsx2.__closure=[scheduleOnRN,setShowHeader];MediaViewerTsx2.__workletHash=15511291801203;MediaViewerTsx2.__initData=_worklet_15511291801203_init_data;return MediaViewerTsx2;}([_worklet_15511291801203_init_data,scheduleOnRN,setShowHeader]))};})" };
let closure_15 = { code: "(function MediaViewerTsx4(){let[overlayEnabled,isInteracting,scheduleOnRN,setShowHeader]=this.__closure;if(overlayEnabled.get()&&!isInteracting.get()){scheduleOnRN(setShowHeader,true);}})" };
let closure_16 = { code: "(function MediaViewerTsx5(){let[isEntranceJankFixEnabled,styles,translatePos]=this.__closure;return{...(isEntranceJankFixEnabled?null:styles.pan),transform:[{translateY:translatePos.get()}]};})" };
const memoResult = react.memo(function MediaViewerWithProvider(arg0) {
  let obj2;
  const obj = { children: metroImportDefault(MediaViewer, obj2) };
  obj2 = {};
  const MediaViewerDimensionsProvider = MediaViewerDimensionsContext.MediaViewerDimensionsProvider;
  const merged = Object.assign(arg0);
  return metroImportDefault(MediaViewerDimensionsProvider, obj);
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/media_viewer/native/components/MediaViewer.tsx");

export default memoResult;
