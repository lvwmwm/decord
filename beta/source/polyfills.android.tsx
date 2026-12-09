// Module ID: 16036
// Function ID: 16037
// Name: polyfills
// Dependencies: [16037, 16133, 2]

// Module 16036 (polyfills)
import Locale from "Locale" /* 16037 */;
import polyfillsNative from "polyfillsNative" /* 16133 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
