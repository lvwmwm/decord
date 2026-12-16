// Module ID: 16302
// Function ID: 16303
// Name: LookupMatcher
// Dependencies: [16303, 16306]
// Exports: LookupMatcher

// Module 16302 (LookupMatcher)
import _mod16303 from "module_16303" /* 16303 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16306 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16303.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
