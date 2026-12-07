// Module ID: 16079
// Function ID: 16080
// Name: LookupSupportedLocales
// Dependencies: [16080, 16091, 16092]
// Exports: match

// Module 16079 (LookupSupportedLocales)
import _mod16091 from "module_16091" /* 16091 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16091.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16092").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
