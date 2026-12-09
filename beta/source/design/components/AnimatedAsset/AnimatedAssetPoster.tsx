// Module ID: 17907
// Function ID: 17908
// Name: AnimatedAssetPoster
// Dependencies: [17906, 17908, 2]
// Exports: getAnimatedAssetPoster

// Module 17907 (AnimatedAssetPoster)
import AnimatedAssetLayout from "AnimatedAssetLayout" /* 17906 */;
import size_mod from "module_2" /* 2 */;

let c2 = 4096;
let size = size_mod;
const result = size.fileFinishedImporting("design/components/AnimatedAsset/AnimatedAssetPoster.tsx");

export function getAnimatedAssetPoster(usePlainPoster) {
  let asset;
  let canMeasure;
  let fit;
  let measured;
  let pixelRatio;
  let predicted;
  ({ asset, canMeasure } = usePlainPoster);
  let tmp = undefined === canMeasure;
  ({ fit, pixelRatio } = usePlainPoster);
  if (!tmp) {
    tmp = canMeasure;
  }
  usePlainPoster = usePlainPoster.usePlainPoster;
  const tmp2 = undefined !== usePlainPoster && usePlainPoster;
  const obj = AnimatedAssetLayout;
  const animatedAssetBox = obj.getAnimatedAssetBox(usePlainPoster);
  ({ predicted, measured } = animatedAssetBox);
  const obj2 = { url: asset.posterUrl, isProxy: false };
  if (tmp2) {
    return obj2;
  } else {
    if (null == measured) {
      if (tmp) {
        return { url: "formatToPlainString", isProxy: true };
      }
    }
    let ratio;
    if (measured != null) {
      ratio = measured.ratio;
    }
    if (ratio == null) {
      ratio = predicted.ratio;
    }
    let width;
    if (measured != null) {
      width = measured.width;
    }
    if (width == null) {
      width = predicted.width;
    }
    if (null != ratio) {
      if (null != width) {
        const tmp3Result = AnimatedAssetLayout;
        let closure_0 = width * tmp3Result.getMediaWidthScale(ratio, asset, fit) * pixelRatio;
        const WEBP_LADDER_WIDTHS = tmp3(17908).WEBP_LADDER_WIDTHS;
        const found = WEBP_LADDER_WIDTHS.find((item) => item >= closure_0);
        let combined;
        if (null != found) {
          if (found < asset.width) {
            const _Math = Math;
            const rounded = Math.round(found * asset.height / asset.width);
            if (rounded >= 1) {
              if (rounded <= c2) {
                const _URLSearchParams = URLSearchParams;
                size = { width: String(found), height: String(rounded) };
                const _String = String;
                const _String2 = String;
                const self = this;
                const self2 = this;
                const uRLSearchParams = new URLSearchParams(size);
                const posterUrl2 = asset.posterUrl;
                let str = "?";
                const posterUrl = asset.posterUrl;
                if (posterUrl2.includes("?")) {
                  str = "&";
                }
                const _HermesInternal = HermesInternal;
                combined = "" + posterUrl + str + uRLSearchParams;
              }
            }
          }
        }
        let tmp16 = obj2;
        if (null != combined) {
          tmp16 = { url: combined, isProxy: true };
          const obj3 = { url: combined, isProxy: true };
        }
        return tmp16;
      }
    }
    return obj2;
  }
}
