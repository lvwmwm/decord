// Module ID: 16092
// Function ID: 16093
// Name: LookupSupportedLocales
// Dependencies: [16093, 16104, 16105]
// Exports: match

// Module 16092 (LookupSupportedLocales)
import _mod16104 from "module_16104" /* 16104 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16104.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16105").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
