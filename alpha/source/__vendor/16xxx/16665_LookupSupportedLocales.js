// Module ID: 16665
// Function ID: 16666
// Name: LookupSupportedLocales
// Dependencies: [16666, 16677, 16678]
// Exports: match

// Module 16665 (LookupSupportedLocales)
import _mod16677 from "module_16677" /* 16677 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16677.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16678").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
