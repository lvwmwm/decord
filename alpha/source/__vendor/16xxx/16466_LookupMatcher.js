// Module ID: 16466
// Function ID: 16467
// Name: LookupMatcher
// Dependencies: [16467, 16470]
// Exports: LookupMatcher

// Module 16466 (LookupMatcher)
import _mod16467 from "module_16467" /* 16467 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16470 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16467.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
