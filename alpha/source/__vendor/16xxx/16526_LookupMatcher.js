// Module ID: 16526
// Function ID: 16527
// Name: LookupMatcher
// Dependencies: [16527, 16530]
// Exports: LookupMatcher

// Module 16526 (LookupMatcher)
import _mod16527 from "module_16527" /* 16527 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16530 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16527.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
