// Module ID: 16097
// Function ID: 16098
// Name: SupportedLocales
// Dependencies: [16046, 16053, 16080]
// Exports: SupportedLocales

// Module 16097 (SupportedLocales)
import ToString from "ToString" /* 16046 */;
import GetOption from "GetOption" /* 16053 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16080 */;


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
