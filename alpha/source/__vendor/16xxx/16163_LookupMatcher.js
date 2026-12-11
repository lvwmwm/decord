// Module ID: 16163
// Function ID: 16164
// Name: LookupMatcher
// Dependencies: [16164, 16167]
// Exports: LookupMatcher

// Module 16163 (LookupMatcher)
import _mod16164 from "module_16164" /* 16164 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16167 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16164.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
