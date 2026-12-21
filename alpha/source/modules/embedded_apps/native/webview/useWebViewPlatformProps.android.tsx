// Module ID: 14651
// Function ID: 14652
// Name: useWebViewPlatformProps
// Dependencies: [14652, 2]
// Exports: default

// Module 14651 (useWebViewPlatformProps)
import createEmbeddedAppFrameScript from "createEmbeddedAppFrameScript" /* 14652 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/embedded_apps/native/webview/useWebViewPlatformProps.android.tsx");

export default function useWebViewPlatformProps(iframeUrl) {
  let items;
  let obj2;
  let obj3;
  let obj4;
  iframeUrl = iframeUrl.iframeUrl;
  let tmp3 = null;
  if (null != iframeUrl) {
    const obj = { androidInjectedJavaScriptForOrigins: obj2 };
    obj2 = { script: obj3.createEmbeddedAppFrameScript(obj4), allowedOriginRules: items };
    obj4 = { embeddedAppOrigin: iframeUrl.origin, insets: tmp, waitForPreviewContent: tmp2 };
    items = [iframeUrl.origin];
    tmp3 = obj;
    obj3 = createEmbeddedAppFrameScript;
  }
  return tmp3;
};
