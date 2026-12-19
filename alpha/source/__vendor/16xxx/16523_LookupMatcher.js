// Module ID: 16523
// Function ID: 16524
// Name: LookupMatcher
// Dependencies: [16524, 16527]
// Exports: LookupMatcher

// Module 16523 (LookupMatcher)
import _mod16524 from "module_16524" /* 16524 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16527 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16524.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
