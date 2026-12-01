// Module ID: 15640
// Function ID: 15641
// Name: polyfills
// Dependencies: [15641, 15737, 2]

// Module 15640 (polyfills)
import Locale from "Locale" /* 15641 */;
import polyfillsNative from "polyfillsNative" /* 15737 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
