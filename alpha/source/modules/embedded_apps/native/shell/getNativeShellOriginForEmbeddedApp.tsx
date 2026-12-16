// Module ID: 14466
// Function ID: 14467
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5504, 14467, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 14466 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5504 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(14467);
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
