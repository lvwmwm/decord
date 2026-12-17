// Module ID: 16299
// Function ID: 16300
// Name: polyfills
// Dependencies: [16300, 16396, 2]

// Module 16299 (polyfills)
import Locale from "Locale" /* 16300 */;
import polyfillsNative from "polyfillsNative" /* 16396 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
