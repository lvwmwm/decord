// Module ID: 16780
// Function ID: 16781
// Name: polyfills
// Dependencies: [16781, 16877, 2]

// Module 16780 (polyfills)
import Locale from "Locale" /* 16781 */;
import polyfillsNative from "polyfillsNative" /* 16877 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
