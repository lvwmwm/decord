// Module ID: 15896
// Function ID: 15897
// Dependencies: [15886, 15889]
// Exports: LookupSupportedLocales

// Module 15896
import _mod15886 from "module_15886" /* 15886 */;
import BestAvailableLocale from "BestAvailableLocale" /* 15889 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod15886.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
