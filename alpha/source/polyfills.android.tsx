// Module ID: 16258
// Function ID: 16259
// Name: polyfills
// Dependencies: [16259, 16355, 2]

// Module 16258 (polyfills)
import Locale from "Locale" /* 16259 */;
import polyfillsNative from "polyfillsNative" /* 16355 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
