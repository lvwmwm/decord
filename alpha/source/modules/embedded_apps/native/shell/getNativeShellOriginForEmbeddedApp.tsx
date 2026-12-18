// Module ID: 14532
// Function ID: 14533
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5512, 14533, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 14532 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5512 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(14533);
const result = size.fileFinishedImporting("modules/embedded_apps/native/shell/getNativeShellOriginForEmbeddedApp.tsx");

export function getNativeShellOriginForEmbeddedApp(url) {
  const obj = getURLForApplication;
  const applicationRouterOrigin = obj.getApplicationRouterOrigin(url);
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
