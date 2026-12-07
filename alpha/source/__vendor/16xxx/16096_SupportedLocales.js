// Module ID: 16096
// Function ID: 16097
// Name: SupportedLocales
// Dependencies: [16045, 16052, 16079]
// Exports: SupportedLocales

// Module 16096 (SupportedLocales)
import ToString from "ToString" /* 16045 */;
import GetOption from "GetOption" /* 16052 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16079 */;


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
