// Module ID: 16343
// Function ID: 16344
// Name: LookupMatcher
// Dependencies: [16344, 16347]
// Exports: LookupMatcher

// Module 16343 (LookupMatcher)
import _mod16344 from "module_16344" /* 16344 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16347 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16344.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
