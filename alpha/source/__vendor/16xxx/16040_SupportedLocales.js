// Module ID: 16040
// Function ID: 16041
// Name: SupportedLocales
// Dependencies: [15989, 15996, 16023]
// Exports: SupportedLocales

// Module 16040 (SupportedLocales)
import ToString from "ToString" /* 15989 */;
import GetOption from "GetOption" /* 15996 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16023 */;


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
