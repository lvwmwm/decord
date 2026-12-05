// Module ID: 8787
// Function ID: 8788
// Name: useProfileFrameLayerAsset
// Dependencies: [32, 19, 17, 7660, 2111, 2]
// Exports: default, isProfileFrameLayerShown

// Module 8787 (useProfileFrameLayerAsset)
import Constants from "Constants" /* 7660 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import size_mod from "module_2" /* 2 */;

let c0, dependencyMap;

let closure_4;
let hasOwnProperty;
({ Image: closure_4, PixelRatio: hasOwnProperty } = react_native);
const UserProfileThemeTypes = Constants.UserProfileThemeTypes;
const map = new Map();
const map1 = new Map();
let size = size_mod;
let result = size.fileFinishedImporting("modules/collectibles/profile_frames/native/useProfileFrameLayerAsset.tsx");

export default function useProfileFrameLayerAsset(width) {
  let c1;
  let layer;
  let skuId;
  let tmp3;
  width = width.width;
  let collectiblesItemAssetUrl;
  dependencyMap = undefined;
  let ratio;
  ({ skuId, layer } = width);
  let obj = collectiblesItemAssetUrl(2111);
  const obj2 = { skuId, assetFormat: collectiblesItemAssetUrl(2111).CollectiblesItemAssetFormat.STATIC, assetId: layer.id };
  collectiblesItemAssetUrl = obj.getCollectiblesItemAssetUrl(obj2);
  const tmp2 = ratio(react.useState(null), 2);
  [tmp3, c1] = tmp2;
  let value;
  const obj3 = react;
  if (null != collectiblesItemAssetUrl) {
    value = map.get(collectiblesItemAssetUrl);
  }
  ratio = value;
  if (null != tmp3) {
    ratio = value;
    if (tmp3.baseUrl === collectiblesItemAssetUrl) {
      ratio = tmp3.ratio;
    }
  }
  const items = [collectiblesItemAssetUrl, ratio];
  const effect = obj3.useEffect(function() {
    let tmp = c0;
    if (null != c0) {
      if ("" !== tmp) {
        if (null == ratio) {
          let resolved;
          c0 = false;
          let closure_0 = tmp;
          const value = map.get(tmp);
          if (null != value) {
            resolved = Promise.resolve(value);
          } else {
            let obj = map1;
            resolved = map1.get(tmp);
            if (null == resolved) {
              const self = this;
              const self2 = this;
              const promise = new Promise((arg0) => {
                closure_0 = arg0;
                size = size.getSize(closure_0, (arg0, arg1) => {
                  if (arg0 > 0) {
                    const result = closure_3_7.set(closure_0, arg1 / arg0);
                    closure_0(arg1 / arg0);
                  } else {
                    closure_0(null);
                  }
                }, () => {
                  closure_0(null);
                });
              });
              const cleanupPromise = promise.finally(() => set.delete(closure_0));
              let result = obj.set(tmp, cleanupPromise);
              resolved = cleanupPromise;
            }
          }
          resolved.then((ratio) => {
            const tmp = c0 || null == ratio;
            if (!tmp) {
              const obj = { baseUrl: collectiblesItemAssetUrl, ratio };
              c1(obj);
            }
          });
          return () => {
            c0 = true;
          };
        }
      }
    }
  }, items);
  let imageHeight = 0;
  if (null != ratio) {
    imageHeight = ratio * width;
  }
  let assetUrl = null;
  if (null != collectiblesItemAssetUrl) {
    assetUrl = null;
    if (null != ratio) {
      const _Math = Math;
      const rounded = Math.round(width * closure_5.get());
      const _Math2 = Math;
      const _HermesInternal = HermesInternal;
      assetUrl = "" + collectiblesItemAssetUrl + "?width=" + rounded + "&height=" + Math.round(rounded * ratio);
    }
  }
  return { assetUrl, imageHeight };
};
export function isProfileFrameLayerShown(anchor, arg1, fn) {
  let tmp2 = !(null != fn && !fn(anchor));
  const tmp = null != fn && !fn(anchor);
  if (tmp2) {
    let tmp5 = arg1 === UserProfileThemeTypes.PREVIEW;
    if (!tmp5) {
      tmp5 = "top" === anchor.anchor && "staple" === anchor.type;
      const tmp6 = "top" === anchor.anchor && "staple" === anchor.type;
    }
    tmp2 = tmp5;
  }
  return tmp2;
}
