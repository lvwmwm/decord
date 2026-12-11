// Module ID: 16178
// Function ID: 16179
// Name: SupportedLocales
// Dependencies: [16127, 16134, 16161]
// Exports: SupportedLocales

// Module 16178 (SupportedLocales)
import ToString from "ToString" /* 16127 */;
import GetOption from "GetOption" /* 16134 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16161 */;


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
