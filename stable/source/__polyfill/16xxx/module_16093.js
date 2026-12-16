// Module ID: 16093
// Function ID: 16094
// Dependencies: [16083, 16086]
// Exports: LookupSupportedLocales

// Module 16093
import _mod16083 from "module_16083" /* 16083 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16086 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16083.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
