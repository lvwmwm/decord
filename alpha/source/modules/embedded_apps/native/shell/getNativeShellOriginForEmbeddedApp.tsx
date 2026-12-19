// Module ID: 14601
// Function ID: 14602
// Name: getNativeShellOriginForEmbeddedApp
// Dependencies: [5484, 14602, 2]
// Exports: getNativeShellOriginForEmbeddedApp

// Module 14601 (getNativeShellOriginForEmbeddedApp)
import getURLForApplication from "getURLForApplication" /* 5484 */;
import size from "module_2" /* 2 */;

let tmp;
const nativeShellOrigin2 = tmp(14602);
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
