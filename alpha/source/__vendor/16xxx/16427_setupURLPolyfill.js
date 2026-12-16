// Module ID: 16427
// Function ID: 16428
// Name: setupURLPolyfill
// Dependencies: [16428, 16429, 16430, 16443]
// Exports: setupURLPolyfill

// Module 16427 (setupURLPolyfill)
import _modDef16429 from "module_16429" /* 16429 */;
import URL from "URL" /* 16430 */;
import _mod16443 from "module_16443" /* 16443 */;
import react_native from "react-native" /* 16428 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16443) {
  exports[key10020] = _mod16443[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16429.name + "@" + _modDef16429.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16443.URLSearchParams;
}
