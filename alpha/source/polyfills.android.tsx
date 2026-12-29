// Module ID: 16682
// Function ID: 16683
// Name: polyfills
// Dependencies: [16683, 16779, 2]

// Module 16682 (polyfills)
import Locale from "Locale" /* 16683 */;
import polyfillsNative from "polyfillsNative" /* 16779 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
