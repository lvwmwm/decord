// Module ID: 16654
// Function ID: 16655
// Name: LookupMatcher
// Dependencies: [16655, 16658]
// Exports: LookupMatcher

// Module 16654 (LookupMatcher)
import _mod16655 from "module_16655" /* 16655 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16658 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16655.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
