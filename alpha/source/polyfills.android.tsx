// Module ID: 16037
// Function ID: 16038
// Name: polyfills
// Dependencies: [16038, 16134, 2]

// Module 16037 (polyfills)
import Locale from "Locale" /* 16038 */;
import polyfillsNative from "polyfillsNative" /* 16134 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
