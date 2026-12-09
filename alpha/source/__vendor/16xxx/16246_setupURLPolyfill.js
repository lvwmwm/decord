// Module ID: 16246
// Function ID: 16247
// Name: setupURLPolyfill
// Dependencies: [16247, 16248, 16249, 16262]
// Exports: setupURLPolyfill

// Module 16246 (setupURLPolyfill)
import _modDef16248 from "module_16248" /* 16248 */;
import URL from "URL" /* 16249 */;
import _mod16262 from "module_16262" /* 16262 */;
import react_native from "react-native" /* 16247 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16262) {
  exports[key10020] = _mod16262[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16248.name + "@" + _modDef16248.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16262.URLSearchParams;
}
