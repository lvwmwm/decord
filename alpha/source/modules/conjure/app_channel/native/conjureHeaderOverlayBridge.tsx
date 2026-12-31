// Module ID: 14927
// Function ID: 14928
// Name: conjureHeaderOverlayBridge
// Dependencies: [5, 5579, 14928, 5580, 5587, 1384, 8223, 14911, 2]
// Exports: handleConjureHeaderOverlayMessage, postConjureHeaderInsets, queryConjureHeaderOverlay

// Module 14927 (conjureHeaderOverlayBridge)
import URLUtilsDefault from "URLUtils" /* 1384 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import EmbeddedAppTypes from "EmbeddedAppTypes" /* 5587 */;
import WebView from "WebView" /* 8223 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import FramesStore from "FramesStore" /* 5579 */;
import ConjureAppChannelHeaderOverlayStore from "ConjureAppChannelHeaderOverlayStore" /* 14928 */;
import size from "module_2" /* 2 */;

let c2, c3, frame;

let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function injectToFrame() {
  return obj(...arguments);
}
let obj = function _injectToFrame() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c4;
      try {
        c2 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            frame = frame.getFrame(closure_0);
            const tmp17 = closure_1;
            if (null != frame) {
              if (isLaunched(frame)) {
                if (null != frame.data.iframeId) {
                  const obj2 = URLUtilsDefault;
                  const toURLSafeResult = obj2.toURLSafe(frame.data.url);
                  let origin;
                  const tmp5 = importDefault;
                  if (toURLSafeResult != null) {
                    origin = toURLSafeResult.origin;
                  }
                  if (null != origin) {
                    const obj3 = WebView;
                    const webViewProxy = obj3.getWebViewProxy(frame.data.iframeId);
                    c4 = 1;
                    c3 = 2;
                    c2 = 1;
                    const obj6 = { value: webViewProxy.injectJavaScript(tmp5(dependencyMap[7])(tmp17, origin)), done: false };
                    return obj6;
                  }
                }
              }
            }
          }
        } else if (1 === tmp3) {
          c4 = 0;
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c2 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c4 = 0;
        }
        c2 = 3;
        return { value: "JSON", done: null };
      } catch (tmp10) {
        if (0 === c4) {
          c2 = 3;
          throw tmp10;
        } else {
          c3 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
({ getConjureHeaderInsets: hasOwnProperty, parseHeaderOverlayMode: metroRequire, parseHeaderOverlayTone: metroImportDefault, sanitizeHeaderBackgroundColor: metroImportAll, setConjureHeaderInsets: c9, setConjureHeaderOverlay: c10 } = ConjureAppChannelHeaderOverlayStore);
const isLaunched = FramesConstants.isLaunched;
let c12 = "conjure-header-overlay";
let c13 = "conjure-header-insets";
let c14 = "conjure-header-query";
const result = size.fileFinishedImporting("modules/conjure/app_channel/native/conjureHeaderOverlayBridge.tsx");

export const HEADER_OVERLAY_CONFIG_TYPE = "conjure-header-overlay";
export const HEADER_OVERLAY_INSETS_TYPE = "conjure-header-insets";
export const HEADER_OVERLAY_QUERY_TYPE = "conjure-header-query";
export function handleConjureHeaderOverlayMessage(contextSource, type2) {
  if (null != type2) {
    if (typeof type2 === "object") {
      if (type2.type !== c12) {
        return false;
      } else if (contextSource.type !== EmbeddedAppTypes.EmbeddedContextSourceType.FRAME) {
        return true;
      } else {
        const tmp6 = metroRequire(type2.mode);
        obj = { mode: tmp6, backgroundColor: metroImportAll(type2.backgroundColor), tone: metroImportDefault(type2.tone) };
        metroImportAll(type2.backgroundColor);
        authStore(contextSource.frameId, obj);
        const rect = hasOwnProperty(contextSource.frameId);
        if (null != rect) {
          const frameId = contextSource.frameId;
          const rect1 = { height: Math.max(0, Math.round(rect.height)), top: Math.max(0, Math.round(rect.top)), right: Math.max(0, Math.round(rect.right)), left: Math.max(0, Math.round(rect.left)) };
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          const _Math4 = Math;
          const _Math5 = Math;
          const _Math6 = Math;
          const _Math7 = Math;
          const _Math8 = Math;
          React4(frameId, rect1);
          const obj2 = { type };
          const merged = Object.assign(rect1);
          injectToFrame(frameId, obj2);
        }
        return true;
      }
    }
  }
  return false;
}
export function postConjureHeaderInsets(frameId, rect) {
  rect = { height: Math.max(0, Math.round(rect.height)), top: Math.max(0, Math.round(rect.top)), right: Math.max(0, Math.round(rect.right)), left: Math.max(0, Math.round(rect.left)) };
  React4(frameId, rect);
  obj = { type };
  const merged = Object.assign(rect);
  injectToFrame(frameId, obj);
}
export function queryConjureHeaderOverlay(id2) {
  obj = { type: type2 };
  injectToFrame(id2, obj);
}
