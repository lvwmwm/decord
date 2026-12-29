// Module ID: 16737
// Function ID: 16738
// Dependencies: [16727, 16730]
// Exports: LookupSupportedLocales

// Module 16737
import _mod16727 from "module_16727" /* 16727 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16730 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16727.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
