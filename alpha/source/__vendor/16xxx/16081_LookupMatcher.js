// Module ID: 16081
// Function ID: 16082
// Name: LookupMatcher
// Dependencies: [16082, 16085]
// Exports: LookupMatcher

// Module 16081 (LookupMatcher)
import _mod16082 from "module_16082" /* 16082 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16085 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16082.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
