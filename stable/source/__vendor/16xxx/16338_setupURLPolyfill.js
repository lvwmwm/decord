// Module ID: 16338
// Function ID: 16339
// Name: setupURLPolyfill
// Dependencies: [16339, 16340, 16341, 16354]
// Exports: setupURLPolyfill

// Module 16338 (setupURLPolyfill)
import _modDef16340 from "module_16340" /* 16340 */;
import URL from "URL" /* 16341 */;
import _mod16354 from "module_16354" /* 16354 */;
import react_native from "react-native" /* 16339 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16354) {
  exports[key10020] = _mod16354[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16340.name + "@" + _modDef16340.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16354.URLSearchParams;
}
