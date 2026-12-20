// Module ID: 16537
// Function ID: 16538
// Dependencies: [16527, 16530]
// Exports: LookupSupportedLocales

// Module 16537
import _mod16527 from "module_16527" /* 16527 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16530 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16527.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
