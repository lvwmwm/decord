// Module ID: 14958
// Function ID: 14959
// Name: embeddedWebViewFocus
// Dependencies: [2]
// Exports: registerEmbeddedWebViewFocus, requestEmbeddedWebViewFocus

// Module 14958 (embeddedWebViewFocus)
import size from "module_2" /* 2 */;

let map = new Map();
let result = size.fileFinishedImporting("modules/embedded_apps/native/webview/embeddedWebViewFocus.tsx");

export function registerEmbeddedWebViewFocus(iframeId, arg1) {
  map = iframeId;
  let closure_1 = arg1;
  const result = map.set(iframeId, arg1);
  return () => {
    const obj = map;
    const tmp = iframeId;
    if (map.get(iframeId) === closure_1) {
      obj.delete(tmp);
    }
  };
}
export function requestEmbeddedWebViewFocus(arg0) {
  const value = map.get(arg0);
  if (value != null) {
    value();
  }
}
