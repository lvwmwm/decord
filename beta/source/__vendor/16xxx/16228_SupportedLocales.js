// Module ID: 16228
// Function ID: 16229
// Name: SupportedLocales
// Dependencies: [16177, 16184, 16211]
// Exports: SupportedLocales

// Module 16228 (SupportedLocales)
import ToString from "ToString" /* 16177 */;
import GetOption from "GetOption" /* 16184 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16211 */;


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
