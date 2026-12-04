// Module ID: 16078
// Function ID: 16079
// Name: setupURLPolyfill
// Dependencies: [16079, 16080, 16081, 16094]
// Exports: setupURLPolyfill

// Module 16078 (setupURLPolyfill)
import _modDef16080 from "module_16080" /* 16080 */;
import URL from "URL" /* 16081 */;
import _mod16094 from "module_16094" /* 16094 */;
import react_native from "react-native" /* 16079 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16094) {
  exports[key10020] = _mod16094[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16080.name + "@" + _modDef16080.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16094.URLSearchParams;
}
