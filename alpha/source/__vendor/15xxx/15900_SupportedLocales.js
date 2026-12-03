// Module ID: 15900
// Function ID: 15901
// Name: SupportedLocales
// Dependencies: [15849, 15856, 15883]
// Exports: SupportedLocales

// Module 15900 (SupportedLocales)
import ToString from "ToString" /* 15849 */;
import GetOption from "GetOption" /* 15856 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 15883 */;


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
