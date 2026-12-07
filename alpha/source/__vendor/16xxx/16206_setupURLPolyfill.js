// Module ID: 16206
// Function ID: 16207
// Name: setupURLPolyfill
// Dependencies: [16207, 16208, 16209, 16222]
// Exports: setupURLPolyfill

// Module 16206 (setupURLPolyfill)
import _modDef16208 from "module_16208" /* 16208 */;
import URL from "URL" /* 16209 */;
import _mod16222 from "module_16222" /* 16222 */;
import react_native from "react-native" /* 16207 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16222) {
  exports[key10020] = _mod16222[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16208.name + "@" + _modDef16208.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16222.URLSearchParams;
}
