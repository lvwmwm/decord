// Module ID: 10299
// Function ID: 10300
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5742, 10300, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 10299 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5742 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(10300);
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
