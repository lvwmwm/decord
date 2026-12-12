// Module ID: 16209
// Function ID: 16210
// Name: LookupMatcher
// Dependencies: [16210, 16213]
// Exports: LookupMatcher

// Module 16209 (LookupMatcher)
import _mod16210 from "module_16210" /* 16210 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16213 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16210.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
