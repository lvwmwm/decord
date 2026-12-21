// Module ID: 16487
// Function ID: 16488
// Name: polyfills
// Dependencies: [16488, 16584, 2]

// Module 16487 (polyfills)
import Locale from "Locale" /* 16488 */;
import polyfillsNative from "polyfillsNative" /* 16584 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
