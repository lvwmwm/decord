// Module ID: 15965
// Function ID: 15966
// Dependencies: [15955, 15958]
// Exports: LookupSupportedLocales

// Module 15965
import _mod15955 from "module_15955" /* 15955 */;
import BestAvailableLocale from "BestAvailableLocale" /* 15958 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod15955.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
