// Module ID: 15866
// Function ID: 15867
// Name: setupURLPolyfill
// Dependencies: [15867, 15868, 15869, 15882]
// Exports: setupURLPolyfill

// Module 15866 (setupURLPolyfill)
import _modDef15868 from "module_15868" /* 15868 */;
import URL from "URL" /* 15869 */;
import _mod15882 from "module_15882" /* 15882 */;
import react_native from "react-native" /* 15867 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod15882) {
  exports[key10020] = _mod15882[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef15868.name + "@" + _modDef15868.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod15882.URLSearchParams;
}
