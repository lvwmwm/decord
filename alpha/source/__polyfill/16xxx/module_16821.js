// Module ID: 16821
// Function ID: 16822
// Dependencies: [16811, 16814]
// Exports: LookupSupportedLocales

// Module 16821
import _mod16811 from "module_16811" /* 16811 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16814 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16811.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
