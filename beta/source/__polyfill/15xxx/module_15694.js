// Module ID: 15694
// Function ID: 15695
// Dependencies: [15684, 15687]
// Exports: LookupSupportedLocales

// Module 15694
import _mod15684 from "module_15684" /* 15684 */;
import BestAvailableLocale from "BestAvailableLocale" /* 15687 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod15684.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
