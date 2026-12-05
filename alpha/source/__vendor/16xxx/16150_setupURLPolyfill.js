// Module ID: 16150
// Function ID: 16151
// Name: setupURLPolyfill
// Dependencies: [16151, 16152, 16153, 16166]
// Exports: setupURLPolyfill

// Module 16150 (setupURLPolyfill)
import _modDef16152 from "module_16152" /* 16152 */;
import URL from "URL" /* 16153 */;
import _mod16166 from "module_16166" /* 16166 */;
import react_native from "react-native" /* 16151 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16166) {
  exports[key10020] = _mod16166[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16152.name + "@" + _modDef16152.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16166.URLSearchParams;
}
