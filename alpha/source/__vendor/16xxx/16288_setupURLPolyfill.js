// Module ID: 16288
// Function ID: 16289
// Name: setupURLPolyfill
// Dependencies: [16289, 16290, 16291, 16304]
// Exports: setupURLPolyfill

// Module 16288 (setupURLPolyfill)
import _modDef16290 from "module_16290" /* 16290 */;
import URL from "URL" /* 16291 */;
import _mod16304 from "module_16304" /* 16304 */;
import react_native from "react-native" /* 16289 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16304) {
  exports[key10020] = _mod16304[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16290.name + "@" + _modDef16290.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16304.URLSearchParams;
}
