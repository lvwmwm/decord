// Module ID: 16091
// Function ID: 16092
// Dependencies: [16081, 16084]
// Exports: LookupSupportedLocales

// Module 16091
import _mod16081 from "module_16081" /* 16081 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16084 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16081.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
