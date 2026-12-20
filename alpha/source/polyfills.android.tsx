// Module ID: 16482
// Function ID: 16483
// Name: polyfills
// Dependencies: [16483, 16579, 2]

// Module 16482 (polyfills)
import Locale from "Locale" /* 16483 */;
import polyfillsNative from "polyfillsNative" /* 16579 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
