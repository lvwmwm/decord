// Module ID: 16038
// Function ID: 16039
// Name: polyfills
// Dependencies: [16039, 16135, 2]

// Module 16038 (polyfills)
import Locale from "Locale" /* 16039 */;
import polyfillsNative from "polyfillsNative" /* 16135 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
