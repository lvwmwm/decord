// Module ID: 16109
// Function ID: 16110
// Name: SupportedLocales
// Dependencies: [16058, 16065, 16092]
// Exports: SupportedLocales

// Module 16109 (SupportedLocales)
import ToString from "ToString" /* 16058 */;
import GetOption from "GetOption" /* 16065 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16092 */;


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
