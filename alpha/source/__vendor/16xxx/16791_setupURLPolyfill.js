// Module ID: 16791
// Function ID: 16792
// Name: setupURLPolyfill
// Dependencies: [16792, 16793, 16794, 16807]
// Exports: setupURLPolyfill

// Module 16791 (setupURLPolyfill)
import _modDef16793 from "module_16793" /* 16793 */;
import URL from "URL" /* 16794 */;
import _mod16807 from "module_16807" /* 16807 */;
import react_native from "react-native" /* 16792 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16807) {
  exports[key10020] = _mod16807[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16793.name + "@" + _modDef16793.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16807.URLSearchParams;
}
