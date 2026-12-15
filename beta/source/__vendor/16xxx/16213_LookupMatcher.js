// Module ID: 16213
// Function ID: 16214
// Name: LookupMatcher
// Dependencies: [16214, 16217]
// Exports: LookupMatcher

// Module 16213 (LookupMatcher)
import _mod16214 from "module_16214" /* 16214 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16217 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16214.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
