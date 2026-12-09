// Module ID: 16121
// Function ID: 16122
// Name: LookupMatcher
// Dependencies: [16122, 16125]
// Exports: LookupMatcher

// Module 16121 (LookupMatcher)
import _mod16122 from "module_16122" /* 16122 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16125 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16122.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
