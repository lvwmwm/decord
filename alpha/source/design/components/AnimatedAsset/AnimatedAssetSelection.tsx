// Module ID: 17941
// Function ID: 17942
// Name: AnimatedAssetSelection
// Dependencies: [2]
// Exports: getVideoFormatMimeType, getVideoFormatUrl, pickMaskedVideoSize, pickWebpSize, selectFormats

// Module 17941 (AnimatedAssetSelection)
import size from "module_2" /* 2 */;

let closure_0 = { renderer: "poster" };
let closure_1 = { webm: "video/webm", mp4: "video/mp4", hevc: "video/mp4; codecs=\"hvc1\"" };
const result = size.fileFinishedImporting("design/components/AnimatedAsset/AnimatedAssetSelection.tsx");

export function selectFormats(asset, arg1, arg2) {
  const f114951 = (item) => {
    let hevcUrl;
    if ("webm" === item) {
      hevcUrl = tmp.webmUrl;
    } else if ("mp4" === item) {
      hevcUrl = tmp.mp4Url;
    } else if ("hevc" === item) {
      hevcUrl = tmp.hevcUrl;
    }
    return null != hevcUrl;
  };
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.maskedVideo;
  if (flag === undefined) {
    flag = false;
  }
  if (asset.hasAlpha) {
    if ("chromium" !== arg1) {
      if ("firefox" !== arg1) {
        if ("safari" !== arg1) {
          if ("ios" !== arg1) {
            if ("android" === arg1) {
              let tmp6 = null;
              if (flag) {
                const maskedVideoSizes = asset.maskedVideoSizes;
                let num3;
                if (maskedVideoSizes != null) {
                  num3 = maskedVideoSizes.length;
                }
                if (num3 == null) {
                  num3 = 0;
                }
                let obj2 = null;
                if (num3 > 0) {
                  obj2 = { renderer: "masked-video" };
                }
                tmp6 = obj2;
              }
              if (tmp6 == null) {
                const webpSizes = asset.webpSizes;
                let num5;
                if (webpSizes != null) {
                  num5 = webpSizes.length;
                }
                if (num5 == null) {
                  num5 = 0;
                }
                let tmp7 = null;
                if (num5 > 0) {
                  tmp7 = { renderer: "image", formats: ["webp"] };
                  const obj3 = { renderer: "image", formats: ["webp"] };
                }
                tmp6 = tmp7;
              }
              if (tmp6 == null) {
                tmp6 = closure_0;
              }
              return tmp6;
            }
          }
        }
        const items = ["hevc"];
        closure_0 = asset;
        const found = items.filter(f114951);
        let tmp9 = null;
        if (found.length > 0) {
          tmp9 = { renderer: "video", formats: found };
          const obj4 = { renderer: "video", formats: found };
        }
        if (tmp9 == null) {
          const webpSizes1 = asset.webpSizes;
          let num8;
          if (webpSizes1 != null) {
            num8 = webpSizes1.length;
          }
          if (num8 == null) {
            num8 = 0;
          }
          let tmp10 = null;
          if (num8 > 0) {
            tmp10 = { renderer: "image", formats: ["webp"] };
            const obj5 = { renderer: "image", formats: ["webp"] };
          }
          tmp9 = tmp10;
        }
        if (tmp9 == null) {
          tmp9 = closure_0;
        }
        return tmp9;
      }
    }
    const items1 = ["webm"];
    closure_0 = asset;
    const found1 = items1.filter(f114951);
    let tmp12 = null;
    if (found1.length > 0) {
      tmp12 = { renderer: "video", formats: found1 };
      const obj6 = { renderer: "video", formats: found1 };
    }
    if (tmp12 == null) {
      tmp12 = closure_0;
    }
    return tmp12;
  }
  if ("ios" === arg1) {
    const items2 = ["mp4"];
    closure_0 = asset;
    const found2 = items2.filter(f114951);
    let tmp4 = null;
    if (found2.length > 0) {
      tmp4 = { renderer: "video", formats: found2 };
      const obj7 = { renderer: "video", formats: found2 };
    }
    if (tmp4 == null) {
      tmp4 = closure_0;
    }
    return tmp4;
  } else {
    const items3 = ["webm", "mp4"];
    closure_0 = asset;
    const found3 = items3.filter(f114951);
    const tmp = null;
    let tmp2 = null;
    if (found3.length > 0) {
      tmp2 = { renderer: "video", formats: found3 };
      const obj8 = { renderer: "video", formats: found3 };
    }
    if (tmp2 == null) {
      tmp2 = closure_0;
    }
    return tmp2;
  }
}
export function pickWebpSize(webpSizes, arg1) {
  closure_0 = arg1;
  let found = webpSizes.find((width) => width.width >= closure_0);
  if (found == null) {
    found = webpSizes.at(-1);
  }
  return found;
}
export function pickMaskedVideoSize(maskedVideoSizes, arg1) {
  closure_0 = arg1;
  let found = maskedVideoSizes.find((width) => width.width >= 0.9 * closure_0);
  if (found == null) {
    found = maskedVideoSizes.at(-1);
  }
  return found;
}
export function getVideoFormatUrl(asset, arg1) {
  if ("webm" === arg1) {
    return asset.webmUrl;
  } else if ("mp4" === arg1) {
    return asset.mp4Url;
  } else {
    return "hevc" === arg1 ? asset.hevcUrl : undefined;
  }
}
export function getVideoFormatMimeType(arg0) {
  return closure_1[arg0];
}
