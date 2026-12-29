// Module ID: 14837
// Function ID: 14838
// Name: useEmbeddedAppShell
// Dependencies: [32, 19, 14812, 14838, 14841, 2]
// Exports: default, useSyncIframeColorScheme

// Module 14837 (useEmbeddedAppShell)
import EmbeddedAppConstants from "EmbeddedAppConstants" /* 14812 */;
import getEmbeddedAppShellUrl from "getEmbeddedAppShellUrl" /* 14838 */;
import createShellHtml from "createShellHtml" /* 14841 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_4 = EmbeddedAppConstants.EMBEDDED_APP_FRAME_ELEMENT_ID;
const result = size.fileFinishedImporting("modules/embedded_apps/native/shell/useEmbeddedAppShell.tsx");

export default function useEmbeddedAppShell(arg0) {
  let closure_5;
  let closure_6;
  let closure_7;
  let colorScheme;
  let iframeCsp;
  let iframeSandboxAttributes;
  let referrerPolicy;
  let shellBridgeSecret;
  let shimVersion;
  ({ embeddedAppUrl: require, iframeUrl: dependencyMap, colorScheme: _slicedToArray, iframeSandboxAttributes: react, iframeCsp: closure_4, referrerPolicy: closure_5, shimVersion: closure_6, shellBridgeSecret: closure_7 } = arg0);
  return _slicedToArray(react.useState(() => {
    let obj2;
    let obj3;
    let obj4;
    let tmp2 = null;
    if (null != dependencyMap) {
      const obj = { url: obj2.getEmbeddedAppShellUrl(require), html: obj3.createShellHtml(obj4) };
      obj2 = getEmbeddedAppShellUrl;
      obj4 = { iframeUrl: tmp, colorScheme: _slicedToArray, iframeSandboxAttributes: react, iframeCsp, referrerPolicy, shimVersion, shellBridgeSecret };
      tmp2 = obj;
      obj3 = createShellHtml;
    }
    return tmp2;
  }), 1)[0];
};
export function useSyncIframeColorScheme(dark, callback3) {
  let closure_0 = dark;
  let closure_1 = callback3;
  const items = [dark, callback3];
  const callback = react.useCallback(() => {
    if (callback3 != null) {
      const _JSON = JSON;
      const json = JSON.stringify(closure_4);
      const _JSON2 = JSON;
      const _HermesInternal = HermesInternal;
      tmp("document.getElementById(" + json + ")?.style.setProperty('color-scheme', " + JSON.stringify(dark) + ");");
    }
  }, items);
  const items1 = [callback];
  const effect = react.useEffect(callback, items1);
  return callback;
}
