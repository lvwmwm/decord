// Module ID: 16196
// Function ID: 16197
// Name: SupportedLocales
// Dependencies: [16145, 16152, 16179]
// Exports: SupportedLocales

// Module 16196 (SupportedLocales)
import ToString from "ToString" /* 16145 */;
import GetOption from "GetOption" /* 16152 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16179 */;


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
