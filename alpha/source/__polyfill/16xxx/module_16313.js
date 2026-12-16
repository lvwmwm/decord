// Module ID: 16313
// Function ID: 16314
// Dependencies: [16303, 16306]
// Exports: LookupSupportedLocales

// Module 16313
import _mod16303 from "module_16303" /* 16303 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16306 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16303.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
