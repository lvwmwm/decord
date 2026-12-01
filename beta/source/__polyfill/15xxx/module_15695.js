// Module ID: 15695
// Function ID: 15696
// Dependencies: [15685, 15688]
// Exports: LookupSupportedLocales

// Module 15695
import _mod15685 from "module_15685" /* 15685 */;
import BestAvailableLocale from "BestAvailableLocale" /* 15688 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod15685.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
