// Module ID: 16623
// Function ID: 16624
// Name: polyfills
// Dependencies: [16624, 16720, 2]

// Module 16623 (polyfills)
import Locale from "Locale" /* 16624 */;
import polyfillsNative from "polyfillsNative" /* 16720 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
