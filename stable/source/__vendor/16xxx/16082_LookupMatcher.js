// Module ID: 16082
// Function ID: 16083
// Name: LookupMatcher
// Dependencies: [16083, 16086]
// Exports: LookupMatcher

// Module 16082 (LookupMatcher)
import _mod16083 from "module_16083" /* 16083 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16086 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16083.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
