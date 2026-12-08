// Module ID: 12360
// Function ID: 12361
// Name: ForumPostMedia
// Dependencies: [32, 19, 17, 1193, 1192, 21, 5189, 575, 5907, 5697, 12361, 8605, 12362, 1381, 8603, 6812, 7979, 5847, 12363, 5196, 5013, 10971, 1495, 1498, 2]
// Exports: ForumPostGridMedia, ForumPostMediaThumbnail, useSharedMediaProps

// Module 12360 (ForumPostMedia)
import nativeDefault from "native" /* 575 */;
import FormConstants from "FormConstants" /* 1192 */;
import MediaAnimationUtils from "MediaAnimationUtils" /* 1495 */;
import utils_ImageUtils from "utils/ImageUtils" /* 1498 */;
import shared from "shared" /* 5196 */;
import VisualEffectViewDefault from "VisualEffectView" /* 5697 */;
import FastImageDefault from "FastImage" /* 5907 */;
import SpoilerIconDefault from "SpoilerIcon" /* 12361 */;
import MessageAttachmentUtils from "MessageAttachmentUtils" /* 12363 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5189 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let PixelRatio;
let c10;
let c9;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let tmp;
let unpackModuleId;
const UserSettings = tmp(5013);
function ForumPostMediaAndroid(arg0) {
  let androidStyle;
  let blurTheme;
  let height;
  let items;
  let items1;
  let shouldSpoiler;
  let source;
  let width;
  ({ shouldSpoiler, androidStyle } = arg0);
  let num = 0;
  ({ blurTheme, source } = arg0);
  if (shouldSpoiler) {
    num = 10;
  }
  let flattenResult = metroRequire.flatten(androidStyle);
  const tmp = metroRequire;
  if (flattenResult == null) {
    flattenResult = {};
  }
  const obj = { style: androidStyle, children: items1 };
  ({ width, height } = flattenResult);
  const obj2 = { style: items, source, blurRadius: num, resizeMode: "cover" };
  items = [tmp.absoluteFill, { width, height }];
  items1 = [React4(FastImageDefault, obj2), React4(ForumPostMediaSpoiler, { shouldSpoiler, blurTheme })];
  return authStore(hasOwnProperty, obj);
}
function ForumPostMediaIOS(arg0) {
  let blurTheme;
  let iosStyle;
  let items;
  let shouldSpoiler;
  let source;
  const obj = { children: items };
  ({ shouldSpoiler, blurTheme, source, iosStyle } = arg0);
  items = [React4(FastImageDefault, { style: iosStyle, source, resizeMode: "cover" }), React4(ForumPostMediaSpoiler, { shouldSpoiler, blurTheme })];
  return authStore(unpackModuleId, obj);
}
class ForumPostMediaSpoiler {
  constructor(arg0) {
    let blurTheme;
    let items;
    let shouldSpoiler;
    ({ shouldSpoiler, blurTheme } = arg0);
    const tmp = closure_14();
    let tmp2 = null;
    if (shouldSpoiler) {
      const obj = { children: items };
      const obj2 = { blurTheme, style: metroRequire.absoluteFill };
      items = [React4(VisualEffectViewDefault, obj2), ];
      const obj3 = { style: tmp.spoilerIconContainer, children: React4(SpoilerIconDefault, size) };
      size = { style: tmp.spoilerIcon, height: 30, width: 30 };
      items[1] = React4(hasOwnProperty, obj3);
      tmp2 = authStore(unpackModuleId, obj);
    }
    return tmp2;
  }
}
function ForumPostMedia(obscureReason) {
  let items;
  let items1;
  let items2;
  let obj6;
  let obj8;
  let tmp12;
  let tmp12Result;
  let tmp6Result;
  _require = obscureReason;
  const tmp = closure_14();
  const ref = react.useRef(null);
  let obj = require("ExplicitMediaRedactionUtils");
  const shouldAgeVerifyForReason = obj.useShouldAgeVerifyForReason(obscureReason.obscureReason);
  if (obscureReason.isMediaPost) {
    let obj2 = {};
    const tmp19 = ref(12362);
    const merged = Object.assign(obscureReason);
    tmp6Result = closure_9(tmp19, obj2);
    tmp12 = closure_9;
  } else {
    const tmp3Result = require("PlatformUtils");
    if (tmp3Result.isAndroid()) {
      const obj3 = {};
      const merged1 = Object.assign(obscureReason);
      tmp6Result = tmp6(ForumPostMediaAndroid, obj3);
      tmp12 = tmp6;
    } else {
      const obj4 = {};
      const merged2 = Object.assign(obscureReason);
      tmp6Result = tmp6(ForumPostMediaIOS, obj4);
      tmp12 = tmp6;
    }
  }
  if (null != obscureReason.obscureReason) {
    const AGE_VERIFICATION_OBSCURABLE_REASONS = tmp3(8603).AGE_VERIFICATION_OBSCURABLE_REASONS;
    if (AGE_VERIFICATION_OBSCURABLE_REASONS.has(obscureReason.obscureReason)) {
      if (shouldAgeVerifyForReason) {
        const obj5 = { style: items, ref, children: tmp12(require("Pressables").PressableOpacity, obj6) };
        items = [tmp.mediaContainer, obscureReason.containerStyle];
        obj6 = {
          androidRippleConfig: ANDROID_FOREGROUND_RIPPLE,
          activeOpacity: 0,
          onPress() {
                  const obj = ref(dependencyMap[16]);
                  const obj2 = { entryPoint: obscureReason(dependencyMap[17]).AgeVerificationModalEntryPoint.FORUM_POST_MEDIA_PREVIEW };
                  const result = obj.showAgeVerificationGetStartedModal(obj2);
                },
          children: tmp6Result
        };
        tmp12Result = tmp12(closure_5, obj5);
      }
      return tmp12Result;
    }
  }
  if (null != obscureReason.onPress) {
    const obj7 = { style: items1, ref, children: tmp12(require("Pressables").PressableOpacity, obj8) };
    items1 = [tmp.mediaContainer, obscureReason.containerStyle];
    obj8 = {
      androidRippleConfig: ANDROID_FOREGROUND_RIPPLE,
      activeOpacity: 0.8,
      onPress() {
          const onPress = obscureReason.onPress;
          let onPressResult;
          if (onPress != null) {
            onPressResult = onPress(ref);
          }
          return onPressResult;
        },
      children: tmp6Result
    };
    tmp12Result = tmp12(closure_5, obj7);
  } else {
    const obj9 = { style: items2, ref, children: tmp6Result };
    items2 = [tmp.mediaContainer, obscureReason.containerStyle];
    tmp12Result = tmp12(closure_5, obj9);
  }
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ View: hasOwnProperty, StyleSheet: metroRequire, PixelRatio } = react_native);
const ANDROID_FOREGROUND_RIPPLE = FormConstants.ANDROID_FOREGROUND_RIPPLE;
({ jsx: c9, jsxs: c10, Fragment: unpackModuleId } = Fragment);
let closure_12 = Math.min(PixelRatio.get(), 4);
let closure_13 = Math.min(PixelRatio.get(), 4);
let createStyles = createStyles_mod;
let obj = { mediaContainer: { position: "relative", overflow: "hidden" }, thumbnailBorder: obj2, thumbnail: { height: 80, width: 80 }, spoilerIconContainer: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, justifyContent: "center" }, spoilerIcon: obj3, gridMediaContainer: { borderRadius: 2, overflow: "hidden" } };
obj2 = { borderRadius: nativeDefault.radii.sm };
createStyles = createStyles.createStyles;
obj3 = { color: nativeDefault.unsafe_rawColors.PRIMARY_300, alignSelf: "center" };
const gesture = createStyles(obj);
let size = size_mod;
let result = size.fileFinishedImporting("modules/forums/native/posts/ForumPostMedia.tsx");

export { ForumPostMediaSpoiler };
export function useSharedMediaProps(arg0) {
  let channel;
  let media;
  let tmp4;
  let tmp5;
  let tmp7;
  ({ channel, media } = arg0);
  const obj = MessageAttachmentUtils;
  [tmp4, tmp5] = obj.useShouldObscure({ media, channel });
  _slicedToArray(obj.useShouldObscure({ media, channel }), 2);
  let str = "light";
  const obj2 = shared;
  if (obj2.isThemeDark(ThemeStore.theme)) {
    str = "dark";
  }
  const GifAutoPlay = UserSettings.GifAutoPlay;
  const setting = GifAutoPlay.useSetting();
  const obj3 = { shouldObscure: tmp4, obscureReason: tmp5, blurTheme: str, format: tmp7, gifAutoPlay: setting };
  tmp7 = "png";
  if (setting) {
    tmp7 = null;
  }
  return obj3;
}
export function ForumPostMediaThumbnail(firstMessageId) {
  let c4;
  let channel;
  let containerStyle;
  let embedLeftBorderColor;
  let flag;
  let isLocalDeviceMedia;
  let items2;
  let memo;
  let tmp6;
  ({ channel, isLocalDeviceMedia } = firstMessageId);
  firstMessageId = firstMessageId.firstMessageId;
  const media = firstMessageId.media;
  let isEmbed = firstMessageId.isEmbed;
  react = undefined;
  let setting;
  ({ embedLeftBorderColor, containerStyle } = firstMessageId);
  let tmp = closure_14();
  let obj = { threadId: channel.id };
  const onTapMedia = firstMessageId(media[21])(obj).onTapMedia;
  const obj2 = react;
  let items = [firstMessageId, media, onTapMedia];
  const callback = react.useCallback((containerRef) => {
    let items;
    const obj = { messageId: firstMessageId, mediaItems: items, containerRef };
    items = [media];
    onTapMedia(obj);
  }, items);
  const obj3 = isLocalDeviceMedia(media[18]);
  [flag, tmp6] = onTapMedia(obj3.useShouldObscure({ media, channel }), 2);
  const tmp5 = onTapMedia(obj3.useShouldObscure({ media, channel }), 2);
  const obj4 = isLocalDeviceMedia(media[19]);
  let str = "light";
  const tmp2 = media;
  const tmp4 = isLocalDeviceMedia;
  if (obj4.isThemeDark(ThemeStore.theme)) {
    str = "dark";
  }
  const GifAutoPlay = tmp4(tmp2[20]).GifAutoPlay;
  setting = GifAutoPlay.useSetting();
  let tmp8 = "png";
  if (setting) {
    tmp8 = null;
  }
  react = tmp8;
  const items1 = [tmp8, setting, isLocalDeviceMedia, , , , ];
  ({ height: arr2[3], src: arr2[4], width: arr2[5], srcIsAnimated: arr2[6] } = media);
  let obj5 = { iosStyle: tmp.thumbnail, androidStyle: tmp.thumbnail, containerStyle: items2, obscureReason: tmp6, shouldSpoiler: flag, blurTheme: str, source: memo, onPress: callback, isMediaPost: channel.isMediaPost() };
  items2 = [tmp.thumbnailBorder, , ];
  memo = obj2.useMemo(() => {
    let str;
    const tmp = isLocalDeviceMedia;
    if (tmp) {
      return { uri: media.src };
    } else {
      let result = setting;
      if (result) {
        const obj = MediaAnimationUtils;
        result = obj.needsAnimatedMediaProxyParam(media.src, media.srcIsAnimated);
      }
      ({ src: obj2.src, width: obj2.sourceWidth, height: obj2.sourceHeight } = media);
      const _Math = Math;
      const obj5 = { src: null, sourceWidth: null, sourceHeight: null, targetWidth: Math.ceil(80 * closure_12), targetHeight: Math.ceil(80 * closure_12), format: str, animated: result };
      const getSrcWithWidthAndHeight = utils_ImageUtils.getSrcWithWidthAndHeight;
      utils_ImageUtils;
      const _Math2 = Math;
      if (!result) {
        str = c4;
      } else {
        str = "webp";
        MediaAnimationUtils;
      }
      const obj8 = { uri: getSrcWithWidthAndHeight(obj5) };
      return obj8;
    }
  }, items1);
  const tmp10 = closure_9;
  const tmp11 = ForumPostMedia;
  if (isEmbed) {
    isEmbed = { borderLeftWidth: 2, borderLeftColor: embedLeftBorderColor };
    const obj6 = { borderLeftWidth: 2, borderLeftColor: embedLeftBorderColor };
  }
  items2[1] = isEmbed;
  items2[2] = containerStyle;
  return tmp10(tmp11, obj5);
}
export function ForumPostGridMedia(targetWidth) {
  let channel;
  let flag;
  let format;
  let media;
  let memo;
  let tmp5;
  ({ channel, media } = targetWidth);
  targetWidth = targetWidth.targetWidth;
  const targetHeight = targetWidth.targetHeight;
  _slicedToArray = undefined;
  let setting;
  let c5;
  let tmp = closure_14();
  let obj = media(targetHeight[18]);
  [flag, tmp5] = _slicedToArray(obj.useShouldObscure({ media, channel }), 2);
  const tmp4 = _slicedToArray(obj.useShouldObscure({ media, channel }), 2);
  const obj2 = media(targetHeight[19]);
  let str = "light";
  const tmp2 = media;
  const tmp3 = targetHeight;
  if (obj2.isThemeDark(ThemeStore.theme)) {
    str = "dark";
  }
  const GifAutoPlay = tmp2(tmp3[20]).GifAutoPlay;
  setting = GifAutoPlay.useSetting();
  let tmp7 = "png";
  if (setting) {
    tmp7 = null;
  }
  _slicedToArray = tmp7;
  const isMediaPostResult = channel.isMediaPost();
  c5 = isMediaPostResult;
  const items = [, , , , , , , , ];
  ({ src: arr[0], width: arr[1], height: arr[2], srcIsAnimated: arr[3] } = media);
  items[4] = targetWidth;
  items[5] = targetHeight;
  items[6] = tmp7;
  items[7] = setting;
  items[8] = isMediaPostResult;
  const obj3 = { containerStyle: tmp.gridMediaContainer, iosStyle: { height: targetHeight, width: targetWidth }, androidStyle: { height: targetHeight, width: targetWidth }, shouldSpoiler: flag, obscureReason: tmp5, blurTheme: str, source: memo, isPortrait: media.height >= media.width, isMediaPost: isMediaPostResult };
  memo = setting.useMemo(() => {
    let getSrcWithWidthAndHeight2;
    let obj5;
    let str;
    const tmp = c5;
    if (tmp) {
      const _Math3 = Math;
      const bound = Math.min(1, targetWidth * closure_13 / media.width, targetHeight * closure_13 / media.height);
      const obj4 = { uri: getSrcWithWidthAndHeight2(obj5) };
      ({ src: obj6.src, width: obj6.sourceWidth, height: obj6.sourceHeight } = media);
      const _Math4 = Math;
      obj5 = { src: null, sourceWidth: null, sourceHeight: null, targetWidth: Math.ceil(media.width * bound), targetHeight: Math.ceil(media.height * bound), format };
      getSrcWithWidthAndHeight2 = utils_ImageUtils.getSrcWithWidthAndHeight;
      utils_ImageUtils;
      const _Math5 = Math;
      return obj4;
    } else {
      let result = setting;
      if (result) {
        const obj = MediaAnimationUtils;
        result = obj.needsAnimatedMediaProxyParam(media.src, media.srcIsAnimated);
      }
      ({ src: obj2.src, width: obj2.sourceWidth, height: obj2.sourceHeight } = media);
      const _Math = Math;
      const obj10 = { src: null, sourceWidth: null, sourceHeight: null, targetWidth: Math.ceil(targetWidth * closure_13), targetHeight: Math.ceil(targetHeight * closure_13), format: str, animated: result };
      const getSrcWithWidthAndHeight = utils_ImageUtils.getSrcWithWidthAndHeight;
      utils_ImageUtils;
      const _Math2 = Math;
      if (!result) {
        str = format;
      } else {
        str = "webp";
        MediaAnimationUtils;
      }
      const obj11 = { uri: getSrcWithWidthAndHeight(obj10) };
      return obj11;
    }
  }, items);
  return closure_9(ForumPostMedia, obj3);
}
