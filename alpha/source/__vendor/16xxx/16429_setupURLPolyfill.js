// Module ID: 16429
// Function ID: 16430
// Name: setupURLPolyfill
// Dependencies: [16430, 16431, 16432, 16445]
// Exports: setupURLPolyfill

// Module 16429 (setupURLPolyfill)
import _modDef16431 from "module_16431" /* 16431 */;
import URL from "URL" /* 16432 */;
import _mod16445 from "module_16445" /* 16445 */;
import react_native from "react-native" /* 16430 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16445) {
  exports[key10020] = _mod16445[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16431.name + "@" + _modDef16431.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16445.URLSearchParams;
}
