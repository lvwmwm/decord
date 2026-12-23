// Module ID: 16667
// Function ID: 16668
// Dependencies: [16657, 16660]
// Exports: LookupSupportedLocales

// Module 16667
import _mod16657 from "module_16657" /* 16657 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16660 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16657.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
