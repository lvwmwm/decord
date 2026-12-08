// Module ID: 16219
// Function ID: 16220
// Name: setupURLPolyfill
// Dependencies: [16220, 16221, 16222, 16235]
// Exports: setupURLPolyfill

// Module 16219 (setupURLPolyfill)
import _modDef16221 from "module_16221" /* 16221 */;
import URL from "URL" /* 16222 */;
import _mod16235 from "module_16235" /* 16235 */;
import react_native from "react-native" /* 16220 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16235) {
  exports[key10020] = _mod16235[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16221.name + "@" + _modDef16221.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16235.URLSearchParams;
}
