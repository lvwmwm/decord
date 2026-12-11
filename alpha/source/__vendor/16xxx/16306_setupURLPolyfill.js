// Module ID: 16306
// Function ID: 16307
// Name: setupURLPolyfill
// Dependencies: [16307, 16308, 16309, 16322]
// Exports: setupURLPolyfill

// Module 16306 (setupURLPolyfill)
import _modDef16308 from "module_16308" /* 16308 */;
import URL from "URL" /* 16309 */;
import _mod16322 from "module_16322" /* 16322 */;
import react_native from "react-native" /* 16307 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16322) {
  exports[key10020] = _mod16322[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16308.name + "@" + _modDef16308.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16322.URLSearchParams;
}
