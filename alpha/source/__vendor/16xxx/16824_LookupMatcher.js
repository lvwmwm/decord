// Module ID: 16824
// Function ID: 16825
// Name: LookupMatcher
// Dependencies: [16825, 16828]
// Exports: LookupMatcher

// Module 16824 (LookupMatcher)
import _mod16825 from "module_16825" /* 16825 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16828 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16825.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    const BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    while (!BestAvailableLocaleResult) {
      num = num + 1;
    }
    obj.locale = BestAvailableLocaleResult;
    if (arg1[num] !== replaced) {
      obj.extension = arg1[num].slice(replaced.length, arg1[num].length);
    }
    return obj;
  }
  return obj;
}
