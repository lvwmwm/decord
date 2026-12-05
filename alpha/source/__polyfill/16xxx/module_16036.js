// Module ID: 16036
// Function ID: 16037
// Dependencies: [16026, 16029]
// Exports: LookupSupportedLocales

// Module 16036
import _mod16026 from "module_16026" /* 16026 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16029 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16026.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
