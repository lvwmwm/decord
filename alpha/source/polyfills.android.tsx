// Module ID: 16077
// Function ID: 16078
// Name: polyfills
// Dependencies: [16078, 16174, 2]

// Module 16077 (polyfills)
import Locale from "Locale" /* 16078 */;
import polyfillsNative from "polyfillsNative" /* 16174 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
