// Module ID: 15698
// Function ID: 15699
// Name: SupportedLocales
// Dependencies: [15647, 15654, 15681]
// Exports: SupportedLocales

// Module 15698 (SupportedLocales)
import ToString from "ToString" /* 15647 */;
import GetOption from "GetOption" /* 15654 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 15681 */;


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
