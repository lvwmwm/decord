// Module ID: 16260
// Function ID: 16261
// Name: polyfills
// Dependencies: [16261, 16357, 2]

// Module 16260 (polyfills)
import Locale from "Locale" /* 16261 */;
import polyfillsNative from "polyfillsNative" /* 16357 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
