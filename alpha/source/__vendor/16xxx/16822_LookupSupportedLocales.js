// Module ID: 16822
// Function ID: 16823
// Name: LookupSupportedLocales
// Dependencies: [16823, 16834, 16835]
// Exports: match

// Module 16822 (LookupSupportedLocales)
import _mod16834 from "module_16834" /* 16834 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16834.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16835").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
