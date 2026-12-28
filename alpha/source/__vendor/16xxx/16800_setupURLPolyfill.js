// Module ID: 16800
// Function ID: 16801
// Name: setupURLPolyfill
// Dependencies: [16801, 16802, 16803, 16816]
// Exports: setupURLPolyfill

// Module 16800 (setupURLPolyfill)
import _modDef16802 from "module_16802" /* 16802 */;
import URL from "URL" /* 16803 */;
import _mod16816 from "module_16816" /* 16816 */;
import react_native from "react-native" /* 16801 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16816) {
  exports[key10020] = _mod16816[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16802.name + "@" + _modDef16802.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16816.URLSearchParams;
}
