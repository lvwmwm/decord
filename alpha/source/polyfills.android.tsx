// Module ID: 16422
// Function ID: 16423
// Name: polyfills
// Dependencies: [16423, 16519, 2]

// Module 16422 (polyfills)
import Locale from "Locale" /* 16423 */;
import polyfillsNative from "polyfillsNative" /* 16519 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
