// Module ID: 16335
// Function ID: 16336
// Name: setupURLPolyfill
// Dependencies: [16336, 16337, 16338, 16351]
// Exports: setupURLPolyfill

// Module 16335 (setupURLPolyfill)
import _modDef16337 from "module_16337" /* 16337 */;
import URL from "URL" /* 16338 */;
import _mod16351 from "module_16351" /* 16351 */;
import react_native from "react-native" /* 16336 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16351) {
  exports[key10020] = _mod16351[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16337.name + "@" + _modDef16337.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16351.URLSearchParams;
}
