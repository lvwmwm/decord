// Module ID: 16667
// Function ID: 16668
// Name: LookupMatcher
// Dependencies: [16668, 16671]
// Exports: LookupMatcher

// Module 16667 (LookupMatcher)
import _mod16668 from "module_16668" /* 16668 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16671 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16668.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
