// Module ID: 16678
// Function ID: 16679
// Dependencies: [16668, 16671]
// Exports: LookupSupportedLocales

// Module 16678
import _mod16668 from "module_16668" /* 16668 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16671 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16668.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
