// Module ID: 16319
// Function ID: 16320
// Name: SupportedLocales
// Dependencies: [16268, 16275, 16302]
// Exports: SupportedLocales

// Module 16319 (SupportedLocales)
import ToString from "ToString" /* 16268 */;
import GetOption from "GetOption" /* 16275 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16302 */;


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
