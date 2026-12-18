// Module ID: 16169
// Function ID: 16170
// Name: polyfills
// Dependencies: [16170, 16266, 2]

// Module 16169 (polyfills)
import Locale from "Locale" /* 16170 */;
import polyfillsNative from "polyfillsNative" /* 16266 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
