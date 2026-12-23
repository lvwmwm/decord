// Module ID: 16781
// Function ID: 16782
// Name: setupURLPolyfill
// Dependencies: [16782, 16783, 16784, 16797]
// Exports: setupURLPolyfill

// Module 16781 (setupURLPolyfill)
import _modDef16783 from "module_16783" /* 16783 */;
import URL from "URL" /* 16784 */;
import _mod16797 from "module_16797" /* 16797 */;
import react_native from "react-native" /* 16782 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16797) {
  exports[key10020] = _mod16797[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16783.name + "@" + _modDef16783.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16797.URLSearchParams;
}
