// Module ID: 15968
// Function ID: 15969
// Name: SupportedLocales
// Dependencies: [15917, 15924, 15951]
// Exports: SupportedLocales

// Module 15968 (SupportedLocales)
import ToString from "ToString" /* 15917 */;
import GetOption from "GetOption" /* 15924 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 15951 */;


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
