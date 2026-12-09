// Module ID: 15756
// Function ID: 15757
// Name: SupportedLocales
// Dependencies: [15705, 15712, 15739]
// Exports: SupportedLocales

// Module 15756 (SupportedLocales)
import ToString from "ToString" /* 15705 */;
import GetOption from "GetOption" /* 15712 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 15739 */;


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
