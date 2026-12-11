// Module ID: 16174
// Function ID: 16175
// Dependencies: [16164, 16167]
// Exports: LookupSupportedLocales

// Module 16174
import _mod16164 from "module_16164" /* 16164 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16167 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16164.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
