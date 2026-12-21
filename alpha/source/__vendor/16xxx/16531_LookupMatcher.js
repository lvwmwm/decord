// Module ID: 16531
// Function ID: 16532
// Name: LookupMatcher
// Dependencies: [16532, 16535]
// Exports: LookupMatcher

// Module 16531 (LookupMatcher)
import _mod16532 from "module_16532" /* 16532 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16535 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16532.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
