// Module ID: 16132
// Function ID: 16133
// Dependencies: [16122, 16125]
// Exports: LookupSupportedLocales

// Module 16132
import _mod16122 from "module_16122" /* 16122 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16125 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16122.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
