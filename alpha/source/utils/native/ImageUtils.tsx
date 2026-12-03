// Module ID: 1497
// Function ID: 1498
// Name: utils/ImageUtils
// Dependencies: [32, 17, 1071, 1451, 1498, 1491, 1452, 2026, 12, 1494, 1418, 1415, 2027, 2]
// Exports: getMobileOptimizedSrc, getPaletteForAvatarMobile

// Module 1497 (utils/ImageUtils)
import _modDef12 from "module_12" /* 12 */;
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import AvatarUtils from "AvatarUtils" /* 1415 */;
import utils_AvatarUtils from "utils/AvatarUtils" /* 1418 */;
import AttachmentImageLadderExperiment from "AttachmentImageLadderExperiment" /* 1451 */;
import AttachmentImageLadder from "AttachmentImageLadder" /* 1452 */;
import _modDef1491 from "module_1491" /* 1491 */;
import MediaAnimationUtils from "MediaAnimationUtils" /* 1494 */;
import useWindowDimensions from "useWindowDimensions" /* 1498 */;
import react_nativeDefault from "react-native" /* 2026 */;
import react_nativeDefault2 from "react-native" /* 2027 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size_mod from "module_2" /* 2 */;

function getSrcWithWidthAndHeight(animated) {
  let format;
  let obj3;
  let sourceHeight;
  let sourceWidth;
  let src;
  let targetHeight;
  let targetWidth;
  let tmp2;
  let tmp3;
  let tmp8;
  let tmp9;
  function getAttachmentLadderConfig(arg0) {
    try {
      const obj = { location: "native/ImageUtils.getSrcWithWidthAndHeight" };
      const attachmentImageLadderConfig = AttachmentImageLadderExperiment.getAttachmentImageLadderConfig(obj);
      let tmp5 = null;
      if (true === attachmentImageLadderConfig.enabled) {
        tmp5 = attachmentImageLadderConfig;
      }
      return tmp5;
    } catch (err) {
      return null;
    }
  }
  ({ src, sourceWidth, sourceHeight, targetWidth, targetHeight, format } = animated);
  if (format === undefined) {
    format = null;
  }
  let flag = animated.animated;
  if (flag === undefined) {
    flag = false;
  }
  let tmp5 = dependencyMap;
  [tmp2, tmp3] = _slicedToArray(src.split("?"), 2);
  const tmp = _slicedToArray(src.split("?"), 2);
  let obj = _modDef1491;
  const parsed = obj.parse(tmp3);
  delete tmp6[""];
  const items = [tmp2, parsed];
  [tmp8, tmp9] = items;
  _slicedToArray(items, 2);
  if (re7.test(tmp8)) {
    tmp9.format = "webp";
  } else if (null != format) {
    tmp9.format = format;
  }
  if (targetWidth > closure_5) {
    targetWidth = tmp11;
  }
  if (targetHeight > closure_5) {
    targetHeight = tmp11;
  }
  if (targetWidth !== sourceWidth) {
    const tmp12 = getAttachmentLadderConfig("native/ImageUtils.getSrcWithWidthAndHeight");
    size = { width: targetWidth, height: targetHeight };
    if (null != tmp12) {
      const obj2 = { targetWidth, targetHeight, sourceWidth, sourceHeight, maxUpscale: obj3.getSnapDownMaxUpscale(tmp12, react_nativeDefault()), ladder: tmp12.ladder };
      const snapAttachmentDimensions = AttachmentImageLadder.snapAttachmentDimensions;
      AttachmentImageLadder;
      obj3 = AttachmentImageLadder;
      size = snapAttachmentDimensions(obj2);
    }
    const tmp16 = size.width === sourceWidth && size.height === sourceHeight;
    if (!tmp16) {
      tmp9.width = size.width | 0;
      tmp9.height = size.height | 0;
    }
  }
  if (flag) {
    tmp9.animated = true;
  }
  let text = tmp8;
  const tmp4Result = _modDef12;
  if (!tmp4Result.isEmpty(tmp9)) {
    _modDef1491;
    text = `${tmp8}?${obj5.stringify(tmp9)}`;
  }
  return text;
}
function getMobileOptimizedSrc(animatedMediaUrl, width, height, png, arg4) {
  let str;
  let tmp = png;
  if (png === undefined) {
    tmp = null;
  }
  let obj = arg4;
  if (arg4 === undefined) {
    obj = {};
  }
  let flag = obj.animated;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = obj.srcIsAnimated;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let num = 1;
  if (re6.test(animatedMediaUrl)) {
    num = 0.3;
  }
  const obj2 = useWindowDimensions;
  size = obj2.getWindowDimensions();
  const result = PixelRatio.getPixelSizeForLayoutSize(size.width) * num;
  const bound = Math.min(width > height ? result / width : PixelRatio.getPixelSizeForLayoutSize(size.height / 2) * num / height, 1);
  let rounded1 = height;
  let rounded = width;
  if (bound < 1) {
    const _Math = Math;
    rounded = Math.ceil(width * bound);
    const _Math2 = Math;
    rounded1 = Math.ceil(height * bound);
  }
  if (flag) {
    const tmp2Result = MediaAnimationUtils;
    flag = tmp2Result.needsAnimatedMediaProxyParam(animatedMediaUrl, flag2);
  }
  const obj3 = { src: animatedMediaUrl, sourceWidth: width, sourceHeight: height, targetWidth: rounded, targetHeight: rounded1, format: str, animated: flag };
  const tmp8 = getSrcWithWidthAndHeight;
  if (!flag) {
    str = tmp;
  } else {
    str = "webp";
    MediaAnimationUtils;
  }
  return tmp8(obj3);
}
function getPaletteForAvatarMobile(automodAvatarURL) {
  const ensureAvatarSource = utils_AvatarUtils.ensureAvatarSource;
  utils_AvatarUtils;
  const obj = AvatarUtils;
  const ensureAvatarSourceResult = ensureAvatarSource(obj.makeSource(automodAvatarURL));
  const obj2 = react_nativeDefault2;
  return obj2.getDominantColors(ensureAvatarSourceResult);
}
const PixelRatio = react_native.PixelRatio;
let closure_5 = Constants.MEDIA_PROXY_MAX_TARGET_RESOLUTION;
const tmp2 = /\.(gif)$/i;
const re6 = tmp2;
const tmp3 = /\.(avif)$/i;
const re7 = tmp3;
let size = size_mod;
let result = size.fileFinishedImporting("utils/native/ImageUtils.tsx");

export default { getMobileOptimizedSrc, getPaletteForAvatarMobile };
export const GIF_RE = tmp2;
export const AVIF_RE = tmp3;
export { getSrcWithWidthAndHeight };
export { getMobileOptimizedSrc };
export { getPaletteForAvatarMobile };
