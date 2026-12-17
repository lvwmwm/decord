// Module ID: 16341
// Function ID: 16342
// Name: LookupSupportedLocales
// Dependencies: [16342, 16353, 16354]
// Exports: match

// Module 16341 (LookupSupportedLocales)
import _mod16353 from "module_16353" /* 16353 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16353.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16354").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
