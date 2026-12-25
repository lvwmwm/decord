// Module ID: 16682
// Function ID: 16683
// Name: SupportedLocales
// Dependencies: [16631, 16638, 16665]
// Exports: SupportedLocales

// Module 16682 (SupportedLocales)
import ToString from "ToString" /* 16631 */;
import GetOption from "GetOption" /* 16638 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16665 */;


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
