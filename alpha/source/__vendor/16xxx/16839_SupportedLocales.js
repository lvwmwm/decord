// Module ID: 16839
// Function ID: 16840
// Name: SupportedLocales
// Dependencies: [16788, 16795, 16822]
// Exports: SupportedLocales

// Module 16839 (SupportedLocales)
import ToString from "ToString" /* 16788 */;
import GetOption from "GetOption" /* 16795 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16822 */;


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
