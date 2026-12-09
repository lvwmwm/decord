// Module ID: 16080
// Function ID: 16081
// Name: LookupSupportedLocales
// Dependencies: [16081, 16092, 16093]
// Exports: match

// Module 16080 (LookupSupportedLocales)
import _mod16092 from "module_16092" /* 16092 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16092.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16093").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
