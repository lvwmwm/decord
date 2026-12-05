// Module ID: 15952
// Function ID: 15953
// Name: LookupSupportedLocales
// Dependencies: [15953, 15964, 15965]
// Exports: match

// Module 15952 (LookupSupportedLocales)
import _mod15964 from "module_15964" /* 15964 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod15964.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_15965").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
