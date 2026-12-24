// Module ID: 16669
// Function ID: 16670
// Name: SupportedLocales
// Dependencies: [16618, 16625, 16652]
// Exports: SupportedLocales

// Module 16669 (SupportedLocales)
import ToString from "ToString" /* 16618 */;
import GetOption from "GetOption" /* 16625 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16652 */;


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
