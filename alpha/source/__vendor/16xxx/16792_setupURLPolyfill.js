// Module ID: 16792
// Function ID: 16793
// Name: setupURLPolyfill
// Dependencies: [16793, 16794, 16795, 16808]
// Exports: setupURLPolyfill

// Module 16792 (setupURLPolyfill)
import _modDef16794 from "module_16794" /* 16794 */;
import URL from "URL" /* 16795 */;
import _mod16808 from "module_16808" /* 16808 */;
import react_native from "react-native" /* 16793 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16808) {
  exports[key10020] = _mod16808[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16794.name + "@" + _modDef16794.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16808.URLSearchParams;
}
