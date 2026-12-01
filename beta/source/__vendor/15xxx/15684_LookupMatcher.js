// Module ID: 15684
// Function ID: 15685
// Name: LookupMatcher
// Dependencies: [15685, 15688]
// Exports: LookupMatcher

// Module 15684 (LookupMatcher)
import _mod15685 from "module_15685" /* 15685 */;
import BestAvailableLocale from "BestAvailableLocale" /* 15688 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod15685.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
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
