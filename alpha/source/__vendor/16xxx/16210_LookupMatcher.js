// Module ID: 16210
// Function ID: 16211
// Name: LookupMatcher
// Dependencies: [16211, 16214]
// Exports: LookupMatcher

// Module 16210 (LookupMatcher)
import _mod16211 from "module_16211" /* 16211 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16214 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16211.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
