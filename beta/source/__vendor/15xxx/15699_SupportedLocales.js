// Module ID: 15699
// Function ID: 15700
// Name: SupportedLocales
// Dependencies: [15648, 15655, 15682]
// Exports: SupportedLocales

// Module 15699 (SupportedLocales)
import ToString from "ToString" /* 15648 */;
import GetOption from "GetOption" /* 15655 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 15682 */;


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
