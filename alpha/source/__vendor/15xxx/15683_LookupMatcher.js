// Module ID: 15683
// Function ID: 15684
// Name: LookupMatcher
// Dependencies: [15684, 15687]
// Exports: LookupMatcher

// Module 15683 (LookupMatcher)
import _mod15684 from "module_15684" /* 15684 */;
import BestAvailableLocale from "BestAvailableLocale" /* 15687 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod15684.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
