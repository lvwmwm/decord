// Module ID: 16092
// Function ID: 16093
// Dependencies: [16082, 16085]
// Exports: LookupSupportedLocales

// Module 16092
import _mod16082 from "module_16082" /* 16082 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16085 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16082.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
