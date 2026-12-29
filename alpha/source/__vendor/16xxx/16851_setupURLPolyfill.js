// Module ID: 16851
// Function ID: 16852
// Name: setupURLPolyfill
// Dependencies: [16852, 16853, 16854, 16867]
// Exports: setupURLPolyfill

// Module 16851 (setupURLPolyfill)
import _modDef16853 from "module_16853" /* 16853 */;
import URL from "URL" /* 16854 */;
import _mod16867 from "module_16867" /* 16867 */;
import react_native from "react-native" /* 16852 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16867) {
  exports[key10020] = _mod16867[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16853.name + "@" + _modDef16853.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16867.URLSearchParams;
}
