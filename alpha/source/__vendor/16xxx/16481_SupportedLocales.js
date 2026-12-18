// Module ID: 16481
// Function ID: 16482
// Name: SupportedLocales
// Dependencies: [16430, 16437, 16464]
// Exports: SupportedLocales

// Module 16481 (SupportedLocales)
import ToString from "ToString" /* 16430 */;
import GetOption from "GetOption" /* 16437 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16464 */;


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
