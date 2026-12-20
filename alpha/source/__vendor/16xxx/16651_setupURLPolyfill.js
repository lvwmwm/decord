// Module ID: 16651
// Function ID: 16652
// Name: setupURLPolyfill
// Dependencies: [16652, 16653, 16654, 16667]
// Exports: setupURLPolyfill

// Module 16651 (setupURLPolyfill)
import _modDef16653 from "module_16653" /* 16653 */;
import URL from "URL" /* 16654 */;
import _mod16667 from "module_16667" /* 16667 */;
import react_native from "react-native" /* 16652 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16667) {
  exports[key10020] = _mod16667[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16653.name + "@" + _modDef16653.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16667.URLSearchParams;
}
