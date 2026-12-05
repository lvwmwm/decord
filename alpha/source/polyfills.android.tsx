// Module ID: 15910
// Function ID: 15911
// Name: polyfills
// Dependencies: [15911, 16007, 2]

// Module 15910 (polyfills)
import Locale from "Locale" /* 15911 */;
import polyfillsNative from "polyfillsNative" /* 16007 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
