// Module ID: 14464
// Function ID: 14465
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5504, 14465, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 14464 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5504 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(14465);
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
