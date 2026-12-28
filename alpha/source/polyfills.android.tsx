// Module ID: 16631
// Function ID: 16632
// Name: polyfills
// Dependencies: [16632, 16728, 2]

// Module 16631 (polyfills)
import Locale from "Locale" /* 16632 */;
import polyfillsNative from "polyfillsNative" /* 16728 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
