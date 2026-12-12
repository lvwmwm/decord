// Module ID: 16220
// Function ID: 16221
// Dependencies: [16210, 16213]
// Exports: LookupSupportedLocales

// Module 16220
import _mod16210 from "module_16210" /* 16210 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16213 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16210.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
