// Module ID: 16354
// Function ID: 16355
// Dependencies: [16344, 16347]
// Exports: LookupSupportedLocales

// Module 16354
import _mod16344 from "module_16344" /* 16344 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16347 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16344.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
