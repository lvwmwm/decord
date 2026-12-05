// Module ID: 15981
// Function ID: 15982
// Name: polyfills
// Dependencies: [15982, 16078, 2]

// Module 15981 (polyfills)
import Locale from "Locale" /* 15982 */;
import polyfillsNative from "polyfillsNative" /* 16078 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
