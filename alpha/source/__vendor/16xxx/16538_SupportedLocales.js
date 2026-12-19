// Module ID: 16538
// Function ID: 16539
// Name: SupportedLocales
// Dependencies: [16487, 16494, 16521]
// Exports: SupportedLocales

// Module 16538 (SupportedLocales)
import ToString from "ToString" /* 16487 */;
import GetOption from "GetOption" /* 16494 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16521 */;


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
