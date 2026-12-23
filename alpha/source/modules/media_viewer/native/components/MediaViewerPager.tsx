// Module ID: 15209
// Function ID: 15210
// Name: MediaViewerPager
// Dependencies: [32, 19, 21, 9137, 9109, 9108, 12553, 15207, 1662, 15208, 5991, 7189, 9104, 1383, 15210, 15213, 15214, 2]

// Module 15209 (MediaViewerPager)
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7189 */;
import useMediaViewerSources from "useMediaViewerSources" /* 9104 */;
import MediaViewerItemPresenterDefault from "MediaViewerItemPresenter" /* 15210 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

let failResult, onStartResult;

const jsx = Fragment.jsx;
let closure_6 = { code: "(function MediaViewerPagerTsx1(){let[zoomScale,isClosing]=this.__closure;return zoomScale.get()<=1&&!isClosing.get();})" };
let closure_7 = { code: "(function MediaViewerPagerTsx2(_,manager){let[isPaging]=this.__closure;if(isPaging.get())manager.fail();})" };
let closure_8 = { code: "(function MediaViewerPagerTsx3(){let[zoomScale]=this.__closure;return zoomScale.get()>1;})" };
let closure_9 = { code: "(function MediaViewerPagerTsx4(isZoomed,previous){let[zoomed,isInteracting]=this.__closure;if(previous===isZoomed)return;zoomed.set(isZoomed);isInteracting.set(isZoomed);})" };
const memoResult = react.memo(function MediaViewerPager(entranceAnimationDriver) {
  let firstIndex;
  let height2;
  let isClosing;
  let isInteracting;
  let maximumZoomScale;
  let obj4;
  let onScrollWorklets;
  let pagerIndex;
  let panGestureConfig;
  let renderMedia;
  let sources;
  let tmp10Result2;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let usePagerProps;
  let width2;
  entranceAnimationDriver = entranceAnimationDriver.entranceAnimationDriver;
  const onLongPress = entranceAnimationDriver.onLongPress;
  const originLayout = entranceAnimationDriver.originLayout;
  ({ panGestureConfig, renderMedia } = entranceAnimationDriver);
  const syncer = entranceAnimationDriver.syncer;
  const index = syncer.index;
  const getSource = syncer.getSource;
  const zoomed = syncer.zoomed;
  pagerIndex = undefined;
  let c11;
  let mediaItemHasSpoiler;
  let closure_13;
  let ref;
  let ref1;
  let sharedValue;
  let overlayEnabled;
  let mediaViewerPanGesture;
  let callback1;
  let callback2;
  let callback3;
  let tmp = entranceAnimationDriver;
  let tmp2 = originLayout;
  ({ sources, firstIndex, usePagerProps } = syncer);
  let obj = entranceAnimationDriver(originLayout[3]);
  size = obj.useMediaViewerDimensions();
  const width = size.width;
  const height = size.height;
  const pagerProps = usePagerProps();
  ({ onScrollWorklets, pagerIndex } = pagerProps);
  const tmp4 = renderMedia(index.useState(() => pagerIndex.get()), 2);
  const first = tmp4[0];
  let tmp6 = tmp4[1];
  const source = getSource(first);
  let flattenSourceResult;
  if (null != source) {
    const tmpResult = tmp(tmp2[4]);
    flattenSourceResult = tmpResult.flattenSource(source);
  }
  c11 = flattenSourceResult;
  const tmpResult7 = tmp(tmp2[5]);
  mediaItemHasSpoiler = tmpResult7.useMediaItemHasSpoiler(first);
  let channelId;
  const tmp11 = onLongPress(tmp2[6]);
  if (flattenSourceResult != null) {
    channelId = flattenSourceResult.channelId;
  }
  const tmp11Result = tmp11(channelId);
  closure_13 = tmp11Result;
  ({ width: width2, height: height2, maximumZoomScale } = onLongPress(tmp2[7])(width, height, source));
  onLongPress(tmp2[7])(width, height, source);
  ref = obj2.useRef(null);
  ref1 = obj2.useRef(undefined);
  const tmpResult8 = tmp(tmp2[8]);
  sharedValue = tmpResult8.useSharedValue(false);
  const tmpResult9 = tmp(tmp2[8]);
  const sharedValue1 = tmpResult9.useSharedValue(1);
  overlayEnabled = panGestureConfig.overlayEnabled;
  ({ isInteracting, isClosing } = panGestureConfig);
  let items = [zoomed, sharedValue1, isClosing];
  let c0;
  let c1;
  [tmp19, tmp20, tmp21] = items;
  const tmpResult10 = tmp(tmp2[8]);
  class MediaViewerPagerTsx1 {
    constructor() {
      const tmp = _undefined.get() <= 1 && !_undefined2.get();
      return tmp;
    }
  }
  let items1 = [tmp20, tmp21];
  MediaViewerPagerTsx1.__closure = items1;
  MediaViewerPagerTsx1.__workletHash = 2156756597178;
  MediaViewerPagerTsx1.__initData = tmp19;
  const derivedValue = tmpResult10.useDerivedValue(MediaViewerPagerTsx1);
  const tmpResult11 = tmp(tmp2[9]);
  mediaViewerPanGesture = tmpResult11.useMediaViewerPanGesture(panGestureConfig, derivedValue);
  const effect = obj2.useEffect(() => {
    const obj = entranceAnimationDriver(originLayout[10]);
    return obj.dismissKeyboard();
  }, []);
  const items2 = [first, width, height, mediaItemHasSpoiler];
  const effect1 = obj2.useEffect(() => {
    const current = ref.current;
    if (current != null) {
      current.unzoom({ animated: false });
    }
  }, items2);
  const items3 = [mediaViewerPanGesture, sharedValue];
  const items4 = [mediaItemHasSpoiler, first, zoomed, overlayEnabled];
  const callback = obj2.useCallback((simultaneousWithExternalGesture, simultaneousWithExternalGesture2) => {
    let tmp3;
    let tmp4;
    const Gesture = LegacyBaseButton.Gesture;
    const Simultaneous = Gesture.Simultaneous;
    const result = simultaneousWithExternalGesture.simultaneousWithExternalGesture(ref1, mediaViewerPanGesture);
    const items = [closure_7, sharedValue];
    let c0;
    [tmp3, tmp4] = items;
    const tmp = ref1;
    const tmp2 = mediaViewerPanGesture;
    class MediaViewerPagerTsx2 {
      constructor(arg0, arg1) {
        if (closure_0.get()) {
          tmp = simultaneousWithExternalGesture2;
          failResult = simultaneousWithExternalGesture2.fail();
        }
        return;
      }
    }
    const items1 = [tmp4];
    MediaViewerPagerTsx2.__closure = items1;
    MediaViewerPagerTsx2.__workletHash = 6628945464135;
    MediaViewerPagerTsx2.__initData = tmp3;
    const onTouchesDownResult = result.onTouchesDown(MediaViewerPagerTsx2);
    return Simultaneous(onTouchesDownResult, simultaneousWithExternalGesture2.simultaneousWithExternalGesture(tmp, tmp2));
  }, items3);
  callback1 = obj2.useCallback(() => {
    const tmp = mediaItemHasSpoiler;
    if (tmp) {
      const obj = useMediaViewerSources;
      obj.removeSpoiler(first);
    } else if (!zoomed.get()) {
      const result = overlayEnabled.set(!overlayEnabled.get());
    }
  }, items4);
  const items5 = [zoomed];
  callback2 = obj2.useCallback((arg0) => {
    let x;
    let y;
    ({ x, y } = arg0);
    const current = ref.current;
    if (zoomed.get()) {
      if (current != null) {
        current.unzoom();
      }
    } else if (current != null) {
      const point = { x, y };
      current.zoomTo(point);
    }
  }, items5);
  const items6 = [tmp11Result, onLongPress];
  callback3 = obj2.useCallback(() => {
    const tmp = closure_13;
    if (!tmp) {
      if (onLongPress != null) {
        tmp2();
      }
    }
  }, items6);
  const items7 = [mediaItemHasSpoiler, , , , , ];
  let obscure;
  const useCallback = index.useCallback;
  if (flattenSourceResult != null) {
    obscure = flattenSourceResult.obscure;
  }
  items7[1] = obscure;
  items7[2] = callback2;
  items7[3] = callback1;
  items7[4] = callback3;
  items7[5] = mediaViewerPanGesture;
  const callback4 = useCallback((onStartResult) => {
    let num = 10;
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      num = 20;
    }
    const Gesture = tmp(7189).Gesture;
    const TapResult = Gesture.Tap();
    const runOnJSResult = TapResult.runOnJS(true);
    const enabledResult = runOnJSResult.enabled(!mediaItemHasSpoiler);
    const numberOfTapsResult = enabledResult.numberOfTaps(2);
    const maxDistanceResult = numberOfTapsResult.maxDistance(num);
    onStartResult = maxDistanceResult.onStart(callback2);
    const Gesture2 = tmp(7189).Gesture;
    const TapResult1 = Gesture2.Tap();
    let tmp6 = !mediaItemHasSpoiler;
    const enabled = TapResult1.runOnJS(true).enabled;
    TapResult1.runOnJS(true);
    if (mediaItemHasSpoiler) {
      obscure = undefined;
      if (obscure != null) {
        obscure = obscure.obscure;
      }
      tmp6 = true !== obscure;
    }
    const enabledResult1 = enabled(tmp6);
    const maxDistanceResult1 = enabledResult1.maxDistance(num);
    const onStartResult1 = maxDistanceResult1.onStart(callback1);
    const Gesture3 = tmp(7189).Gesture;
    const LongPressResult = Gesture3.LongPress();
    const runOnJSResult2 = LongPressResult.runOnJS(true);
    const enabledResult2 = runOnJSResult2.enabled(!mediaItemHasSpoiler);
    const onStartResult2 = enabledResult2.onStart(callback3);
    const Gesture4 = tmp(7189).Gesture;
    const Simultaneous = Gesture4.Simultaneous;
    const Gesture5 = tmp(7189).Gesture;
    const RaceResult = Gesture5.Race(onStartResult, mediaViewerPanGesture);
    const Gesture6 = tmp(7189).Gesture;
    return Simultaneous(RaceResult, Gesture6.Exclusive(onStartResult, onStartResult1), onStartResult2);
  }, items7);
  const items8 = [height, sharedValue1];
  c0 = undefined;
  [tmp32, tmp33] = items8;
  const tmpResult12 = tmp(tmp2[8]);
  class MediaViewerPagerTsx3 {
    constructor() {
      return _undefined.get() > 1;
    }
  }
  const items9 = [tmp33];
  MediaViewerPagerTsx3.__closure = items9;
  MediaViewerPagerTsx3.__workletHash = 14562595785907;
  MediaViewerPagerTsx3.__initData = tmp32;
  const items10 = [pagerIndex, zoomed, isInteracting];
  c0 = undefined;
  c1 = undefined;
  [tmp34, tmp35, tmp36] = items10;
  class MediaViewerPagerTsx4 {
    constructor(arg0, arg1) {
      if (arg1 !== arg0) {
        const result = _undefined.set(arg0);
        const result1 = _undefined2.set(arg0);
      }
    }
  }
  const items11 = [tmp35, tmp36];
  MediaViewerPagerTsx4.__closure = items11;
  MediaViewerPagerTsx4.__workletHash = 3436017293841;
  MediaViewerPagerTsx4.__initData = tmp34;
  const animatedReaction = tmpResult12.useAnimatedReaction(MediaViewerPagerTsx3, MediaViewerPagerTsx4);
  const items12 = [entranceAnimationDriver, getSource, originLayout, overlayEnabled, renderMedia, index, width, height];
  const callback5 = obj2.useCallback((index) => {
    MediaViewerItemPresenterDefault;
    return <tmp selectedIndex={index} index={arg0} source={getSource(arg0)} originLayout={originLayout} renderMedia={renderMedia} windowWidth={width} windowHeight={height} entranceAnimationDriver={entranceAnimationDriver} overlayEnabled={overlayEnabled} />;
  }, items12);
  const obj3 = { ref, zoomScale: sharedValue1, onCreateGesture: callback, gestureEnabled: !mediaItemHasSpoiler, contentWidth: width2, contentHeight: height2, maximumZoomScale, children: getSource(tmp10Result2, obj4) };
  obj4 = { selectedPage: pagerIndex, onPageChanged: tmp6, isPaging: sharedValue, firstPage: firstIndex, pageCount: sources.length, onCreateGesture: callback4, onRenderPage: callback5, width, height, gestureRef: ref1, gestureEnabled: derivedValue };
  const tmp10Result = onLongPress(tmp2[15]);
  tmp10Result2 = onLongPress(tmp2[16]);
  const merged = Object.assign(onScrollWorklets);
  return getSource(tmp10Result, obj3);
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/media_viewer/native/components/MediaViewerPager.tsx");

export default memoResult;
