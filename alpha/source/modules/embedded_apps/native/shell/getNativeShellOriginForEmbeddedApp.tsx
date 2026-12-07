// Module ID: 14265
// Function ID: 14266
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5385, 14266, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 14265 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5385 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(14266);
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
