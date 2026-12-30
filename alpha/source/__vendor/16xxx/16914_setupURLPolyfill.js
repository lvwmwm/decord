// Module ID: 16914
// Function ID: 16915
// Name: setupURLPolyfill
// Dependencies: [16915, 16916, 16917, 16930]
// Exports: setupURLPolyfill

// Module 16914 (setupURLPolyfill)
import _modDef16916 from "module_16916" /* 16916 */;
import URL from "URL" /* 16917 */;
import _mod16930 from "module_16930" /* 16930 */;
import react_native from "react-native" /* 16915 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16930) {
  exports[key10020] = _mod16930[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16916.name + "@" + _modDef16916.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16930.URLSearchParams;
}
