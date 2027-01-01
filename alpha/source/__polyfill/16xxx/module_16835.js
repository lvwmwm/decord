// Module ID: 16835
// Function ID: 16836
// Dependencies: [16825, 16828]
// Exports: LookupSupportedLocales

// Module 16835
import _mod16825 from "module_16825" /* 16825 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16828 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16825.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
