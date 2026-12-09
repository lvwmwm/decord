// Module ID: 16205
// Function ID: 16206
// Name: setupURLPolyfill
// Dependencies: [16206, 16207, 16208, 16221]
// Exports: setupURLPolyfill

// Module 16205 (setupURLPolyfill)
import _modDef16207 from "module_16207" /* 16207 */;
import URL from "URL" /* 16208 */;
import _mod16221 from "module_16221" /* 16221 */;
import react_native from "react-native" /* 16206 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16221) {
  exports[key10020] = _mod16221[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16207.name + "@" + _modDef16207.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16221.URLSearchParams;
}
