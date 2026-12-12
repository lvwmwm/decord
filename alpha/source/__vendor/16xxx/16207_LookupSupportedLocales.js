// Module ID: 16207
// Function ID: 16208
// Name: LookupSupportedLocales
// Dependencies: [16208, 16219, 16220]
// Exports: match

// Module 16207 (LookupSupportedLocales)
import _mod16219 from "module_16219" /* 16219 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16219.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16220").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
