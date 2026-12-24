// Module ID: 14775
// Function ID: 14776
// Name: getEmbeddedAppShellUrl
// Dependencies: [14776, 1384, 2]
// Exports: getEmbeddedAppShellUrl

// Module 14775 (getEmbeddedAppShellUrl)
import URLUtilsDefault from "URLUtils" /* 1384 */;
import getNativeShellOriginForEmbeddedApp from "getNativeShellOriginForEmbeddedApp" /* 14776 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/embedded_apps/native/shell/getEmbeddedAppShellUrl.tsx");

export function getEmbeddedAppShellUrl(url) {
  const obj = getNativeShellOriginForEmbeddedApp;
  const nativeShellOriginForEmbeddedApp = obj.getNativeShellOriginForEmbeddedApp(url);
  if (null != nativeShellOriginForEmbeddedApp) {
    const _HermesInternal = HermesInternal;
    return "" + nativeShellOriginForEmbeddedApp + "/";
  } else {
    const obj2 = URLUtilsDefault;
    const toURLSafeResult = obj2.toURLSafe(url);
    let protocol;
    if (toURLSafeResult != null) {
      protocol = toURLSafeResult.protocol;
    }
    let str = "https://discord.com/__discord-embedded-app-shell/";
    if ("http:" === protocol) {
      let str3 = "http://localhost:3333/__discord-embedded-app-shell/";
      if ("http://localhost:3333" === toURLSafeResult.origin) {
        str3 = "about:blank";
      }
      str = str3;
    }
    return str;
  }
}
