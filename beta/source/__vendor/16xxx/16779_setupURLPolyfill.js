// Module ID: 16779
// Function ID: 16780
// Name: setupURLPolyfill
// Dependencies: [16780, 16781, 16782, 16795]
// Exports: setupURLPolyfill

// Module 16779 (setupURLPolyfill)
import _modDef16781 from "module_16781" /* 16781 */;
import URL from "URL" /* 16782 */;
import _mod16795 from "module_16795" /* 16795 */;
import react_native from "react-native" /* 16780 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16795) {
  exports[key10020] = _mod16795[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16781.name + "@" + _modDef16781.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16795.URLSearchParams;
}
