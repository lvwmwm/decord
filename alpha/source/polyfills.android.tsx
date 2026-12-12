// Module ID: 16165
// Function ID: 16166
// Name: polyfills
// Dependencies: [16166, 16262, 2]

// Module 16165 (polyfills)
import Locale from "Locale" /* 16166 */;
import polyfillsNative from "polyfillsNative" /* 16262 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
