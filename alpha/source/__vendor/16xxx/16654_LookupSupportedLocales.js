// Module ID: 16654
// Function ID: 16655
// Name: LookupSupportedLocales
// Dependencies: [16655, 16666, 16667]
// Exports: match

// Module 16654 (LookupSupportedLocales)
import _mod16666 from "module_16666" /* 16666 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16666.CanonicalizeLocaleList(arg0);
  let str;
  if (null != algorithm) {
    str = algorithm.algorithm;
  }
  if (!str) {
    str = "best fit";
  }
  const obj = { localeMatcher: str };
  return ResolveLocale(arg1, result, obj, [], {}, () => closure_0).locale;
}
export const LookupSupportedLocales = require("module_16667").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
