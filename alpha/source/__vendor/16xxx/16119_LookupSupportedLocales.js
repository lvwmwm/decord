// Module ID: 16119
// Function ID: 16120
// Name: LookupSupportedLocales
// Dependencies: [16120, 16131, 16132]
// Exports: match

// Module 16119 (LookupSupportedLocales)
import _mod16131 from "module_16131" /* 16131 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16131.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16132").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
