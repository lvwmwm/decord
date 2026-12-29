// Module ID: 16726
// Function ID: 16727
// Name: LookupMatcher
// Dependencies: [16727, 16730]
// Exports: LookupMatcher

// Module 16726 (LookupMatcher)
import _mod16727 from "module_16727" /* 16727 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16730 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16727.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
