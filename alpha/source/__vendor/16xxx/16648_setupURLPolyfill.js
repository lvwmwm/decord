// Module ID: 16648
// Function ID: 16649
// Name: setupURLPolyfill
// Dependencies: [16649, 16650, 16651, 16664]
// Exports: setupURLPolyfill

// Module 16648 (setupURLPolyfill)
import _modDef16650 from "module_16650" /* 16650 */;
import URL from "URL" /* 16651 */;
import _mod16664 from "module_16664" /* 16664 */;
import react_native from "react-native" /* 16649 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16664) {
  exports[key10020] = _mod16664[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16650.name + "@" + _modDef16650.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16664.URLSearchParams;
}
