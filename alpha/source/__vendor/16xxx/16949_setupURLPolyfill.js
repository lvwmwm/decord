// Module ID: 16949
// Function ID: 16950
// Name: setupURLPolyfill
// Dependencies: [16950, 16951, 16952, 16965]
// Exports: setupURLPolyfill

// Module 16949 (setupURLPolyfill)
import _modDef16951 from "module_16951" /* 16951 */;
import URL from "URL" /* 16952 */;
import _mod16965 from "module_16965" /* 16965 */;
import react_native from "react-native" /* 16950 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16965) {
  exports[key10020] = _mod16965[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16951.name + "@" + _modDef16951.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16965.URLSearchParams;
}
