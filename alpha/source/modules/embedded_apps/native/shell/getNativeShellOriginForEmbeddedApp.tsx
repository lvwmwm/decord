// Module ID: 14780
// Function ID: 14781
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5583, 14781, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 14780 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5583 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(14781);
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
