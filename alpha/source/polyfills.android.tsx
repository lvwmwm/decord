// Module ID: 16610
// Function ID: 16611
// Name: polyfills
// Dependencies: [16611, 16707, 2]

// Module 16610 (polyfills)
import Locale from "Locale" /* 16611 */;
import polyfillsNative from "polyfillsNative" /* 16707 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
