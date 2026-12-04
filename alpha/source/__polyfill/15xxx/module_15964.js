// Module ID: 15964
// Function ID: 15965
// Dependencies: [15954, 15957]
// Exports: LookupSupportedLocales

// Module 15964
import _mod15954 from "module_15954" /* 15954 */;
import BestAvailableLocale from "BestAvailableLocale" /* 15957 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod15954.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
