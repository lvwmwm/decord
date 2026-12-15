// Module ID: 16224
// Function ID: 16225
// Dependencies: [16214, 16217]
// Exports: LookupSupportedLocales

// Module 16224
import _mod16214 from "module_16214" /* 16214 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16217 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16214.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
