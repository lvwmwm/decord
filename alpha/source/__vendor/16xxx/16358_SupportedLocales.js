// Module ID: 16358
// Function ID: 16359
// Name: SupportedLocales
// Dependencies: [16307, 16314, 16341]
// Exports: SupportedLocales

// Module 16358 (SupportedLocales)
import ToString from "ToString" /* 16307 */;
import GetOption from "GetOption" /* 16314 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16341 */;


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
