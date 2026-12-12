// Module ID: 16334
// Function ID: 16335
// Name: setupURLPolyfill
// Dependencies: [16335, 16336, 16337, 16350]
// Exports: setupURLPolyfill

// Module 16334 (setupURLPolyfill)
import _modDef16336 from "module_16336" /* 16336 */;
import URL from "URL" /* 16337 */;
import _mod16350 from "module_16350" /* 16350 */;
import react_native from "react-native" /* 16335 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16350) {
  exports[key10020] = _mod16350[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16336.name + "@" + _modDef16336.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16350.URLSearchParams;
}
