// Module ID: 16079
// Function ID: 16080
// Name: setupURLPolyfill
// Dependencies: [16080, 16081, 16082, 16095]
// Exports: setupURLPolyfill

// Module 16079 (setupURLPolyfill)
import _modDef16081 from "module_16081" /* 16081 */;
import URL from "URL" /* 16082 */;
import _mod16095 from "module_16095" /* 16095 */;
import react_native from "react-native" /* 16080 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16095) {
  exports[key10020] = _mod16095[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16081.name + "@" + _modDef16081.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16095.URLSearchParams;
}
