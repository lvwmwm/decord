// Module ID: 16656
// Function ID: 16657
// Name: setupURLPolyfill
// Dependencies: [16657, 16658, 16659, 16672]
// Exports: setupURLPolyfill

// Module 16656 (setupURLPolyfill)
import _modDef16658 from "module_16658" /* 16658 */;
import URL from "URL" /* 16659 */;
import _mod16672 from "module_16672" /* 16672 */;
import react_native from "react-native" /* 16657 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16672) {
  exports[key10020] = _mod16672[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16658.name + "@" + _modDef16658.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16672.URLSearchParams;
}
