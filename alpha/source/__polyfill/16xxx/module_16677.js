// Module ID: 16677
// Function ID: 16678
// Dependencies: [16667, 16670]
// Exports: LookupSupportedLocales

// Module 16677
import _mod16667 from "module_16667" /* 16667 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16670 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16667.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
