// Module ID: 16192
// Function ID: 16193
// Dependencies: [16182, 16185]
// Exports: LookupSupportedLocales

// Module 16192
import _mod16182 from "module_16182" /* 16182 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16185 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16182.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
