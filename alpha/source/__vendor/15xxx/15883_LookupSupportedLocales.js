// Module ID: 15883
// Function ID: 15884
// Name: LookupSupportedLocales
// Dependencies: [15884, 15895, 15896]
// Exports: match

// Module 15883 (LookupSupportedLocales)
import _mod15895 from "module_15895" /* 15895 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod15895.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_15896").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
