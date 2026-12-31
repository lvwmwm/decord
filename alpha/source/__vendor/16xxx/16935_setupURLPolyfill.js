// Module ID: 16935
// Function ID: 16936
// Name: setupURLPolyfill
// Dependencies: [16936, 16937, 16938, 16951]
// Exports: setupURLPolyfill

// Module 16935 (setupURLPolyfill)
import _modDef16937 from "module_16937" /* 16937 */;
import URL from "URL" /* 16938 */;
import _mod16951 from "module_16951" /* 16951 */;
import react_native from "react-native" /* 16936 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16951) {
  exports[key10020] = _mod16951[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16937.name + "@" + _modDef16937.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16951.URLSearchParams;
}
