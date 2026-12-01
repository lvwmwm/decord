// Module ID: 15639
// Function ID: 15640
// Name: polyfills
// Dependencies: [15640, 15736, 2]

// Module 15639 (polyfills)
import Locale from "Locale" /* 15640 */;
import polyfillsNative from "polyfillsNative" /* 15736 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
