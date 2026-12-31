// Module ID: 16766
// Function ID: 16767
// Name: polyfills
// Dependencies: [16767, 16863, 2]

// Module 16766 (polyfills)
import Locale from "Locale" /* 16767 */;
import polyfillsNative from "polyfillsNative" /* 16863 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
