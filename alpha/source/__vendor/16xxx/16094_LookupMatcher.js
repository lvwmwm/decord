// Module ID: 16094
// Function ID: 16095
// Name: LookupMatcher
// Dependencies: [16095, 16098]
// Exports: LookupMatcher

// Module 16094 (LookupMatcher)
import _mod16095 from "module_16095" /* 16095 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16098 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16095.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
