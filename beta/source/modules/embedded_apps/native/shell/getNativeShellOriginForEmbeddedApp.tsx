// Module ID: 14381
// Function ID: 14382
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5438, 14382, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 14381 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5438 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(14382);
const result = size.fileFinishedImporting("modules/embedded_apps/native/shell/getNativeShellOriginForEmbeddedApp.tsx");

export function getNativeShellOriginForEmbeddedApp(assetURL) {
  const obj = getURLForApplication;
  const applicationRouterOrigin = obj.getApplicationRouterOrigin(assetURL);
  let nativeShellOrigin = null;
  if (null != applicationRouterOrigin) {
    nativeShellOrigin = null;
    if (applicationRouterOrigin.startsWith("https://")) {
      const tmpResult = nativeShellOrigin2;
      nativeShellOrigin = tmpResult.getNativeShellOrigin(applicationRouterOrigin);
    }
  }
  return nativeShellOrigin;
}
