// Module ID: 16542
// Function ID: 16543
// Dependencies: [16532, 16535]
// Exports: LookupSupportedLocales

// Module 16542
import _mod16532 from "module_16532" /* 16532 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16535 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16532.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
