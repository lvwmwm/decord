// Module ID: 16686
// Function ID: 16687
// Dependencies: [16676, 16679]
// Exports: LookupSupportedLocales

// Module 16686
import _mod16676 from "module_16676" /* 16676 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16679 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16676.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
