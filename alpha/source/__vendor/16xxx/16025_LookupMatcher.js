// Module ID: 16025
// Function ID: 16026
// Name: LookupMatcher
// Dependencies: [16026, 16029]
// Exports: LookupMatcher

// Module 16025 (LookupMatcher)
import _mod16026 from "module_16026" /* 16026 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16029 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16026.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
