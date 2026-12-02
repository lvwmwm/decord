// Module ID: 15752
// Function ID: 15753
// Dependencies: [15742, 15745]
// Exports: LookupSupportedLocales

// Module 15752
import _mod15742 from "module_15742" /* 15742 */;
import BestAvailableLocale from "BestAvailableLocale" /* 15745 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod15742.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
