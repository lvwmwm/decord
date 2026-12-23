// Module ID: 16612
// Function ID: 16613
// Name: polyfills
// Dependencies: [16613, 16709, 2]

// Module 16612 (polyfills)
import Locale from "Locale" /* 16613 */;
import polyfillsNative from "polyfillsNative" /* 16709 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
