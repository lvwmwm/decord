// Module ID: 16050
// Function ID: 16051
// Name: polyfills
// Dependencies: [16051, 16147, 2]

// Module 16050 (polyfills)
import Locale from "Locale" /* 16051 */;
import polyfillsNative from "polyfillsNative" /* 16147 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
