// Module ID: 10300
// Function ID: 10301
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5742, 10301, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 10300 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5742 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(10301);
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
