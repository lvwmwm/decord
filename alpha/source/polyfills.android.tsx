// Module ID: 16166
// Function ID: 16167
// Name: polyfills
// Dependencies: [16167, 16263, 2]

// Module 16166 (polyfills)
import Locale from "Locale" /* 16167 */;
import polyfillsNative from "polyfillsNative" /* 16263 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
