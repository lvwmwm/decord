// Module ID: 18005
// Function ID: 18006
// Name: AnimatedAsset
// Dependencies: [32, 19, 17, 21, 5256, 1361, 18006, 18007, 18008, 18009, 8948, 5958, 18011, 18012, 5242, 2]
// Exports: AnimatedAsset

// Module 18005 (AnimatedAsset)
import react2 from "react" /* 5256 */;
import AnimatedAssetAndroidMaskedVideoExperiment from "AnimatedAssetAndroidMaskedVideoExperiment" /* 18006 */;
import AnimatedAssetSelection from "AnimatedAssetSelection" /* 18007 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "utils/PlatformUtils" /* 1361 */;
import createStyles from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function AnimatedAssetInMaskedVideoExperiment(arg0) {
  let isAnimatedAssetAndroidMaskedVideoEnabled;
  const obj2 = { allowMaskedVideo: isAnimatedAssetAndroidMaskedVideoEnabled };
  const obj = AnimatedAssetAndroidMaskedVideoExperiment;
  isAnimatedAssetAndroidMaskedVideoEnabled = obj.useIsAnimatedAssetAndroidMaskedVideoEnabled("AnimatedAsset");
  const merged = Object.assign(arg0);
  return metroImportAll(AnimatedAssetMedia, obj2);
}
function AnimatedAssetMedia(fit) {
  let _undefined;
  let _undefined2;
  let _undefined3;
  let absoluteFill;
  let allowMaskedVideo;
  let aspectRatio;
  let asset;
  let c3;
  let closure_4;
  let closure_5;
  let height;
  let items7;
  let items8;
  let items9;
  let obj10;
  let obj14;
  let obj6;
  let onEnded;
  let onLoad;
  let renderer;
  let renderer2;
  let str7;
  let tmp10;
  let tmp26;
  let tmp27;
  let tmp35;
  let tmp36;
  let tmp63;
  let tmp64;
  let tmp65;
  let tmp67Result;
  let width;
  ({ allowMaskedVideo, asset } = fit);
  str = fit.fit;
  ({ width, height, aspectRatio } = fit);
  if (str === undefined) {
    str = "crop";
  }
  let anchor = fit.anchor;
  if (anchor === undefined) {
    let str2 = asset.anchor;
    let tmp = null;
    if (str2 == null) {
      str2 = "center";
    }
    anchor = str2;
  }
  let padColor = fit.padColor;
  if (padColor === undefined) {
    let str3 = asset.padColor;
    let tmp2 = null;
    if (str3 == null) {
      str3 = "transparent";
    }
    padColor = str3;
  }
  let flag = fit.autoPlay;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = fit.loop;
  if (flag2 === undefined) {
    flag2 = true;
  }
  let flag3 = fit.paused;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = fit.pauseWhenOffscreen;
  if (flag4 === undefined) {
    flag4 = true;
  }
  ({ onEnded, onLoad } = fit);
  const onError = fit.onError;
  const prop = fit["aria-hidden"];
  _slicedToArray = undefined;
  react = undefined;
  allowMaskedVideo = undefined;
  let closure_7;
  let c8;
  let c9;
  let c10;
  let c11;
  let closure_12;
  let isProxy;
  let callback2;
  const prop1 = fit["aria-label"];
  const tmp5 = closure_15();
  let obj = react;
  let enabled = react.useContext(asset(onError[4]).AccessibilityPreferencesContext).reducedMotion.enabled;
  [tmp10, c3] = _slicedToArray(react.useState(null), 2);
  const tmp9 = _slicedToArray(react.useState(null), 2);
  const tmp11 = _slicedToArray(react.useState(null), 2);
  react = tmp13;
  const first = tmp11[0];
  const tmp14 = _slicedToArray(react.useState(null), 2);
  PixelRatio = tmp15;
  if (allowMaskedVideo) {
    allowMaskedVideo = tmp14[0] !== asset;
  }
  const items = [asset, allowMaskedVideo];
  const memo = obj.useMemo(() => {
    const obj = AnimatedAssetSelection;
    const obj2 = { maskedVideo: allowMaskedVideo };
    return obj.selectFormats(asset, str, obj2);
  }, items);
  const tmp8Result = _slicedToArray(obj.useState(undefined), 2);
  closure_7 = tmp18;
  size = { asset, width, height, aspectRatio, fit: str, pixelRatio: PixelRatio.get(), measured: tmp8Result[0] };
  let obj2 = { anchor, padColor };
  const getAnimatedAssetLayout = tmp6(tmp7[8]).getAnimatedAssetLayout;
  asset(onError[8]);
  const merged = Object.assign(size);
  const animatedAssetLayout = getAnimatedAssetLayout(obj2);
  const obj4 = { usePlainPoster: first === asset };
  const getAnimatedAssetPoster = tmp6(tmp7[9]).getAnimatedAssetPoster;
  asset(onError[9]);
  const merged1 = Object.assign(size);
  const animatedAssetPoster = getAnimatedAssetPoster(obj4);
  const mediaRect = animatedAssetLayout.mediaRect;
  ({ renderer, renderer: renderer2 } = memo);
  [tmp26, tmp27] = _slicedToArray(obj.useState(null), 2);
  c8 = tmp27;
  let asset1;
  _slicedToArray(obj.useState(null), 2);
  const obj3 = PixelRatio;
  if (tmp26 != null) {
    asset1 = tmp26.asset;
  }
  let num = 0;
  if (asset1 === asset) {
    num = tmp26.width;
  }
  let tmp29 = "image" === renderer;
  if (tmp29) {
    const mediaPixelWidth = animatedAssetLayout.mediaPixelWidth;
    if (null != mediaPixelWidth) {
      let webpSizes = asset.webpSizes;
      const pickWebpSize = tmp6(tmp7[7]).pickWebpSize;
      asset(onError[7]);
      if (webpSizes == null) {
        webpSizes = [];
      }
      const _Math = Math;
      pickWebpSize(webpSizes, Math.max(mediaPixelWidth * obj3.get(), num));
    }
  }
  [tmp35, tmp36] = _slicedToArray(obj.useState(null), 2);
  c9 = tmp36;
  let asset2;
  _slicedToArray(obj.useState(null), 2);
  if (tmp35 != null) {
    asset2 = tmp35.asset;
  }
  let num2 = 0;
  if (asset2 === asset) {
    num2 = tmp35.width;
  }
  let tmp38 = "masked-video" === renderer2;
  if (tmp38) {
    const mediaPixelWidth2 = animatedAssetLayout.mediaPixelWidth;
    if (null != mediaPixelWidth2) {
      let maskedVideoSizes = asset.maskedVideoSizes;
      const pickMaskedVideoSize = tmp6(tmp7[7]).pickMaskedVideoSize;
      asset(onError[7]);
      if (maskedVideoSizes == null) {
        maskedVideoSizes = [];
      }
      const _Math2 = Math;
      pickMaskedVideoSize(maskedVideoSizes, Math.max(mediaPixelWidth2 * closure_17, num2));
    }
  }
  let tmp45 = null == mediaRect;
  if (!tmp45) {
    if (tmp29) {
      tmp29 = null == tmp30;
    }
    tmp45 = tmp29;
  }
  if (!tmp45) {
    if (tmp38) {
      tmp38 = null == tmp39;
    }
    tmp45 = tmp38;
  }
  if (tmp45) {
    tmp45 = !enabled;
  }
  if (tmp45) {
    tmp45 = tmp44;
  }
  if (!enabled) {
    enabled = !tmp44;
  }
  if (!enabled) {
    enabled = tmp45;
  }
  let tmp46;
  if (!enabled) {
    tmp46 = tmp30;
  }
  c10 = tmp46;
  let tmp47;
  if (!enabled) {
    tmp47 = tmp39;
  }
  c11 = tmp47;
  closure_12 = tmp48;
  let tmp49 = !tmp48;
  isProxy = tmp49;
  if (null == tmp46) {
    isProxy = animatedAssetPoster.isProxy;
  }
  if (null == tmp46) {
    tmp49 = null == animatedAssetPoster.url;
  }
  if (!flag3) {
    flag3 = !flag;
  }
  if (null == mediaRect) {
    absoluteFill = allowMaskedVideo.absoluteFill;
  } else {
    absoluteFill = [tmp5.media, mediaRect];
  }
  let str4 = "cover";
  if (null == mediaRect) {
    str4 = closure_16[str];
  }
  const items1 = [tmp8Result[1]];
  const items2 = [asset, tmp46, onLoad, tmp27];
  const callback = obj.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    let width = layout.width;
    const height = layout.height;
    const tmp = width <= 0 || height <= 0;
    if (!tmp) {
      const tmp2 = closure_7;
      closure_7((arg0) => {
        size = arg0;
        width = undefined;
        if (arg0 != null) {
          width = size.width;
        }
        if (width !== width) {
          const size1 = { width: tmp2, height };
          size = size1;
        }
        return size;
      });
    }
  }, items1);
  const items3 = [asset, onError];
  const callback1 = obj.useCallback(() => {
    if (null != c10) {
      const obj = { asset, width: tmp.width };
      _undefined2(obj);
    }
    if (onLoad != null) {
      tmp5();
    }
  }, items2);
  callback2 = obj.useCallback(() => {
    _undefined(asset);
    if (onError != null) {
      onError();
    }
  }, items3);
  const items4 = [asset, tmp47, onLoad, tmp36];
  const items5 = [asset, onError, tmp14[1]];
  const callback3 = obj.useCallback(() => {
    if (null != c11) {
      const obj = { asset, width: tmp.width };
      _undefined3(obj);
    }
    if (onLoad != null) {
      tmp5();
    }
  }, items4);
  const items6 = [asset, null != tmp46, isProxy, callback2, onError, tmp11[1]];
  const callback4 = obj.useCallback(() => {
    closure_5(asset);
    const obj = AnimatedAssetSelection;
    if ("poster" === obj.selectFormats(asset, str).renderer) {
      if (onError != null) {
        onError();
      }
    }
  }, items5);
  const callback5 = obj.useCallback(() => {
    const tmp = closure_12;
    if (tmp) {
      callback2();
    } else {
      const tmp2 = isProxy;
      if (tmp2) {
        closure_4(asset);
      } else if (onError != null) {
        tmp3();
      }
    }
  }, items6);
  if (!enabled) {
    if ("video" === memo.renderer) {
      const tmp6Result8 = asset(onError[7]);
      const videoFormatUrl = tmp6Result8.getVideoFormatUrl(asset, memo.formats[0]);
      let posterUrl = videoFormatUrl;
      const obj5 = { style: absoluteFill, source: obj6, poster: animatedAssetPoster.url, posterResizeMode: str4, resizeMode: str4, muted: true, repeat: flag2, paused: flag3, pauseWhileAppInactive: flag4, disableFocus: true, mixWithOthers: "mix", preventsDisplaySleepDuringVideoPlayback: false, ariaHidden: true, importantForAccessibility: "no-hide-descendants", onLoad, onEnd: onEnded, onError: callback2 };
      const VideoComponent = tmp6(tmp7[10]).VideoComponent;
      const tmp79 = c8;
      if (videoFormatUrl == null) {
        posterUrl = asset.posterUrl;
      }
      obj6 = { uri: posterUrl };
      tmp67Result = tmp79(VideoComponent, obj5, videoFormatUrl);
    }
    const obj7 = { style: items7, onLayout: callback, accessible: !prop, role: "img", "aria-label": prop1, "aria-hidden": prop, importantForAccessibility: str7, children: items8 };
    items7 = [tmp5.container, animatedAssetLayout.boxStyle];
    str7 = undefined;
    const tmp74 = c10;
    const tmp75 = closure_7;
    if (prop) {
      str7 = "no-hide-descendants";
    }
    const obj8 = { rects: animatedAssetLayout.padRects, padColor };
    items8 = [c8(isProxy, obj8), tmp67Result];
    return tmp74(tmp75, obj7);
  }
  if (null != tmp47) {
    let tmp69 = null;
    const tmp66 = num2 !== tmp47.width && null != animatedAssetPoster.url;
    const tmp67 = c10;
    const tmp68 = c9;
    if (tmp66) {
      const obj9 = { style: absoluteFill, source: obj10, resizeMode: str4, accessible: false, importantForAccessibility: "no-hide-descendants" };
      obj10 = { uri: animatedAssetPoster.url };
      tmp69 = c8(onLoad(tmp7[11]), obj9);
    }
    const obj11 = { children: items9 };
    items9 = [tmp69, ];
    const obj12 = { style: absoluteFill, sourceUri: tmp47.url, paused: flag3, repeat: flag2, accessible: false, importantForAccessibility: "no-hide-descendants", onReady: callback3, onEnd: onEnded, onError: callback4 };
    items9[1] = c8(onLoad(onError[12]), obj12, tmp47.url);
    tmp67Result = tmp67(tmp68, obj11);
  } else if (!tmp49) {
    let url;
    const obj13 = { style: absoluteFill, source: obj14, resizeMode: str4, autoPlay: null != tmp46 && flag, paused: tmp63, enableAnimation: null != tmp46, accessible: false, importantForAccessibility: "no-hide-descendants", onLoad: tmp64, onError: tmp65 };
    const tmp59 = c8;
    const tmp61 = onLoad(onError[11]);
    if (tmp46 != null) {
      url = tmp46.url;
    }
    if (url == null) {
      url = animatedAssetPoster.url;
    }
    tmp63 = undefined;
    obj14 = { uri: url };
    if (null != tmp46) {
      tmp63 = flag3;
    }
    tmp64 = undefined;
    if (!tmp45) {
      tmp64 = callback1;
    }
    tmp65 = undefined;
    if (!tmp45) {
      tmp65 = callback5;
    }
    tmp67Result = tmp59(tmp61, obj13);
  }
}
function PadBands(rects) {
  let media;
  rects = rects.rects;
  const padColor = rects.padColor;
  _require = closure_15();
  let obj = require("useAnimatedAssetPadColor");
  const backgroundColor = obj.useAnimatedAssetPadColor(padColor);
  return rects.map((left) => {
    let items;
    const obj = { style: items };
    items = [media.media, left, ];
    const obj2 = { backgroundColor };
    items[2] = obj2;
    return metroImportAll(metroImportDefault, obj, "" + left.left + "," + left.top);
  });
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
let PixelRatio = react_native.PixelRatio;
({ StyleSheet: metroRequire, View: metroImportDefault } = react_native);
({ jsx: metroImportAll, Fragment: c9, jsxs: c10 } = Fragment);
let str = "android";
if (PlatformUtils.isIOS()) {
  str = "ios";
}
let closure_15 = createStyles.createStyles({ container: { overflow: "hidden" }, media: { position: "absolute" } });
let closure_16 = { crop: "cover", pad: "contain" };
let closure_17 = Math.min(PixelRatio.get(), 2);
let size = size_mod;
const result = size.fileFinishedImporting("design/components/AnimatedAsset/native/AnimatedAsset.tsx");

export function AnimatedAsset(asset) {
  const enabled = react.useContext(react2.AccessibilityPreferencesContext).reducedMotion.enabled;
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    if (!enabled) {
      let tmp7;
      const maskedVideoSizes = asset.asset.maskedVideoSizes;
      let num;
      if (maskedVideoSizes != null) {
        num = maskedVideoSizes.length;
      }
      if (num == null) {
        num = 0;
      }
      if (num > 0) {
        const obj2 = {};
        const merged = Object.assign(asset);
        tmp7 = metroImportAll(AnimatedAssetInMaskedVideoExperiment, obj2);
      }
      return tmp7;
    }
  }
  const obj3 = { allowMaskedVideo: false };
  const merged1 = Object.assign(asset);
  tmp7 = metroImportAll(AnimatedAssetMedia, obj3);
}
