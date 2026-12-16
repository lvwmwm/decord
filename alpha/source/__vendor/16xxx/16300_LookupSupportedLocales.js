// Module ID: 16300
// Function ID: 16301
// Name: LookupSupportedLocales
// Dependencies: [16301, 16312, 16313]
// Exports: match

// Module 16300 (LookupSupportedLocales)
import _mod16312 from "module_16312" /* 16312 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16312.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16313").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
