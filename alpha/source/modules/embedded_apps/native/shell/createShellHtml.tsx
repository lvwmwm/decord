// Module ID: 14778
// Function ID: 14779
// Name: createShellHtml
// Dependencies: [14745, 14779, 14749, 1383, 2]
// Exports: createShellHtml

// Module 14778 (createShellHtml)
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef14779 from "module_14779" /* 14779 */;
import EmbeddedAppConstants from "EmbeddedAppConstants" /* 14745 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
({ EMBEDDED_APP_DISALLOWED_NAVIGATION_MESSAGE: c3, EMBEDDED_APP_FRAME_ELEMENT_ID: closure_4, EMBEDDED_APP_PAGE_LOADED_MESSAGE: hasOwnProperty } = EmbeddedAppConstants);
const result = size.fileFinishedImporting("modules/embedded_apps/native/shell/createShellHtml.tsx");

export function createShellHtml(shimVersion) {
  let colorScheme;
  let iframeCsp;
  let iframeSandboxAttributes;
  let iframeUrl;
  let referrerPolicy;
  let shellBridgeSecret;
  ({ iframeUrl, colorScheme, iframeSandboxAttributes, iframeCsp, referrerPolicy, shellBridgeSecret } = shimVersion);
  let str = "";
  let str2 = "";
  shimVersion = shimVersion.shimVersion;
  if (null != iframeCsp) {
    const _HermesInternal = HermesInternal;
    str2 = " csp=\"" + iframeCsp + "\"";
  }
  const combined = "<meta http-equiv=\"Content-Security-Policy\" content=\"frame-src " + iframeUrl.origin + "\" />";
  let combined1 = str;
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const _JSON = JSON;
    const _HermesInternal2 = HermesInternal;
    combined1 = "<script type=\"text/javascript\">\n          document.addEventListener('securitypolicyviolation', e => {\n            if (e.effectiveDirective === 'frame-src') {\n              window.ReactNativeWebView.postMessage(" + JSON.stringify(_false) + ");\n            }\n          });\n      </script>";
  }
  if (2 === shimVersion) {
    const _JSON2 = JSON;
    const tmp8 = _modDef14779;
    const SHELL_BRIDGE_GLOBAL = tmp3(14749).SHELL_BRIDGE_GLOBAL;
    const _JSON3 = JSON;
    const json = JSON.stringify(shellBridgeSecret);
    const _HermesInternal3 = HermesInternal;
    str = "<script type=\"text/javascript\">" + tmp8 + "</script>\n      <script type=\"text/javascript\">" + SHELL_BRIDGE_GLOBAL + ".start(" + json + ", " + JSON.stringify(React3) + ");</script>";
  }
  const json1 = JSON.stringify(hasOwnProperty);
  const json2 = JSON.stringify(React3);
  const json3 = JSON.stringify(iframeUrl.origin);
  const json4 = JSON.stringify(hasOwnProperty);
  const json5 = JSON.stringify(tmp3(14749).SHELL_BRIDGE_KEY);
  return "\n  <html>\n  <head>\n      " + combined + "\n      <style>\n      body {\n          padding: 0;\n          margin: 0;\n          width: 100vw;\n          min-height: 100vh; /* This keeps a small white gap at the bottom of the screen, the options below help prevent this. */\n          min-height: -moz-available; /* See: https://ilxanlar.medium.com/you-shouldnt-rely-on-css-100vh-and-here-s-why-1b4721e74487 for more info */\n          min-height: -webkit-fill-available;\n          min-height: fill-available;\n      }\n      </style>\n      <meta\n      name=\"viewport\"\n      content=\"width=device-width, height=device-height, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover\"\n      />\n  </head>\n  <body>\n      " + combined1 + "\n      " + str + "\n      <script type=\"text/javascript\">\n          window.addEventListener('message', e => {\n            if (e.data != null && e.data.type === " + json1 + ") {\n              const frame = document.getElementById(" + json2 + ");\n              if (frame == null || e.source !== frame.contentWindow || e.origin !== " + json3 + ") return;\n              window.ReactNativeWebView.postMessage(JSON.stringify({\n                type: " + json4 + ",\n                [" + json5 + "]: " + JSON.stringify(shellBridgeSecret) + "\n              }));\n              return;\n            }\n            window.ReactNativeWebView.postMessage(JSON.stringify(e.data));\n          });\n      </script>\n      <iframe id=\"" + React3 + "\" style=\"color-scheme: " + colorScheme + "\" width=\"100%\" height=\"100%\" src=\"" + iframeUrl.href + "\" frameborder=\"0\" allow=\"autoplay; encrypted-media; accelerometer; gyroscope; camera 'none'; microphone 'none'; display-capture 'none'\" allowfullscreen sandbox=\"" + iframeSandboxAttributes + "\" referrerPolicy=\"" + referrerPolicy + "\"" + str2 + ">\n      </iframe>\n  </body>\n  </html>\n";
}
