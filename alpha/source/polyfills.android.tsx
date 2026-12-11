// Module ID: 16137
// Function ID: 16138
// Name: polyfills
// Dependencies: [16138, 16234, 2]

// Module 16137 (polyfills)
import Locale from "Locale" /* 16138 */;
import polyfillsNative from "polyfillsNative" /* 16234 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
