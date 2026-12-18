// Module ID: 16591
// Function ID: 16592
// Name: setupURLPolyfill
// Dependencies: [16592, 16593, 16594, 16607]
// Exports: setupURLPolyfill

// Module 16591 (setupURLPolyfill)
import _modDef16593 from "module_16593" /* 16593 */;
import URL from "URL" /* 16594 */;
import _mod16607 from "module_16607" /* 16607 */;
import react_native from "react-native" /* 16592 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16607) {
  exports[key10020] = _mod16607[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16593.name + "@" + _modDef16593.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16607.URLSearchParams;
}
