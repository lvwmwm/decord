// Module ID: 15809
// Function ID: 15810
// Name: setupURLPolyfill
// Dependencies: [15810, 15811, 15812, 15825]
// Exports: setupURLPolyfill

// Module 15809 (setupURLPolyfill)
import _modDef15811 from "module_15811" /* 15811 */;
import URL from "URL" /* 15812 */;
import _mod15825 from "module_15825" /* 15825 */;
import react_native from "react-native" /* 15810 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod15825) {
  exports[key10020] = _mod15825[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef15811.name + "@" + _modDef15811.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod15825.URLSearchParams;
}
