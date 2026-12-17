// Module ID: 16468
// Function ID: 16469
// Name: setupURLPolyfill
// Dependencies: [16469, 16470, 16471, 16484]
// Exports: setupURLPolyfill

// Module 16468 (setupURLPolyfill)
import _modDef16470 from "module_16470" /* 16470 */;
import URL from "URL" /* 16471 */;
import _mod16484 from "module_16484" /* 16484 */;
import react_native from "react-native" /* 16469 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16484) {
  exports[key10020] = _mod16484[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16470.name + "@" + _modDef16470.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16484.URLSearchParams;
}
