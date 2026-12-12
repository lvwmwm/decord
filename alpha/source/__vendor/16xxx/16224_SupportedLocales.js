// Module ID: 16224
// Function ID: 16225
// Name: SupportedLocales
// Dependencies: [16173, 16180, 16207]
// Exports: SupportedLocales

// Module 16224 (SupportedLocales)
import ToString from "ToString" /* 16173 */;
import GetOption from "GetOption" /* 16180 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16207 */;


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
