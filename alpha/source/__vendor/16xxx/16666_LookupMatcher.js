// Module ID: 16666
// Function ID: 16667
// Name: LookupMatcher
// Dependencies: [16667, 16670]
// Exports: LookupMatcher

// Module 16666 (LookupMatcher)
import _mod16667 from "module_16667" /* 16667 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16670 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16667.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
