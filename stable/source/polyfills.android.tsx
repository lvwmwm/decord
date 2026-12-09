// Module ID: 15697
// Function ID: 15698
// Name: polyfills
// Dependencies: [15698, 15794, 2]

// Module 15697 (polyfills)
import Locale from "Locale" /* 15698 */;
import polyfillsNative from "polyfillsNative" /* 15794 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
