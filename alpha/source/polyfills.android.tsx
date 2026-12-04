// Module ID: 15909
// Function ID: 15910
// Name: polyfills
// Dependencies: [15910, 16006, 2]

// Module 15909 (polyfills)
import Locale from "Locale" /* 15910 */;
import polyfillsNative from "polyfillsNative" /* 16006 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
