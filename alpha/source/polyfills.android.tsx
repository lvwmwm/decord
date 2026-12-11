// Module ID: 16119
// Function ID: 16120
// Name: polyfills
// Dependencies: [16120, 16216, 2]

// Module 16119 (polyfills)
import Locale from "Locale" /* 16120 */;
import polyfillsNative from "polyfillsNative" /* 16216 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
