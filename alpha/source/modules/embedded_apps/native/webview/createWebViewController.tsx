// Module ID: 14923
// Function ID: 14924
// Name: createWebViewController
// Dependencies: [5, 8071, 1071, 6084, 8224, 14924, 1245, 14925, 14928, 14927, 14940, 1109, 2]
// Exports: default

// Module 14923 (createWebViewController)
import Constants2 from "Constants" /* 1071 */;
import ComponentDispatchUtils from "ComponentDispatchUtils" /* 1109 */;
import bridgeProtocol from "bridgeProtocol" /* 14927 */;
import WebViewPostMessageTransportDefault from "WebViewPostMessageTransport" /* 14928 */;
import conjureHeaderOverlayBridge from "conjureHeaderOverlayBridge" /* 14940 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import EmbeddedAppConstants from "EmbeddedAppConstants" /* 8071 */;
import Constants from "Constants" /* 6084 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c6, c7;

let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
({ EMBEDDED_APP_DISALLOWED_NAVIGATION_MESSAGE: closure_4, EMBEDDED_APP_PAGE_LOADED_MESSAGE: hasOwnProperty } = EmbeddedAppConstants);
const ComponentActions = Constants2.ComponentActions;
({ MAX_POST_MESSAGE_STRING_LENGTH: metroImportDefault, TransportTypes: metroImportAll } = Constants);
let result = size.fileFinishedImporting("modules/embedded_apps/native/webview/createWebViewController.tsx");

export default function createWebViewController(id, contextSource) {
  let closure_4;
  let shellBridgeSecret;
  _require = id;
  contextSource = contextSource.contextSource;
  ({ getOrigin: dependencyMap, onDisallowedNavigation: _asyncToGenerator, onPageLoaded: closure_4, shellBridgeSecret } = contextSource);
  function postMessageToWebView() {
    return obj(...arguments);
  }
  let obj = function _postMessageToWebView() {
    obj = _asyncToGenerator(async (arg0, value) => {
      let closure_0 = arg0;
      let closure_1 = value;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c5;
        try {
          let closure_2;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              let closure_3 = tmp;
              closure_2 = tmp4;
              c5 = 1;
              c6 = 2;
              c7 = 1;
              const obj5 = { value: webViewProxy.injectJavaScript(closure_1(closure_2[5])(closure_0, closure_1)), done: false };
              return obj5;
            }
          } else {
            if (1 === c6) {
              c5 = 0;
              closure_0 = closure_4;
              const obj2 = closure_1(closure_2[6]);
              obj2.captureException(closure_0);
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c5 = 0;
            }
            c7 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp18) {
          closure_4 = tmp18;
          if (0 === c5) {
            c7 = 3;
            throw tmp18;
          } else {
            c6 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  obj = require("WebView");
  const webViewProxy = obj.getWebViewProxy(id);
  let tmp = require("createEmbeddedAppShimMessageHandler");
  const createEmbeddedAppShimMessageHandler = tmp.createEmbeddedAppShimMessageHandler;
  _require = _asyncToGenerator(async (arg0, value) => {
    closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c4;
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            c4 = 1;
            c5 = 2;
            c6 = 1;
            const obj5 = { value: c6.injectJavaScript(closure_0), done: false };
            return obj5;
          }
        } else {
          if (1 === c5) {
            c4 = 0;
            closure_0 = closure_3;
            const obj2 = contextSource(dependencyMap[6]);
            obj2.captureException(closure_0);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
          }
          c6 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp15) {
        closure_3 = tmp15;
        if (0 === c4) {
          c6 = 3;
          throw tmp15;
        } else {
          c5 = 1;
        }
      }
    }
  });
  let closure_9 = createEmbeddedAppShimMessageHandler(id, shellBridgeSecret, function() {
    return closure_0(...arguments);
  });
  let closure_10 = webViewProxy.addOnMessageListener((data) => {
    const tmp = dependencyMap();
    if (null != tmp) {
      const obj3 = { type: metroImportAll.POST_MESSAGE, origin: tmp, iframeId: id };
      if (typeof data.data === "string") {
        if (data.data.length > metroImportDefault) {
          const obj2 = WebViewPostMessageTransportDefault;
          const result = obj2.rejectOversizedMessage(obj3, postMessageToWebView);
        }
      }
      try {
        const _JSON = JSON;
        const parsed = JSON.parse(data.data);
        let type;
        if (parsed != null) {
          type = parsed.type;
        }
        if (type === hasOwnProperty) {
          if (parsed[bridgeProtocol.SHELL_BRIDGE_KEY] === shellBridgeSecret) {
            if (closure_4 != null) {
              closure_4();
            }
          }
        } else if (!closure_9.handleMessage(parsed)) {
          obj = conjureHeaderOverlayBridge;
          if (!obj.handleConjureHeaderOverlayMessage(contextSource, parsed)) {
            if (typeof parsed === "object") {
              const obj4 = WebViewPostMessageTransportDefault;
              obj4.handleMessage(parsed, obj3, postMessageToWebView);
            }
          }
        }
      } catch (tmp20) {
        const _SyntaxError = SyntaxError;
        if (tmp20 instanceof SyntaxError) {
          if (data.data === React3) {
            _asyncToGenerator();
          }
        } else {
          throw tmp20;
        }
      }
    }
  });
  let ComponentDispatch = require("ComponentDispatchUtils").ComponentDispatch;
  let obj2 = { id, data: { contextSource } };
  ComponentDispatch.dispatch(webViewProxy.IFRAME_MOUNT, obj2);
  let obj3 = {
    iframeId: id,
    shellBridgeSecret,
    release() {
      closure_10.remove();
      const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
      obj = { id };
      ComponentDispatch.dispatch(ComponentActions.IFRAME_UNMOUNT, obj);
      closure_9.close();
      webViewProxy.releaseWebView();
    }
  };
  return obj3;
};
