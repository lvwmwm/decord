// Module ID: 15841
// Function ID: 15842
// Name: polyfills
// Dependencies: [15842, 15938, 2]

// Module 15841 (polyfills)
import Locale from "Locale" /* 15842 */;
import polyfillsNative from "polyfillsNative" /* 15938 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
