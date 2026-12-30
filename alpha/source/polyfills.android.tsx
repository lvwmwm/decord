// Module ID: 16745
// Function ID: 16746
// Name: polyfills
// Dependencies: [16746, 16842, 2]

// Module 16745 (polyfills)
import Locale from "Locale" /* 16746 */;
import polyfillsNative from "polyfillsNative" /* 16842 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
