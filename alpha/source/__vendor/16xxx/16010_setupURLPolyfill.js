// Module ID: 16010
// Function ID: 16011
// Name: setupURLPolyfill
// Dependencies: [16011, 16012, 16013, 16026]
// Exports: setupURLPolyfill

// Module 16010 (setupURLPolyfill)
import _modDef16012 from "module_16012" /* 16012 */;
import URL from "URL" /* 16013 */;
import _mod16026 from "module_16026" /* 16026 */;
import react_native from "react-native" /* 16011 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16026) {
  exports[key10020] = _mod16026[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16012.name + "@" + _modDef16012.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16026.URLSearchParams;
}
