// Module ID: 16136
// Function ID: 16137
// Name: SupportedLocales
// Dependencies: [16085, 16092, 16119]
// Exports: SupportedLocales

// Module 16136 (SupportedLocales)
import ToString from "ToString" /* 16085 */;
import GetOption from "GetOption" /* 16092 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16119 */;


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
