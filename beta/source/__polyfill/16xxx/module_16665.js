// Module ID: 16665
// Function ID: 16666
// Dependencies: [16655, 16658]
// Exports: LookupSupportedLocales

// Module 16665
import _mod16655 from "module_16655" /* 16655 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16658 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16655.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
