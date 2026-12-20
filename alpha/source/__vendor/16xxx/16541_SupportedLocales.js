// Module ID: 16541
// Function ID: 16542
// Name: SupportedLocales
// Dependencies: [16490, 16497, 16524]
// Exports: SupportedLocales

// Module 16541 (SupportedLocales)
import ToString from "ToString" /* 16490 */;
import GetOption from "GetOption" /* 16497 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16524 */;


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
