// Module ID: 16681
// Function ID: 16682
// Name: SupportedLocales
// Dependencies: [16630, 16637, 16664]
// Exports: SupportedLocales

// Module 16681 (SupportedLocales)
import ToString from "ToString" /* 16630 */;
import GetOption from "GetOption" /* 16637 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16664 */;


export function SupportedLocales(arg0, arg1, arg2) {
  let str = "best fit";
  if (undefined !== arg2) {
    const ToObjectResult = ToString.ToObject(arg2);
    str = GetOption.GetOption(ToObjectResult, "localeMatcher", "string", ["lookup", "best fit"], "best fit");
  }
  if ("best fit" === str) {
    const _Array2 = Array;
    return LookupSupportedLocales.LookupSupportedLocales(Array.from(arg0), arg1);
  } else {
    const _Array = Array;
    return LookupSupportedLocales.LookupSupportedLocales(Array.from(arg0), arg1);
  }
}
