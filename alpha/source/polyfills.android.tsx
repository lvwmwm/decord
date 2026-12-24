// Module ID: 16622
// Function ID: 16623
// Name: polyfills
// Dependencies: [16623, 16719, 2]

// Module 16622 (polyfills)
import Locale from "Locale" /* 16623 */;
import polyfillsNative from "polyfillsNative" /* 16719 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
