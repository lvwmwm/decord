// Module ID: 16105
// Function ID: 16106
// Dependencies: [16095, 16098]
// Exports: LookupSupportedLocales

// Module 16105
import _mod16095 from "module_16095" /* 16095 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16098 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16095.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
