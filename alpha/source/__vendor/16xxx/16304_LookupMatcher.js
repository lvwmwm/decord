// Module ID: 16304
// Function ID: 16305
// Name: LookupMatcher
// Dependencies: [16305, 16308]
// Exports: LookupMatcher

// Module 16304 (LookupMatcher)
import _mod16305 from "module_16305" /* 16305 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16308 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16305.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
