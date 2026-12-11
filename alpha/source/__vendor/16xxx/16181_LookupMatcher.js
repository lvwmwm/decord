// Module ID: 16181
// Function ID: 16182
// Name: LookupMatcher
// Dependencies: [16182, 16185]
// Exports: LookupMatcher

// Module 16181 (LookupMatcher)
import _mod16182 from "module_16182" /* 16182 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16185 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16182.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
