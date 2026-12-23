// Module ID: 16671
// Function ID: 16672
// Name: SupportedLocales
// Dependencies: [16620, 16627, 16654]
// Exports: SupportedLocales

// Module 16671 (SupportedLocales)
import ToString from "ToString" /* 16620 */;
import GetOption from "GetOption" /* 16627 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16654 */;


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
