// Module ID: 15808
// Function ID: 15809
// Name: setupURLPolyfill
// Dependencies: [15809, 15810, 15811, 15824]
// Exports: setupURLPolyfill

// Module 15808 (setupURLPolyfill)
import _modDef15810 from "module_15810" /* 15810 */;
import URL from "URL" /* 15811 */;
import _mod15824 from "module_15824" /* 15824 */;
import react_native from "react-native" /* 15809 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod15824) {
  exports[key10020] = _mod15824[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef15810.name + "@" + _modDef15810.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod15824.URLSearchParams;
}
