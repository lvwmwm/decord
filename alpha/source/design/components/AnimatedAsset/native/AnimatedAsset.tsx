// Module ID: 17854
// Function ID: 17855
// Name: AnimatedAsset
// Dependencies: [32, 19, 17, 21, 5200, 17855, 17856, 17857, 8876, 5903, 17859, 1361, 5186, 2]
// Exports: AnimatedAsset

// Module 17854 (AnimatedAsset)
import AnimatedAssetSelection from "AnimatedAssetSelection" /* 17855 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "utils/PlatformUtils" /* 1361 */;
import createStyles from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, absoluteFill;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function PadBands(rects) {
  let media;
  rects = rects.rects;
  const padColor = rects.padColor;
  _require = closure_12();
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
({ PixelRatio: hasOwnProperty, StyleSheet: metroRequire, View: metroImportDefault } = react_native);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let str = "android";
if (PlatformUtils.isIOS()) {
  str = "ios";
}
let closure_12 = createStyles.createStyles({ container: { overflow: "hidden" }, media: { position: "absolute" } });
let closure_13 = { crop: "cover", pad: "contain" };
let size = size_mod;
const result = size.fileFinishedImporting("design/components/AnimatedAsset/native/AnimatedAsset.tsx");

export function AnimatedAsset(asset) {
  let _undefined;
  let _undefined2;
  let aspectRatio;
  let c3;
  let closure_4;
  let height;
  let items5;
  let items6;
  let obj10;
  let obj6;
  let onEnded;
  let str7;
  let tmp23;
  let tmp24;
  let tmp3;
  let tmp43Result;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp9;
  let width;
  asset = asset.asset;
  str = asset.fit;
  ({ width, height, aspectRatio } = asset);
  if (str === undefined) {
    str = "crop";
  }
  let anchor = asset.anchor;
  if (anchor === undefined) {
    let str2 = asset.anchor;
    let tmp = null;
    if (str2 == null) {
      str2 = "center";
    }
    anchor = str2;
  }
  let padColor = asset.padColor;
  if (padColor === undefined) {
    let str3 = asset.padColor;
    let tmp2 = null;
    if (str3 == null) {
      str3 = "transparent";
    }
    padColor = str3;
  }
  let flag = asset.autoPlay;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = asset.loop;
  if (flag2 === undefined) {
    flag2 = true;
  }
  let flag3 = asset.paused;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = asset.pauseWhenOffscreen;
  if (flag4 === undefined) {
    flag4 = true;
  }
  const onLoad = asset.onLoad;
  const onError = asset.onError;
  const prop = asset["aria-hidden"];
  _slicedToArray = undefined;
  react = undefined;
  let c7;
  let closure_8;
  let isProxy;
  let callback2;
  ({ onEnded, "aria-label": tmp3 } = asset);
  const tmp5 = closure_12();
  let obj = react;
  let enabled = react.useContext(asset(onError[4]).AccessibilityPreferencesContext).reducedMotion.enabled;
  [tmp9, c3] = _slicedToArray(react.useState(null), 2);
  const tmp8 = _slicedToArray(react.useState(null), 2);
  const tmp10 = _slicedToArray(react.useState(null), 2);
  react = tmp12;
  const items = [asset];
  const first = tmp10[0];
  const memo = react.useMemo(() => {
    const obj = AnimatedAssetSelection;
    return obj.selectFormats(asset, str);
  }, items);
  const tmp14 = _slicedToArray(react.useState(undefined), 2);
  let closure_5 = tmp15;
  size = { asset, width, height, aspectRatio, fit: str, pixelRatio: closure_5.get(), measured: tmp14[0] };
  const obj2 = { anchor, padColor };
  const getAnimatedAssetLayout = asset(onError[6]).getAnimatedAssetLayout;
  asset(onError[6]);
  const merged = Object.assign(size);
  const animatedAssetLayout = getAnimatedAssetLayout(obj2);
  const obj4 = { usePlainPoster: first === asset };
  const getAnimatedAssetPoster = asset(onError[7]).getAnimatedAssetPoster;
  asset(onError[7]);
  const merged1 = Object.assign(size);
  const animatedAssetPoster = getAnimatedAssetPoster(obj4);
  const mediaRect = animatedAssetLayout.mediaRect;
  const renderer = memo.renderer;
  [tmp23, tmp24] = react.useState(null);
  absoluteFill = tmp24;
  let asset1;
  _slicedToArray(react.useState(null), 2);
  const obj3 = closure_5;
  if (tmp23 != null) {
    asset1 = tmp23.asset;
  }
  let num = 0;
  if (asset1 === asset) {
    num = tmp23.width;
  }
  let tmp26 = "image" === renderer;
  if (tmp26) {
    const mediaPixelWidth = animatedAssetLayout.mediaPixelWidth;
    if (null != mediaPixelWidth) {
      let webpSizes = asset.webpSizes;
      const pickWebpSize = tmp6(tmp7[5]).pickWebpSize;
      asset(onError[5]);
      if (webpSizes == null) {
        webpSizes = [];
      }
      const _Math = Math;
      pickWebpSize(webpSizes, Math.max(mediaPixelWidth * obj3.get(), num));
    }
  }
  let tmp32 = null == mediaRect;
  if (!tmp32) {
    if (tmp26) {
      tmp26 = null == tmp27;
    }
    tmp32 = tmp26;
  }
  if (tmp32) {
    tmp32 = !enabled;
  }
  if (tmp32) {
    tmp32 = tmp31;
  }
  if (!enabled) {
    enabled = !tmp31;
  }
  if (!enabled) {
    enabled = tmp32;
  }
  let tmp33;
  if (!enabled) {
    tmp33 = tmp27;
  }
  c7 = tmp33;
  closure_8 = tmp34;
  let tmp35 = !tmp34;
  isProxy = tmp35;
  if (null == tmp33) {
    isProxy = animatedAssetPoster.isProxy;
  }
  if (null == tmp33) {
    tmp35 = null == animatedAssetPoster.url;
  }
  if (!flag3) {
    flag3 = !flag;
  }
  if (null == mediaRect) {
    absoluteFill = absoluteFill.absoluteFill;
  } else {
    absoluteFill = [tmp5.media, mediaRect];
  }
  let str4 = "cover";
  if (null == mediaRect) {
    str4 = closure_13[str];
  }
  const items1 = [tmp14[1]];
  const items2 = [asset, tmp33, onLoad, tmp24];
  const callback = obj.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    let width = layout.width;
    const height = layout.height;
    const tmp = width <= 0 || height <= 0;
    if (!tmp) {
      const tmp2 = closure_5;
      closure_5((arg0) => {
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
    if (null != c7) {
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
  const items4 = [asset, null != tmp33, isProxy, callback2, onError, tmp10[1]];
  const callback3 = obj.useCallback(() => {
    const tmp = closure_8;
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
  }, items4);
  if (!enabled) {
    if ("video" === memo.renderer) {
      const tmp6Result2 = asset(onError[5]);
      const videoFormatUrl = tmp6Result2.getVideoFormatUrl(asset, memo.formats[0]);
      let posterUrl = videoFormatUrl;
      const obj5 = { style: absoluteFill, source: obj6, poster: animatedAssetPoster.url, posterResizeMode: str4, resizeMode: str4, muted: true, repeat: flag2, paused: flag3, pauseWhileAppInactive: flag4, disableFocus: true, mixWithOthers: "mix", preventsDisplaySleepDuringVideoPlayback: false, ariaHidden: true, importantForAccessibility: "no-hide-descendants", onLoad, onEnd: onEnded, onError: callback2 };
      const VideoComponent = tmp6(tmp7[8]).VideoComponent;
      const tmp55 = closure_8;
      if (videoFormatUrl == null) {
        posterUrl = asset.posterUrl;
      }
      obj6 = { uri: posterUrl };
      tmp43Result = tmp55(VideoComponent, obj5, videoFormatUrl);
    }
    const obj7 = { style: items5, onLayout: callback, accessible: !prop, role: "img", "aria-label": tmp3, "aria-hidden": prop, importantForAccessibility: str7, children: items6 };
    items5 = [tmp5.container, animatedAssetLayout.boxStyle];
    str7 = undefined;
    const tmp50 = isProxy;
    const tmp51 = c7;
    if (prop) {
      str7 = "no-hide-descendants";
    }
    const obj8 = { rects: animatedAssetLayout.padRects, padColor };
    items6 = [closure_8(callback2, obj8), tmp43Result];
    return tmp50(tmp51, obj7);
  }
  if (!tmp35) {
    let url;
    const obj9 = { style: absoluteFill, source: obj10, resizeMode: str4, autoPlay: null != tmp33 && flag, paused: tmp47, enableAnimation: null != tmp33, accessible: false, importantForAccessibility: "no-hide-descendants", onLoad: tmp48, onError: tmp49 };
    const tmp43 = closure_8;
    const tmp45 = onLoad(onError[9]);
    if (tmp33 != null) {
      url = tmp33.url;
    }
    if (url == null) {
      url = animatedAssetPoster.url;
    }
    tmp47 = undefined;
    obj10 = { uri: url };
    if (null != tmp33) {
      tmp47 = flag3;
    }
    tmp48 = undefined;
    if (!tmp32) {
      tmp48 = callback1;
    }
    tmp49 = undefined;
    if (!tmp32) {
      tmp49 = callback3;
    }
    tmp43Result = tmp43(tmp45, obj9);
  }
}
