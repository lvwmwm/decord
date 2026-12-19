// Module ID: 16479
// Function ID: 16480
// Name: polyfills
// Dependencies: [16480, 16576, 2]

// Module 16479 (polyfills)
import Locale from "Locale" /* 16480 */;
import polyfillsNative from "polyfillsNative" /* 16576 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
