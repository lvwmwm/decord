// Module ID: 16221
// Function ID: 16222
// Dependencies: [16211, 16214]
// Exports: LookupSupportedLocales

// Module 16221
import _mod16211 from "module_16211" /* 16211 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16214 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16211.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
