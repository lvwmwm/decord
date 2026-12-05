// Module ID: 15954
// Function ID: 15955
// Name: LookupMatcher
// Dependencies: [15955, 15958]
// Exports: LookupMatcher

// Module 15954 (LookupMatcher)
import _mod15955 from "module_15955" /* 15955 */;
import BestAvailableLocale from "BestAvailableLocale" /* 15958 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod15955.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
