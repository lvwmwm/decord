// Module ID: 15885
// Function ID: 15886
// Name: LookupMatcher
// Dependencies: [15886, 15889]
// Exports: LookupMatcher

// Module 15885 (LookupMatcher)
import _mod15886 from "module_15886" /* 15886 */;
import BestAvailableLocale from "BestAvailableLocale" /* 15889 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod15886.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
