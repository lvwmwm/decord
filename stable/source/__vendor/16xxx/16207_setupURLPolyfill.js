// Module ID: 16207
// Function ID: 16208
// Name: setupURLPolyfill
// Dependencies: [16208, 16209, 16210, 16223]
// Exports: setupURLPolyfill

// Module 16207 (setupURLPolyfill)
import _modDef16209 from "module_16209" /* 16209 */;
import URL from "URL" /* 16210 */;
import _mod16223 from "module_16223" /* 16223 */;
import react_native from "react-native" /* 16208 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16223) {
  exports[key10020] = _mod16223[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16209.name + "@" + _modDef16209.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16223.URLSearchParams;
}
