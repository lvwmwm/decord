// Module ID: 1450
// Function ID: 1451
// Name: ImageLoaderUtils
// Dependencies: [32, 5, 1071, 1451, 1457, 1481, 1482, 1493, 1382, 1496, 1497, 1452, 2028, 12, 2]
// Exports: getBestMediaProxySize, getImageSrc, invalidateLoadedImage, isImageLoaded, loadImage

// Module 1450 (ImageLoaderUtils)
import _modDef12 from "module_12" /* 12 */;
import URLUtilsDefault from "URLUtils" /* 1382 */;
import AttachmentImageLadderExperiment from "AttachmentImageLadderExperiment" /* 1451 */;
import AttachmentImageLadder from "AttachmentImageLadder" /* 1452 */;
import LRUCacheDefault from "LRUCache" /* 1457 */;
import networkAwareRetryDefault from "networkAwareRetry" /* 1481 */;
import NetworkUtilsDefault from "NetworkUtils" /* 1482 */;
import _modDef1493 from "module_1493" /* 1493 */;
import MediaAnimationUtils from "MediaAnimationUtils" /* 1496 */;
import ImageUtils from "ImageUtils" /* 1497 */;
import react_nativeDefault from "react-native" /* 2028 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import Constants from "Constants" /* 1071 */;
import size_mod from "module_2" /* 2 */;

let c2, closure_3, importDefault, set;

let hasOwnProperty;
let metroRequire;
let obj = function _loadImageAsset() {
  obj = _asyncToGenerator(async function(arg0, value) {
    function handleImageLoad(arg0, arg1) {
      let callbacks;
      let url;
      size = arg0;
      closure_1 = arg1;
      ({ callbacks, url } = arg0);
      if (null == arg1) {
        closure_1_8.del(url);
      } else {
        size = { url, loaded: true, width: null, height: null };
        ({ width: obj.width, height: obj.height } = arg1);
        const result = closure_1_8.set(url, size);
      }
      if (null != callbacks) {
        const item = callbacks.forEach((fn) => fn(null == closure_1, size));
      }
    }
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        let closure_1;
        let signal;
        c4 = 2;
        const tmp3 = c2;
        if (0 === c2) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = undefined;
            const _AbortController = AbortController;
            const self = this;
            const self2 = this;
            const abortController = new AbortController();
            closure_0.abortController = abortController;
            signal = abortController.signal;
            c3 = 1;
            const obj4 = { maxAttempts: 6, jitter: true, onUserChange: "ignore", signal };
            c2 = 2;
            c4 = 1;
            const obj5 = {
              value: networkAwareRetryDefault(() => {
                        url = url.url;
                        closure_1 = signal;
                        const promise = new Promise((arg0, arg1) => {
                          src = arg0;
                          closure_1 = arg1;
                          function stop() {
                            image.onload = null;
                            image.onerror = null;
                            image.removeAttribute("src");
                          }
                          const image = new globalThis.Image();
                          image.onerror = () => {
                            const removed = closure_1.removeEventListener("abort", stop);
                            const error = new Error("Image failed to load");
                            closure_1(error);
                          };
                          image.onload = () => {
                            const removed = closure_1.removeEventListener("abort", stop);
                            closure_0(image);
                          };
                          const listener = closure_1.addEventListener("abort", stop, { once: true });
                          image.src = src;
                        });
                        return promise;
                      }, obj4),
              done: false
            };
            return obj5;
          }
        } else {
          if (1 === tmp3) {
            c3 = 0;
            if (signal.aborted) {
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              closure_1 = null;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c4 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            closure_1 = value;
            c3 = 0;
          }
          handleImageLoad(closure_0, closure_1);
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp12) {
        if (0 === c3) {
          c4 = 3;
          throw tmp12;
        } else {
          c2 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _callbackWhenOnline() {
  obj = _asyncToGenerator(async (arg0, arg1, arg2) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    const aborted = arg2;
    let c4 = 0;
    let c6 = 0;
    let c5 = 0;
    return (async (arg0, value, arg2) => {
      let obj2;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp3;
              c5 = 1;
              c4 = 2;
              c6 = 1;
              const obj5 = { value: obj2.awaitOnline(aborted), done: false };
              obj2 = NetworkUtilsDefault;
              return obj5;
            }
          } else if (1 === c4) {
            c5 = 0;
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            c5 = 0;
            if (!aborted.aborted) {
              closure_0(false, closure_1);
            }
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp15) {
          if (0 === c5) {
            c6 = 3;
            throw tmp15;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function getSrcWithWidthAndHeight(quality) {
  let format;
  let height;
  let sourceHeight;
  let sourceWidth;
  let src;
  let targetHeight;
  let targetWidth;
  let tmp10;
  let tmp11;
  let tmp15Result4;
  let tmp6;
  let tmp7;
  let width;
  function getAttachmentLadderConfig(arg0) {
    try {
      obj = { location: "ImageLoaderUtils.getSrcWithWidthAndHeight" };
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
  ({ src, sourceWidth, sourceHeight, format } = quality);
  ({ targetWidth, targetHeight } = quality);
  if (format === undefined) {
    format = null;
  }
  quality = quality.quality;
  if (quality === undefined) {
    quality = null;
  }
  let flag = quality.animated;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = quality.srcIsAnimated;
  if (flag2 === undefined) {
    flag2 = false;
  }
  if (!src.startsWith("data:image")) {
    obj = URLUtilsDefault;
    if (!obj.isDiscordCdnUrl(src)) {
      let tmp5 = _slicedToArray(src.split("?"), 2);
      [tmp6, tmp7] = tmp5;
      const tmp2Result = _modDef1493;
      const parsed = tmp2Result.parse(tmp7);
      delete tmp8[""];
      const items = [tmp6, parsed];
      [tmp10, tmp11] = items;
      _slicedToArray(items, 2);
      if (null != format) {
        tmp11.format = format;
      }
      if (null != quality) {
        tmp11.quality = quality;
      }
      if (flag) {
        const obj3 = MediaAnimationUtils;
        flag = obj3.needsAnimatedMediaProxyParam(src, flag2);
      }
      if (flag) {
        tmp11.animated = true;
        const obj4 = MediaAnimationUtils;
        if (obj4.needsAnimatedWebPFormat(src)) {
          tmp11.format = "webp";
        }
      }
      const IMAGE_AVIF_RE = MediaAnimationUtils.IMAGE_AVIF_RE;
      if (IMAGE_AVIF_RE.test(src)) {
        tmp11.format = "webp";
      }
      const size1 = { width: targetWidth, height: targetHeight, maxWidth: maxHeight, maxHeight };
      const tmp15Result = ImageUtils;
      ({ width, height } = tmp15Result.fit(size1));
      tmp15Result.fit(size1);
      if (width !== sourceWidth) {
        const tmp18 = getAttachmentLadderConfig("ImageLoaderUtils.getSrcWithWidthAndHeight");
        size = { width, height };
        if (null != tmp18) {
          const obj2 = { targetWidth: width, targetHeight: height, sourceWidth, sourceHeight, maxUpscale: tmp15Result4.getSnapDownMaxUpscale(tmp18, react_nativeDefault()), ladder: tmp18.ladder };
          const snapAttachmentDimensions = AttachmentImageLadder.snapAttachmentDimensions;
          AttachmentImageLadder;
          tmp15Result4 = AttachmentImageLadder;
          size = snapAttachmentDimensions(obj2);
        }
        const tmp20 = size.width === sourceWidth && size.height === sourceHeight;
        if (!tmp20) {
          tmp11.width = size.width | 0;
          tmp11.height = size.height | 0;
        }
      }
      let text = tmp10;
      const tmp2Result3 = _modDef12;
      if (!tmp2Result3.isEmpty(tmp11)) {
        _modDef1493;
        text = `${tmp10}?${obj10.stringify(tmp11)}`;
      }
      return text;
    }
  }
  return src;
}
({ NOOP: hasOwnProperty, MEDIA_PROXY_MAX_TARGET_RESOLUTION: metroRequire } = Constants);
let closure_7 = [16, 20, 22, 24, 28, 32, 40, 44, 48, 56, 60, 64, 80, 96, 100, 128, 160, 240, 256, 300, 320, 480, 512, 600, 640, 1024, 1280, 1536, 2048, 3072, 4096];
let tmp3 = new LRUCacheDefault({ max: 1000 });
let closure_8 = tmp3;
let size = size_mod;
let result = size.fileFinishedImporting("modules/image_upload/ImageLoaderUtils.tsx");

export const getDevicePixelRatio = react_nativeDefault;
export function invalidateLoadedImage(arg0) {
  const peekResult = closure_8.peek(arg0);
  let loaded;
  obj = closure_8;
  if (peekResult != null) {
    loaded = peekResult.loaded;
  }
  if (true === loaded) {
    obj.del(arg0);
  }
}
export function isImageLoaded(arg0) {
  const value = closure_8.get(arg0);
  return null != value && value.loaded;
}
export function loadImage(url, bind) {
  function callbackWhenOnline() {
    return obj(...arguments);
  }
  function loadImageAsset() {
    return obj(...arguments);
  }
  obj = closure_8;
  const value = closure_8.get(url);
  if (null != value) {
    if (value.loaded) {
      if (null == bind) {
        return closure_5;
      } else {
        const _AbortController = AbortController;
        const self3 = this;
        const self4 = this;
        let abortController = new AbortController();
        callbackWhenOnline(bind, value, abortController.signal);
        return () => abortController.abort();
      }
    }
  }
  let tmp2 = value;
  if (null == value) {
    let obj2 = { url, loaded: false, listeners: 0 };
    const result = obj.set(url, obj2);
    loadImageAsset(obj2);
    tmp2 = obj2;
  }
  obj2 = tmp2;
  let num = tmp2.listeners;
  if (num == null) {
    num = 0;
  }
  tmp2.listeners = num + 1;
  if (null != bind) {
    const bindResult = bind.bind(null);
    importDefault = bindResult;
    if (null == tmp2.callbacks) {
      const tmp6 = globalThis;
      const _Set = Set;
      const self = this;
      const self2 = this;
      tmp2.callbacks = new Set();
      set = new Set();
    }
    let callbacks = tmp2.callbacks;
    callbacks.add(bindResult);
  }
  let c3 = false;
  return () => {
    const tmp = c3;
    if (!tmp) {
      c3 = true;
      if (null != importDefault) {
        const callbacks = obj2.callbacks;
        if (callbacks != null) {
          callbacks.delete(tmp2);
        }
      }
      let num = obj2.listeners;
      if (num == null) {
        num = 1;
      }
      obj2.listeners = num - 1;
      if (obj2.listeners <= 0) {
        abortController = tmp6.abortController;
        if (abortController != null) {
          abortController.abort();
        }
        obj = closure_8;
        if (closure_8.peek(obj2.url) === obj2) {
          obj.del(obj2.url);
        }
      }
    }
  };
}
export function getBestMediaProxySize(size, arg1) {
  let closure_0 = size;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  if (flag) {
    const found = closure_7.filter((item) => item <= closure_0);
    const arr = found.pop();
    if (null != arr) {
      if (size / arr <= 1.25) {
        return arr;
      }
    }
  }
  let found1 = closure_7.find((item) => closure_0 <= item);
  if (found1 == null) {
    found1 = arr2[arr2.length - 1];
  }
  return found1;
}
export { getSrcWithWidthAndHeight };
export function getImageSrc(src) {
  let height;
  let maxHeight;
  let maxWidth;
  let ratio;
  let width;
  ({ width, height, maxWidth, maxHeight, ratio } = src);
  src = src.src;
  if (ratio === undefined) {
    ratio = 1;
  }
  let format = src.format;
  if (format === undefined) {
    format = null;
  }
  let quality = src.quality;
  if (quality === undefined) {
    quality = null;
  }
  let flag = src.animated;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = src.srcIsAnimated;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let rounded1 = height;
  let rounded = width;
  if (ratio < 1) {
    const _Math = Math;
    rounded = Math.round(width * ratio);
    const _Math2 = Math;
    rounded1 = Math.round(height * ratio);
  }
  let bound = rounded;
  if (null != maxWidth) {
    const _Math3 = Math;
    bound = Math.min(rounded, maxWidth);
  }
  let bound1 = rounded1;
  if (null != maxHeight) {
    const _Math4 = Math;
    bound1 = Math.min(rounded1, maxHeight);
  }
  const tmp10 = react_nativeDefault();
  obj = { src, sourceWidth: width, sourceHeight: height, targetWidth: bound * tmp10, targetHeight: bound1 * tmp10, format, quality, animated: flag, srcIsAnimated: flag2 };
  return getSrcWithWidthAndHeight(obj);
}
