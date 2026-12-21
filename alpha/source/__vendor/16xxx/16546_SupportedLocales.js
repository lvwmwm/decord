// Module ID: 16546
// Function ID: 16547
// Name: SupportedLocales
// Dependencies: [16495, 16502, 16529]
// Exports: SupportedLocales

// Module 16546 (SupportedLocales)
import ToString from "ToString" /* 16495 */;
import GetOption from "GetOption" /* 16502 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16529 */;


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
