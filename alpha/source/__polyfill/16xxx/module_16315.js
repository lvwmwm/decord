// Module ID: 16315
// Function ID: 16316
// Dependencies: [16305, 16308]
// Exports: LookupSupportedLocales

// Module 16315
import _mod16305 from "module_16305" /* 16305 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16308 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16305.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
